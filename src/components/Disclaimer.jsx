import './Disclaimer.css'

export default function Disclaimer() {
  return (
    <div className="disclaimer">
      <div className="disclaimer-container">
        <p>
          © 2024 Coinbase. This is a replicated UI for coursework practice.
          Coinbase is not responsible for content on external websites. Risk
          disclosure: Crypto assets are high risk. Only invest what you can afford to lose.
          Past performance does not guarantee future returns. Please consider the relevant
          risks and legal documents before using Coinbase's services.
        </p>
        <div className="disclaimer-links">
          <a href="#">Privacy</a>
          <a href="#">Terms &amp; Conditions</a>
        </div>
      </div>
    </div>
  )
}
