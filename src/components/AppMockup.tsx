import Logo from './Logo'

export default function AppMockup() {
  return (
    <div className="mockup-wrap">
      <div className="mockup-glow" />
      <div className="mockup-shell">
        <div className="mockup-chrome">
          <div className="mockup-dot" />
          <div className="mockup-dot" />
          <div className="mockup-dot" />
        </div>
        <div className="mockup-body">

          {/* Sidebar */}
          <div className="mockup-sidebar">
            <div className="mockup-logo-area">
              <Logo size={20} />
              <span className="mockup-logo-text">
                PitchMind <span className="mockup-logo-text-accent">AI</span>
              </span>
            </div>
            <div className="mockup-nav-item active">
              <svg className="mockup-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              Home
            </div>
            <div className="mockup-nav-item">
              <svg className="mockup-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
              </svg>
              Players
            </div>
            <div className="mockup-nav-item">
              <svg className="mockup-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
              Compare
            </div>
            <div className="mockup-nav-item">
              <svg className="mockup-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
              </svg>
              Shortlists
            </div>
            <div className="mockup-divider" />
            <div className="mockup-section-label">Recent</div>
            <div className="mockup-chat-item active">Find a left-footed playmaker under 24</div>
            <div className="mockup-chat-item">Compare Pedri and Bellingham</div>
            <div className="mockup-chat-item">Young CBs aerial duel rate</div>
            <div className="mockup-chat-item">Arteta preferred formation</div>
          </div>

          {/* Main chat area */}
          <div className="mockup-main">
            <div className="mockup-chat-header">
              <div className="mockup-back-btn">
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                Back
              </div>
              <span className="mockup-chat-title">Find a left-footed playmaker under 24</span>
            </div>

            <div className="mockup-messages">
              <div className="mockup-msg-user">
                Find me a left-footed deep-lying playmaker under 24 in the top 5 leagues with 85%+ pass accuracy.
              </div>

              <div className="mockup-msg-ai">
                <div style={{ flexShrink: 0, marginTop: 2 }}>
                  <Logo size={18} />
                </div>
                <div className="mockup-ai-bubble">
                  <div className="mockup-ai-label">PitchMind AI</div>
                  <div className="mockup-ai-text">
                    Found <span className="mockup-ai-hl">3 standout profiles</span> across La Liga, Bundesliga, and Serie A.{' '}
                    <span className="mockup-ai-hl">Pedri</span> (Barcelona, 21) leads with{' '}
                    <span className="mockup-ai-stat">94.2% pass accuracy</span> and an{' '}
                    <span className="mockup-ai-stat">8.1 avg rating</span>.
                    His progressive passing ranks in the <span className="mockup-ai-stat">top 4%</span> of La Liga midfielders this season.
                  </div>
                  <div className="mockup-player-chips">
                    <span className="mockup-chip">Pedri</span>
                    <span className="mockup-chip">Camavinga</span>
                    <span className="mockup-chip">Frattesi</span>
                  </div>
                </div>
              </div>

              <div className="mockup-thinking">
                <Logo size={18} />
                <div className="mockup-thinking-dots">
                  <div className="mockup-thinking-dot" />
                  <div className="mockup-thinking-dot" />
                  <div className="mockup-thinking-dot" />
                </div>
              </div>
            </div>

            <div className="mockup-input-wrap">
              <div className="mockup-input-row">
                <span className="mockup-input-placeholder">Ask a follow-up...</span>
                <div className="mockup-input-send">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#09090B" strokeWidth="2.5">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
