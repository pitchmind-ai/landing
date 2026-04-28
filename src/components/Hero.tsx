import AppMockup from './AppMockup'
import { MAILTO_HREF } from '../constants'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-glow" />

      <div className="hero-badge">
        <div className="hero-badge-dot" />
        AI-powered football scouting
      </div>

      <h1 className="hero-h1">
        See the game<br />
        <span className="hero-h1-accent">like AI does.</span>
      </h1>

      <p className="hero-sub">
        Ask anything about any player. Get scouting reports, comparisons, and talent discovery — all in natural language.
      </p>

      <div className="hero-ctas">
        <a href={MAILTO_HREF} className="btn-primary">Join the waitlist →</a>
        <a href="#demo" className="btn-ghost">See how it works ↓</a>
      </div>

      <AppMockup />
    </section>
  )
}
