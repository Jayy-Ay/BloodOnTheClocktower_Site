import { useGame } from '../../context/GameContext'
import { useAuth } from '../../context/AuthContext'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { GiDrop, GiCastle, GiScrollUnfurled, GiAbacus, GiDramaMasks, GiSpellBook, GiExitDoor } from 'react-icons/gi'
import getIconComponent from '../../utils/getIconComponent'
import './Header.css'

function Header() {
  const { scriptName, scriptIcon } = useGame()
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()

  const navItems = [
    { to: '/', label: 'Home', icon: <GiCastle /> },
    { to: '/script', label: 'Script', icon: <GiScrollUnfurled /> },
    { to: '/calculator', label: 'Setup', icon: <GiAbacus /> },
    { to: '/bag', label: 'Bag', icon: <GiDramaMasks /> },
    { to: '/grimoire', label: 'Grimoire', icon: <GiSpellBook /> },
  ]

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="header-brand">
          <span className="header-icon"><GiDrop /></span>
          <div className="header-titles">
            <h1 className="header-title">Blood on the Clocktower</h1>
            <span className="header-subtitle">Grimoire Helper</span>
          </div>
        </Link>
        
        {scriptName && (
          <div className="header-script">
            {scriptIcon && <span className="script-icon">{getIconComponent(scriptIcon)}</span>}
            <span className="script-label">Script:</span>
            <span className="script-name">{scriptName}</span>
          </div>
        )}
        
        <nav className="header-nav">
          {currentUser && navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
              title={item.label}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </NavLink>
          ))}

          {currentUser ? (
            <div className="header-user">
              <span className="user-greeting">
                <span className="user-avatar">{currentUser.username?.[0]?.toUpperCase() ?? '?'}</span>
                <span className="user-name">{currentUser.username}</span>
              </span>
              <button
                className="logout-btn"
                onClick={handleLogout}
                title="Sign out"
              >
                <span className="nav-icon"><GiExitDoor /></span>
                <span className="nav-label">Logout</span>
              </button>
            </div>
          ) : (
            <div className="header-auth-links">
              <Link to="/login" className="nav-btn">
                <span className="nav-label">Sign In</span>
              </Link>
              <Link to="/register" className="nav-btn nav-btn-register">
                <span className="nav-label">Register</span>
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header
