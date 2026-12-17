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
   Photorealistic Nordmann Fir Christmas Tree with warm twinkling fairy lights
   ------------------------------------------------------------------------- */
const TREE_TWINKLES = [
  { top: '6%', left: '50%', size: 18, delay: '0.1s' },
  { top: '24%', left: '46%', size: 11, delay: '0.7s' },
  { top: '34%', left: '56%', size: 12, delay: '1.3s' },
  { top: '44%', left: '38%', size: 11, delay: '0.4s' },
  { top: '50%', left: '61%', size: 12, delay: '1.6s' },
  { top: '58%', left: '47%', size: 13, delay: '0.9s' },
  { top: '64%', left: '33%', size: 11, delay: '1.9s' },
  { top: '68%', left: '68%', size: 12, delay: '0.3s' },
  { top: '74%', left: '53%', size: 12, delay: '1.2s' },
]

export function FestiveTree({ className = '', size, flip = false }) {
  return (
    <div
      className={`relative select-none ${flip ? '-scale-x-100' : ''} ${className}`}
      style={size ? { width: size } : undefined}
      aria-hidden="true"
    >
      <img
        src="/assets/seasonal/christmas-tree.png"
        alt=""
        width="580"
        height="990"
        loading="eager"
        decoding="async"
        className="block h-auto w-full drop-shadow-[0_14px_24px_rgba(38,26,16,0.18)]"
      />
      {/* Gentle warm-gold fairy-light shimmer overlay */}
      {TREE_TWINKLES.map((t, i) => (
        <span
          key={i}
          className="festive-light pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            top: t.top,
            left: t.left,
            width: t.size,
            height: t.size,
            animationDelay: t.delay,
            background: 'radial-gradient(circle, rgba(255,247,214,0.85) 0%, rgba(238,211,138,0.35) 45%, rgba(212,175,101,0) 75%)',
          }}
        />
      ))}
    </div>
  )
}

/* -------------------------------------------------------------------------
   Photorealistic Luxury Red & Gold Gift Box Cluster
   ------------------------------------------------------------------------- */
export function FestiveGiftCluster({ className = '', size, flip = false }) {
  return (
    <div
      className={`relative select-none ${flip ? '-scale-x-100' : ''} ${className}`}
      style={size ? { width: size } : undefined}
      aria-hidden="true"
    >
      <img
        src="/assets/seasonal/christmas-gifts.png"
        alt=""
        width="460"
        height="295"
        loading="eager"
        decoding="async"
        className="block h-auto w-full drop-shadow-[0_10px_14px_rgba(38,26,16,0.2)]"
      />
    </div>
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
