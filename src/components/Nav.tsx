import Logo from './Logo'

export default function Nav() {
  return (
    <nav className="nav">
      <a href="#" className="nav-wordmark">
        <Logo size={22} />
        PitchMind <span className="nav-wordmark-accent">AI</span>
      </a>
      <a href="#waitlist" className="nav-cta">Join waitlist</a>
    </nav>
  )
}
