import './BaseApp.css'

export default function BaseApp() {
  return (
    <section className="base-section">
      <div className="base-container">
        <div className="base-phone-wrap">
          <div className="base-phone">
            <div className="base-phone-screen">
              <div className="base-map">
                <div className="base-map-bg">
                  <svg viewBox="0 0 200 160" className="map-svg">
                    <rect width="200" height="160" fill="#1a3a5c"/>
                    {/* Map grid lines */}
                    {[30,60,90,120,150].map(x => (
                      <line key={x} x1={x} y1="0" x2={x} y2="160" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
                    ))}
                    {[30,60,90,120].map(y => (
                      <line key={y} x1="0" y1={y} x2="200" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
                    ))}
                    {/* Map paths */}
                    <path d="M20,60 Q50,40 80,55 Q110,70 140,50 Q160,40 180,60" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2"/>
                    <path d="M10,100 Q40,85 70,95 Q100,105 130,90 Q160,75 190,90" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5"/>
                    {/* Location pins */}
                    {[[60,55],[100,80],[140,60],[80,110],[160,95]].map(([cx,cy],i) => (
                      <g key={i}>
                        <circle cx={cx} cy={cy} r="8" fill="#1652f0" opacity="0.7"/>
                        <circle cx={cx} cy={cy} r="3" fill="#fff"/>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
              <div className="base-app-bar">
                <div className="base-app-icon">B</div>
                <div className="base-app-info">
                  <span className="base-app-name">Base App</span>
                  <span className="base-app-sub">Earn crypto everywhere</span>
                </div>
                <svg width="16" height="16" fill="none" stroke="#1652f0" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="base-content">
          <span className="base-label">BASE APP</span>
          <h2 className="base-title">Countless ways to earn crypto with the Base App.</h2>
          <p className="base-desc">
            An everything app to trade, transfer, discover, and chat. In time,
            it will be able to do anything, for anyone, anywhere.
          </p>
          <a href="#" className="base-btn">Learn more</a>
        </div>
      </div>
    </section>
  )
}
