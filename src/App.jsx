import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Offres from './pages/Offres'
import Candidatures from './pages/Candidatures'
import Reclamations from './pages/Reclamations'

const ProtectedRoute = ({ children, darkMode, setDarkMode }) => {
  const token = localStorage.getItem('token')
  if (!token) return <Navigate to="/login" replace />
  return (
    <Layout darkMode={darkMode} setDarkMode={setDarkMode}>
      {children}
    </Layout>
  )
}

function App() {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={
          <ProtectedRoute darkMode={darkMode} setDarkMode={setDarkMode}>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/offres" element={
          <ProtectedRoute darkMode={darkMode} setDarkMode={setDarkMode}>
            <Offres />
          </ProtectedRoute>
        } />
        <Route path="/candidatures" element={
          <ProtectedRoute darkMode={darkMode} setDarkMode={setDarkMode}>
            <Candidatures />
          </ProtectedRoute>
        } />
        <Route path="/reclamations" element={
          <ProtectedRoute darkMode={darkMode} setDarkMode={setDarkMode}>
            <Reclamations />
          </ProtectedRoute>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App