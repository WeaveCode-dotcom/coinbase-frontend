import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './Cryptocurrencies.css'

/* ── Sparkline paths (keyed by symbol) ───────────────── */
const sparks = {
  BTC:  'M0,18 C8,16 16,20 24,15 C32,10 40,14 48,10 C56,6 64,8 72,5',
  ETH:  'M0,16 C8,18 16,14 24,16 C32,18 40,12 48,14 C56,10 64,12 72,8',
  USDT: 'M0,15 C18,15 36,15 54,15 C60,15 66,15 72,15',
  XRP:  'M0,20 C8,12 16,22 24,14 C32,8 40,18 48,10 C56,16 64,8 72,12',
  BNB:  'M0,10 C10,12 20,16 30,18 C40,20 50,16 60,18 C65,19 68,20 72,22',
  USDC: 'M0,15 C18,15 36,15 54,15 C62,15 66,14 72,15',
  SOL:  'M0,12 C10,14 20,18 30,16 C40,18 50,20 60,18 C66,19 70,20 72,22',
  TRX:  'M0,22 C10,20 20,16 30,14 C40,10 50,8 60,6 C66,4 70,5 72,4',
  DOGE: 'M0,12 C8,14 16,12 24,16 C32,18 40,16 48,20 C56,18 64,20 72,22',
  HYPE: 'M0,22 C10,18 20,14 30,10 C40,6 50,8 60,4 C66,2 70,3 72,2',
}
const coinColors = {
  BTC:'#f7931a', ETH:'#627eea', USDT:'#26a17b', XRP:'#346aa9',
  BNB:'#f3ba2f', USDC:'#2775ca', SOL:'#9945ff', TRX:'#e50915',
  DOGE:'#c3a634', HYPE:'#05b169', ADA:'#0033ad', AVAX:'#e84142',
  LINK:'#2a5ada', DOT:'#e6007a', UNI:'#ff007a', SUI:'#4da2ff',
  VIRTUAL:'#9945ff',
}

/* ── Market stat cards (static display data) ─────────── */
const statCards = [
  {
    label: 'Total market cap', value: 'GHS 28.42T', change: '↑0.25%', pos: true,
    path: 'M0,30 C10,28 20,24 30,22 C40,18 50,20 60,16 C70,12 80,14 90,10 C95,8 98,9 100,8',
    color: '#05b169',
  },
  {
    label: 'Trade volume', value: 'GHS 2.00T', change: '↓25.41%', pos: false,
    path: 'M0,8 C10,10 20,14 30,18 C40,22 50,20 60,24 C70,26 80,24 90,28 C95,30 98,30 100,32',
    color: '#f6465d',
  },
  {
    label: 'Buy-sell ratio', value: 'GHS 0.79', change: '↑0.46%', pos: true,
    path: 'M0,24 C12,22 24,26 36,20 C48,14 60,18 72,14 C84,10 92,12 100,8',
    color: '#05b169',
  },
  {
    label: 'BTC dominance', value: '61.99%', change: '↓0.11%', pos: false,
    path: 'M0,16 C5,20 10,14 15,18 C20,22 25,16 30,20 C35,24 40,18 45,20 C50,22 55,16 60,18 C65,20 70,14 75,18 C80,22 85,16 90,20 C95,22 98,20 100,24',
    color: '#f6465d',
  },
]

/* ── Helpers ─────────────────────────────────────────── */
function fmtGHS(n) {
  if (!n && n !== 0) return '—'
  if (n >= 1e12) return `GHS ${(n / 1e12).toFixed(2)}T`
  if (n >= 1e9)  return `GHS ${(n / 1e9).toFixed(1)}B`
  if (n >= 1e6)  return `GHS ${(n / 1e6).toFixed(1)}M`
  return `GHS ${Number(n).toLocaleString('en-GH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

function fmtChange(c) {
  if (c == null) return '0.00%'
  const sign = c >= 0 ? '+' : ''
  return `${sign}${Number(c).toFixed(2)}%`
}

function coinColor(symbol) {
  return coinColors[symbol] || '#1652f0'
}

/* ── Sparkline component ─────────────────────────────── */
function Spark({ symbol, pos }) {
  const d   = sparks[symbol] || (pos
    ? 'M0,20 C15,18 30,14 45,10 C55,7 65,8 72,5'
    : 'M0,5 C15,8 30,12 45,16 C55,19 65,18 72,22')
  const col = pos ? (coinColors[symbol] || '#05b169') : '#f6465d'
  return (
    <svg viewBox="0 0 72 28" width="72" height="28" className="spark-svg">
      <path d={d} fill="none" stroke={col} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  )
}

/* ── Main component ──────────────────────────────────── */
export default function Cryptocurrencies() {
  const [cryptos,    setCryptos]    = useState([])
  const [topMovers,  setTopMovers]  = useState([])
  const [newCoins,   setNewCoins]   = useState([])
  const [loadingData, setLoadingData] = useState(true)
  const [apiError,   setApiError]   = useState('')
  const [search,     setSearch]     = useState('')
  const [favorites,  setFavorites]  = useState(new Set())
  const navigate = useNavigate()

  useEffect(() => {
    const fetchAll = async () => {
      setLoadingData(true)
      try {
        const [allRes, gainersRes, newRes] = await Promise.all([
          api.get('/crypto'),
          api.get('/crypto/gainers'),
          api.get('/crypto/new'),
        ])
        setCryptos(allRes.data.data.cryptos ?? [])
        setTopMovers(gainersRes.data.data.cryptos?.slice(0, 4) ?? [])
        setNewCoins(newRes.data.data.cryptos?.slice(0, 4) ?? [])
      } catch {
        setApiError('Could not load market data. Check that the backend is running.')
      } finally {
        setLoadingData(false)
      }
    }
    fetchAll()
  }, [])

  const toggleFav = (symbol) => {
    setFavorites(prev => {
      const next = new Set(prev)
      next.has(symbol) ? next.delete(symbol) : next.add(symbol)
      return next
    })
  }

  const filtered = cryptos.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.symbol.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="cp-page">
      <Navbar />

      <div className="cp-layout">
        {/* ── MAIN ── */}
        <main className="cp-main">

          {/* Header */}
          <div className="cp-header">
            <div className="cp-header-left">
              <h1 className="cp-title">Explore crypto</h1>
              <p className="cp-subtitle">
                Coinbase 50 Index is up <span className="cp-idx-pos">↑0.19% (24hrs)</span>
                <button className="cp-info-btn" aria-label="info">ℹ</button>
              </p>
            </div>
            <div className="cp-search-wrap">
              <svg className="cp-search-icon" width="16" height="16" fill="none" stroke="#8a919e" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                className="cp-search"
                placeholder="Search for an asset"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          {apiError && (
            <div style={{ background:'rgba(246,70,93,0.1)', border:'1px solid rgba(246,70,93,0.3)', color:'#f6465d', borderRadius:10, padding:'12px 16px', marginBottom:20, fontSize:13.5 }}>
              {apiError}
            </div>
          )}

          {/* Market Stats */}
          <section className="cp-section">
            <h2 className="cp-section-title">Market stats</h2>
            <p className="cp-section-desc">
              The overall crypto market is growing this week. As of today, the total crypto market capitalization is 28.42 trillion, representing a 0.81% increase from last week.{' '}
              <a href="#" className="cp-link">Read more</a>
            </p>
            <div className="cp-stats-grid">
              {statCards.map(s => (
                <div key={s.label} className="cp-stat-card">
                  <div className="cp-stat-info">
                    <span className="cp-stat-label">{s.label}</span>
                    <span className="cp-stat-value">{s.value}</span>
                    <span className={`cp-stat-change ${s.pos ? 'pos' : 'neg'}`}>{s.change}</span>
                  </div>
                  <div className="cp-stat-chart">
                    <svg viewBox="0 0 100 40" preserveAspectRatio="none" width="100%" height="48">
                      <path d={s.path} fill="none" stroke={s.color} strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Price Table */}
          <section className="cp-section">
            <h2 className="cp-section-title">Crypto market prices</h2>

            <div className="cp-filters">
              <button className="cp-filter-btn">
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10"/>
                </svg>
                All assets <span className="cp-caret">▾</span>
              </button>
              <button className="cp-filter-btn">1D <span className="cp-caret">▾</span></button>
              <button className="cp-filter-btn">GHS <span className="cp-caret">▾</span></button>
              <button className="cp-filter-btn">{cryptos.length} rows <span className="cp-caret">▾</span></button>
            </div>

            <div className="cp-table-wrap">
              {loadingData ? (
                <div style={{ textAlign:'center', padding:'40px', color:'rgba(255,255,255,0.4)', fontSize:14 }}>
                  Loading market data…
                </div>
              ) : (
                <table className="cp-table">
                  <thead>
                    <tr>
                      <th></th>
                      <th>Asset <span className="th-sort">⇅</span></th>
                      <th>Market price <span className="th-sort">⇅</span></th>
                      <th>Chart</th>
                      <th className="th-blue">Change <span className="th-sort">⇅</span></th>
                      <th className="th-blue">Mkt cap <span className="th-sort">⇅</span></th>
                      <th>Volume <span className="th-sort">⇅</span></th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(c => {
                      const pos = (c.change24h ?? 0) >= 0
                      return (
                        <tr key={c.symbol} className="cp-row">
                          <td>
                            <button
                              className={`cp-star ${favorites.has(c.symbol) ? 'starred' : ''}`}
                              onClick={() => toggleFav(c.symbol)}
                              aria-label="Favorite"
                            >★</button>
                          </td>
                          <td>
                            <div className="cp-asset">
                              <div className="cp-coin-icon" style={{ background: coinColor(c.symbol) }}>
                                {c.image
                                  ? <img src={c.image} alt={c.symbol} style={{ width:22, height:22, borderRadius:'50%', objectFit:'cover' }} />
                                  : c.symbol[0]}
                              </div>
                              <div className="cp-asset-names">
                                <span className="cp-asset-name">{c.name}</span>
                                <span className="cp-asset-ticker">
                                  {c.symbol}
                                  {c.symbol === 'USDC' && <span className="cp-earn"> · Earns 3.35% APY</span>}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="cp-price">{fmtGHS(c.price)}</td>
                          <td><Spark symbol={c.symbol} pos={pos} /></td>
                          <td className={`cp-change ${pos ? 'pos' : 'neg'}`}>{fmtChange(c.change24h)}</td>
                          <td className="cp-mktcap">{fmtGHS(c.marketCap)}</td>
                          <td className="cp-volume">{fmtGHS(c.volume)}</td>
                          <td>
                            <button className="cp-trade-btn" onClick={() => navigate('/signup')}>
                              Trade
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </section>

          {/* CTA Banner */}
          <div className="cp-cta-banner">
            <div className="cp-cta-text">
              <h3 className="cp-cta-title">Create a Coinbase account to trade crypto. It's quick, easy, and secure.</h3>
              <button className="cp-cta-btn" onClick={() => navigate('/signup')}>
                Start Trading <span>→</span>
              </button>
            </div>
            <div className="cp-cta-art">
              <svg viewBox="0 0 160 110" width="160" height="110">
                <rect x="20" y="60" width="20" height="40" rx="3" fill="rgba(255,255,255,0.15)"/>
                <rect x="48" y="40" width="20" height="60" rx="3" fill="rgba(255,255,255,0.25)"/>
                <rect x="76" y="20" width="20" height="80" rx="3" fill="#fff" opacity="0.9"/>
                <rect x="104" y="50" width="20" height="50" rx="3" fill="rgba(255,255,255,0.2)"/>
                <path d="M60,15 L110,15 L110,5 L130,20 L110,35 L110,25 L60,25 Z" fill="#f7931a" opacity="0.8"/>
                <circle cx="135" cy="70" r="18" fill="#f3ba2f"/>
                <text x="135" y="75" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#1a1a2e">₿</text>
              </svg>
            </div>
          </div>

        </main>

        {/* ── SIDEBAR ── */}
        <aside className="cp-sidebar">

          {/* Get Started */}
          <div className="cp-sidebar-card cp-get-started">
            <div className="cp-gs-text">
              <span className="cp-gs-heading">Get started</span>
              <span className="cp-gs-sub">Create your account today</span>
              <button className="cp-gs-btn" onClick={() => navigate('/signup')}>Sign up</button>
            </div>
            <div className="cp-gs-art">
              <svg viewBox="0 0 70 70" width="70" height="70">
                <circle cx="35" cy="35" r="35" fill="rgba(255,255,255,0.1)"/>
                <circle cx="35" cy="35" r="22" fill="#f3ba2f"/>
                <text x="35" y="42" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#1a1a2e">₿</text>
                <path d="M52,20 L60,12" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="62" cy="10" r="5" fill="#fff"/>
                <path d="M60,8 L64,12 M64,8 L60,12" stroke="#1652f0" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
          </div>

          {/* Top Movers */}
          <div className="cp-sidebar-card">
            <div className="cp-card-header">
              <div>
                <h3 className="cp-card-title">Top movers</h3>
                <p className="cp-card-sub">24hr change</p>
              </div>
              <div className="cp-card-nav">
                <button className="cp-nav-btn">←</button>
                <button className="cp-nav-btn">→</button>
              </div>
            </div>
            <div className="cp-movers-grid">
              {loadingData
                ? <span style={{ color:'rgba(255,255,255,0.3)', fontSize:13 }}>Loading…</span>
                : topMovers.map(m => (
                    <div key={m.symbol} className="cp-mover-card">
                      <div className="cp-mover-icon" style={{ background: coinColor(m.symbol) }}>
                        {m.symbol[0]}
                      </div>
                      <span className="cp-mover-ticker">{m.symbol}</span>
                      <span className={`cp-mover-change ${(m.change24h ?? 0) >= 0 ? 'pos' : 'neg'}`}>
                        {fmtChange(m.change24h)}
                      </span>
                      <span className="cp-mover-price">{fmtGHS(m.price)}</span>
                    </div>
                  ))
              }
            </div>
          </div>

          {/* New on Coinbase */}
          <div className="cp-sidebar-card">
            <div className="cp-card-header">
              <h3 className="cp-card-title">New on Coinbase</h3>
              <div className="cp-card-nav">
                <button className="cp-nav-btn">←</button>
                <button className="cp-nav-btn">→</button>
              </div>
            </div>
            <div className="cp-new-grid">
              {loadingData
                ? <span style={{ color:'rgba(255,255,255,0.3)', fontSize:13 }}>Loading…</span>
                : newCoins.map(n => (
                    <div key={n.symbol} className="cp-new-card">
                      <div className="cp-new-icon" style={{ background: coinColor(n.symbol) }}>
                        {n.symbol[0]}
                      </div>
                      <span className="cp-new-name">{n.name}</span>
                      <span className="cp-new-added">
                        Added {new Date(n.addedAt).toLocaleDateString('en-US', { month:'short', day:'numeric' })}
                      </span>
                    </div>
                  ))
              }
            </div>
          </div>

        </aside>
      </div>

      <Footer />
    </div>
  )
}
