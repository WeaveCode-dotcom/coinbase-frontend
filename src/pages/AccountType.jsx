import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Auth.css'

const accountTypes = [
  {
    id: 'personal',
    title: 'Personal',
    desc: 'Trade crypto as an individual.',
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <circle cx="22" cy="14" r="8" fill="#6b7eb5"/>
        <path d="M6 38c0-8.837 7.163-16 16-16s16 7.163 16 16" stroke="#6b7eb5" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="19" cy="30" r="7" fill="#2d3a5c"/>
        <path d="M15 30l3 3 6-6" stroke="#5b7fe8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'business',
    title: 'Business',
    desc: 'Manage teams and portfolios, accept crypto payments, access APIs, and more',
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <circle cx="15" cy="14" r="7" fill="#6b7eb5" opacity="0.7"/>
        <circle cx="25" cy="18" r="9" fill="#2d3a5c" stroke="#6b7eb5" strokeWidth="1.5"/>
        <circle cx="25" cy="18" r="5" fill="#f3ba2f"/>
        <path d="M6 36c0-6 4-10 9-11M34 36c0-6-4-10-9-11" stroke="#6b7eb5" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 'developer',
    title: 'Developer',
    desc: 'Build onchain using developer tooling.',
    icon: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <polygon points="22,6 38,16 38,28 22,38 6,28 6,16" fill="#3d5fe0" opacity="0.3"/>
        <polygon points="22,10 34,17 34,27 22,34 10,27 10,17" fill="#4d6ff0" opacity="0.5"/>
        <polygon points="22,14 30,19 30,25 22,30 14,25 14,19" fill="#6b8fff"/>
        <polygon points="22,18 26,21 26,23 22,26 18,23 18,21" fill="#fff" opacity="0.8"/>
      </svg>
    ),
  },
]

export default function AccountType() {
  const [selected, setSelected] = useState(null)
  const navigate = useNavigate()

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
        <div className="auth-card account-type-card">
          <h1 className="auth-title">What kind of account are you creating?</h1>

          <div className="account-type-list">
            {accountTypes.map(type => (
              <button
                key={type.id}
                className={`account-type-option ${selected === type.id ? 'selected' : ''}`}
                onClick={() => setSelected(type.id)}
              >
                <div className="account-type-icon">{type.icon}</div>
                <div className="account-type-text">
                  <span className="account-type-title">{type.title}</span>
                  <span className="account-type-desc">{type.desc}</span>
                </div>
                <div className="account-type-arrow">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="m9 18 6-6-6-6"/>
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
