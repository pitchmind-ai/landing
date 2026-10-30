import RotatingScreenshots from './RotatingScreenshots'

const SECTIONS = [
  {
    eyebrow: "The scout's eye",
    title: 'Deeper than data.',
    desc: "We don't trust raw numbers. We define our own metrics, interrogate them and let you override them. We build implicit intelligence no data provider can give you — big game players, consistency, discipline, professionalism. The traits a trusted scout would whisper to you.",
    images: ['/screenshots/image1.png', '/screenshots/image2.png', '/screenshots/implicit intelligence 1.png', '/screenshots/implicit intelligence 2.png'],
  },
  {
    eyebrow: 'Your club, your context',
    title: 'Intelligence that knows your club.',
    desc: "A great signing for one club is the wrong signing for another. Every PitchMind recommendation is built around your philosophy, your style of play, your squad culture, your recruitment patterns.",
    images: ['/screenshots/image3.jpeg', '/screenshots/image4.jpeg', '/screenshots/image5.jpeg'],
  },
  {
    eyebrow: 'Discovery without borders',
    title: 'One question. Shortlists ready to act on.',
    desc: "Ask in plain language. Get back a ranked, AI-explained shortlist with the reasoning already done — across hard-to-reach leagues globally, not just the ones everyone is already watching.",
    images: ['/screenshots/image6.png', '/screenshots/image7.png', '/screenshots/image8.png'],
  },
]

export default function Features() {
  return (
    <section className="features-stacked">
      <div className="section-header">
        <div className="section-eyebrow">Beyond the numbers</div>
        <div className="section-title">
          The Intelligence Layer<br />for Football Scouting
        </div>
        <p className="section-sub">
          Football has more data than ever. But data alone does not find players. Real scouting intelligence comes from context — and that's where most recruitment processes still break.
        </p>
      </div>

      {SECTIONS.map((s, i) => (
        <div key={s.eyebrow} className={`feature-section ${i % 2 === 1 ? 'feature-section--alt' : ''}`}>
          <div className="feature-section-inner">
            <div className="feature-section-text">
              <div className="section-eyebrow">{s.eyebrow}</div>
              <h3 className="feature-section-title">{s.title}</h3>
              <p className="feature-section-desc">{s.desc}</p>
            </div>
            <RotatingScreenshots images={s.images} label={s.title} />
          </div>
        </div>
      ))}
    </section>
  )
}
