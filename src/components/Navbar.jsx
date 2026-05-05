import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

export default function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <Link to="/" className="navbar-logo">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="14" fill="#1652f0"/>
              <rect x="8.5" y="10" width="11" height="8" rx="2.5" fill="white"/>
            </svg>
            <span>Coinbase</span>
          </Link>
          <ul className="navbar-links">
            <li>
              <Link
                to="/cryptocurrencies"
                className={pathname === '/cryptocurrencies' ? 'nav-active' : ''}
              >
                Cryptocurrencies
              </Link>
            </li>
            <li><a href="#">Individuals</a></li>
            <li><a href="#">Businesses</a></li>
            <li><a href="#">Institutions</a></li>
            <li><a href="#">Developers</a></li>
            <li><a href="#">Company</a></li>
          </ul>
        </div>
        <div className="navbar-right">
          <button className="icon-btn" aria-label="Search">
            <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
          <button className="icon-btn" aria-label="Language">
            <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10"/>
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
          </button>
          {user ? (
            <>
              <Link to="/profile" className="btn-signin navbar-username">
                {user.name?.split(' ')[0] ?? 'Profile'}
              </Link>
              <button className="btn-signup" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/signin" className="btn-signin">Sign In</Link>
              <Link to="/signup" className="btn-signup">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
