const PENT: [number, number][] = [[32, 21], [42.5, 28.5], [38.5, 41], [25.5, 41], [21.5, 28.5]]
const OUTER: [number, number][] = [[24, 8], [40, 8], [53, 17], [55, 38], [50, 51], [37, 57], [27, 57], [14, 51], [9, 38], [11, 17]]
const BOUNDS: [number, number][] = [[1, 2], [3, 4], [5, 6], [7, 8], [9, 0]]

export default function Logo({ size = 40 }: { size?: number }) {
  const id = `pm-${size}`
  const c = '#A5B4FC'
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}-g`} x1="10" y1="6" x2="54" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C7D2FE" /><stop offset="0.5" stopColor="#A5B4FC" /><stop offset="1" stopColor="#6366F1" />
        </linearGradient>
        <filter id={`${id}-gl`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <circle cx="32" cy="32" r="29" stroke={c} strokeWidth="1.2" opacity="0.12" />
      <polygon points={PENT.map(p => p.join(',')).join(' ')} fill={`url(#${id}-g)`} opacity="0.07" />
      <polygon points={PENT.map(p => p.join(',')).join(' ')} fill="none" stroke={c} strokeWidth="1.5" opacity="0.7" />
      {PENT.flatMap((p, i) => [
        <line key={`r${i}a`} x1={p[0]} y1={p[1]} x2={OUTER[i*2][0]} y2={OUTER[i*2][1]} stroke={c} strokeWidth="1.2" opacity="0.4" />,
        <line key={`r${i}b`} x1={p[0]} y1={p[1]} x2={OUTER[i*2+1][0]} y2={OUTER[i*2+1][1]} stroke={c} strokeWidth="1.2" opacity="0.4" />,
      ])}
      {BOUNDS.map(([a, b], i) => <line key={`b${i}`} x1={OUTER[a][0]} y1={OUTER[a][1]} x2={OUTER[b][0]} y2={OUTER[b][1]} stroke={c} strokeWidth="1.2" opacity="0.4" />)}
      <line x1={PENT[0][0]} y1={PENT[0][1]} x2={PENT[2][0]} y2={PENT[2][1]} stroke={c} strokeWidth="0.7" opacity="0.12" />
      <line x1={PENT[1][0]} y1={PENT[1][1]} x2={PENT[3][0]} y2={PENT[3][1]} stroke={c} strokeWidth="0.7" opacity="0.12" />
      <line x1={PENT[0][0]} y1={PENT[0][1]} x2={PENT[3][0]} y2={PENT[3][1]} stroke={c} strokeWidth="0.7" opacity="0.12" />
      <circle cx="32" cy="32" r="3" fill={`url(#${id}-g)`} filter={`url(#${id}-gl)`} />
      {PENT.map((p, i) => <circle key={`pn${i}`} cx={p[0]} cy={p[1]} r="2.5" fill={c} filter={`url(#${id}-gl)`} />)}
      {OUTER.map((o, i) => <circle key={`on${i}`} cx={o[0]} cy={o[1]} r="1.8" fill={c} opacity="0.35" />)}
    </svg>
  )
}
