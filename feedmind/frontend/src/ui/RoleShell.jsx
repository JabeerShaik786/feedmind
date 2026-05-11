import { useEffect, useMemo, useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Bell,
  Search,
  Settings,
  Shield,
  Activity,
  LineChart,
  AlertTriangle,
  Users,
  Rss,
  LogOut,
} from 'lucide-react'

import { clearAuth, getStoredRole, getStoredUser } from '../auth/auth'
import './shell.css'


function SidebarItem({ to, icon: Icon, label, active }) {
  return (
    <Link
      to={to}
      className={active ? 'sb-item active' : 'sb-item'}
      aria-current={active ? 'page' : undefined}
    >
      <span className="sb-icon">
        <Icon size={18} />
      </span>
      <span className="sb-label">{label}</span>
    </Link>
  )
}

export default function RoleShell({ adminConnected, healthStatus }) {
  const location = useLocation()
  const navigate = useNavigate()

  const role = useMemo(() => getStoredRole(), [location])
  const user = useMemo(() => getStoredUser(), [location])

  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    setSidebarOpen(false)
  }, [location.pathname])

  const admin = role === 'admin'

  const logout = () => {
    clearAuth()
    navigate('/login', { replace: true })
  }

  return (
    <div className="shell">
      <div className="ambient-glow" aria-hidden="true">
        <div className="blob blue" />
        <div className="blob pink" />
        <div className="blob purple" />
      </div>

      <aside className={sidebarOpen ? 'sidebar open' : 'sidebar'}>
        <div className="sb-top">
          <div className="sb-logo">
            <div className="sb-logo-dot" />
            <div className="sb-logo-text">
              <div className="sb-logo-name">FeedMind</div>
              <div className="sb-logo-sub">AI Feedback Intelligence</div>
            </div>
          </div>

          <div className="sb-search">
            <Search size={16} className="sb-search-icon" />
            <input className="sb-search-input" placeholder="Search" />
          </div>
        </div>

        <nav className="sb-nav">
          {admin ? (
            <>
              <SidebarItem
                to="/admin/dashboard"
                icon={Activity}
                label="Dashboard"
                active={location.pathname.startsWith('/admin/dashboard')}
              />
              <SidebarItem
                to="/admin/analytics"
                icon={LineChart}
                label="Analytics"
                active={location.pathname.startsWith('/admin/analytics')}
              />
              <SidebarItem
                to="/admin/live-feed"
                icon={Rss}
                label="Live Feed"
                active={location.pathname.startsWith('/admin/live-feed')}
              />
              <SidebarItem
                to="/admin/alerts"
                icon={AlertTriangle}
                label="Alerts"
                active={location.pathname.startsWith('/admin/alerts')}
              />
              <SidebarItem
                to="/admin/notifications"
                icon={Bell}
                label="Notifications"
                active={location.pathname.startsWith('/admin/notifications')}
              />
              <SidebarItem
                to="/admin/settings"
                icon={Settings}
                label="Settings"
                active={location.pathname.startsWith('/admin/settings')}
              />
            </>
          ) : (
            <>
              <SidebarItem
                to="/student/home"
                icon={Users}
                label="Home"
                active={location.pathname.startsWith('/student/home')}
              />
              <SidebarItem
                to="/student/feedback"
                icon={Shield}
                label="Submit Feedback"
                active={location.pathname.startsWith('/student/feedback')}
              />
              <SidebarItem
                to="/student/history"
                icon={LineChart}
                label="History"
                active={location.pathname.startsWith('/student/history')}
              />
              <SidebarItem
                to="/student/profile"
                icon={Settings}
                label="Profile"
                active={location.pathname.startsWith('/student/profile')}
              />
            </>
          )}
        </nav>

        <div className="sb-bottom">
          <div className="sb-user">
            <div className="sb-user-avatar" />
            <div className="sb-user-meta">
              <div className="sb-user-name">{user?.student_name || user?.adminId || 'User'}</div>
              <div className="sb-user-role">{admin ? 'Admin' : 'Student'}</div>
            </div>
          </div>

          <button className="sb-logout" onClick={logout}>
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="main">
        <header className="topbar glass">
          <button className="sb-toggle" onClick={() => setSidebarOpen(true)} aria-label="Open sidebar">
            ☰
          </button>

          <div className="topbar-left">
            <div className="topbar-title">{admin ? 'Admin Console' : 'Student Portal'}</div>
            <div className="topbar-sub">{admin ? 'Real-time campus sentiment intelligence' : 'Submit feedback and track history'}</div>
          </div>

          <div className="topbar-right">
            <div className="ws-indicator" title="WebSocket status">
              <span className={adminConnected ? 'dot on' : 'dot off'} />
              <span className="ws-text">WS {adminConnected ? 'Connected' : 'Offline'}</span>
            </div>

            <div className="health-indicator">
              <span className={`health-pill ${healthStatus === 'healthy' ? 'ok' : 'warn'}`}>
                {healthStatus || 'loading'}
              </span>
            </div>

            <div className="topbar-avatar" aria-hidden="true" />
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

