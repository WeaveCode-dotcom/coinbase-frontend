import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

export default function SignUp() {
  const [step, setStep]           = useState(1) // 1 = details, 2 = account type
  const [name, setName]           = useState('')
  const [email, setEmail]         = useState('')
  const [password, setPassword]   = useState('')
  const [confirm, setConfirm]     = useState('')
  const [accountType, setType]    = useState('personal')
  const [error, setError]         = useState('')
  const [loading, setLoading]     = useState(false)

  const { register } = useAuth()
  const navigate     = useNavigate()

  const handleDetails = (e) => {
    e.preventDefault()
    setError('')
    if (password !== confirm) {
      return setError('Passwords do not match.')
    }
    if (password.length < 6) {
      return setError('Password must be at least 6 characters.')
    }
    setStep(2)
  }

  const handleRegister = async (selectedType) => {
    setError('')
    setLoading(true)
    try {
      await register(name, email, password, selectedType)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.')
      setStep(1)
    } finally {
      setLoading(false)
    }
  }

  /* ── Step 1: Name / Email / Password ── */
  if (step === 1) {
    return (
      <div className="auth-page">
        <div className="auth-topbar">
          <Link to="/" className="auth-logo">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="16" fill="#fff"/>
              <rect x="9.5" y="11.5" width="13" height="9" rx="3" fill="#0a0a0e"/>
            </svg>
          </Link>
        </div>
        <div className="auth-body">
          <div className="auth-card">
            <h1 className="auth-title">Create your account</h1>
            <p className="auth-subtitle">Access all that Coinbase has to offer with a single account.</p>

            {error && <div className="auth-error">{error}</div>}

            <form className="auth-form" onSubmit={handleDetails}>
              <div className="auth-field">
                <label className="auth-label">Full Name</label>
                <input className="auth-input" placeholder="Your full name" value={name}
                  onChange={e => setName(e.target.value)} required autoFocus />
              </div>
              <div className="auth-field">
                <label className="auth-label">Email</label>
                <input type="email" className="auth-input" placeholder="Your email address"
                  value={email} onChange={e => setEmail(e.target.value)} required />
              </div>
              <div className="auth-field">
                <label className="auth-label">Password</label>
                <input type="password" className="auth-input" placeholder="Min. 6 characters"
                  value={password} onChange={e => setPassword(e.target.value)} required />
              </div>
              <div className="auth-field">
                <label className="auth-label">Confirm Password</label>
                <input type="password" className="auth-input" placeholder="Repeat your password"
                  value={confirm} onChange={e => setConfirm(e.target.value)} required />
              </div>
              <button type="submit" className="auth-continue-btn">Continue</button>
            </form>

            <div className="auth-divider">
              <span className="auth-divider-line"></span>
              <span className="auth-divider-text">OR</span>
              <span className="auth-divider-line"></span>
            </div>
            <div className="auth-social-btns">
              <button className="auth-social-btn">
                <span className="auth-social-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </span>
                <span>Sign up with Google</span>
              </button>
              <button className="auth-social-btn">
                <span className="auth-social-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.14-2.18 1.27-2.16 3.8.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                </span>
                <span>Sign up with Apple</span>
              </button>
            </div>
            <p className="auth-switch">
              Already have an account?{' '}
              <Link to="/signin" className="auth-switch-link">Sign In</Link>
            </p>
            <p className="auth-footnote">
              By creating an account you certify that you are over the age of 18 and agree to our{' '}
              <a href="#" className="auth-footnote-link">Privacy Policy</a> and{' '}
              <a href="#" className="auth-footnote-link">Cookie Policy</a>.
            </p>
          </div>
        </div>
      </div>
    )
  }

  /* ── Step 2: Account type ── */
  const types = [
    {
      id: 'personal', title: 'Personal', desc: 'Trade crypto as an individual.',
      icon: <svg width="44" height="44" viewBox="0 0 44 44" fill="none"><circle cx="22" cy="14" r="8" fill="#6b7eb5"/><path d="M6 38c0-8.837 7.163-16 16-16s16 7.163 16 16" stroke="#6b7eb5" strokeWidth="3" strokeLinecap="round"/><circle cx="19" cy="30" r="7" fill="#2d3a5c"/><path d="M15 30l3 3 6-6" stroke="#5b7fe8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    },
    {
      id: 'business', title: 'Business', desc: 'Manage teams and portfolios, accept crypto payments, access APIs, and more.',
      icon: <svg width="44" height="44" viewBox="0 0 44 44" fill="none"><circle cx="15" cy="14" r="7" fill="#6b7eb5" opacity="0.7"/><circle cx="25" cy="18" r="9" fill="#2d3a5c" stroke="#6b7eb5" strokeWidth="1.5"/><circle cx="25" cy="18" r="5" fill="#f3ba2f"/><path d="M6 36c0-6 4-10 9-11M34 36c0-6-4-10-9-11" stroke="#6b7eb5" strokeWidth="2" strokeLinecap="round"/></svg>,
    },
    {
      id: 'developer', title: 'Developer', desc: 'Build onchain using developer tooling.',
      icon: <svg width="44" height="44" viewBox="0 0 44 44" fill="none"><polygon points="22,6 38,16 38,28 22,38 6,28 6,16" fill="#3d5fe0" opacity="0.3"/><polygon points="22,10 34,17 34,27 22,34 10,27 10,17" fill="#4d6ff0" opacity="0.5"/><polygon points="22,14 30,19 30,25 22,30 14,25 14,19" fill="#6b8fff"/><polygon points="22,18 26,21 26,23 22,26 18,23 18,21" fill="#fff" opacity="0.8"/></svg>,
    },
  ]

  return (
    <div className="auth-page">
      <div className="auth-topbar">
        <Link to="/" className="auth-logo">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="#fff"/>
            <rect x="9.5" y="11.5" width="13" height="9" rx="3" fill="#0a0a0e"/>
          </svg>
        </Link>
        <button className="auth-close" onClick={() => setStep(1)}>
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M19 12H5M12 5l-7 7 7 7"/>
          </svg>
        </button>
      </div>
      <div className="auth-body">
        <div className="auth-card account-type-card">
          <h1 className="auth-title">What kind of account are you creating?</h1>
          {error && <div className="auth-error">{error}</div>}
          <div className="account-type-list">
            {types.map(t => (
              <button
                key={t.id}
                className={`account-type-option ${loading ? 'disabled' : ''}`}
                onClick={() => handleRegister(t.id)}
                disabled={loading}
              >
                <div className="account-type-icon">{t.icon}</div>
                <div className="account-type-text">
                  <span className="account-type-title">{t.title}</span>
                  <span className="account-type-desc">{t.desc}</span>
                </div>
                <div className="account-type-arrow">
                  {loading
                    ? <span className="btn-spinner small"></span>
                    : <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>
                  }
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
