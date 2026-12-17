import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from './Logo'

// Total time the splash stays fully visible before it begins to fade out.
const VISIBLE_MS = 1900

/**
 * Premium first-load splash screen.
 * Deep navy canvas with warm gold accents, the ONPRINT wordmark,
 * a signature tagline and an elegant gold progress sweep.
 * Fades away automatically (or on click / key / Escape) and never
 * blocks the app afterwards.
 */
export default function SplashScreen() {
  const [visible, setVisible] = useState(true)

  const prefersReduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Auto-dismiss timer.
  useEffect(() => {
    const t = setTimeout(() => setVisible(false), VISIBLE_MS)
    return () => clearTimeout(t)
  }, [])

  // Lock page scroll only while the splash is on screen.
  useEffect(() => {
    if (!visible) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [visible])

  // Allow the visitor to skip instantly.
  useEffect(() => {
    if (!visible) return undefined
    const skip = () => setVisible(false)
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') skip()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [visible])

  const rise = prefersReduced
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.25 } }
    : {
        initial: { opacity: 0, y: 16, scale: 0.97 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
      }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="onprint-splash"
          role="status"
          aria-label="ONPRINT is loading"
          onClick={() => setVisible(false)}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: prefersReduced ? 0.2 : 0.6, ease: [0.4, 0, 0.2, 1] },
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#0B1729]"
        >
          {/* Ambient warm lighting */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,101,0.22),transparent_62%)]" />
            <div className="absolute -left-28 top-1/4 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(197,169,137,0.16),transparent_70%)] blur-2xl" />
            <div className="absolute -right-28 bottom-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(121,92,67,0.22),transparent_70%)] blur-2xl" />
          </div>

          {/* Fine gold frame for a premium, considered feel */}
          <div
            className="pointer-events-none absolute inset-4 rounded-[2rem] border border-[#D4AF65]/15 sm:inset-6"
            aria-hidden="true"
          />

          {/* Center lockup */}
          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            <motion.div
              initial={rise.initial}
              animate={rise.animate}
              transition={rise.transition}
              className="drop-shadow-[0_10px_40px_rgba(212,175,101,0.28)]"
            >
              <Logo size="splash" variant="inverted" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: prefersReduced ? 0.1 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#D4AF65]/70" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.42em] text-[#D4AF65]/90">
                Premium Printing · Dubai
              </span>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#D4AF65]/70" />
            </motion.div>

            {/* Gold progress sweep */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: prefersReduced ? 0.1 : 0.5 }}
              className="mt-9 h-[3px] w-48 overflow-hidden rounded-full bg-white/10"
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#C5A989] via-[#D4AF65] to-[#C5A989]"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={
                  prefersReduced
                    ? { duration: 0.3 }
                    : { duration: VISIBLE_MS / 1000, ease: [0.4, 0, 0.2, 1] }
                }
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
