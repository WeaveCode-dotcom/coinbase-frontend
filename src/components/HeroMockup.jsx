import './HeroMockup.css'

const portfolio = [
  { label: 'Crypto', value: '$14,106.12', color: '#1652f0' },
  { label: 'Stocks', value: '$6,333.88', color: '#05b169' },
  { label: 'Derivatives', value: '+$148.84', color: '#f7931a' },
  { label: 'Predictions', value: '+$42.08', color: '#9b59b6' },
  { label: 'Cash', value: '$9,104.22', color: '#8a919e' },
]

export default function HeroMockup() {
  return (
    <div className="hmock-wrap">
      <div className="hmock-card">
        <div className="hmock-topbar">
          <div className="hmock-search">
            <svg width="12" height="12" fill="none" stroke="#8a919e" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <span>Search</span>
          </div>
          <div className="hmock-tabs">
            <span className="hmock-tab active">Portfolio</span>
            <span className="hmock-tab">Trade</span>
            <span className="hmock-tab">Assets</span>
          </div>
          <div className="hmock-icons">
            <div className="hmock-icon-dot"></div>
            <div className="hmock-icon-dot"></div>
          </div>
        </div>

        <div className="hmock-body">
          <div className="hmock-balance">$33,683.80</div>
          <div className="hmock-change">+$10.34 (1.59%)</div>

          <div className="hmock-chart">
            <svg viewBox="0 0 320 90" className="hmock-svg" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#05b169" stopOpacity="0.25"/>
                  <stop offset="100%" stopColor="#05b169" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path
                d="M0,72 C20,68 35,60 55,50 C75,40 90,55 110,45 C130,35 145,28 165,20 C185,12 200,18 220,15 C240,12 260,8 280,5 C295,3 308,6 320,4"
                fill="none"
                stroke="#05b169"
                strokeWidth="2.5"
              />
              <path
                d="M0,72 C20,68 35,60 55,50 C75,40 90,55 110,45 C130,35 145,28 165,20 C185,12 200,18 220,15 C240,12 260,8 280,5 C295,3 308,6 320,4 L320,90 L0,90 Z"
                fill="url(#chartGrad)"
              />
            </svg>
          </div>

          <div className="hmock-portfolio">
            {portfolio.map(item => (
              <div key={item.label} className="hmock-row">
                <div className="hmock-row-left">
                  <div className="hmock-dot" style={{ background: item.color }}></div>
                  <span className="hmock-label">{item.label}</span>
                </div>
                <span className="hmock-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
