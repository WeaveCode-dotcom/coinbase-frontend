import { useState } from 'react'
import './ExploreAssets.css'

const coins = {
  Tradable: [
    { name: 'Bitcoin', ticker: 'BTC', price: 'GHS 877,911.58', change: '+2.03%', pos: true, color: '#f7931a' },
    { name: 'Ethereum', ticker: 'ETH', price: 'GHS 25,822.78', change: '+1.97%', pos: true, color: '#627eea' },
    { name: 'Tether', ticker: 'USDT', price: 'GHS 11.20', change: '+0.00%', pos: true, color: '#26a17b' },
    { name: 'XRP', ticker: 'XRP', price: 'GHS 15.59', change: '+3.12%', pos: true, color: '#346aa9' },
    { name: 'BNB', ticker: 'BNB', price: 'GHS 6,914.99', change: '+1.44%', pos: true, color: '#f3ba2f' },
    { name: 'USDC', ticker: 'USDC', price: 'GHS 11.20', change: '+0.01%', pos: true, color: '#2775ca' },
  ],
  'Top gainers': [
    { name: 'Solana', ticker: 'SOL', price: 'GHS 2,044.12', change: '+8.31%', pos: true, color: '#9945ff' },
    { name: 'Cardano', ticker: 'ADA', price: 'GHS 9.82', change: '+6.74%', pos: true, color: '#0033ad' },
    { name: 'Avalanche', ticker: 'AVAX', price: 'GHS 422.50', change: '+5.55%', pos: true, color: '#e84142' },
    { name: 'Chainlink', ticker: 'LINK', price: 'GHS 188.44', change: '+4.92%', pos: true, color: '#2a5ada' },
    { name: 'Polkadot', ticker: 'DOT', price: 'GHS 93.18', change: '+4.11%', pos: true, color: '#e6007a' },
    { name: 'Uniswap', ticker: 'UNI', price: 'GHS 141.60', change: '+3.87%', pos: true, color: '#ff007a' },
  ],
  'New on Coinbase': [
    { name: 'Sui', ticker: 'SUI', price: 'GHS 54.22', change: '+11.20%', pos: true, color: '#6fbcf0' },
    { name: 'Sei', ticker: 'SEI', price: 'GHS 6.18', change: '+7.85%', pos: true, color: '#9d3ef5' },
    { name: 'Blur', ticker: 'BLUR', price: 'GHS 3.44', change: '-2.10%', pos: false, color: '#ff6b35' },
    { name: 'Pyth', ticker: 'PYTH', price: 'GHS 4.91', change: '+5.32%', pos: true, color: '#9945ff' },
    { name: 'Jupiter', ticker: 'JUP', price: 'GHS 13.74', change: '+9.01%', pos: true, color: '#19ae61' },
    { name: 'Tensor', ticker: 'TNSR', price: 'GHS 8.02', change: '-1.44%', pos: false, color: '#4ec9b0' },
  ],
}

const tabs = ['Tradable', 'Top gainers', 'New on Coinbase']

export default function ExploreAssets() {
  const [activeTab, setActiveTab] = useState('Tradable')

  return (
    <section className="explore-section">
      <div className="explore-container">
        <div className="explore-left">
          <h2 className="explore-title">Explore crypto like Bitcoin, Ethereum, and Dogecoin.</h2>
          <p className="explore-sub">Browse and buy top cryptocurrencies, discover new assets, and manage hundreds of crypto tokens.</p>
          <a href="#" className="explore-btn">See more assets</a>
        </div>
        <div className="explore-right">
          <div className="assets-card">
            <div className="assets-tabs">
              {tabs.map(tab => (
                <button
                  key={tab}
                  className={`assets-tab ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="assets-list">
              {coins[activeTab].map(coin => (
                <div key={coin.ticker} className="asset-row">
                  <div className="asset-icon" style={{ background: coin.color }}>
                    {coin.ticker[0]}
                  </div>
                  <div className="asset-info">
                    <span className="asset-name">{coin.name}</span>
                    <span className="asset-ticker">{coin.ticker}</span>
                  </div>
                  <div className="asset-price-col">
                    <span className="asset-price">{coin.price}</span>
                    <span className={`asset-change ${coin.pos ? 'pos' : 'neg'}`}>{coin.change}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
