import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Briefcase, FileText,
  MessageSquare, LogOut, Menu, X, Moon, Sun,
} from 'lucide-react'

const navItems = [
  { path: '/',             label: 'Dashboard',    icon: LayoutDashboard },
  { path: '/offres',       label: 'Offres',        icon: Briefcase },
  { path: '/candidatures', label: 'Candidatures',  icon: FileText },
  { path: '/reclamations', label: 'Réclamations',  icon: MessageSquare },
]

export default function Layout({ children, darkMode, setDarkMode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  const dm = darkMode

  return (
    <div className={`flex h-screen ${dm ? 'bg-slate-900' : 'bg-slate-100'}`}>

      {/* SIDEBAR */}
      <aside className={`
        ${sidebarOpen ? 'w-64' : 'w-16'}
        flex flex-col transition-all duration-300 shrink-0
        ${dm ? 'bg-slate-800 border-slate-700' : 'bg-indigo-950 border-indigo-900'}
        border-r
      `}>

        {/* Logo */}
        <div className={`flex items-center justify-between px-4 py-5 border-b
          ${dm ? 'border-slate-700' : 'border-indigo-900'}`}>
          {sidebarOpen && (
            <span className="text-white font-bold text-lg tracking-wide">
              GoPostule{' '}
              <span className="text-indigo-300 text-xs font-normal">Admin</span>
            </span>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-indigo-300 hover:text-white transition-colors ml-auto"
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2 py-4 space-y-1">
          {navItems.map(({ path, label, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-lg
                transition-all duration-150 text-sm font-medium
                ${isActive
                  ? 'bg-indigo-600 text-white'
                  : 'text-indigo-200 hover:bg-indigo-800 hover:text-white'
                }
              `}
            >
              <Icon size={18} className="shrink-0" />
              {sidebarOpen && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className={`px-2 py-4 border-t ${dm ? 'border-slate-700' : 'border-indigo-900'}`}>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg w-full
              text-indigo-200 hover:bg-red-500/20 hover:text-red-300
              transition-all duration-150 text-sm font-medium"
          >
            <LogOut size={18} className="shrink-0" />
            {sidebarOpen && <span>Déconnexion</span>}
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Header */}
        <header className={`flex items-center justify-between px-6 py-4 border-b
          ${dm
            ? 'bg-slate-800 border-slate-700'
            : 'bg-white border-slate-200'
          }`}>
          <h1 className={`font-semibold text-base
            ${dm ? 'text-white' : 'text-slate-800'}`}>
            Backoffice GoPostule
          </h1>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-colors
                ${dm
                  ? 'text-slate-300 hover:bg-slate-700'
                  : 'text-slate-500 hover:bg-slate-100'
                }`}
            >
              {dm ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <div className="w-8 h-8 rounded-full bg-indigo-600
              flex items-center justify-center text-white text-sm font-bold">
              A
            </div>
          </div>
        </header>

        {/* Content */}
        <main className={`flex-1 overflow-y-auto p-6
          ${dm ? 'bg-slate-900' : 'bg-slate-50'}`}>
          {children}
        </main>
      </div>
    </div>
  )
}