
import { useState, useEffect } from 'react'
import SignupPage from './SignupPage'
import ForgotPassword from './ForgotPassword'
import ResetPassword from './ResetPassword'
import Dashboard from './Dashboard'

import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Globe,
  CheckCircle2
} from 'lucide-react'

import './AuthFlow.css'

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [currentPage, setCurrentPage] = useState('login')
  const [user, setUser] = useState(null)
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // VERIFY SAVED JWT TOKEN
  useEffect(() => {
    const verifyToken = async () => {
      if (window.location.pathname === '/reset-password') {
        setIsCheckingAuth(false)
        return
      }

      const token =
        localStorage.getItem('access_token') ||
        sessionStorage.getItem('access_token')

      if (!token) {
        setIsCheckingAuth(false)
        return
      }

      try {
        const response = await fetch(`${API_URL}/auth/me`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        if (!response.ok) {
          throw new Error('Session expired')
        }

        const userData = await response.json()
        setUser(userData)

      } catch (error) {
        localStorage.removeItem('access_token')
        localStorage.removeItem('user')
        sessionStorage.removeItem('access_token')
        sessionStorage.removeItem('user')
        setUser(null)
      } finally {
        setIsCheckingAuth(false)
      }
    }

    verifyToken()
  }, [])

  const goToLogin = () => {
    setMessage('')
    setCurrentPage('login')
    window.history.replaceState({}, '', '/')
  }

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('user')
    sessionStorage.removeItem('access_token')
    sessionStorage.removeItem('user')

    setUser(null)
    setEmail('')
    setPassword('')
    setMessage('')
    setCurrentPage('login')

    window.history.replaceState({}, '', '/')
  }

  // RESET PASSWORD PAGE
  if (window.location.pathname === '/reset-password') {
    return <ResetPassword />
  }

  // VERIFYING SESSION
  if (isCheckingAuth) {
    return (
      <main className="auth-page">
        <section className="auth-container">
          <header className="auth-brand">
            <div className="auth-logo">
              <ShieldCheck size={30} />
            </div>
            <h1>Auth<span>Flow</span></h1>
            <p>Verifying your secure session...</p>
          </header>
        </section>
      </main>
    )
  }

  // PROTECTED DASHBOARD
  if (user) {
    return (
      <Dashboard
        user={user}
        onLogout={handleLogout}
      />
    )
  }

  if (currentPage === 'signup') {
    return <SignupPage onLogin={goToLogin} />
  }

  if (currentPage === 'forgot') {
    return <ForgotPassword onLogin={goToLogin} />
  }

  // LOGIN API
  const handleLogin = async (e) => {
    e.preventDefault()
    setMessage('')

    if (!email.trim() || !password) {
      setMessage('Please enter your email and password.')
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email.trim(),
          password
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.detail || 'Login failed. Please try again.'
        )
      }

      if (!data.access_token) {
        throw new Error('Access token was not received.')
      }

      localStorage.removeItem('access_token')
      localStorage.removeItem('user')
      sessionStorage.removeItem('access_token')
      sessionStorage.removeItem('user')

      const storage = remember ? localStorage : sessionStorage

      storage.setItem('access_token', data.access_token)

      const profileResponse = await fetch(`${API_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${data.access_token}`
        }
      })

      if (!profileResponse.ok) {
        throw new Error('Unable to verify your account.')
      }

      const userData = await profileResponse.json()

      storage.setItem('user', JSON.stringify(userData))

      setUser(userData)
      setPassword('')
      setMessage('')

    } catch (error) {
      setMessage(
        error instanceof TypeError
          ? 'Unable to connect to server. Please try again.'
          : error.message
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-container">

        <header className="auth-brand">
          <div className="auth-logo">
            <ShieldCheck size={30} />
          </div>

          <h1>Auth<span>Flow</span></h1>
          <p>Secure access. Simple experience.</p>
        </header>

        <div className="auth-card">

          <div className="auth-heading">
            <span className="auth-eyebrow">WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>Enter your details to continue.</p>
          </div>

          <form onSubmit={handleLogin} className="auth-form">

            <div className="auth-field">
              <label htmlFor="login-email">Email Address</label>

              <div className="auth-input-wrap">
                <Mail className="auth-input-icon" size={19} />

                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="auth-field">
              <div className="auth-label-row">
                <label htmlFor="login-password">Password</label>

                <button
                  type="button"
                  className="auth-link"
                  onClick={() => {
                    setMessage('')
                    setCurrentPage('forgot')
                  }}
                >
                  Forgot password?
                </button>
              </div>

              <div className="auth-input-wrap">
                <Lock className="auth-input-icon" size={19} />

                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />

                <button
                  type="button"
                  className="auth-eye"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div className="auth-options">
              <label className="auth-checkbox">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Remember me
              </label>

              <span className="auth-secure">
                <CheckCircle2 size={15} />
                Secure login
              </span>
            </div>

            {message && (
              <p className="auth-message" role="status">
                {message}
              </p>
            )}

            <button
              type="submit"
              className="auth-submit"
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
              {!isLoading && <ArrowRight size={19} />}
            </button>

          </form>

          <div className="auth-divider">
            <span>OR CONTINUE WITH</span>
          </div>

          <button
            type="button"
            className="auth-google"
            onClick={() =>
              setMessage('Google sign-in will be configured later.')
            }
          >
            <Globe size={19} />
            Continue with Google
          </button>

          <p className="auth-signup">
            Don't have an account?

            <button
              type="button"
              onClick={() => {
                setMessage('')
                setCurrentPage('signup')
              }}
            >
              Create account
            </button>
          </p>

        </div>

        <footer className="auth-footer">
          © 2026 AuthFlow. All rights reserved.
        </footer>

      </section>
    </main>
  )
}

export default App
