import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './Auth.css'

export default function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : '?'

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : '—'

  return (
    <div className="auth-page" style={{ background: '#0a0a0e' }}>
      <Navbar />
      <div className="auth-body">
        <div className="auth-card" style={{ maxWidth: 420 }}>
          <div className="profile-avatar">{initials}</div>
          <p className="profile-name">{user?.name}</p>
          <p className="profile-email">{user?.email}</p>
          <div className="profile-badge">
            {user?.accountType ?? 'personal'} account
          </div>

          <div className="profile-info-list">
            <div className="profile-info-row">
              <span className="profile-info-label">Email</span>
              <span className="profile-info-value">{user?.email}</span>
            </div>
            <div className="profile-info-row">
              <span className="profile-info-label">Account type</span>
              <span className="profile-info-value" style={{ textTransform: 'capitalize' }}>
                {user?.accountType ?? 'personal'}
              </span>
            </div>
            <div className="profile-info-row">
              <span className="profile-info-label">Member since</span>
              <span className="profile-info-value">{memberSince}</span>
            </div>
          </div>

          <div className="profile-actions">
            <button
              className="profile-action-btn"
              onClick={() => navigate('/add-crypto')}
            >
              + Add Cryptocurrency
            </button>
            <button
              className="profile-action-btn"
              onClick={() => navigate('/cryptocurrencies')}
            >
              Browse Cryptocurrencies
            </button>
            <button className="profile-logout-btn" onClick={handleLogout}>
              Sign Out
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
