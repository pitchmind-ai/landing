import { Resvg } from '@resvg/resvg-js'
import { writeFileSync, mkdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUT = join(__dirname, '../public/og-image.png')

// Pentagon + outer polygon points (same as Logo.tsx, scaled to 120px centered at 96,96)
const scale = (x, y, cx, cy, s) => `${cx + (x - 32) * s},${cy + (y - 32) * s}`
const S = 1.875   // 120/64
const CX = 96, CY = 96
const PENT = [[32,21],[42.5,28.5],[38.5,41],[25.5,41],[21.5,28.5]]
const OUTER = [[24,8],[40,8],[53,17],[55,38],[50,51],[37,57],[27,57],[14,51],[9,38],[11,17]]
const BOUNDS = [[1,2],[3,4],[5,6],[7,8],[9,0]]

const pentPts = PENT.map(([x,y]) => scale(x,y,CX,CY,S)).join(' ')

const radialLines = PENT.flatMap(([px,py], i) => [
  `<line x1="${scale(px,py,CX,CY,S)}" x2="${scale(OUTER[i*2][0],OUTER[i*2][1],CX,CY,S)}" stroke="#A5B4FC" stroke-width="2.25" opacity="0.4"/>`,
  `<line x1="${scale(px,py,CX,CY,S)}" x2="${scale(OUTER[i*2+1][0],OUTER[i*2+1][1],CX,CY,S)}" stroke="#A5B4FC" stroke-width="2.25" opacity="0.4"/>`,
]).join('\n    ')

const boundLines = BOUNDS.map(([a,b]) =>
  `<line x1="${scale(OUTER[a][0],OUTER[a][1],CX,CY,S)}" x2="${scale(OUTER[b][0],OUTER[b][1],CX,CY,S)}" stroke="#A5B4FC" stroke-width="2.25" opacity="0.4"/>`
).join('\n    ')

const outerDots = OUTER.map(([x,y]) =>
  `<circle cx="${scale(x,y,CX,CY,S)}" cy="${scale(x,y,CX,CY,S).split(',')[1]}" r="3.375" fill="#A5B4FC" opacity="0.35"/>`
).join('\n    ')

const pentDots = PENT.map(([x,y]) =>
  `<circle cx="${scale(x,y,CX,CY,S)}" cy="${scale(x,y,CX,CY,S).split(',')[1]}" r="4.7" fill="#A5B4FC" filter="url(#gl)"/>`
).join('\n    ')

const svg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="bg-glow" cx="50%" cy="45%" r="60%">
      <stop offset="0%"   stop-color="#6366F1" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#09090B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="logo-g" x1="10" y1="6" x2="54" y2="58" gradientUnits="userSpaceOnUse">
      <stop stop-color="#C7D2FE"/>
      <stop offset="0.5" stop-color="#A5B4FC"/>
      <stop offset="1"   stop-color="#6366F1"/>
    </linearGradient>
    <filter id="gl" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="3" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="#09090B"/>
  <rect width="1200" height="630" fill="url(#bg-glow)"/>

  <!-- Logo centered -->
  <g transform="translate(600, 220)">
    <circle cx="0" cy="0" r="54" stroke="#A5B4FC" stroke-width="2" opacity="0.12" fill="none"/>
    <polygon points="${PENT.map(([x,y]) => `${(x-32)*1.875},${(y-32)*1.875}`).join(' ')}" fill="url(#logo-g)" opacity="0.07"/>
    <polygon points="${PENT.map(([x,y]) => `${(x-32)*1.875},${(y-32)*1.875}`).join(' ')}" fill="none" stroke="#A5B4FC" stroke-width="2.8" opacity="0.7"/>
    ${PENT.flatMap(([px,py], i) => [
      `<line x1="${(px-32)*1.875}" y1="${(py-32)*1.875}" x2="${(OUTER[i*2][0]-32)*1.875}" y2="${(OUTER[i*2][1]-32)*1.875}" stroke="#A5B4FC" stroke-width="2" opacity="0.4"/>`,
      `<line x1="${(px-32)*1.875}" y1="${(py-32)*1.875}" x2="${(OUTER[i*2+1][0]-32)*1.875}" y2="${(OUTER[i*2+1][1]-32)*1.875}" stroke="#A5B4FC" stroke-width="2" opacity="0.4"/>`,
    ]).join('\n    ')}
    ${BOUNDS.map(([a,b]) =>
      `<line x1="${(OUTER[a][0]-32)*1.875}" y1="${(OUTER[a][1]-32)*1.875}" x2="${(OUTER[b][0]-32)*1.875}" y2="${(OUTER[b][1]-32)*1.875}" stroke="#A5B4FC" stroke-width="2" opacity="0.4"/>`
    ).join('\n    ')}
    <circle cx="0" cy="0" r="5.5" fill="url(#logo-g)" filter="url(#gl)"/>
    ${PENT.map(([x,y]) =>
      `<circle cx="${(x-32)*1.875}" cy="${(y-32)*1.875}" r="4.5" fill="#A5B4FC" filter="url(#gl)"/>`
    ).join('\n    ')}
  </g>

  <!-- PitchMind AI wordmark -->
  <text
    text-anchor="middle" x="600" y="358"
    font-family="system-ui, -apple-system, sans-serif"
    font-weight="800" font-size="80" letter-spacing="-4"
    fill="#F4F4F5"
  >PitchMind <tspan fill="#818CF8">AI</tspan></text>

  <!-- Tagline -->
  <text
    text-anchor="middle" x="600" y="420"
    font-family="system-ui, -apple-system, sans-serif"
    font-weight="400" font-size="32" letter-spacing="-0.5"
    fill="#71717A"
  >See the game like AI does.</text>

  <!-- Domain -->
  <text
    text-anchor="middle" x="600" y="574"
    font-family="system-ui, -apple-system, sans-serif"
    font-size="20" fill="#3f3f46"
  >thepitchmind.ai</text>
</svg>`

mkdirSync(join(__dirname, '../public'), { recursive: true })

const resvg = new Resvg(svg, {
  font: { loadSystemFonts: true },
  fitTo: { mode: 'width', value: 1200 },
})

const png = resvg.render().asPng()
writeFileSync(OUT, png)
console.log(`✓ OG image → public/og-image.png (${png.length} bytes)`)
