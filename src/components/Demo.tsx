import RotatingScreenshots from './RotatingScreenshots'

const DEMO_IMAGES = [
  '/screenshots/image6.png',
  '/screenshots/image7.png',
  '/screenshots/image8.png',
  '/screenshots/squad plan.png',
]

export default function Demo() {
  return (
    <section className="demo" id="demo">
      <div className="section-header" style={{ marginBottom: '3rem' }}>
        <div className="section-eyebrow">See it in action</div>
        <div className="section-title">One question. A complete recruitment<br />workflow — ready to act on.</div>
        <p className="section-sub">
          Ask in plain language. Get back a ranked, AI-explained shortlist with the reasoning already done — across hard-to-reach leagues globally, not just the ones everyone is already watching.
        </p>
      </div>

      <div className="demo-wrap">
        <RotatingScreenshots images={DEMO_IMAGES} label="Recruitment workflow" />
      </div>
    </section>
  )
}
