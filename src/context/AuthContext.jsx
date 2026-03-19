import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

// NOTE: This app is a frontend-only demo using localStorage for persistence.
// Passwords are hashed with SHA-256 + a per-user salt (username) before storage.
// This prevents rainbow-table attacks but does not replace a proper backend
// with bcrypt/Argon2. Do not use this pattern for sensitive production systems.
async function hashPassword(password, salt) {
  const encoder = new TextEncoder()
  const data = encoder.encode(`${salt}:${password}`)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
}

function getUsers() {
  const saved = localStorage.getItem('botc-users')
  if (saved) {
    try {
      return JSON.parse(saved)
    } catch {
      return []
    }
  }
  return []
}

function saveUsers(users) {
  localStorage.setItem('botc-users', JSON.stringify(users))
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('botc-current-user')
    if (saved) {
      try {
        setCurrentUser(JSON.parse(saved))
      } catch {
        localStorage.removeItem('botc-current-user')
      }
    }
    setLoading(false)
  }, [])

  const register = async (username, email, password) => {
    const users = getUsers()
    const normalizedUsername = username.trim()
    const normalizedEmail = email.trim().toLowerCase()

    if (users.find(u => u.username.toLowerCase() === normalizedUsername.toLowerCase())) {
      throw new Error('Username already taken')
    }
    if (users.find(u => u.email === normalizedEmail)) {
      throw new Error('Email already registered')
    }

    const passwordHash = await hashPassword(password, normalizedUsername.toLowerCase())
    const newUser = {
      id: crypto.randomUUID(),
      username: normalizedUsername,
      email: normalizedEmail,
      passwordHash,
      createdAt: new Date().toISOString(),
    }

    saveUsers([...users, newUser])

    const { passwordHash: _ph, ...publicUser } = newUser
    setCurrentUser(publicUser)
    localStorage.setItem('botc-current-user', JSON.stringify(publicUser))
    return publicUser
  }

  const login = async (usernameOrEmail, password) => {
    const users = getUsers()
    const user = users.find(
      u =>
        u.username.toLowerCase() === usernameOrEmail.toLowerCase() ||
        u.email.toLowerCase() === usernameOrEmail.toLowerCase()
    )

    if (!user) throw new Error('Invalid username or password')

    const passwordHash = await hashPassword(password, user.username.toLowerCase())
    if (user.passwordHash !== passwordHash) {
      throw new Error('Invalid username or password')
    }

    const { passwordHash: _ph, ...publicUser } = user
    setCurrentUser(publicUser)
    localStorage.setItem('botc-current-user', JSON.stringify(publicUser))
    return publicUser
  }

  const logout = () => {
    setCurrentUser(null)
    localStorage.removeItem('botc-current-user')
  }

  return (
    <AuthContext.Provider value={{ currentUser, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
