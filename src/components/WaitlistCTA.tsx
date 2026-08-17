import { useState } from 'react'
import Logo from './Logo'
import SeoAccordion from './SeoAccordion'
import { CONTACT_EMAIL, MAILTO_HREF } from '../constants'

export default function WaitlistCTA() {
  const [email, setEmail] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const href = email
      ? `mailto:${CONTACT_EMAIL}?subject=PitchMind%20AI%20%E2%80%94%20Early%20Access%20Request&body=My%20email%3A%20${encodeURIComponent(email)}`
      : MAILTO_HREF
    window.location.href = href
  }

  return (
    <>
      <section className="cta-section" id="waitlist">
        <div className="cta-glow" />
        <div className="section-eyebrow" style={{ position: 'relative' }}>Early access</div>
        <h2 className="cta-title">
          The future of football scouting<br />
          <span className="cta-title-accent">belongs to the intelligent.</span>
        </h2>
        <p className="cta-sub">
          The future of football scouting won't belong to the clubs with the most data. It will belong to the clubs with the best intelligence. Join the waitlist and be among the first to experience it. Early access slots are limited.
        </p>

        <form className="cta-form" onSubmit={handleSubmit}>
          <input
            className="cta-input"
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <button type="submit" className="btn-primary" style={{ flexShrink: 0 }}>
            Request access →
          </button>
        </form>
        <p className="cta-note">No spam. You'll hear from us when early access opens.</p>
      </section>

      <SeoAccordion />

      <div className="footer-divider" />

      <footer className="footer">
        <a href="#" className="footer-wordmark">
          <Logo size={16} />
          PitchMind <span className="footer-wordmark-accent">AI</span>
        </a>
        <a href={MAILTO_HREF} className="footer-link">Contact</a>
      </footer>
    </>
  )
}
