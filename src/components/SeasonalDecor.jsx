/* =========================================================================
   Seasonal decor — subtle winter / Christmas accents.
   Palette is intentionally limited to ONPRINT's existing warm champagne
   and gold tones so brand identity, colours and layout remain untouched.
   Everything here is decorative only (pointer-events: none).
   ========================================================================= */

// Small deterministic PRNG so the snow layout is stable between renders.
function mulberry32(seed) {
  let a = seed
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function buildFlakes(count) {
  const rand = mulberry32(20251225)
  return Array.from({ length: count }, () => ({
    left: +(rand() * 100).toFixed(2),
    size: +(8 + rand() * 12).toFixed(2),
    duration: +(17 + rand() * 16).toFixed(2),
    delay: +(-rand() * 34).toFixed(2),
    sway: +(3 + rand() * 5).toFixed(2),
    swayDuration: +(3.5 + rand() * 3).toFixed(2),
    opacity: +(0.1 + rand() * 0.26).toFixed(3),
    rotate: Math.round(rand() * 360),
  }))
}

const SNOWFLAKES = buildFlakes(26)

function polar(cx, cy, radius, angleDeg) {
  const a = (angleDeg * Math.PI) / 180
  return [cx + radius * Math.cos(a), cy + radius * Math.sin(a)]
}

/** Elegant 6-arm snowflake glyph (uses currentColor). */
export function SnowflakeGlyph({ className = '', style, arms = 6, strokeWidth = 1.3 }) {
  const cx = 12
  const cy = 12
  const outer = 10.2
  const branchAt = 6.2
  const branchLen = 3.1
  const paths = []

  for (let i = 0; i < arms; i += 1) {
    const angle = -90 + (360 / arms) * i
    const [ix, iy] = polar(cx, cy, 1.6, angle)
    const [ox, oy] = polar(cx, cy, outer, angle)
    paths.push(`M${ix.toFixed(2)} ${iy.toFixed(2)}L${ox.toFixed(2)} ${oy.toFixed(2)}`)

    const [bx, by] = polar(cx, cy, branchAt, angle)
    const [b1x, b1y] = polar(bx, by, branchLen, angle - 42)
    const [b2x, b2y] = polar(bx, by, branchLen, angle + 42)
    paths.push(`M${bx.toFixed(2)} ${by.toFixed(2)}L${b1x.toFixed(2)} ${b1y.toFixed(2)}`)
    paths.push(`M${bx.toFixed(2)} ${by.toFixed(2)}L${b2x.toFixed(2)} ${b2y.toFixed(2)}`)
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      style={style}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  )
}

/** Minimal four-point festive sparkle / star (uses currentColor). */
export function SparkleGlyph({ className = '', style }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      style={style}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 2c.6 6 4 9.4 10 10-6 .6-9.4 4-10 10-.6-6-4-9.4-10-10 6-.6 9.4-4 10-10z" />
    </svg>
  )
}

const TONE_COLORS = {
  champagne: '#C8AE86',
  gold: '#C5A989',
  silver: '#DDD1BF',
  snow: '#FFFFFF',
}

/** Lightweight, GPU-accelerated falling snow particles & subtle snowflakes. */
export function Snowfall({ count = 18, tone = 'champagne', className = '' }) {
  const color = TONE_COLORS[tone] || TONE_COLORS.champagne
  const flakes = SNOWFLAKES.slice(0, Math.max(0, Math.min(count, SNOWFLAKES.length)))

  return (
    <div className={`seasonal-snow ${className}`} aria-hidden="true">
      {flakes.map((f, i) => {
        const isDot = i % 3 !== 0
        const dotSize = Math.max(3, Math.round(f.size * 0.36))
        return (
          <span
            key={i}
            className="seasonal-snow__track"
            style={{
              left: `${f.left}%`,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
            }}
          >
            <span
              className="seasonal-snow__flake"
              style={{
                color,
                opacity: isDot ? Math.min(0.42, +(f.opacity * 1.35).toFixed(3)) : f.opacity,
                '--sway': `${f.sway}px`,
                animationDuration: `${f.swayDuration}s`,
                animationDelay: `${f.delay}s`,
              }}
            >
              {isDot ? (
                <span
                  className="block rounded-full bg-current"
                  style={{
                    width: `${dotSize}px`,
                    height: `${dotSize}px`,
                    boxShadow: '0 0 6px rgba(255,255,255,0.65)',
                  }}
                />
              ) : (
                <SnowflakeGlyph
                  style={{ width: `${f.size}px`, height: `${f.size}px`, transform: `rotate(${f.rotate}deg)` }}
                />
              )}
            </span>
          </span>
        )
      })}
    </div>
  )
}

const SPARKLES = [
  { top: '16%', left: '5%', size: 13, delay: '0s', duration: '5s', min: 0.12, max: 0.5 },
  { top: '30%', left: '93%', size: 10, delay: '1.3s', duration: '6s', min: 0.1, max: 0.42 },
  { top: '70%', left: '10%', size: 8, delay: '2.2s', duration: '4.6s', min: 0.08, max: 0.34 },
  { top: '12%', left: '54%', size: 9, delay: '0.7s', duration: '5.4s', min: 0.08, max: 0.32 },
  { top: '58%', left: '88%', size: 7, delay: '1.8s', duration: '4.2s', min: 0.08, max: 0.3 },
]

/** A few gentle twinkling sparkles for a light winter atmosphere. */
export function WinterSparkles({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {SPARKLES.map((s, i) => (
        <span
          key={i}
          className="seasonal-twinkle absolute text-[#795C43]"
          style={{
            top: s.top,
            left: s.left,
            animationDelay: s.delay,
            animationDuration: s.duration,
            '--twinkle-min': s.min,
            '--twinkle-max': s.max,
          }}
        >
          <SparkleGlyph style={{ width: `${s.size}px`, height: `${s.size}px` }} />
        </span>
      ))}
    </div>
  )
}

/** Tiny single snowflake accent for product cards / section corners. */
export function FestiveSnowflakeAccent({ className = '', size = 16, strokeWidth = 1.1 }) {
  return (
    <span className={`seasonal-twinkle pointer-events-none select-none ${className}`} aria-hidden="true">
      <SnowflakeGlyph style={{ width: `${size}px`, height: `${size}px` }} strokeWidth={strokeWidth} />
    </span>
  )
}
