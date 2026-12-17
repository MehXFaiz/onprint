/* =========================================================================
   Premium Christmas / Winter decorations.
   Hand-built, lightweight SVG artwork — no external images, no cartoon
   graphics. Traditional red / green / gold appear only as small accents so
   ONPRINT's existing brand palette, logo, fonts and layout stay dominant.
   Everything here is decorative only (pointer-events: none).
   ========================================================================= */

import { useId } from 'react'
import { SnowflakeGlyph, SparkleGlyph } from './SeasonalDecor'

const RED = '#A6322C'
const RED_LIGHT = '#C0463C'
const RED_DARK = '#7E241F'
const PINE = '#1F4D3A'
const PINE_LIGHT = '#2F7A55'
const PINE_DARK = '#153A2B'
const GOLD = '#C9A24B'
const GOLD_LIGHT = '#E4C87E'
const GOLD_DARK = '#A5822F'
const IVORY = '#F7F2E7'

function useUid(prefix) {
  const raw = useId()
  return `${prefix}${raw.replace(/[:]/g, '')}`
}

/** Five-point star polygon points (used for stars & ornaments). */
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
   Warm fairy lights strip (site top border)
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
          strokeOpacity="0.5"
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
            color: i % 9 === 0 ? RED_LIGHT : i % 7 === 0 ? '#59A57C' : '#F6D07A',
            animationDelay: `${((i % 8) * 0.28).toFixed(2)}s`,
          }}
        />
      ))}
    </div>
  )
}

/* -------------------------------------------------------------------------
   Festive announcement banner
   ------------------------------------------------------------------------- */
export function FestiveAnnouncementBanner({ className = '' }) {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-r from-[#173F2F] via-[#2C6349] to-[#173F2F] text-[#F4E4BE] ${className}`}
      role="status"
    >
      <div className="festive-shimmer pointer-events-none absolute inset-0 opacity-[0.18]" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-7xl items-center justify-center gap-2.5 px-4 py-2 text-center">
        <StarGlyph className="hidden h-3.5 w-3.5 shrink-0 text-[#E4C87E] sm:block" />
        <p className="text-[10.5px] font-semibold tracking-[0.05em] sm:text-xs">
          Christmas Season is Here! Make Your Brand Shine with Premium Printing.
        </p>
        <StarGlyph className="hidden h-3.5 w-3.5 shrink-0 text-[#E4C87E] sm:block" />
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
  const leafFills = [PINE, PINE_LIGHT, '#276B4A']

  const leaves = []
  for (let i = 0; i < 28; i += 1) {
    leaves.push({ a: (360 / 28) * i, r: 35.5, rx: 8.4, ry: 3.5, tone: i % 3 })
  }
  for (let i = 0; i < 24; i += 1) {
    leaves.push({ a: (360 / 24) * i + 7.5, r: 27, rx: 7.2, ry: 3, tone: (i + 1) % 3 })
  }
  const berries = Array.from({ length: 15 }, (_, i) => ({ a: (360 / 15) * i + 12, r: 32.5 }))

  return (
    <div className={`relative ${className}`} style={{ width: size }} aria-hidden="true">
      {hang && (
        <span className="absolute left-1/2 top-0 h-[14%] w-px -translate-x-1/2 bg-[#B99B6B]/70" />
      )}
      <svg viewBox="0 0 120 120" className="festive-hang h-auto w-full" role="presentation">
        <defs>
          <radialGradient id={`${uid}g`} cx="50%" cy="45%" r="55%">
            <stop offset="62%" stopColor={IVORY} stopOpacity="0.55" />
            <stop offset="100%" stopColor={PINE_DARK} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r="40" fill={`url(#${uid}g)`} />
        <circle cx={cx} cy={cy} r="31" fill="none" stroke={PINE_DARK} strokeOpacity="0.16" strokeWidth="17" />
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
          return (
            <circle
              key={i}
              cx={(cx + Math.cos(rad) * b.r).toFixed(2)}
              cy={(cy + Math.sin(rad) * b.r).toFixed(2)}
              r="2.4"
              fill={i % 2 ? RED : RED_LIGHT}
            />
          )
        })}
        {/* gold bow */}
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
   Small elegant Christmas tree with decorative lights
   ------------------------------------------------------------------------- */
export function FestiveTree({ className = '', size = 96, showStar = true }) {
  const uid = useUid('tr')
  const lights = [
    { x: 60, y: 34, c: GOLD_LIGHT },
    { x: 52, y: 48, c: RED_LIGHT },
    { x: 68, y: 50, c: GOLD_LIGHT },
    { x: 44, y: 64, c: GOLD_LIGHT },
    { x: 60, y: 68, c: '#59A57C' },
    { x: 76, y: 66, c: RED_LIGHT },
    { x: 36, y: 84, c: GOLD_LIGHT },
    { x: 52, y: 90, c: RED_LIGHT },
    { x: 70, y: 92, c: GOLD_LIGHT },
    { x: 84, y: 84, c: '#59A57C' },
  ]

  return (
    <svg viewBox="0 0 120 140" style={{ width: size }} className={`h-auto ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}a`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={PINE_LIGHT} />
          <stop offset="100%" stopColor={PINE_DARK} />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="130" rx="34" ry="6" fill="#352719" opacity="0.1" />
      <rect x="55" y="114" width="10" height="16" rx="2.5" fill="#6B4A2E" />
      <polygon points="60,20 82,60 38,60" fill={`url(#${uid}a)`} />
      <polygon points="60,44 92,90 28,90" fill={`url(#${uid}a)`} />
      <polygon points="60,68 102,120 18,120" fill={`url(#${uid}a)`} />
      {showStar && <polygon points={starPoints(60, 14, 9, 3.7)} fill={GOLD_LIGHT} />}
      {lights.map((l, i) => (
        <circle
          key={i}
          className="festive-light"
          cx={l.x}
          cy={l.y}
          r="2.6"
          fill={l.c}
          style={{ animationDelay: `${((i % 5) * 0.35).toFixed(2)}s` }}
        />
      ))}
    </svg>
  )
}

/* -------------------------------------------------------------------------
   Realistic gift box with ribbon
   ------------------------------------------------------------------------- */
export function GiftBox({ className = '', size = 96, ribbon = RED }) {
  const uid = useUid('gb')
  return (
    <svg viewBox="0 0 120 120" style={{ width: size }} className={`h-auto ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F3E9D6" />
          <stop offset="100%" stopColor="#E1D0B3" />
        </linearGradient>
        <linearGradient id={`${uid}l`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FCF7EC" />
          <stop offset="100%" stopColor="#EADCC2" />
        </linearGradient>
        <linearGradient id={`${uid}r`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={ribbon} />
          <stop offset="100%" stopColor={RED_DARK} />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="111" rx="40" ry="7" fill="#352719" opacity="0.1" />
      <rect x="28" y="56" width="64" height="52" rx="4" fill={`url(#${uid}b)`} stroke="#D8C7A6" strokeWidth="0.8" />
      <rect x="22" y="42" width="76" height="20" rx="4" fill={`url(#${uid}l)`} stroke="#D8C7A6" strokeWidth="0.8" />
      <rect x="56" y="42" width="8" height="66" fill={`url(#${uid}r)`} />
      <rect x="22" y="49" width="76" height="7" fill={`url(#${uid}r)`} />
      <rect x="60" y="56" width="3" height="52" fill="#FFFFFF" opacity="0.14" />
      <g transform="translate(60 42)">
        <path d="M0 1 C-14-11-25 4-9 10 C-18 15-7 21 0 10" fill={`url(#${uid}r)`} />
        <path d="M0 1 C14-11 25 4 9 10 C18 15 7 21 0 10" fill={ribbon} />
        <circle cx="0" cy="4.5" r="4" fill={RED_LIGHT} />
        <circle cx="-1" cy="3.5" r="1.4" fill="#E6A9A3" opacity="0.7" />
      </g>
      <rect x="30" y="58" width="5" height="46" rx="2.5" fill="#FFFFFF" opacity="0.32" />
    </svg>
  )
}

/* -------------------------------------------------------------------------
   Hanging bauble ornament (optionally wearing a tasteful Santa hat)
   ------------------------------------------------------------------------- */
export function HangingOrnament({ className = '', size = 52, color = RED, withHat = false, cord = 22 }) {
  const uid = useUid('or')
  return (
    <div className={`relative flex flex-col items-center ${className}`} aria-hidden="true">
      <span className="block w-px bg-[#B99B6B]/60" style={{ height: cord }} />
      <div className="festive-hang relative">
        <svg viewBox="0 0 60 92" style={{ width: size }} className="h-auto" role="presentation">
          <defs>
            <radialGradient id={`${uid}g`} cx="38%" cy="32%" r="72%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="34%" stopColor={color} />
              <stop offset="100%" stopColor={RED_DARK} />
            </radialGradient>
          </defs>
          {!withHat && <rect x="25" y="4" width="10" height="8" rx="1.6" fill={GOLD} />}
          {!withHat && <circle cx="30" cy="3.5" r="3" fill="none" stroke={GOLD_DARK} strokeWidth="1.4" />}
          <circle cx="30" cy="54" r="30" fill={`url(#${uid}g)`} />
          <path d="M12 40 Q22 24 34 30" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
        </svg>
        {withHat && (
          <svg viewBox="0 0 64 44" className="pointer-events-none absolute left-1/2 h-auto -translate-x-1/2" style={{ width: size * 0.92, top: -size * 0.34 }} role="presentation">
            <defs>
              <linearGradient id={`${uid}h`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={RED_LIGHT} />
                <stop offset="100%" stopColor={RED_DARK} />
              </linearGradient>
            </defs>
            <path d="M8 34 C13 12 34 4 47 12 C57 18 54 27 61 27 C53 33 28 30 8 34 Z" fill={`url(#${uid}h)`} />
            <path d="M4 35 C26 28 46 28 62 34 C46 42 22 42 4 35 Z" fill={IVORY} />
            <circle cx="61" cy="27" r="5" fill={IVORY} />
          </svg>
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------
   Pine spray + festive corner cluster
   ------------------------------------------------------------------------- */
export function PineSpray({ className = '', size = 150, flip = false }) {
  const uid = useUid('ps')
  const needles = [
    { x: 34, y: 40, r: -18 },
    { x: 52, y: 30, r: -66 },
    { x: 70, y: 30, r: -108 },
    { x: 90, y: 42, r: -152 },
    { x: 46, y: 56, r: 8 },
    { x: 66, y: 54, r: -34 },
    { x: 86, y: 60, r: -78 },
  ]
  return (
    <svg
      viewBox="0 0 140 90"
      style={{ width: size }}
      className={`h-auto ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={PINE_LIGHT} />
          <stop offset="100%" stopColor={PINE_DARK} />
        </linearGradient>
      </defs>
      <g transform={flip ? 'translate(140 0) scale(-1 1)' : undefined}>
        <path d="M6 78 C40 70 90 52 132 34" fill="none" stroke={PINE_DARK} strokeWidth="2.4" strokeLinecap="round" />
        {needles.map((n, i) => (
          <ellipse key={i} cx={n.x} cy={n.y} rx="20" ry="5.2" fill={`url(#${uid}g)`} transform={`rotate(${n.r} ${n.x} ${n.y})`} />
        ))}
        <circle cx="44" cy="44" r="3.4" fill={RED} />
        <circle cx="82" cy="40" r="3" fill={RED_LIGHT} />
        <circle cx="112" cy="42" r="2.7" fill={RED} />
      </g>
    </svg>
  )
}

export function FestiveCorner({ className = '', flip = false, withOrnament = true }) {
  return (
    <div className={`pointer-events-none absolute select-none ${className}`} aria-hidden="true">
      <div className={`relative ${flip ? 'scale-x-[-1]' : ''}`}>
        <PineSpray size={150} className="opacity-90" />
        {withOrnament && (
          <HangingOrnament
            size={34}
            cord={10}
            className="absolute -top-1 right-4 [transform:translateX(-50%)]"
          />
        )}
        <StarGlyph className="absolute bottom-2 right-1 h-3.5 w-3.5 text-[#E4C87E] seasonal-twinkle" />
        <SnowflakeGlyph className="absolute bottom-6 right-10 h-3 w-3 text-[#DED2C1]/80 seasonal-twinkle" strokeWidth={1.6} />
        <SparkleGlyph className="absolute top-2 right-16 h-2.5 w-2.5 text-[#E4C87E]/80 seasonal-twinkle" />
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------
   Small ribbon bow accent (for product cards / sections)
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
   Tasteful standing Santa Claus figure (decorative, premium — not cartoonish)
   ------------------------------------------------------------------------- */
export function SantaClaus({ className = '', size = 96 }) {
  const uid = useUid('sc')
  const coat = `url(#${uid}coat)`
  const fur = `url(#${uid}fur)`
  return (
    <svg viewBox="0 0 120 150" style={{ width: size }} className={`h-auto ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}coat`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={RED_LIGHT} />
          <stop offset="52%" stopColor={RED} />
          <stop offset="100%" stopColor={RED_DARK} />
        </linearGradient>
        <linearGradient id={`${uid}fur`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E7DCC8" />
        </linearGradient>
      </defs>

      <ellipse cx="60" cy="145" rx="34" ry="5.5" fill="#352719" opacity="0.12" />

      {/* boots + legs */}
      <rect x="48" y="112" width="10" height="22" rx="4" fill={RED_DARK} />
      <rect x="62" y="112" width="10" height="22" rx="4" fill={RED_DARK} />
      <rect x="43" y="128" width="21" height="14" rx="4" fill="#2A2118" />
      <rect x="56" y="128" width="21" height="14" rx="4" fill="#2A2118" />

      {/* arms + mittens */}
      <path d="M34 72 C22 80 19 92 24 106 L36 103 C32 92 34 82 40 76 Z" fill={coat} />
      <path d="M86 72 C98 80 101 92 96 106 L84 103 C88 92 86 82 80 76 Z" fill={coat} />
      <circle cx="27" cy="112" r="7.5" fill="#2A2118" />
      <circle cx="93" cy="112" r="7.5" fill="#2A2118" />
      <rect x="20" y="101" width="14" height="8" rx="4" fill={fur} />
      <rect x="86" y="101" width="14" height="8" rx="4" fill={fur} />

      {/* coat body + white trim */}
      <path d="M60 60 C40 60 34 74 32 96 L31 120 C40 126 80 126 89 120 L88 96 C86 74 80 60 60 60 Z" fill={coat} />
      <path d="M60 61 C55 71 55 108 56 122 L64 122 C65 108 65 71 60 61 Z" fill={fur} />
      <path d="M31 116 C40 123 80 123 89 116 L89 122 C80 128 40 128 31 122 Z" fill={fur} />

      {/* belt + gold buckle */}
      <rect x="32" y="92" width="56" height="9" rx="2.5" fill="#2A2118" />
      <rect x="52" y="90.5" width="16" height="12" rx="2.5" fill="none" stroke={GOLD} strokeWidth="2.4" />
      <rect x="57" y="94.5" width="6" height="4.5" rx="1.2" fill={GOLD_LIGHT} />

      {/* beard + face */}
      <path d="M60 22 C42 22 33 36 35 52 C36 64 47 76 60 76 C73 76 84 64 85 52 C87 36 78 22 60 22 Z" fill={fur} />
      <circle cx="60" cy="36" r="13" fill="#E8B98F" />
      <circle cx="55" cy="36" r="1.9" fill="#2A2118" />
      <circle cx="65" cy="36" r="1.9" fill="#2A2118" />
      <path d="M52 31 Q55 29 58 31" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M62 31 Q65 29 68 31" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="50" cy="41" r="3" fill="#D98C6A" opacity="0.5" />
      <circle cx="70" cy="41" r="3" fill="#D98C6A" opacity="0.5" />
      <circle cx="60" cy="41" r="2.4" fill="#C97A57" />
      <path d="M60 45 C55 41 48 43 46 47 C50 50 56 49 60 46 C64 49 70 50 74 47 C72 43 65 41 60 45 Z" fill="#FFFFFF" />

      {/* Santa hat */}
      <path d="M44 26 C48 6 72 3 82 13 C87 18 84 24 90 25 C82 31 52 31 44 26 Z" fill={coat} />
      <rect x="42" y="22" width="39" height="8" rx="4" fill={fur} />
      <circle cx="90" cy="22" r="5.5" fill={fur} />
    </svg>
  )
}

/* -------------------------------------------------------------------------
   Small standalone Santa hat (corner accent — e.g. the quotation estimator).
   Traditional red fabric, soft white fur trim and a small pom-pom.
   ------------------------------------------------------------------------- */
export function SantaHat({ className = '', size = 54 }) {
  const uid = useUid('sh')
  return (
    <svg viewBox="0 0 90 72" style={{ width: size }} className={`h-auto ${className}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${uid}f`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={RED_LIGHT} />
          <stop offset="52%" stopColor={RED} />
          <stop offset="100%" stopColor={RED_DARK} />
        </linearGradient>
        <linearGradient id={`${uid}w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E9DFCC" />
        </linearGradient>
      </defs>
      <ellipse cx="42" cy="66" rx="30" ry="4.5" fill="#352719" opacity="0.10" />
      {/* red fabric cone */}
      <path d="M13 54 C18 26 35 9 48 14 C60 19 56 32 69 38 C56 46 31 52 13 54 Z" fill={`url(#${uid}f)`} />
      {/* fold highlight */}
      <path d="M26 21 C31 27 39 32 52 36" fill="none" stroke={RED_DARK} strokeOpacity="0.22" strokeWidth="1.6" strokeLinecap="round" />
      {/* white fur brim */}
      <path d="M8 57 C28 49 53 48 77 54 C57 65 26 66 8 57 Z" fill={`url(#${uid}w)`} />
      <ellipse cx="9" cy="56" rx="6.5" ry="5.5" fill={`url(#${uid}w)`} />
      <ellipse cx="76" cy="53" rx="6" ry="5" fill={`url(#${uid}w)`} />
      {/* pom-pom */}
      <circle cx="77" cy="42" r="9.5" fill={`url(#${uid}w)`} />
      <circle cx="74" cy="39" r="3.2" fill="#FFFFFF" opacity="0.85" />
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
          <stop offset="0%" stopColor="#F3E9D6" />
          <stop offset="100%" stopColor="#DFCEAF" />
        </linearGradient>
        <linearGradient id={`${uid}lid`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FCF7EC" />
          <stop offset="100%" stopColor="#EADCC2" />
        </linearGradient>
        <linearGradient id={`${uid}card`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBF8F2" />
          <stop offset="100%" stopColor="#EDE5D6" />
        </linearGradient>
        <linearGradient id={`${uid}rib`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={RED} />
          <stop offset="100%" stopColor={RED_DARK} />
        </linearGradient>
        <linearGradient id={`${uid}pine`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={PINE_LIGHT} />
          <stop offset="100%" stopColor={PINE_DARK} />
        </linearGradient>
      </defs>

      <ellipse cx="150" cy="196" rx="150" ry="24" fill={`url(#${uid}bg)`} />

      {/* pine sprays behind */}
      <g opacity="0.95">
        <path d="M22 150 C60 138 100 122 128 104" fill="none" stroke={PINE_DARK} strokeWidth="2.4" strokeLinecap="round" />
        {[{ x: 40, y: 140, r: -22 }, { x: 62, y: 130, r: -60 }, { x: 88, y: 122, r: -104 }, { x: 110, y: 112, r: -140 }].map((n, i) => (
          <ellipse key={i} cx={n.x} cy={n.y} rx="18" ry="4.8" fill={`url(#${uid}pine)`} transform={`rotate(${n.r} ${n.x} ${n.y})`} />
        ))}
        <path d="M282 150 C244 138 206 122 178 104" fill="none" stroke={PINE_DARK} strokeWidth="2.4" strokeLinecap="round" />
        {[{ x: 264, y: 140, r: 22 }, { x: 242, y: 130, r: 60 }, { x: 216, y: 122, r: 104 }, { x: 194, y: 112, r: 140 }].map((n, i) => (
          <ellipse key={i} cx={n.x} cy={n.y} rx="18" ry="4.8" fill={`url(#${uid}pine)`} transform={`rotate(${n.r} ${n.x} ${n.y})`} />
        ))}
        <circle cx="58" cy="146" r="3.4" fill={RED} />
        <circle cx="104" cy="124" r="3" fill={RED_LIGHT} />
        <circle cx="242" cy="146" r="3.4" fill={RED} />
        <circle cx="196" cy="124" r="3" fill={RED_LIGHT} />
      </g>

      {/* gift box (right) */}
      <g>
        <ellipse cx="196" cy="180" rx="52" ry="8" fill="#352719" opacity="0.1" />
        <rect x="156" y="118" width="80" height="60" rx="5" fill={`url(#${uid}box)`} stroke="#D8C7A6" strokeWidth="0.9" />
        <rect x="148" y="100" width="96" height="24" rx="5" fill={`url(#${uid}lid)`} stroke="#D8C7A6" strokeWidth="0.9" />
        <rect x="192" y="100" width="9" height="78" fill={`url(#${uid}rib)`} />
        <rect x="148" y="108" width="96" height="8" fill={`url(#${uid}rib)`} />
        <rect x="158" y="120" width="6" height="56" rx="3" fill="#FFFFFF" opacity="0.3" />
        <g transform="translate(196 100)">
          <path d="M0 1 C-16-12-28 4-10 11 C-20 17-8 23 0 11" fill={`url(#${uid}rib)`} />
          <path d="M0 1 C16-12 28 4 10 11 C20 17 8 23 0 11" fill={RED} />
          <circle cx="0" cy="5" r="4.4" fill={RED_LIGHT} />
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
