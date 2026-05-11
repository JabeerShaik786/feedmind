import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import { setRole } from '../auth/auth'
import { Eye, EyeOff, Sparkles, ShieldCheck, UserRound } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'

function SentimentViz({ mood }) {
  const pct = useMemo(() => {
    const m = Math.max(-1, Math.min(1, mood))
    const positive = Math.max(0, m)
    const negative = Math.max(0, -m)
    const neutral = 1 - positive - negative
    return { positive, negative, neutral }
  }, [mood])

  return (
    <div className="sentiment-viz" aria-hidden="true">
      <div className="sentiment-bar pos" style={{ width: `${Math.round(pct.positive * 100)}%` }} />
      <div className="sentiment-bar neg" style={{ width: `${Math.round(pct.negative * 100)}%` }} />
      <div className="sentiment-core">
        <div className="sentiment-label">Live sentiment</div>
        <div className="sentiment-score">{mood >= 0 ? '+' : ''}{(mood * 100).toFixed(0)}</div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  const navigate = useNavigate()

  const [tab, setTab] = useState('student')
  const [remember, setRemember] = useState(true)

  // student
  const [rollNumber, setRollNumber] = useState('')
  const [password, setPassword] = useState('')

  // admin (frontend-only)
  const [adminId, setAdminId] = useState('')
  const [adminPassword, setAdminPassword] = useState('')

  const [showPass, setShowPass] = useState(false)
  const [showAdminPass, setShowAdminPass] = useState(false)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [mood, setMood] = useState(0.22)

  useEffect(() => {
    const t = setInterval(() => {
      setMood((v) => {
        const next = v + (Math.random() - 0.5) * 0.25
        return Math.max(-1, Math.min(1, next))
      })
    }, 900)
    return () => clearInterval(t)
  }, [])

  const studentLogin = async () => {
    setError('')
    setLoading(true)
      try {
        const res = await fetch(`${API_BASE_URL}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ roll_number: rollNumber, password }),
        })

      if (!res.ok) {
        const detail = await res.text()
        throw new Error(detail || 'Invalid credentials')
      }

      const data = await res.json()
      if (remember) {
        setRole('student', { role: 'student', ...data })
      }
      if (!remember) {
        // still set role, but allow user to clear it with browser refresh
        setRole('student', { role: 'student', ...data })
      }

      navigate('/student/home')
    } catch (e) {
      setError(e?.message || 'Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  const adminLogin = () => {
    setError('')
    setLoading(true)
    setTimeout(() => {
      try {
        if (!adminId || !adminPassword) throw new Error('Enter admin credentials')
        localStorage.setItem('role', 'admin')
        // keep architecture ready for future backend integration
        localStorage.setItem('user', JSON.stringify({ role: 'admin', adminId }))
        navigate('/admin/dashboard')
      } catch (e) {
        setError(e?.message || 'Admin login failed')
      } finally {
        setLoading(false)
      }
    }, 650)
  }

  return (
    <div className="login-split">
      <div className="login-left">
        <div className="brand-hero">
          <div className="brand-mark">
            <div className="brand-dot" />
            <div className="brand-text">
              <span className="brand-name">FeedMind</span>
              <span className="brand-sub">AI Powered Real-Time College Feedback Intelligence</span>
            </div>
          </div>

          <motion.div
            className="ai-illustration"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="ring ring-1" />
            <div className="ring ring-2" />
            <div className="ring ring-3" />
            <div className="pulse" />
            <div className="illustration-caption">
              <Sparkles size={18} />
              AI sentiment stream
            </div>
          </motion.div>

          <SentimentViz mood={mood} />
        </div>

        <div className="floating-blobs" aria-hidden="true">
          <div className="blob a" />
          <div className="blob b" />
          <div className="blob c" />
        </div>
      </div>

      <div className="login-right">
        <motion.div
          className="login-card glass"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="login-tabs" role="tablist" aria-label="Login type">
            <button
              type="button"
              className={tab === 'student' ? 'tab active' : 'tab'}
              onClick={() => setTab('student')}
            >
              <UserRound size={16} /> Student
            </button>
            <button
              type="button"
              className={tab === 'admin' ? 'tab active' : 'tab'}
              onClick={() => setTab('admin')}
            >
              <ShieldCheck size={16} /> Admin
            </button>
          </div>

          <div className="login-form">
            <AnimatePresence mode="wait">
              {tab === 'student' ? (
                <motion.div
                  key="student"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <h2 className="login-title">Student Access</h2>
                  <p className="login-desc">Submit feedback securely. Student role cannot access admin analytics.</p>

                  <label className="field">
                    <span>Roll Number</span>
                    <input value={rollNumber} onChange={(e) => setRollNumber(e.target.value)} placeholder="e.g. 12345" />
                  </label>

                  <label className="field">
                    <span>Password</span>
                    <div className="password-wrap">
                      <input
                        type={showPass ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                      />
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => setShowPass((v) => !v)}
                        aria-label={showPass ? 'Hide password' : 'Show password'}
                      >
                        {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </label>

                  <div className="row">
                    <label className="check">
                      <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                      Remember me
                    </label>
                  </div>

                  <button className="btn-grad" disabled={loading} onClick={studentLogin}>
                    {loading ? <span className="spinner" /> : 'Login as Student'}
                  </button>

                  <div className="login-helper">After login you can access: <b>Home</b> + <b>Feedback</b>.</div>
                </motion.div>
              ) : (
                <motion.div
                  key="admin"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <h2 className="login-title">Admin Console</h2>
                  <p className="login-desc">Temporary frontend-only auth. Ready for future backend admin integration.</p>

                  <label className="field">
                    <span>Admin ID</span>
                    <input value={adminId} onChange={(e) => setAdminId(e.target.value)} placeholder="e.g. admin-01" />
                  </label>

                  <label className="field">
                    <span>Password</span>
                    <div className="password-wrap">
                      <input
                        type={showAdminPass ? 'text' : 'password'}
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        placeholder="Enter password"
                      />
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => setShowAdminPass((v) => !v)}
                        aria-label={showAdminPass ? 'Hide password' : 'Show password'}
                      >
                        {showAdminPass ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </label>

                  <div className="row">
                    <label className="check">
                      <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                      Remember me
                    </label>
                  </div>

                  <button className="btn-grad btn-admin" disabled={loading} onClick={adminLogin}>
                    {loading ? <span className="spinner" /> : 'Login as Admin'}
                  </button>

                  <div className="login-helper">After login you can access: <b>Dashboard</b>, <b>Analytics</b>, <b>Alerts</b>, <b>Notifications</b>.</div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {error && (
                <motion.div
                  className="toast toast-error"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

