import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './Auth.css'

export default function AddCrypto() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '', symbol: '', price: '', image: '',
    change24h: '', marketCap: '', volume: '',
  })
  const [error, setError]     = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      const payload = {
        name:      form.name.trim(),
        symbol:    form.symbol.trim().toUpperCase(),
        price:     parseFloat(form.price),
        image:     form.image.trim(),
        change24h: parseFloat(form.change24h),
        ...(form.marketCap ? { marketCap: parseFloat(form.marketCap) } : {}),
        ...(form.volume    ? { volume:    parseFloat(form.volume) }    : {}),
      }
      await api.post('/crypto', payload)
      setSuccess(`${payload.name} (${payload.symbol}) added successfully!`)
      setForm({ name: '', symbol: '', price: '', image: '', change24h: '', marketCap: '', volume: '' })
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add cryptocurrency.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page" style={{ background: '#0a0a0e' }}>
      <Navbar />
      <div className="auth-body">
        <div className="auth-card" style={{ maxWidth: 420 }}>
          <h1 className="auth-title">Add Cryptocurrency</h1>
          <p className="auth-subtitle">List a new asset on the platform.</p>

          {error   && <div className="auth-error">{error}</div>}
          {success && (
            <div className="auth-error" style={{ background: 'rgba(5,177,105,0.12)', borderColor: 'rgba(5,177,105,0.35)', color: '#05b169' }}>
              {success}
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <label className="auth-label">Name <span style={{ color:'#f6465d' }}>*</span></label>
              <input className="auth-input" placeholder="e.g. Bitcoin" value={form.name}
                onChange={set('name')} required />
            </div>
            <div className="auth-field">
              <label className="auth-label">Symbol <span style={{ color:'#f6465d' }}>*</span></label>
              <input className="auth-input" placeholder="e.g. BTC" value={form.symbol}
                onChange={set('symbol')} required />
            </div>
            <div className="auth-field">
              <label className="auth-label">Price (GHS) <span style={{ color:'#f6465d' }}>*</span></label>
              <input type="number" step="any" min="0" className="auth-input"
                placeholder="e.g. 879031.94" value={form.price}
                onChange={set('price')} required />
            </div>
            <div className="auth-field">
              <label className="auth-label">Image URL</label>
              <input type="url" className="auth-input" placeholder="https://..." value={form.image}
                onChange={set('image')} />
            </div>
            <div className="auth-field">
              <label className="auth-label">24h Change (%) <span style={{ color:'#f6465d' }}>*</span></label>
              <input type="number" step="any" className="auth-input"
                placeholder="e.g. 2.5 or -1.3" value={form.change24h}
                onChange={set('change24h')} required />
            </div>
            <div className="auth-field">
              <label className="auth-label">Market Cap (GHS) <span style={{ color:'rgba(255,255,255,0.3)' }}>optional</span></label>
              <input type="number" step="any" min="0" className="auth-input"
                placeholder="e.g. 17600000000000" value={form.marketCap}
                onChange={set('marketCap')} />
            </div>
            <div className="auth-field">
              <label className="auth-label">Volume (GHS) <span style={{ color:'rgba(255,255,255,0.3)' }}>optional</span></label>
              <input type="number" step="any" min="0" className="auth-input"
                placeholder="e.g. 232000000000" value={form.volume}
                onChange={set('volume')} />
            </div>
            <button type="submit" className="auth-continue-btn" disabled={loading}>
              {loading ? <span className="btn-spinner"></span> : 'Add Cryptocurrency'}
            </button>
          </form>

          <button
            className="profile-action-btn"
            style={{ marginTop: 12 }}
            onClick={() => navigate('/profile')}
          >
            ← Back to Profile
          </button>
        </div>
      </div>
      <Footer />
    </div>
  )
}
