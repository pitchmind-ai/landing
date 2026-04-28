function IconEye() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function IconTrending() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  )
}

function IconNetwork() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="2" />
      <circle cx="4" cy="6" r="2" /><circle cx="20" cy="6" r="2" />
      <circle cx="4" cy="18" r="2" /><circle cx="20" cy="18" r="2" />
      <line x1="6" y1="6" x2="10" y2="11" /><line x1="18" y1="6" x2="14" y2="11" />
      <line x1="6" y1="18" x2="10" y2="13" /><line x1="18" y1="18" x2="14" y2="13" />
    </svg>
  )
}

const FEATURES = [
  {
    icon: <IconEye />,
    title: 'Context, not just stats',
    desc: 'PitchMind understands when and against whom. Big-game performance, home/away splits, opponent quality tiers, pressing systems — the layer of intelligence that raw numbers never show.',
    example: '"How does he perform away from home, against top-half sides, in must-win matches?"',
  },
  {
    icon: <IconTrending />,
    title: 'Memory across seasons',
    desc: "Not a snapshot. A longitudinal model of every player — development curves, trajectory patterns, market value trends, and contract timelines — synthesised across multiple seasons and competitions.",
    example: '"Find midfielders whose progressive passing has improved three consecutive seasons and whose contract expires this summer."',
  },
  {
    icon: <IconNetwork />,
    title: 'Discovery without borders',
    desc: "Multi-agent AI surfaces players you'd never search for — from leagues you'd never check. Vector similarity matching finds profiles that match your target, wherever they play.",
    example: '"Who else looks like Pedri at 19? Show me profiles from lower-profile leagues."',
  },
]

export default function Features() {
  return (
    <section className="features">
      <div className="section-header">
        <div className="section-eyebrow">AI-native intelligence</div>
        <div className="section-title">
          Not a filter tool with AI on top.<br />Intelligence from the ground up.
        </div>
        <p className="section-sub">
          Building a reliable understanding of a player requires years of context — multiple seasons, competitions, tactical environments, and data sources. That's too much for a human analyst alone. PitchMind is built to hold all of it.
        </p>
      </div>

      <div className="features-grid">
        {FEATURES.map(f => (
          <div key={f.title} className="feature-card">
            <div className="feature-icon">{f.icon}</div>
            <div className="feature-title">{f.title}</div>
            <p className="feature-desc">{f.desc}</p>
            <div className="feature-example">
              <div className="feature-example-dot" />
              {f.example}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
