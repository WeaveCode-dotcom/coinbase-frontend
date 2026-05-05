import './ZeroFees.css'

export default function ZeroFees() {
  return (
    <section className="fees-section">
      <div className="fees-container">
        <div className="fees-content">
          <span className="fees-label">COINBASE ONE</span>
          <h2 className="fees-title">Zero trading fees, more rewards.</h2>
          <p className="fees-desc">
            Coinbase One members enjoy zero trading fees, boosted staking rewards,
            priority support and safety nets. Upgrade your trading fees starting from $29.99/month.
          </p>
          <a href="#" className="fees-btn">Claim free trial</a>
        </div>
        <div className="fees-phone-wrap">
          <div className="fees-phone">
            <div className="fees-phone-screen">
              <div className="fees-check-circle">
                <svg width="36" height="36" fill="none" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="18" fill="#1652f0"/>
                  <path d="M10 18l6 6 10-12" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="fees-trade-title">Trade accepted!</div>
              <div className="fees-trade-detail">
                <div className="fees-trade-row">
                  <span>You sold</span>
                  <span>0.0142 BTC</span>
                </div>
                <div className="fees-trade-row">
                  <span>For</span>
                  <span>$956.42</span>
                </div>
                <div className="fees-trade-row fees-highlight">
                  <span>Fee saved</span>
                  <span className="fee-save-val">$0.00</span>
                </div>
              </div>
              <div className="fees-badge">Coinbase One</div>
              <a href="#" className="fees-done-btn">Done</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
