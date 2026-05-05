import './StockPerps.css'

const tickers = ['TSLA', 'GOOG', 'MSFT', 'AMZN', 'NVDA', 'META', 'AAPL', 'TSLA', 'GOOG', 'NVDA']
const highlighted = ['MSFT', 'AMZN', 'NVDA']

export default function StockPerps() {
  return (
    <section className="perps-section">
      <div className="perps-container">
        <div className="perps-left">
          <div className="ticker-grid">
            {tickers.map((t, i) => (
              <div
                key={i}
                className={`ticker-item ${highlighted.includes(t) ? 'ticker-glow' : ''}`}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
        <div className="perps-right">
          <h2 className="perps-title">Trade stock and metal perps, get paid</h2>
          <p className="perps-desc">
            Trade stock, gold, and silver perpetuals with up to 20x leverage. Grab your
            share of a $500K reward pool by trading at least $1M before 11 Aug (23:59 UTC).
          </p>
          <a href="#" className="perps-btn">Learn more</a>
          <p className="perps-fine">
            This promotion is subject to eligibility requirements and applicable law. It is offered by Coinbase Financial Markets, Inc., a CFTC-registered entity regulated in the
            United States as a futures commission merchant, and does not apply to the Coinbase.com exchange. Trading perpetual futures contracts involves a significant degree of risk.
          </p>
        </div>
      </div>
    </section>
  )
}
