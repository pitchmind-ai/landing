import Logo from './Logo'

const STEPS = [
  { label: 'Searched 5,847 players', state: 'done' },
  { label: 'Applied context filters', state: 'done' },
  { label: 'Retrieved trajectories', state: 'done' },
  { label: 'Generating analysis', state: 'active' },
] as const

export default function Demo() {
  return (
    <section className="demo" id="demo">
      <div className="section-header" style={{ marginBottom: '3rem' }}>
        <div className="section-eyebrow">See it in action</div>
        <div className="section-title">One question.<br />Everything you need to know.</div>
      </div>

      <div className="demo-wrap">
        <div className="demo-shell">
          <div className="demo-chrome">
            <div className="demo-dot" />
            <div className="demo-dot" />
            <div className="demo-dot" />
          </div>
          <div className="demo-body">

            <div className="demo-steps">
              {STEPS.map(s => (
                <div key={s.label} className={`demo-step ${s.state}`}>
                  <div className="demo-step-dot" />
                  {s.label}
                </div>
              ))}
            </div>

            <div className="demo-msg-user">
              Find me a left-footed deep-lying playmaker under 24 in the top 5 leagues — good under pressure, improving trajectory, contract expiring within 18 months.
            </div>

            <div className="demo-msg-ai">
              <div style={{ flexShrink: 0, marginTop: 2 }}>
                <Logo size={22} />
              </div>
              <div className="demo-ai-bubble">
                <div className="demo-ai-label">PitchMind AI</div>
                <div className="demo-ai-text">
                  Three profiles stand out.{' '}
                  <span className="demo-ai-hl">Pedri</span> (Barcelona, 21) leads —{' '}
                  <span className="demo-ai-stat">94.1% pass accuracy</span>, rated in the{' '}
                  <span className="demo-ai-stat">top 3%</span> of La Liga midfielders for progressive passing.
                  His contract expires June 2026. Crucially, his rating under pressure is{' '}
                  <span className="demo-ai-stat">+0.4 above his season average</span> — he gets better in tight games, not worse.
                  <br /><br />
                  <span className="demo-ai-hl">Camavinga</span> shows the strongest upward trajectory: rating has improved{' '}
                  <span className="demo-ai-stat">+0.6 across 3 consecutive seasons</span>. His away form is exceptional —{' '}
                  <span className="demo-ai-stat">7.9 avg vs 7.2 at home</span>, a pattern that suggests genuine adaptability rather than crowd dependency.
                  <span className="demo-cursor" />
                </div>

                <div className="demo-context-callout">
                  <div className="demo-context-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </div>
                  <div>
                    <div className="demo-context-label">Context</div>
                    <div className="demo-context-text">
                      Camavinga performs <strong>+0.7 pts higher</strong> in away matches vs top-half sides — one of the strongest away-form profiles in the dataset.
                    </div>
                  </div>
                </div>

                <div className="demo-chips">
                  <div className="demo-chip"><span className="demo-chip-pos">CM</span> Pedri</div>
                  <div className="demo-chip"><span className="demo-chip-pos">CM</span> Camavinga</div>
                  <div className="demo-chip"><span className="demo-chip-pos">DM</span> Frattesi</div>
                </div>
              </div>
            </div>

            <div className="demo-input">
              <span className="demo-input-placeholder">Compare Pedri and Camavinga in detail...</span>
              <div className="demo-input-send">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="2.5">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
