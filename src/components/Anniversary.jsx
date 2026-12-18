import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, animate, useReducedMotion } from 'framer-motion'
import Icon from './Icon.jsx'

/* =====================================================================
   10 YEARS OF TRIMPLIN
   A bold "1" and "0" drawn in the Trimplin logo gradient
   (lime → green → cyan → blue → navy), framed by a ring of ten
   segments that light up one per year — 2017 is year one, 2026 is year ten.
   ===================================================================== */

export const ANNIVERSARY = { years: 10, storageKey: 'trimplin-10y-intro' }

// Trimplin logo palette (sampled from the "T" mark)
export const BRAND = {
  lime: '#B8F007',
  green: '#12D39A',
  cyan: '#04D6EF',
  blue: '#0277AC',
  navy: '#002D78',
}

const EASE = [0.65, 0, 0.35, 1]
const FOUNDED = 2017

// ---- geometry (viewBox 560 × 420) --------------------------------------
const C = { x: 280, y: 210 } // centre of the composition
const STROKE = 44
const ONE = 'M150 134 L196 95 V325'
const ZERO = 'M340 95 A66 66 0 0 1 406 161 V259 A66 66 0 0 1 340 325 A66 66 0 0 1 274 259 V161 A66 66 0 0 1 340 95 Z'

// ten arcs, one per year, starting at 12 o'clock
const RING_R = 196
const arc = (k) => {
  const gap = 5
  const a0 = ((-90 + k * 36 + gap / 2) * Math.PI) / 180
  const a1 = ((-90 + (k + 1) * 36 - gap / 2) * Math.PI) / 180
  const p = (a) => `${(C.x + RING_R * Math.cos(a)).toFixed(1)} ${(C.y + RING_R * Math.sin(a)).toFixed(1)}`
  return `M${p(a0)} A${RING_R} ${RING_R} 0 0 1 ${p(a1)}`
}
const ARCS = Array.from({ length: 10 }, (_, k) => arc(k))

// burst particles (deterministic so SSR/hydration and replays match)
const PALETTE = [BRAND.lime, BRAND.green, BRAND.cyan, '#5aa9ff', BRAND.lime, BRAND.cyan]
const PARTICLES = Array.from({ length: 26 }, (_, i) => {
  const a = (i / 26) * Math.PI * 2 + (i % 2 ? 0.12 : -0.08)
  const d = 150 + ((i * 37) % 70)
  return {
    x: C.x + Math.cos(a) * 70,
    y: C.y + Math.sin(a) * 70,
    dx: Math.cos(a) * d,
    dy: Math.sin(a) * d,
    r: 2 + (i % 3),
    square: i % 4 === 0,
    color: PALETTE[i % PALETTE.length],
  }
})

// ---- timing (seconds) --------------------------------------------------
const T = {
  track: 0.15,
  one: 0.35,
  zero: 0.8,
  ringStart: 0.95,
  ringStep: 0.15,
  extrude: 2.0,
  burst: 2.15,
  shine: 2.7,
  copy: 3.1,
}
const COUNT_DURATION = T.ringStep * 9 + 0.5

const draw = (delay, duration, reduce) =>
  reduce
    ? {}
    : {
        initial: { pathLength: 0, opacity: 0 },
        animate: { pathLength: 1, opacity: 1 },
        transition: { pathLength: { delay, duration, ease: EASE }, opacity: { delay, duration: 0.15 } },
      }

/* ---------------------------------------------------------------------- */
function TenMark({ reduce }) {
  const [year, setYear] = useState(reduce ? 10 : 0)

  useEffect(() => {
    if (reduce) return
    const c = animate(0, 10, {
      delay: T.ringStart,
      duration: COUNT_DURATION,
      ease: 'linear',
      onUpdate: (v) => setYear(Math.round(v)),
    })
    return () => c.stop()
  }, [reduce])

  return (
    <svg viewBox="0 0 560 420" className="ten-svg" aria-hidden="true">
      <defs>
        <linearGradient id="tenBrand" gradientUnits="userSpaceOnUse" x1="140" y1="360" x2="420" y2="70">
          <stop offset="0" stopColor={BRAND.navy} />
          <stop offset=".26" stopColor={BRAND.blue} />
          <stop offset=".52" stopColor={BRAND.cyan} />
          <stop offset=".76" stopColor={BRAND.green} />
          <stop offset="1" stopColor={BRAND.lime} />
        </linearGradient>
        <linearGradient id="tenRingG" gradientUnits="userSpaceOnUse" x1="84" y1="406" x2="476" y2="14">
          <stop offset="0" stopColor={BRAND.blue} />
          <stop offset=".5" stopColor={BRAND.cyan} />
          <stop offset="1" stopColor={BRAND.lime} />
        </linearGradient>
        <linearGradient id="tenShineG" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="tenHalo">
          <stop offset="0" stopColor={BRAND.cyan} stopOpacity=".28" />
          <stop offset=".55" stopColor={BRAND.blue} stopOpacity=".12" />
          <stop offset="1" stopColor={BRAND.navy} stopOpacity="0" />
        </radialGradient>
        <filter id="tenGlow" filterUnits="userSpaceOnUse" x="-40" y="-40" width="640" height="500">
          <feGaussianBlur stdDeviation="7" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <mask id="tenMask" maskUnits="userSpaceOnUse" x="0" y="0" width="560" height="420">
          <g fill="none" stroke="#fff" strokeWidth={STROKE} strokeLinecap="round" strokeLinejoin="round">
            <path d={ONE} />
            <path d={ZERO} />
          </g>
        </mask>
        <mask id="tenOutline" maskUnits="userSpaceOnUse" x="0" y="0" width="560" height="420">
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={ONE} stroke="#fff" strokeWidth={STROKE + 1.4} />
            <path d={ONE} stroke="#000" strokeWidth={STROKE - 1.4} />
            <path d={ZERO} stroke="#fff" strokeWidth={STROKE + 1.4} />
            <path d={ZERO} stroke="#000" strokeWidth={STROKE - 1.4} />
          </g>
        </mask>
      </defs>

      {/* soft halo behind the numerals */}
      <circle cx={C.x} cy={C.y} r="200" fill="url(#tenHalo)" />

      {/* ---------------- ring of ten years ---------------- */}
      <motion.g
        fill="none"
        strokeLinecap="round"
        {...(reduce ? {} : { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, transition: { delay: T.track, duration: 0.9, ease: [0.22, 1, 0.36, 1] } })}
        style={{ transformOrigin: `${C.x}px ${C.y}px` }}
      >
        {ARCS.map((d) => <path key={'t' + d} d={d} stroke="rgba(4, 214, 239, 0.12)" strokeWidth="6" />)}
      </motion.g>
      <g fill="none" stroke="url(#tenRingG)" strokeWidth="6" strokeLinecap="round" filter="url(#tenGlow)">
        {ARCS.map((d, k) => <motion.path key={d} d={d} {...draw(T.ringStart + k * T.ringStep, 0.4, reduce)} />)}
      </g>
      {/* year ticks: 01 … 10 just outside the ring */}
      <g className="ten-tick">
        {ARCS.map((_, k) => {
          const a = ((-90 + k * 36 + 18) * Math.PI) / 180
          const lit = year >= k + 1
          return (
            <text
              key={k}
              x={C.x + (RING_R - 20) * Math.cos(a)}
              y={C.y + (RING_R - 20) * Math.sin(a) + 3}
              textAnchor="middle"
              className={lit ? 'on' : ''}
            >
              {String(k + 1).padStart(2, '0')}
            </text>
          )
        })}
      </g>

      {/* ---------------- wireframe extrusion behind the "10" ---------------- */}
      {[4, 3, 2, 1].map((k) => (
        <motion.g
          key={'e' + k}
          {...(reduce
            ? { transform: `translate(${k * 7} ${k * 6})`, opacity: 0.55 - k * 0.1 }
            : {
                initial: { x: 0, y: 0, opacity: 0 },
                animate: { x: k * 7, y: k * 6, opacity: 0.55 - k * 0.1 },
                transition: { delay: T.extrude, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
              })}
        >
          <rect x="0" y="0" width="560" height="420" fill="url(#tenBrand)" mask="url(#tenOutline)" />
        </motion.g>
      ))}

      {/* ---------------- the "1" and the "0" ---------------- */}
      <g fill="none" stroke="url(#tenBrand)" strokeWidth={STROKE} strokeLinecap="round" strokeLinejoin="round" filter="url(#tenGlow)">
        <motion.path d={ONE} {...draw(T.one, 0.9, reduce)} />
        <motion.path d={ZERO} {...draw(T.zero, 1.3, reduce)} />
      </g>

      {/* light sweeping across the numerals */}
      {!reduce && (
        <g mask="url(#tenMask)">
          <rect className="ten-shine" x="-160" y="60" width="110" height="300" fill="url(#tenShineG)" style={{ animationDelay: `${T.shine}s` }} />
        </g>
      )}

      {/* a comet of light running through the strokes */}
      {!reduce && (
        <g fill="none" stroke="#eafcff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" filter="url(#tenGlow)">
          <path className="ten-comet" d={ONE} pathLength="100" style={{ animationDelay: `${T.shine}s` }} />
          <path className="ten-comet slow" d={ZERO} pathLength="100" style={{ animationDelay: `${T.shine + 0.4}s` }} />
        </g>
      )}

      {/* year counter inside the 0 */}
      <motion.g {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: T.ringStart } })}>
        <text x="340" y="207" textAnchor="middle" className="ten-year">{FOUNDED + Math.max(year, 1) - 1}</text>
        <text x="340" y="226" textAnchor="middle" className="ten-year-label">{year >= 10 ? 'YEAR TEN' : `YEAR ${String(Math.max(year, 1)).padStart(2, '0')}`}</text>
      </motion.g>

      {/* burst */}
      {!reduce &&
        PARTICLES.map((p, i) => {
          const common = {
            initial: { x: 0, y: 0, opacity: 0, scale: 0.4 },
            animate: { x: p.dx, y: p.dy, opacity: [0, 1, 0], scale: [0.4, 1.2, 0.6] },
            transition: { delay: T.burst + (i % 5) * 0.03, duration: 1.4, ease: [0.16, 1, 0.3, 1] },
          }
          return p.square ? (
            <motion.rect key={i} x={p.x - p.r} y={p.y - p.r} width={p.r * 2} height={p.r * 2} rx="1" fill={p.color} {...common} />
          ) : (
            <motion.circle key={i} cx={p.x} cy={p.y} r={p.r} fill={p.color} {...common} />
          )
        })}
    </svg>
  )
}

/* ---------------------------------------------------------------------- */
export function AnniversaryIntro({ open, onClose }) {
  const reduce = useReducedMotion()
  const ctaRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const t = setTimeout(() => ctaRef.current?.focus({ preventScroll: true }), reduce ? 50 : T.copy * 1000 + 400)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      clearTimeout(t)
    }
  }, [open, onClose, reduce])

  const copyAnim = (i) =>
    reduce ? {} : { initial: { opacity: 0, y: 18, filter: 'blur(8px)' }, animate: { opacity: 1, y: 0, filter: 'blur(0px)' }, transition: { delay: T.copy + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] } }

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="ten-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Celebrating 10 years of Trimplin"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: EASE } }}
        >
          <div className="ten-grid" aria-hidden="true" />
          <div className="ten-vignette" aria-hidden="true" />
          <span className="ten-corner tl" aria-hidden="true" />
          <span className="ten-corner tr" aria-hidden="true" />
          <span className="ten-corner bl" aria-hidden="true" />
          <span className="ten-corner br" aria-hidden="true" />

          <div className="ten-meta ten-meta-l" aria-hidden="true">
            <span>N° 10</span>
            <span>Anniversary Edition</span>
          </div>
          <button type="button" className="ten-skip" onClick={onClose}>
            Skip <span aria-hidden="true">esc</span>
          </button>

          <motion.div
            className="ten-stage"
            exit={{ scale: 0.92, y: -30, filter: 'blur(10px)', transition: { duration: 0.7, ease: EASE } }}
          >
            <TenMark reduce={reduce} />

            <div className="ten-copy">
              <motion.span className="ten-eyebrow" {...copyAnim(0)}>
                <span className="ten-eyebrow-line" /> A decade of Trimplin <span className="ten-eyebrow-line" />
              </motion.span>
              <motion.h2 {...copyAnim(1)}>
                Ten years of<br /><span className="ten-grad">growing with you.</span>
              </motion.h2>
              <motion.p {...copyAnim(2)}>
                From one office in Kolkata to clients in 17+ countries — a decade of research, design and technology. Thank you for your trust.
              </motion.p>
              <motion.div className="ten-actions" {...copyAnim(3)}>
                <button ref={ctaRef} type="button" className="btn btn-primary btn-glow" onClick={onClose}>
                  Enter Trimplin <Icon name="arrow" size={18} />
                </button>
                <Link to="/about" className="btn btn-ghost" onClick={onClose}>Our story</Link>
              </motion.div>
            </div>
          </motion.div>

          <div className="ten-meta ten-meta-r" aria-hidden="true">
            <span>22.57° N · 88.43° E</span>
            <span>Est. 2017 · Kolkata</span>
          </div>

          {!reduce && (
            <div className="ten-progress" aria-hidden="true">
              <span onAnimationEnd={onClose} />
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

/* ---------------------------------------------------------------------- */
// Persistent rotating seal in the hero. Click to replay the intro.
export function AnniversarySeal({ onClick, hidden }) {
  const text = 'TEN YEARS OF TRIMPLIN  •  2017 — 2026  •  '
  return (
    <motion.button
      type="button"
      className="ten-seal"
      onClick={onClick}
      aria-label="Replay the 10 years of Trimplin intro"
      title="Celebrating 10 years — replay"
      initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
      animate={hidden ? { opacity: 0, scale: 0.6 } : { opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: hidden ? 0 : 0.5 }}
    >
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <path id="sealCircle" d="M60 60 m-47 0 a47 47 0 1 1 94 0 a47 47 0 1 1 -94 0" />
          <linearGradient id="sealG" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor={BRAND.navy} />
            <stop offset=".35" stopColor={BRAND.blue} />
            <stop offset=".65" stopColor={BRAND.cyan} />
            <stop offset="1" stopColor={BRAND.lime} />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="58" className="ten-seal-bg" />
        <circle cx="60" cy="60" r="36" fill="none" stroke="rgba(4,214,239,.22)" />
        <g className="ten-seal-text">
          <text>
            <textPath href="#sealCircle" textLength="292" lengthAdjust="spacing">{text}</textPath>
          </text>
        </g>
        {/* mini "10" */}
        <g fill="none" stroke="url(#sealG)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M41 50 L48 44 V76" />
          <path d="M68 44 a10 10 0 0 1 10 10 v12 a10 10 0 0 1 -20 0 v-12 a10 10 0 0 1 10 -10 Z" />
        </g>
      </svg>
    </motion.button>
  )
}

// Show once per browser session.
export function useAnniversaryIntro() {
  const [open, setOpen] = useState(() => {
    try {
      return !sessionStorage.getItem(ANNIVERSARY.storageKey)
    } catch {
      return false
    }
  })
  const close = useRef(() => {
    try { sessionStorage.setItem(ANNIVERSARY.storageKey, '1') } catch { /* private mode */ }
    setOpen(false)
  }).current
  const replay = useRef(() => setOpen(true)).current
  return { open, close, replay }
}
