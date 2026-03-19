import { Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header'
import Home from './components/Home/Home'
import ScriptLoader from './components/ScriptLoader/ScriptLoader'
import SetupCalculator from './components/SetupCalculator/SetupCalculator'
import CharacterBag from './components/CharacterBag/CharacterBag'
import Grimoire from './components/Grimoire/Grimoire'
import Login from './components/Login/Login'
import Register from './components/Register/Register'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/script" element={<ProtectedRoute><ScriptLoader /></ProtectedRoute>} />
          <Route path="/calculator" element={<ProtectedRoute><SetupCalculator /></ProtectedRoute>} />
          <Route path="/bag" element={<ProtectedRoute><CharacterBag /></ProtectedRoute>} />
          <Route path="/grimoire" element={<ProtectedRoute><Grimoire /></ProtectedRoute>} />
        </Routes>
      </main>
    </div>
  )
}

export default App
