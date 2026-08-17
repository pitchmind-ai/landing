import { useEffect, useState } from 'react'

const PROMPTS = [
  'Find a consistent striker that performs in big games that fits a cross-dependent team.',
  'Find a super-sub under 29 that is also a playmaker.',
  'Find me a centre-back improving trajectory over 3 seasons.',
  'Find me a left-footed deep-lying playmaker under 24 in the top 5 leagues with 85%+ pass accuracy.',
  'Who performs best under pressure in Champions League knockout stages?',
]

const TYPE_SPEED = 38
const ERASE_SPEED = 18
const PAUSE_AFTER_TYPE = 1800
const PAUSE_AFTER_ERASE = 400

export default function PromptAnimation() {
  const [displayText, setDisplayText] = useState('')
  const [promptIndex, setPromptIndex] = useState(0)
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'erasing' | 'waiting'>('typing')

  useEffect(() => {
    const current = PROMPTS[promptIndex]

    if (phase === 'typing') {
      if (displayText.length < current.length) {
        const t = setTimeout(() => setDisplayText(current.slice(0, displayText.length + 1)), TYPE_SPEED)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setPhase('erasing'), PAUSE_AFTER_TYPE)
        return () => clearTimeout(t)
      }
    }

    if (phase === 'erasing') {
      if (displayText.length > 0) {
        const t = setTimeout(() => setDisplayText(d => d.slice(0, -1)), ERASE_SPEED)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => {
          setPromptIndex(i => (i + 1) % PROMPTS.length)
          setPhase('typing')
        }, PAUSE_AFTER_ERASE)
        return () => clearTimeout(t)
      }
    }
  }, [displayText, phase, promptIndex])

  return (
    <div className="prompt-anim-wrap">
      <div className="prompt-anim-shell">
        <div className="prompt-anim-chrome">
          <div className="prompt-anim-dot" />
          <div className="prompt-anim-dot" />
          <div className="prompt-anim-dot" />
          <span className="prompt-anim-chrome-label">PitchMind AI</span>
        </div>
        <div className="prompt-anim-body">
          <div className="prompt-anim-label">Ask anything</div>
          <div className="prompt-anim-input-row">
            <span className="prompt-anim-text">{displayText}</span>
            <span className="prompt-anim-cursor" />
          </div>
          <div className="prompt-anim-hint">
            Natural language · Any league · Any player
          </div>
        </div>
      </div>
      <div className="prompt-anim-glow" />
    </div>
  )
}
