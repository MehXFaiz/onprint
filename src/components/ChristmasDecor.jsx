/* =========================================================================
   Premium Christmas / Winter decorations.
   Hand-built, lightweight, GPU-friendly SVG artwork — zero external image
   requests, crisp at all DPIs, and tuned to ONPRINT's luxury warm-beige,
   champagne-gold, deep evergreen, and crimson editorial palette.
   Everything here is decorative only (pointer-events: none).
   ========================================================================= */

import { useId } from 'react'
import { SnowflakeGlyph, SparkleGlyph } from './SeasonalDecor'

const RED = '#9E221D'
const RED_LIGHT = '#C43B34'
const RED_DARK = '#66120F'
const PINE = '#194431'
const PINE_LIGHT = '#2B684C'
const PINE_DARK = '#0F2B1E'
const GOLD = '#C9A24B'
const GOLD_LIGHT = '#EED38A'
const GOLD_DARK = '#8F6A1E'
const IVORY = '#FAF5EA'

function useUid(prefix) {
  const raw = useId()
  return `${prefix}${raw.replace(/[:]/g, '')}`
}

/** Five-point star polygon points. */
function starPoints(cx, cy, outer, inner) {
  const pts = []
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? outer : inner
    const a = (Math.PI / 5) * i - Math.PI / 2
    pts.push(`${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`)
  }
  return pts.join(' ')
}

/** Eight-point luxury topper star points. */
function eightPointStar(cx, cy, major, minor, inner) {
  const pts = []
  for (let i = 0; i < 16; i += 1) {
    const r = i % 4 === 0 ? major : i % 2 === 0 ? minor : inner
    const a = (Math.PI / 8) * i - Math.PI / 2
    pts.push(`${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`)
  }
  return pts.join(' ')
}

/** Six-arm snowflake path string. */
function snowflakePath(cx, cy, r, branchLen) {
  const paths = []
  for (let i = 0; i < 6; i += 1) {
    const a = (360 / 6) * i - 90
    const rad = (a * Math.PI) / 180
    const x2 = cx + Math.cos(rad) * r
    const y2 = cy + Math.sin(rad) * r
    paths.push(`M${cx} ${cy}L${x2.toFixed(2)} ${y2.toFixed(2)}`)
    const bx = cx + Math.cos(rad) * (r * 0.58)
    const by = cy + Math.sin(rad) * (r * 0.58)
    const b1 = ((a - 42) * Math.PI) / 180
    const b2 = ((a + 42) * Math.PI) / 180
    paths.push(`M${bx.toFixed(2)} ${by.toFixed(2)}L${(bx + Math.cos(b1) * branchLen).toFixed(2)} ${(by + Math.sin(b1) * branchLen).toFixed(2)}`)
    paths.push(`M${bx.toFixed(2)} ${by.toFixed(2)}L${(bx + Math.cos(b2) * branchLen).toFixed(2)} ${(by + Math.sin(b2) * branchLen).toFixed(2)}`)
  }
  return paths.join(' ')
}

/** Simple five-point star glyph (uses currentColor). */
export function StarGlyph({ className = '', style }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} fill="currentColor" aria-hidden="true" focusable="false">
      <polygon points={starPoints(12, 12.4, 10.5, 4.4)} />
    </svg>
  )
}

/* -------------------------------------------------------------------------
   Warm fairy lights strip
   ------------------------------------------------------------------------- */
export function FairyLightsBar({ className = '', bulbs = 38, height = 22 }) {
  const segments = 6
  const wireY = (t) => 3 + Math.abs(Math.sin(t * Math.PI * segments)) * 6

  const wire = []
  const steps = 320
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps
    wire.push(`${(t * 100).toFixed(2)},${wireY(t).toFixed(2)}`)
  }

  const positions = Array.from({ length: bulbs }, (_, i) => {
    const t = bulbs === 1 ? 0 : i / (bulbs - 1)
    return { t, y: wireY(t) }
  })

  return (
    <div className={`fairy-lights ${className}`} style={{ height }} aria-hidden="true">
      <svg className="fairy-lights__wire" viewBox={`0 0 100 ${height}`} preserveAspectRatio="none">
        <polyline
          points={wire.join(' ')}
          fill="none"
          stroke="#2A2118"
          strokeOpacity="0.45"
          strokeWidth="0.7"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {positions.map((p, i) => (
        <span
          key={i}
          className="fairy-lights__bulb"
          style={{
            left: `${(p.t * 100).toFixed(2)}%`,
            top: `${((p.y / height) * 100).toFixed(2)}%`,
            color: i % 8 === 0 ? '#EED38A' : i % 6 === 0 ? '#F7DFA0' : '#F4C86A',
            animationDelay: `${((i % 8) * 0.28).toFixed(2)}s`,
          }}
        />
      ))}
    </div>
  )
}

/* -------------------------------------------------------------------------
   Slim dark green Christmas announcement bar
   ------------------------------------------------------------------------- */
export function FestiveAnnouncementBanner({ className = '' }) {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-r from-[#0E291D] via-[#184431] to-[#0E291D] border-b border-[#D4AF65]/30 text-[#F5E6C4] ${className}`}
      role="status"
    >
      <div className="festive-shimmer pointer-events-none absolute inset-0 opacity-[0.14]" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-7xl items-center justify-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-center">
        <p className="text-[11px] sm:text-xs font-semibold tracking-[0.04em] leading-snug text-[#F5E6C4]">
          🎄 Christmas Season is Here! Make Your Brand Shine with Premium Printing. 🎄
        </p>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------
   Hanging Christmas wreath
   ------------------------------------------------------------------------- */
export function ChristmasWreath({ className = '', size = 128, hang = true }) {
  const uid = useUid('wr')
  const cx = 60
  const cy = 64
  const leafFills = [PINE, PINE_LIGHT, '#235B41']

  const leaves = []
  for (let i = 0; i < 32; i += 1) {
    leaves.push({ a: (360 / 32) * i, r: 35.5, rx: 8.4, ry: 3.1, tone: i % 3 })
  }
  for (let i = 0; i < 26; i += 1) {
    leaves.push({ a: (360 / 26) * i + 7.5, r: 27, rx: 7.2, ry: 2.8, tone: (i + 1) % 3 })
  }
  const berries = Array.from({ length: 14 }, (_, i) => ({ a: (360 / 14) * i + 12, r: 32.5 }))

  return (
    <div className={`relative ${className}`} style={{ width: size }} aria-hidden="true">
      {hang && (
        <span className="absolute left-1/2 top-0 h-[14%] w-px -translate-x-1/2 bg-[#C9A24B]/70" />
      )}
      <svg viewBox="0 0 120 120" className="festive-hang h-auto w-full" role="presentation">
        <defs>
          <radialGradient id={`${uid}g`} cx="50%" cy="45%" r="55%">
            <stop offset="62%" stopColor={IVORY} stopOpacity="0.45" />
            <stop offset="100%" stopColor={PINE_DARK} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r="40" fill={`url(#${uid}g)`} />
        <circle cx={cx} cy={cy} r="31" fill="none" stroke={PINE_DARK} strokeOpacity="0.22" strokeWidth="16" />
        {leaves.map((l, i) => {
          const rad = (l.a * Math.PI) / 180
          const x = cx + Math.cos(rad) * l.r
          const y = cy + Math.sin(rad) * l.r
          return (
            <ellipse
              key={i}
              cx={x.toFixed(2)}
              cy={y.toFixed(2)}
              rx={l.rx}
              ry={l.ry}
              fill={leafFills[l.tone]}
              transform={`rotate(${(l.a + 90).toFixed(1)} ${x.toFixed(2)} ${y.toFixed(2)})`}
            />
          )
        })}
        {berries.map((b, i) => {
          const rad = (b.a * Math.PI) / 180
          const bx = cx + Math.cos(rad) * b.r
          const by = cy + Math.sin(rad) * b.r
          return (
            <g key={i}>
              <circle cx={bx.toFixed(2)} cy={by.toFixed(2)} r="2.5" fill={i % 2 ? RED : RED_LIGHT} />
              <circle cx={(bx - 0.7).toFixed(2)} cy={(by - 0.7).toFixed(2)} r="0.8" fill="#FFFFFF" opacity="0.65" />
            </g>
          )
        })}
        {/* brushed gold bow */}
        <g transform={`translate(${cx} 14)`}>
          <path d="M0 2 C-13-8-23 5-8 10 C-16 15-6 20 0 10" fill={GOLD} />
          <path d="M0 2 C13-8 23 5 8 10 C16 15 6 20 0 10" fill={GOLD_LIGHT} />
          <path d="M-3 4 L-10 22 L-5 20 L-2 28 L1 10 Z" fill={GOLD_DARK} />
          <path d="M3 4 L10 22 L5 20 L2 28 L-1 10 Z" fill={GOLD} />
          <circle cx="0" cy="5" r="3.6" fill={GOLD_LIGHT} />
        </g>
      </svg>
    </div>
  )
}

/* -------------------------------------------------------------------------
   Realistic layered Nordmann Fir Christmas Tree with warm golden fairy lights
   ------------------------------------------------------------------------- */
export function FestiveTree({ className = '', size = 180, showStar = true }) {
  const uid = useUid('tr')

  // Warm golden LED fairy lights + subtle ruby/gold glass ornaments
  const fairyLights = [
    { x: 98, y: 48, r: 2.3, halo: 11, delay: '0.1s' },
    { x: 86, y: 66, r: 2.1, halo: 10, delay: '0.7s' },
    { x: 111, y: 70, r: 2.4, halo: 12, delay: '1.3s' },
    { x: 75, y: 88, r: 2.2, halo: 11, delay: '0.4s' },
    { x: 96, y: 94, r: 2.5, halo: 13, delay: '1.9s' },
    { x: 119, y: 91, r: 2.1, halo: 10, delay: '0.9s' },
    { x: 63, y: 114, r: 2.3, halo: 11, delay: '1.5s' },
    { x: 86, y: 121, r: 2.4, halo: 12, delay: '0.2s' },
    { x: 112, y: 123, r: 2.2, halo: 11, delay: '1.1s' },
    { x: 133, y: 116, r: 2.3, halo: 11, delay: '2.1s' },
    { x: 52, y: 143, r: 2.4, halo: 12, delay: '0.6s' },
    { x: 77, y: 150, r: 2.5, halo: 13, delay: '1.7s' },
    { x: 104, y: 149, r: 2.3, halo: 11, delay: '0.3s' },
    { x: 130, y: 152, r: 2.5, halo: 13, delay: '1.2s' },
    { x: 148, y: 144, r: 2.2, halo: 10, delay: '2.3s' },
    { x: 43, y: 174, r: 2.4, halo: 12, delay: '1.0s' },
    { x: 68, y: 182, r: 2.3, halo: 11, delay: '0.5s' },
    { x: 95, y: 180, r: 2.5, halo: 13, delay: '1.8s' },
    { x: 123, y: 183, r: 2.4, halo: 12, delay: '0.8s' },
    { x: 152, y: 176, r: 2.3, halo: 11, delay: '1.4s' },
    { x: 56, y: 204, r: 2.4, halo: 12, delay: '2.0s' },
    { x: 86, y: 210, r: 2.3, halo: 11, delay: '0.35s' },
    { x: 116, y: 209, r: 2.5, halo: 13, delay: '1.6s' },
    { x: 144, y: 203, r: 2.3, halo: 11, delay: '0.95s' },
  ]

  const ornaments = [
    { x: 90, y: 78, r: 4.1, type: 'gold' },
    { x: 108, y: 106, r: 4.5, type: 'red' },
    { x: 74, y: 131, r: 4.6, type: 'gold' },
    { x: 124, y: 137, r: 4.4, type: 'red' },
    { x: 60, y: 162, r: 4.8, type: 'red' },
    { x: 98, y: 165, r: 5.0, type: 'gold' },
    { x: 138, y: 167, r: 4.6, type: 'gold' },
    { x: 76, y: 196, r: 5.1, type: 'gold' },
    { x: 128, y: 196, r: 5.0, type: 'red' },
  ]

  return (
    <svg
      viewBox="0 0 200 256"
      style={{ width: size }}
      className={`h-auto ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`${uid}warmGlow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE9A8" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#F5C76B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#D4AF65" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}starGlow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF6D6" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#EED38A" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#C9A24B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}boughDark`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1A4532" />
          <stop offset="100%" stopColor="#0C2419" />
        </linearGradient>
        <linearGradient id={`${uid}boughMid`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#2A664B" />
          <stop offset="55%" stopColor="#194431" />
          <stop offset="100%" stopColor="#0E2B1E" />
        </linearGradient>
        <linearGradient id={`${uid}boughTip`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B7F60" />
          <stop offset="100%" stopColor="#1B4935" />
        </linearGradient>
        <linearGradient id={`${uid}pot`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4A3221" />
          <stop offset="45%" stopColor="#6E4B32" />
          <stop offset="100%" stopColor="#2E1D12" />
        </linearGradient>
        <radialGradient id={`${uid}orbRed`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#F09E99" />
          <stop offset="35%" stopColor={RED_LIGHT} />
          <stop offset="100%" stopColor={RED_DARK} />
        </radialGradient>
        <radialGradient id={`${uid}orbGold`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFF8DF" />
          <stop offset="40%" stopColor={GOLD_LIGHT} />
          <stop offset="100%" stopColor={GOLD_DARK} />
        </radialGradient>
      </defs>

      {/* Soft ambient ground shadow */}
      <ellipse cx="100" cy="246" rx="52" ry="7.5" fill="#352719" opacity="0.14" />

      {/* Turned wooden trunk & heritage planter pot */}
      <rect x="93" y="210" width="14" height="18" fill="#462E1E" />
      <path d="M81 224 L119 224 L114 244 C105 247 95 247 86 244 Z" fill={`url(#${uid}pot)`} />
      <ellipse cx="100" cy="224" rx="19" ry="3.2" fill="#2A1B11" />
      <rect x="82" y="227" width="36" height="2.4" rx="1.2" fill={GOLD} opacity="0.65" />

      {/* Tier 7 (bottom wide boughs) */}
      <path
        d="M100 164 C78 175 48 186 24 205 C32 212 45 213 54 209 C62 218 76 218 85 213 C94 221 106 221 115 213 C124 218 138 218 146 209 C155 213 168 212 176 205 C152 186 122 175 100 164 Z"
        fill={`url(#${uid}boughDark)`}
      />
      <path
        d="M100 158 C78 170 50 183 30 200 C40 206 52 206 60 202 C69 211 82 210 91 206 C97 212 103 212 109 206 C118 210 131 211 140 202 C148 206 160 206 170 200 C150 183 122 170 100 158 Z"
        fill={`url(#${uid}boughMid)`}
      />

      {/* Tier 6 */}
      <path
        d="M100 138 C79 149 54 162 34 180 C42 186 54 186 62 182 C71 190 83 190 92 186 C97 192 103 192 108 186 C117 190 129 190 138 182 C146 186 158 186 166 180 C146 162 121 149 100 138 Z"
        fill={`url(#${uid}boughDark)`}
      />
      <path
        d="M100 133 C80 144 57 158 40 175 C49 180 60 180 68 176 C77 183 87 183 95 179 C98 183 102 183 105 179 C113 183 123 183 132 176 C140 180 151 180 160 175 C143 158 120 144 100 133 Z"
        fill={`url(#${uid}boughMid)`}
      />

      {/* Tier 5 */}
      <path
        d="M100 112 C82 123 61 136 44 154 C52 159 63 159 71 155 C79 162 88 162 96 158 C99 162 101 162 104 158 C112 162 121 162 129 155 C137 159 148 159 156 154 C139 136 118 123 100 112 Z"
        fill={`url(#${uid}boughDark)`}
      />
      <path
        d="M100 108 C83 119 64 132 49 149 C57 154 67 153 75 149 C82 156 91 155 98 152 C99 154 101 154 102 152 C109 155 118 156 125 149 C133 153 143 154 151 149 C136 132 117 119 100 108 Z"
        fill={`url(#${uid}boughTip)`}
      />

      {/* Tier 4 */}
      <path
        d="M100 86 C85 97 68 110 54 127 C62 132 72 131 80 128 C87 134 94 134 100 130 C106 134 113 134 120 128 C128 131 138 132 146 127 C132 110 115 97 100 86 Z"
        fill={`url(#${uid}boughDark)`}
      />
      <path
        d="M100 82 C86 93 71 106 59 122 C66 126 75 125 83 122 C90 128 96 127 100 124 C104 127 110 128 117 122 C125 125 134 126 141 122 C129 106 114 93 100 82 Z"
        fill={`url(#${uid}boughMid)`}
      />

      {/* Tier 3 */}
      <path
        d="M100 62 C88 73 74 86 64 101 C72 105 81 104 88 101 C93 106 97 106 100 103 C103 106 107 106 112 101 C119 104 128 105 136 101 C126 86 112 73 100 62 Z"
        fill={`url(#${uid}boughDark)`}
      />
      <path
        d="M100 58 C89 69 77 82 69 96 C76 100 84 99 90 96 C94 100 98 100 100 98 C102 100 106 100 110 96 C116 99 124 100 131 96 C123 82 111 69 100 58 Z"
        fill={`url(#${uid}boughTip)`}
      />

      {/* Tier 2 & Apex */}
      <path
        d="M100 40 C91 51 81 63 74 75 C81 79 88 78 94 75 C97 78 100 79 100 79 C100 79 103 78 106 75 C112 78 119 79 126 75 C119 63 109 51 100 40 Z"
        fill={`url(#${uid}boughMid)`}
      />
      <path
        d="M100 22 C94 34 87 46 82 56 C88 59 94 58 100 55 C106 58 112 59 118 56 C113 46 106 34 100 22 Z"
        fill={`url(#${uid}boughTip)`}
      />

      {/* Delicate draped champagne-gold garland threads */}
      <path
        d="M84 58 Q100 69 116 60 M70 87 Q100 101 129 88 M58 116 Q100 133 142 118 M46 146 Q100 166 154 148 M36 177 Q100 200 164 179"
        fill="none"
        stroke={GOLD_LIGHT}
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeDasharray="1.8 3.2"
        strokeLinecap="round"
      />

      {/* Subtle blown-glass ornaments */}
      {ornaments.map((o, i) => (
        <g key={i}>
          <circle cx={o.x} cy={o.y} r={o.r} fill={`url(#${uid}${o.type === 'red' ? 'orbRed' : 'orbGold'})`} />
          <ellipse
            cx={o.x - o.r * 0.28}
            cy={o.y - o.r * 0.28}
            rx={o.r * 0.28}
            ry={o.r * 0.18}
            fill="#FFFFFF"
            opacity="0.72"
            transform={`rotate(-30 ${o.x - o.r * 0.28} ${o.y - o.r * 0.28})`}
          />
        </g>
      ))}

      {/* Warm golden fairy lights with soft halos */}
      {fairyLights.map((l, i) => (
        <g key={i} className="festive-light" style={{ animationDelay: l.delay }}>
          <circle cx={l.x} cy={l.y} r={l.halo} fill={`url(#${uid}warmGlow)`} />
          <circle cx={l.x} cy={l.y} r={l.r} fill="#FFF7DF" />
        </g>
      ))}

      {/* Sculpted champagne-gold star topper */}
      {showStar && (
        <g>
          <circle cx="100" cy="18" r="18" fill={`url(#${uid}starGlow)`} />
          <polygon points={eightPointStar(100, 18, 12.5, 7.2, 3.2)} fill={GOLD_LIGHT} stroke={GOLD} strokeWidth="0.6" />
          <circle cx="100" cy="18" r="2.6" fill="#FFFDF5" />
        </g>
      )}
    </svg>
  )
}

/* -------------------------------------------------------------------------
   Premium Red & Gold Christmas Gift Box
   variant: 'crimson-gold' (default) | 'gold-crimson'
   ------------------------------------------------------------------------- */
export function GiftBox({ className = '', size = 96, ribbon, variant = 'crimson-gold' }) {
  const uid = useUid('gb')
  const isCrimsonBox = variant !== 'gold-crimson'
  const ribbonTone = ribbon || (isCrimsonBox ? GOLD : RED)

  return (
    <svg viewBox="0 0 120 120" style={{ width: size }} className={`h-auto ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}box`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isCrimsonBox ? '#B62D27' : '#F2DA96'} />
          <stop offset="55%" stopColor={isCrimsonBox ? '#8E1D19' : '#D4AF5A'} />
          <stop offset="100%" stopColor={isCrimsonBox ? '#61100D' : '#A9822D'} />
        </linearGradient>
        <linearGradient id={`${uid}lid`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isCrimsonBox ? '#C93A33' : '#F9E7B2'} />
          <stop offset="100%" stopColor={isCrimsonBox ? '#821915' : '#C9A24B'} />
        </linearGradient>
        <linearGradient id={`${uid}rib`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={ribbon ? ribbonTone : isCrimsonBox ? GOLD_LIGHT : RED_LIGHT} />
          <stop offset="50%" stopColor={ribbonTone} />
          <stop offset="100%" stopColor={isCrimsonBox ? GOLD_DARK : RED_DARK} />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="60" cy="111" rx="40" ry="6.5" fill="#352719" opacity="0.16" />

      {/* Main box body */}
      <rect
        x="26"
        y="55"
        width="68"
        height="53"
        rx="4"
        fill={`url(#${uid}box)`}
        stroke={isCrimsonBox ? '#590E0C' : '#967121'}
        strokeOpacity="0.45"
        strokeWidth="0.8"
      />
      {/* Subtle satin sheen on left edge */}
      <rect x="29" y="58" width="5" height="46" rx="2.5" fill="#FFFFFF" opacity="0.16" />
      {/* Lid shadow on box body */}
      <rect x="26" y="61" width="68" height="4.5" fill="#1F0B0A" opacity="0.22" />

      {/* Overhanging box lid */}
      <rect
        x="21"
        y="42"
        width="78"
        height="20"
        rx="4"
        fill={`url(#${uid}lid)`}
        stroke={isCrimsonBox ? '#590E0C' : '#967121'}
        strokeOpacity="0.4"
        strokeWidth="0.8"
      />
      <rect x="23" y="43.5" width="74" height="2" rx="1" fill="#FFFFFF" opacity="0.22" />

      {/* Vertical & horizontal metallic/satin ribbons */}
      <rect x="55" y="42" width="10" height="66" fill={`url(#${uid}rib)`} />
      <rect x="21" y="48.5" width="78" height="7" fill={`url(#${uid}rib)`} />
      <rect x="58" y="42" width="2.2" height="66" fill="#FFFFFF" opacity="0.22" />

      {/* Sculpted double-loop satin bow */}
      <g transform="translate(60 42)">
        <path d="M0 1 C-16-12-29 4-10 11 C-20 17-7 22 0 10" fill={`url(#${uid}rib)`} />
        <path d="M0 1 C16-12 29 4 10 11 C20 17 7 22 0 10" fill={ribbonTone} />
        <path d="M-2 6 C-11-3-18 4-7 8" fill="none" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M2 6 C11-3 18 4 7 8" fill="none" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="0" cy="4.5" r="4.3" fill={isCrimsonBox ? GOLD_LIGHT : RED_LIGHT} />
        <circle cx="-1.2" cy="3.3" r="1.4" fill="#FFFFFF" opacity="0.55" />
      </g>
    </svg>
  )
}

/* -------------------------------------------------------------------------
   Hanging glass / metallic bauble ornament
   ------------------------------------------------------------------------- */
export function HangingOrnament({ className = '', size = 46, color = RED, withHat = false, cord = 24 }) {
  const uid = useUid('or')
  const isGold = color === GOLD || color === GOLD_LIGHT || color === '#D4AF65'
  const darkStop = isGold ? GOLD_DARK : RED_DARK
  const midStop = isGold ? GOLD : color
  const highlightStop = isGold ? '#FFF8DF' : '#F4B6B2'

  return (
    <div className={`relative flex flex-col items-center ${className}`} aria-hidden="true">
      <span className="block w-px bg-gradient-to-b from-[#C9A24B]/80 to-[#C9A24B]/35" style={{ height: cord }} />
      <div className="festive-hang relative">
        <svg viewBox="0 0 60 92" style={{ width: size }} className="h-auto drop-shadow-[0_6px_10px_rgba(53,39,25,0.16)]" role="presentation">
          <defs>
            <radialGradient id={`${uid}g`} cx="34%" cy="30%" r="72%">
              <stop offset="0%" stopColor={highlightStop} stopOpacity="0.95" />
              <stop offset="36%" stopColor={midStop} />
              <stop offset="100%" stopColor={darkStop} />
            </radialGradient>
          </defs>
          {!withHat && (
            <>
              <circle cx="30" cy="6" r="4.2" fill="none" stroke={GOLD} strokeWidth="1.6" />
              <rect x="24" y="10" width="12" height="9" rx="2" fill={GOLD} />
              <rect x="25.5" y="11" width="3" height="7" rx="1" fill={GOLD_LIGHT} opacity="0.65" />
            </>
          )}
          <circle cx="30" cy="52" r="28" fill={`url(#${uid}g)`} />
          {/* Delicate filigree gold band */}
          <path
            d="M4.5 52 Q30 60 55.5 52"
            fill="none"
            stroke={isGold ? '#FFF5D6' : GOLD_LIGHT}
            strokeOpacity="0.55"
            strokeWidth="1.3"
            strokeDasharray="2.2 2.4"
          />
          {/* Specular glass curve */}
          <path
            d="M14 40 Q21 26 32 30"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.48"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="15" cy="46" r="1.8" fill="#FFFFFF" opacity="0.42" />
        </svg>
        {withHat && (
          <SantaHat
            size={size * 0.95}
            className="pointer-events-none absolute left-1/2 -translate-x-1/2"
            style={{ top: -size * 0.25 }}
          />
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------
   Naturalistic pine & winter berry branch cluster
   ------------------------------------------------------------------------- */
export function PineSpray({ className = '', size = 160, flip = false }) {
  const uid = useUid('ps')

  // Generate realistic fine pine needles radiating along main & side twigs
  const twigs = [
    { x1: 6, y1: 76, x2: 126, y2: 34, count: 22 },
    { x1: 28, y1: 67, x2: 72, y2: 18, count: 14 },
    { x1: 58, y1: 57, x2: 112, y2: 68, count: 14 },
  ]

  const needles = []
  twigs.forEach((tw, ti) => {
    for (let i = 0; i < tw.count; i += 1) {
      const t = (i + 0.5) / tw.count
      const bx = tw.x1 + (tw.x2 - tw.x1) * t
      const by = tw.y1 + (tw.y2 - tw.y1) * t
      const baseAngle = Math.atan2(tw.y2 - tw.y1, tw.x2 - tw.x1)
      const len = 13 + ((i * 7) % 6)
      const spread = 0.52 + ((i % 3) * 0.14)
      ;[-1, 1].forEach((side) => {
        const a = baseAngle + side * spread
        needles.push({
          x1: bx.toFixed(1),
          y1: by.toFixed(1),
          x2: (bx + Math.cos(a) * len).toFixed(1),
          y2: (by + Math.sin(a) * len).toFixed(1),
          tone: (i + ti) % 3,
        })
      })
    }
  })

  const tones = ['#123626', '#1F4F39', '#2E6D4F']

  return (
    <svg
      viewBox="0 0 144 92"
      style={{ width: size }}
      className={`h-auto ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`${uid}berry`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#F5A8A3" />
          <stop offset="40%" stopColor={RED_LIGHT} />
          <stop offset="100%" stopColor={RED_DARK} />
        </radialGradient>
      </defs>
      <g transform={flip ? 'translate(144 0) scale(-1 1)' : undefined}>
        {/* Fine radiating pine needles */}
        {needles.map((n, i) => (
          <line
            key={i}
            x1={n.x1}
            y1={n.y1}
            x2={n.x2}
            y2={n.y2}
            stroke={tones[n.tone]}
            strokeWidth="1.45"
            strokeLinecap="round"
            opacity="0.92"
          />
        ))}
        {/* Woody branch stems */}
        <path d="M4 78 Q58 58 128 33" fill="none" stroke="#4D3624" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M28 67 Q52 44 74 18" fill="none" stroke="#4D3624" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M58 57 Q86 60 112 68" fill="none" stroke="#4D3624" strokeWidth="1.6" strokeLinecap="round" />

        {/* Glossy crimson winter berries & brushed gold accents */}
        {[
          { x: 42, y: 55, r: 3.4 },
          { x: 48, y: 59, r: 2.9 },
          { x: 84, y: 46, r: 3.2 },
          { x: 109, y: 42, r: 2.8 },
        ].map((b, i) => (
          <g key={i}>
            <circle cx={b.x} cy={b.y} r={b.r} fill={`url(#${uid}berry)`} />
            <circle cx={b.x - 0.9} cy={b.y - 0.9} r="0.9" fill="#FFFFFF" opacity="0.7" />
          </g>
        ))}
        <circle cx="66" cy="36" r="2.6" fill={GOLD_LIGHT} />
        <circle cx="96" cy="60" r="2.4" fill={GOLD} />
      </g>
    </svg>
  )
}

export function FestiveCorner({ className = '', flip = false, withOrnament = true }) {
  return (
    <div className={`pointer-events-none absolute select-none ${className}`} aria-hidden="true">
      <div className={`relative ${flip ? 'scale-x-[-1]' : ''}`}>
        <PineSpray size={172} className="opacity-95" />
        {withOrnament && (
          <>
            <HangingOrnament
              size={34}
              cord={14}
              color={RED}
              className="absolute -top-1 right-6 [transform:translateX(-50%)]"
            />
            <HangingOrnament
              size={24}
              cord={24}
              color={GOLD}
              className="absolute top-1 right-16 [transform:translateX(-50%)]"
            />
          </>
        )}
        <StarGlyph className="absolute bottom-2 right-2 h-3.5 w-3.5 text-[#D4AF65] seasonal-twinkle" />
        <SnowflakeGlyph className="absolute bottom-7 right-11 h-3 w-3 text-[#C5A989]/75 seasonal-twinkle" strokeWidth={1.5} />
        <SparkleGlyph className="absolute top-3 right-22 h-2.5 w-2.5 text-[#EED38A]/85 seasonal-twinkle" />
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------
   Small satin ribbon bow accent
   ------------------------------------------------------------------------- */
export function RibbonBow({ className = '', size = 26, color = RED }) {
  const uid = useUid('rb')
  return (
    <svg viewBox="0 0 64 44" style={{ width: size }} className={`h-auto ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color} />
          <stop offset="100%" stopColor={RED_DARK} />
        </linearGradient>
      </defs>
      <path d="M32 16 C18 4 2 8 8 20 C2 30 20 34 32 22" fill={`url(#${uid}g)`} />
      <path d="M32 16 C46 4 62 8 56 20 C62 30 44 34 32 22" fill={color} />
      <path d="M28 22 L20 42 L27 39 L30 44 L34 24 Z" fill={RED_DARK} />
      <path d="M36 22 L44 42 L37 39 L34 44 L30 24 Z" fill={GOLD_DARK} opacity="0.35" />
      <circle cx="32" cy="19" r="4.4" fill={RED_LIGHT} />
    </svg>
  )
}

/* -------------------------------------------------------------------------
   Refined, attractive Santa Claus character (luxury department-store editorial style)
   ------------------------------------------------------------------------- */
export function SantaClaus({ className = '', size = 96 }) {
  const uid = useUid('sc')
  const coat = `url(#${uid}coat)`
  const fur = `url(#${uid}fur)`
  const skin = `url(#${uid}skin)`

  return (
    <svg viewBox="0 0 132 162" style={{ width: size }} className={`h-auto ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}coat`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#C83831" />
          <stop offset="50%" stopColor="#9E221D" />
          <stop offset="100%" stopColor="#63110E" />
        </linearGradient>
        <linearGradient id={`${uid}fur`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F5EFE3" />
          <stop offset="100%" stopColor="#DECFAF" />
        </linearGradient>
        <radialGradient id={`${uid}skin`} cx="45%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#F7D5B9" />
          <stop offset="100%" stopColor="#DFAD86" />
        </radialGradient>
        <linearGradient id={`${uid}gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={GOLD_LIGHT} />
          <stop offset="100%" stopColor={GOLD_DARK} />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="64" cy="155" rx="34" ry="5.5" fill="#352719" opacity="0.15" />

      {/* Polished dark-leather boots & trousers */}
      <rect x="49" y="122" width="11" height="19" rx="4" fill="#63110E" />
      <rect x="65" y="122" width="11" height="19" rx="4" fill="#63110E" />
      <path d="M41 139 C41 136 45 135 61 135 L61 149 C61 151 41 152 40 147 Z" fill="#2A1F17" />
      <path d="M64 135 C80 135 84 136 84 139 L85 147 C84 152 64 151 64 149 Z" fill="#2A1F17" />
      <rect x="48" y="135" width="13" height="2.4" rx="1.2" fill={`url(#${uid}gold)`} />
      <rect x="64" y="135" width="13" height="2.4" rx="1.2" fill={`url(#${uid}gold)`} />

      {/* Left arm waving warmly */}
      <path d="M35 76 C22 81 17 70 20 57 L31 59 C30 68 33 72 41 72 Z" fill={coat} />
      <rect x="17" y="53" width="14" height="7" rx="3.5" fill={fur} transform="rotate(-12 24 56)" />
      <circle cx="22" cy="48" r="6.2" fill="#2A1F17" />

      {/* Right arm cradling small red & gold gift */}
      <path d="M89 75 C101 82 103 95 96 106 L86 102 C91 93 89 84 82 80 Z" fill={coat} />
      <rect x="83" y="99" width="15" height="7.5" rx="3.5" fill={fur} />
      <circle cx="88" cy="107" r="6.2" fill="#2A1F17" />

      {/* Velvet coat body + plush fur placket & hem */}
      <path d="M62 63 C40 63 33 78 31 101 L30 128 C41 135 84 135 95 128 L94 101 C92 78 84 63 62 63 Z" fill={coat} />
      <path d="M62 64 C58 76 58 112 58.5 130 L66 130 C66.5 112 66.5 76 62 64 Z" fill={fur} />
      <path d="M29 122 C41 130 84 130 96 122 C97 127 95 132 91 134 C76 137 49 137 34 134 C30 132 28 127 29 122 Z" fill={fur} />

      {/* Leather belt & antique gold buckle */}
      <rect x="31" y="98" width="63" height="9" rx="2.5" fill="#2A1F17" />
      <rect x="53" y="96" width="18" height="13" rx="3" fill="none" stroke={`url(#${uid}gold)`} strokeWidth="2.8" />
      <rect x="59" y="100.5" width="6" height="4.2" rx="1.2" fill={GOLD_LIGHT} />

      {/* Tiny crimson & gold gift held in right hand */}
      <g transform="translate(82 95)">
        <rect x="0" y="6" width="22" height="18" rx="2.5" fill={RED} stroke={RED_DARK} strokeWidth="0.7" />
        <rect x="-1.5" y="2" width="25" height="6" rx="2" fill={RED_LIGHT} />
        <rect x="9" y="2" width="4" height="22" fill={GOLD_LIGHT} />
        <rect x="-1.5" y="4" width="25" height="2.6" fill={GOLD} />
        <circle cx="11" cy="2" r="2.6" fill={GOLD_LIGHT} />
      </g>

      {/* Sculpted beard, friendly face & rosy cheeks */}
      <path
        d="M62 28 C44 28 34 40 36 55 C37 64 43 72 51 77 C55 80 60 82 62 82 C64 82 69 80 73 77 C81 72 87 64 88 55 C90 40 80 28 62 28 Z"
        fill={fur}
      />
      <circle cx="62" cy="41" r="13.5" fill={skin} />
      {/* Warm eyes + tiny catchlights */}
      <circle cx="56.8" cy="40.5" r="2" fill="#2A1F17" />
      <circle cx="67.2" cy="40.5" r="2" fill="#2A1F17" />
      <circle cx="57.4" cy="39.8" r="0.65" fill="#FFFFFF" />
      <circle cx="67.8" cy="39.8" r="0.65" fill="#FFFFFF" />
      {/* Soft arched brows */}
      <path d="M53.5 35.5 Q56.8 33 60 35.2" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M64 35.2 Q67.2 33 70.5 35.5" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
      {/* Rosy winter cheeks & nose */}
      <circle cx="51" cy="45" r="3.2" fill="#DE8368" opacity="0.48" />
      <circle cx="73" cy="45" r="3.2" fill="#DE8368" opacity="0.48" />
      <circle cx="62" cy="44.8" r="2.7" fill="#D57D60" />
      {/* Full curved moustache */}
      <path
        d="M62 48.2 C56 44 47 46 45 51 C49 54.5 57 53 62 49.5 C67 53 75 54.5 79 51 C77 46 68 44 62 48.2 Z"
        fill="#FFFFFF"
      />

      {/* Plush velvet Santa hat */}
      <path d="M44 29 C48 8 73 4 85 15 C91 20 88 26 95 27 C86 33 53 33 44 29 Z" fill={coat} />
      <path d="M42 26 C55 21 71 21 85 26 C87 29 85 33 81 33 C68 35 55 35 44 33 C40 32 40 28 42 26 Z" fill={fur} />
      <circle cx="95" cy="24.5" r="6" fill={fur} />
      <circle cx="93.5" cy="23" r="2.1" fill="#FFFFFF" opacity="0.85" />
    </svg>
  )
}

/* -------------------------------------------------------------------------
   Realistic plush velvet Santa hat (logo/navbar corner & estimator corner)
   ------------------------------------------------------------------------- */
export function SantaHat({ className = '', size = 54, style }) {
  const uid = useUid('sh')
  return (
    <svg
      viewBox="0 0 96 76"
      style={{ width: size, ...style }}
      className={`h-auto ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}velvet`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#CE3B34" />
          <stop offset="48%" stopColor="#9E221D" />
          <stop offset="100%" stopColor="#5C0F0D" />
        </linearGradient>
        <linearGradient id={`${uid}velvetShadow`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7C1814" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#460908" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}shearling`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#F5EFE3" />
          <stop offset="100%" stopColor="#D7C8B0" />
        </linearGradient>
      </defs>

      {/* Soft ambient shadow under brim */}
      <ellipse cx="44" cy="67" rx="31" ry="4.6" fill="#2A1C12" opacity="0.18" />

      {/* Crimson velvet crown + draped tip */}
      <path
        d="M14 55 C19 25 38 8 53 13 C66 17 64 31 76 38 C63 48 34 54 14 55 Z"
        fill={`url(#${uid}velvet)`}
      />
      {/* Soft velvet highlight & fold crease */}
      <path
        d="M23 44 C26 26 39 15 51 17"
        fill="none"
        stroke="#F4A59F"
        strokeOpacity="0.32"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M32 23 C38 30 47 36 61 40"
        fill="none"
        stroke={`url(#${uid}velvetShadow)`}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Fluffy multi-scalloped cream-white shearling fur cuff */}
      <path
        d="M10 56 C10 51 17 48 23 50 C29 47 37 47 43 49 C50 47 58 47 64 49 C71 48 79 50 80 55 C81 60 74 63 67 62 C61 65 53 65 46 63 C39 65 31 65 24 63 C16 64 9 61 10 56 Z"
        fill={`url(#${uid}shearling)`}
      />
      <path
        d="M15 55 C30 51 54 51 74 54"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.65"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Fluffy scalloped pom-pom */}
      <g transform="translate(80 41)">
        <circle cx="0" cy="0" r="9.5" fill={`url(#${uid}shearling)`} />
        <circle cx="-4.5" cy="-3" r="4.5" fill="#FFFFFF" opacity="0.7" />
        <circle cx="4" cy="-3" r="4" fill={`url(#${uid}shearling)`} />
        <circle cx="4.5" cy="3.5" r="4.2" fill="#E3D7C3" opacity="0.55" />
        <circle cx="-2.5" cy="-2.5" r="2.6" fill="#FFFFFF" opacity="0.9" />
      </g>
    </svg>
  )
}

/* -------------------------------------------------------------------------
   Gift-packaging showcase visual (gift box + business card + sticker)
   ------------------------------------------------------------------------- */
export function GiftPackagingScene({ className = '' }) {
  const uid = useUid('gp')
  return (
    <svg viewBox="0 0 300 210" className={`h-auto w-full ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${uid}bg`} cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}box`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B62D27" />
          <stop offset="100%" stopColor="#66120F" />
        </linearGradient>
        <linearGradient id={`${uid}lid`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C93A33" />
          <stop offset="100%" stopColor="#821915" />
        </linearGradient>
        <linearGradient id={`${uid}card`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBF8F2" />
          <stop offset="100%" stopColor="#EDE5D6" />
        </linearGradient>
        <linearGradient id={`${uid}rib`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={GOLD_LIGHT} />
          <stop offset="100%" stopColor={GOLD_DARK} />
        </linearGradient>
      </defs>

      <ellipse cx="150" cy="196" rx="150" ry="24" fill={`url(#${uid}bg)`} />

      {/* gift box (right) */}
      <g>
        <ellipse cx="196" cy="180" rx="52" ry="8" fill="#352719" opacity="0.12" />
        <rect x="156" y="118" width="80" height="60" rx="5" fill={`url(#${uid}box)`} />
        <rect x="148" y="100" width="96" height="24" rx="5" fill={`url(#${uid}lid)`} />
        <rect x="192" y="100" width="9" height="78" fill={`url(#${uid}rib)`} />
        <rect x="148" y="108" width="96" height="8" fill={`url(#${uid}rib)`} />
        <rect x="158" y="120" width="6" height="56" rx="3" fill="#FFFFFF" opacity="0.16" />
        <g transform="translate(196 100)">
          <path d="M0 1 C-16-12-28 4-10 11 C-20 17-8 23 0 11" fill={`url(#${uid}rib)`} />
          <path d="M0 1 C16-12 28 4 10 11 C20 17 8 23 0 11" fill={GOLD} />
          <circle cx="0" cy="5" r="4.4" fill={GOLD_LIGHT} />
        </g>
      </g>

      {/* business card leaning in front (left) */}
      <g transform="rotate(-10 96 150)">
        <rect x="48" y="118" width="104" height="64" rx="7" fill={`url(#${uid}card)`} stroke="#D8C7A6" strokeWidth="1" />
        <rect x="55" y="125" width="90" height="50" rx="4" fill="none" stroke={GOLD} strokeWidth="1" />
        <circle cx="74" cy="150" r="9" fill="none" stroke={GOLD} strokeWidth="1.2" />
        <polygon points={starPoints(74, 150, 5.4, 2.2)} fill={GOLD_LIGHT} />
        <rect x="90" y="141" width="44" height="4.6" rx="2.3" fill="#795C43" opacity="0.75" />
        <rect x="90" y="151" width="34" height="3.4" rx="1.7" fill="#795C43" opacity="0.45" />
        <rect x="90" y="159" width="40" height="3.4" rx="1.7" fill="#795C43" opacity="0.45" />
      </g>

      {/* round die-cut sticker (front centre) */}
      <g transform="translate(120 176)">
        <circle cx="0" cy="0" r="27" fill="#FFFFFF" stroke="#DED2C1" strokeWidth="1" />
        <circle cx="0" cy="0" r="23" fill="none" stroke={GOLD} strokeWidth="1.1" strokeDasharray="2.5 3.5" />
        <path d={snowflakePath(0, 0, 15, 5.4)} fill="none" stroke={PINE} strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* festive sparkles */}
      <polygon points={starPoints(46, 82, 6, 2.4)} fill={GOLD_LIGHT} className="seasonal-twinkle" />
      <polygon points={starPoints(262, 74, 7, 2.8)} fill={GOLD_LIGHT} className="seasonal-twinkle" />
      <path d={snowflakePath(150, 44, 8, 3)} fill="none" stroke="#DED2C1" strokeWidth="1.3" strokeLinecap="round" className="seasonal-twinkle" />
    </svg>
  )
}
