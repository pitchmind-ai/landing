import { useState } from 'react'

const ITEMS = [
  {
    title: 'The Role of Human Scouts',
    body: `PitchMind AI is not designed to eliminate scouts. In fact, the platform becomes most powerful when combined with experienced football professionals. Human scouts still provide critical insights that AI alone cannot fully capture: personality, leadership, dressing room behavior, professionalism, mental resilience, family adaptation, and training mentality.

The platform acts as a decision-support system. It helps scouts save time, discover hidden talent, reduce manual workload, validate observations, and expand global coverage. In modern football, successful recruitment departments increasingly combine human expertise with intelligent data systems.`,
  },
  {
    title: 'AI Football Scouting Beyond Statistics',
    body: `Football is more complex than goals and assists. PitchMind AI puts player and campaign statistics in context through recent form, league-adjusted ratings, and comparisons with players in the same position.

A player's numbers mean more when you can see the competition, season, and sample behind them. Scouts can compare that evidence with their own observations and continue the analysis in conversation.`,
  },
  {
    title: 'Discovering Undervalued Talent',
    body: `One of the biggest opportunities in football recruitment is identifying players before their market value rises. PitchMind AI helps scouts explore less familiar competitions in its available data, comparing recent form, league-adjusted ratings, and market values with a club's recruitment brief.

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
    body: `PitchMind AI connects player and campaign statistics with the context a club provides: recruitment budget, preferred age range, squad, saved searches, and squad-plan briefs. Scouts can use that context to focus a search and compare the available evidence.

Ask for a player profile in plain language, explore statistical similarities, or assess candidates against a saved brief. The workspace brings recent form, league-adjusted ratings, market values, and player comparisons together to support the next scouting decision.`,
  },
  {
    title: 'Why Traditional Scouting Is No Longer Enough',
    body: `Football has become too competitive for clubs to rely purely on manual scouting methods. No human scouting department can fully monitor every region consistently. AI-driven systems help reduce bias by analyzing objective performance indicators alongside contextual data.

PitchMind AI brings match statistics, player profiles, contract information, market values, and performance trends into one scouting workspace — helping scouts compare evidence and continue their analysis in context.`,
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
