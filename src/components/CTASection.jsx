import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './CTASection.css'

const coins = [
  { label: 'A', bg: '#9945ff', top: '12%', left: '58%', size: 52 },
  { label: 'C', bg: '#1652f0', top: '8%', left: '72%', size: 42 },
  { label: '↗', bg: '#f5f6f8', top: '28%', left: '80%', size: 36, dark: true },
  { label: 'B', bg: '#f7931a', top: '48%', left: '76%', size: 56 },
  { label: 'D', bg: '#c3a634', top: '68%', left: '62%', size: 48 },
  { label: 'E', bg: '#627eea', top: '52%', left: '50%', size: 38 },
  { label: '✦', bg: '#26a17b', top: '30%', left: '65%', size: 32 },
]

export default function CTASection() {
  const [email, setEmail] = useState('')
  const navigate = useNavigate()

  const handleSignup = (e) => {
    e.preventDefault()
    navigate('/signup')
  }

  return (
    <section className="cta2-section">
      <div className="cta2-container">
        <div className="cta2-content">
          <h2 className="cta2-title">Take control of your money</h2>
          <p className="cta2-sub">Start your portfolio today and discover crypto.</p>
          <form className="cta2-form" onSubmit={handleSignup}>
            <input
              type="email"
              className="cta2-email"
              placeholder="satoshi@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <button type="submit" className="cta2-btn">Sign up</button>
          </form>
        </div>
        <div className="cta2-coins">
          {coins.map((c, i) => (
            <div
              key={i}
              className="cta2-coin"
              style={{
                top: c.top,
                left: c.left,
                width: c.size,
                height: c.size,
                background: c.bg,
                color: c.dark ? '#1a1a2e' : '#fff',
                fontSize: c.size * 0.38,
              }}
            >
              {c.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
