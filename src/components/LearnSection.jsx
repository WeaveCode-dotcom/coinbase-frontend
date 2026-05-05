import './LearnSection.css'

const articles = [
  {
    id: 1,
    title: 'USDC: The digital dollar for the global crypto economy',
    bg: '#0a3d62',
    icon: '$',
    iconBg: '#1652f0',
  },
  {
    id: 2,
    title: 'Can crypto really replace your bank account?',
    bg: '#1a1a2e',
    icon: '🏦',
    iconBg: '#2d3561',
  },
  {
    id: 3,
    title: 'When is the best time to invest in crypto?',
    bg: '#0f3460',
    icon: '📈',
    iconBg: '#16213e',
  },
]

export default function LearnSection() {
  return (
    <section className="learn-section">
      <div className="learn-container">
        <div className="learn-header">
          <div className="learn-header-left">
            <h2 className="learn-title">New to crypto?<br/>Learn some crypto basics</h2>
          </div>
          <a href="#" className="learn-read-btn">Read More</a>
        </div>
        <div className="learn-cards">
          {articles.map(a => (
            <a href="#" key={a.id} className="learn-card">
              <div className="learn-card-thumb" style={{ background: a.bg }}>
                <div className="learn-card-icon" style={{ background: a.iconBg }}>
                  <span>{a.icon}</span>
                </div>
                <div className="learn-card-shimmer"></div>
              </div>
              <div className="learn-card-body">
                <p className="learn-card-title">{a.title}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
