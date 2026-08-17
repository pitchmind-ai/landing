import { useState } from 'react'

const ITEMS = [
  {
    title: 'The Role of Human Scouts',
    body: `PitchMind AI is not designed to eliminate scouts. In fact, the platform becomes most powerful when combined with experienced football professionals. Human scouts still provide critical insights that AI alone cannot fully capture: personality, leadership, dressing room behavior, professionalism, mental resilience, family adaptation, and training mentality.

The platform acts as a decision-support system. It helps scouts save time, discover hidden talent, reduce manual workload, validate observations, and expand global coverage. In modern football, successful recruitment departments increasingly combine human expertise with intelligent data systems.`,
  },
  {
    title: 'AI Football Scouting Beyond Statistics',
    body: `Many platforms rely heavily on basic statistics and match ratings. But football is more complex than goals and assists. PitchMind AI focuses on deeper contextual interpretation. The system evaluates progressive actions, role-specific contribution, press resistance, off-ball movement, spatial occupation, defensive transitions, ball progression, and tactical discipline.

This creates a more sophisticated understanding of player impact. A winger playing in a defensive low-block team may produce fewer attacking statistics while still being an excellent tactical fit for another club. Context matters.`,
  },
  {
    title: 'Discovering Undervalued Talent',
    body: `One of the biggest opportunities in football recruitment is identifying players before their market value explodes. Elite clubs spend enormous amounts of money because they often enter the market too late. PitchMind AI scouting helps clubs identify emerging talent earlier by continuously monitoring lower divisions, youth leagues, reserve competitions, emerging football nations, and under-scouted markets.

This creates opportunities for clubs with smaller budgets to compete more intelligently. Finding the next breakout player before everyone else can completely change a club's sporting and financial future.`,
  },
  {
    title: 'Supporting Clubs of All Sizes',
    body: `Not every club has an internal data department. Many mid-sized clubs struggle to build large recruitment infrastructures due to financial limitations. PitchMind AI helps democratize advanced scouting intelligence for mid-tier European clubs, talent development clubs, agencies, multi-club organizations, recruitment consultants, and national federations.

Instead of building expensive internal analytics departments, clubs can access advanced scouting intelligence through one platform.`,
  },
  {
    title: 'AI Scout Technology and Financial Efficiency',
    body: `Football is one of the world's most financially aggressive industries. Bad recruitment decisions create long-term damage: financial losses, squad imbalance, tactical incompatibility, reduced resale value, and managerial instability. PitchMind AI scouting was built with one primary mission: reduce transfer mistakes.

By combining football intelligence, contextual analysis, and AI-driven filtering, clubs can significantly improve recruitment efficiency and reduce unnecessary risk.`,
  },
  {
    title: 'The Future of Football Recruitment',
    body: `Football recruitment is entering a new era. Data alone is no longer enough. The future belongs to systems capable of combining data analysis, tactical intelligence, financial context, human expertise, and AI-powered recommendations.

PitchMind AI represents this evolution. The platform bridges the gap between traditional football knowledge and modern artificial intelligence technologies. As football continues to globalize, clubs that adapt faster will gain major competitive advantages.`,
  },
  {
    title: 'How PitchMind AI Works',
    body: `PitchMind AI scouting operates as a contextual football intelligence engine. The system evaluates club reputation, budget range, transfer spending history, wage structure, competition level, tactical system, squad composition, and league strength to suggest realistic transfer targets.

The platform allows clubs to create highly specific player profiles — left-footed inverted winger, high-pressing forward, ball-playing center back, aggressive dueling midfielder. The AI engine analyzes similarities, role compatibility, and tactical behavior patterns across thousands of players, creating highly personalized scouting outputs.`,
  },
  {
    title: 'Why Traditional Scouting Is No Longer Enough',
    body: `Football has become too competitive for clubs to rely purely on manual scouting methods. No human scouting department can fully monitor every region consistently. AI-driven systems help reduce bias by analyzing objective performance indicators alongside contextual data.

PitchMind AI centralizes match data, event data, physical metrics, injury records, tactical profiles, video analysis, contract situations, and performance trends into one integrated platform — saving enormous time and reducing information fragmentation.`,
  },
]

export default function SeoAccordion() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="seo-accordion">
      <div className="seo-accordion-inner">
        {ITEMS.map((item, i) => (
          <div key={i} className={`seo-item ${open === i ? 'open' : ''}`}>
            <button
              className="seo-item-header"
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
            >
              <span className="seo-item-title">{item.title}</span>
              <span className="seo-item-icon">{open === i ? '−' : '+'}</span>
            </button>
            {open === i && (
              <div className="seo-item-body">
                {item.body.split('\n\n').map((para, j) => (
                  <p key={j}>{para}</p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
