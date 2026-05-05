import './AdvancedTools.css'

export default function AdvancedTools() {
  return (
    <section className="tools-section">
      <div className="tools-container">
        <div className="tools-chart-mockup">
          <div className="chart-header">
            <span className="chart-pair">BTC / USD</span>
            <div className="chart-tabs">
              {['1m','5m','1h','1D'].map(t => (
                <span key={t} className={`chart-time ${t==='1h' ? 'ct-active' : ''}`}>{t}</span>
              ))}
            </div>
          </div>
          <div className="chart-area">
            <svg viewBox="0 0 440 180" className="adv-chart-svg" preserveAspectRatio="none">
              <defs>
                <linearGradient id="advGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#05b169" stopOpacity="0.2"/>
                  <stop offset="100%" stopColor="#05b169" stopOpacity="0"/>
                </linearGradient>
              </defs>
              {/* Candles */}
              {[
                [30,100,80,120,70], [55,90,70,105,65], [80,75,55,88,52],
                [105,80,65,92,60], [130,60,40,72,36], [155,65,48,78,45],
                [180,55,35,68,32], [205,70,50,82,47], [230,62,42,74,38],
                [255,45,22,56,18], [280,50,28,62,25], [305,40,18,52,14],
                [330,48,26,60,22], [355,35,14,47,10], [380,42,22,54,18],
              ].map(([x, open, close, high, low], i) => (
                <g key={i}>
                  <line x1={x} y1={high} x2={x} y2={low} stroke={close < open ? '#05b169' : '#f6465d'} strokeWidth="1"/>
                  <rect
                    x={x-6}
                    y={Math.min(open, close)}
                    width={12}
                    height={Math.max(Math.abs(open-close), 2)}
                    fill={close < open ? '#05b169' : '#f6465d'}
                    rx="1"
                  />
                </g>
              ))}
              {/* Overlay line */}
              <path
                d="M30,95 C60,85 90,70 120,75 C150,80 180,52 210,58 C240,64 270,40 300,35 C330,30 360,22 390,18"
                fill="none"
                stroke="#1652f0"
                strokeWidth="1.5"
                strokeDasharray="4 2"
                opacity="0.6"
              />
            </svg>
          </div>
          <div className="chart-footer">
            <span className="chart-price">$67,234.80</span>
            <span className="chart-gain">+2.48% today</span>
          </div>
        </div>

        <div className="tools-content">
          <h2 className="tools-title">Powerful tools, designed for the advanced trader.</h2>
          <p className="tools-desc">
            Power the advanced tools with the safety and security of Coinbase.
            Deliver the ultimate trading experience for your users: sophisticated
            trading features, analytics and data, charts and deep liquidity.
          </p>
          <a href="#" className="tools-btn">Start trading</a>
        </div>
      </div>
    </section>
  )
}
