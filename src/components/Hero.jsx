import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import HeroMockup from './HeroMockup'
import './Hero.css'

export default function Hero() {
  const [email, setEmail] = useState('')
  const navigate = useNavigate()

  const handleSignup = (e) => {
    e.preventDefault()
    navigate('/signup')
  }

  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-visual">
          <HeroMockup />
        </div>
        <div className="hero-content">
          <h1 className="hero-title">The future of finance is here.</h1>
          <p className="hero-subtitle">Trade crypto and more on a platform you can trust.</p>
          <form className="hero-form" onSubmit={handleSignup}>
            <input
              type="email"
              className="hero-email"
              placeholder="satoshi@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <button type="submit" className="hero-signup-btn">Sign up</button>
          </form>
        </div>
      </div>
    </section>
  )
}
