import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, animate, useReducedMotion } from 'framer-motion'
import Icon from './Icon.jsx'

/* =====================================================================
   10 YEARS OF TRIMPLIN
   "1" — a trunk that grows up out of its roots.
   "0" — a cross-section of that trunk that rolls in from the right,
         laying down one growth ring per year, pith outwards (01 → 10).
   ===================================================================== */

export const ANNIVERSARY = { years: 10, storageKey: 'trimplin-10y-intro' }

const EASE = [0.65, 0, 0.35, 1]
const GROUND = 300

// ---- geometry ----------------------------------------------------------
const ONE_X = 168
const trunk = `M${ONE_X} ${GROUND} C${ONE_X + 3} 230 ${ONE_X - 3} 140 ${ONE_X} 64`
const flag = `M${ONE_X - 2} 70 C${ONE_X - 22} 88 ${ONE_X - 40} 100 ${ONE_X - 62} 108`
const grain = [
  `M${ONE_X - 6} 290 C${ONE_X - 4} 220 ${ONE_X - 8} 150 ${ONE_X - 5} 84`,
  `M${ONE_X + 6} 286 C${ONE_X + 8} 210 ${ONE_X + 4} 140 ${ONE_X + 6} 96`,
]
const roots = [
  `M${ONE_X} ${GROUND} C${ONE_X - 20} 312 ${ONE_X - 52} 318 ${ONE_X - 96} 336`,
  `M${ONE_X} ${GROUND} C${ONE_X + 20} 312 ${ONE_X + 50} 318 ${ONE_X + 92} 332`,
  `M${ONE_X} ${GROUND} C${ONE_X - 6} 318 ${ONE_X - 18} 334 ${ONE_X - 34} 352`,
  `M${ONE_X} ${GROUND} C${ONE_X + 6} 318 ${ONE_X + 20} 336 ${ONE_X + 30} 354`,
  `M${ONE_X} ${GROUND} C${ONE_X - 40} 304 ${ONE_X - 90} 304 ${ONE_X - 140} 314`,
  `M${ONE_X - 60} 318 C${ONE_X - 70} 330 ${ONE_X - 74} 340 ${ONE_X - 86} 350`,
]
const flagLeaves = [
  [ONE_X - 62, 108, 160], [ONE_X - 40, 98, -140], [ONE_X - 26, 90, 150],
]

const ZERO = { cx: 352, cy: 182, rx: 80, ry: 118 }

// Slightly irregular ellipse, like a real growth ring. Starts at 12 o'clock.
function ringPath(scale, seed) {
  const pts = []
  const n = 96
  for (let i = 0; i <= n; i++) {
    const a = -Math.PI / 2 + (i / n) * Math.PI * 2
    const w = 1 + 0.014 * Math.sin(3 * a + seed) + 0.009 * Math.sin(7 * a + seed * 2.3) + 0.005 * Math.sin(13 * a + seed)
    const x = ZERO.cx + ZERO.rx * scale * w * Math.cos(a)
    const y = ZERO.cy + ZERO.ry * scale * w * Math.sin(a)
    pts.push(`${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join(' ') + 'Z'
}

// year 1 = innermost ring, year 10 = outer bark
const rings = Array.from({ length: 10 }, (_, k) => ({
  d: ringPath(0.56 + k * (0.44 / 9), k * 1.7 + 0.4),
  width: k === 9 ? 5.5 : 1.3 + k * 0.14,
  opacity: k === 9 ? 1 : 0.45 + k * 0.05,
}))

// ---- timing (seconds) --------------------------------------------------
const T = {
  ground: 0.2,
  roots: 0.45,
  trunk: 1.0,
  flag: 2.0,
  zeroIn: 1.35,
  ringStart: 1.7,
  ringStep: 0.16,
  copy: 3.55,
}
const COUNT_DURATION = T.ringStep * 9 + 0.6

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
      onUpdate: (v) => setYear(Math.max(1, Math.ceil(v))),
    })
    return () => c.stop()
  }, [reduce])

  return (
    <svg viewBox="0 0 520 380" className="ten-svg" aria-hidden="true">
      <defs>
        <linearGradient id="tenTrunk" gradientUnits="userSpaceOnUse" x1="0" y1="310" x2="0" y2="50">
          <stop offset="0" stopColor="#2f6f78" />
          <stop offset=".55" stopColor="#5bbf8a" />
          <stop offset="1" stopColor="#c8ffd3" />
        </linearGradient>
        <linearGradient id="tenRing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b6f7c1" />
          <stop offset=".5" stopColor="#6fd483" />
          <stop offset="1" stopColor="#3a8590" />
        </linearGradient>
        <radialGradient id="tenCore">
          <stop offset="0" stopColor="#6fd483" stopOpacity=".35" />
          <stop offset="1" stopColor="#6fd483" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tenGround" x1="0" x2="1">
          <stop offset="0" stopColor="#6fd483" stopOpacity="0" />
          <stop offset=".5" stopColor="#9ef0ac" stopOpacity=".7" />
          <stop offset="1" stopColor="#6fd483" stopOpacity="0" />
        </linearGradient>
        <filter id="tenGlow" filterUnits="userSpaceOnUse" x="-40" y="-40" width="600" height="460">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <clipPath id="belowGround"><rect x="0" y={GROUND} width="520" height="80" /></clipPath>
      </defs>

      {/* ground line */}
      <motion.path
        d={`M20 ${GROUND} H500`}
        stroke="url(#tenGround)"
        strokeWidth="1"
        {...(reduce ? {} : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { delay: T.ground, duration: 1.2, ease: EASE } })}
      />
      {/* soil fade below the line */}
      <rect x="20" y={GROUND} width="480" height="80" fill="url(#tenCore)" opacity=".25" clipPath="url(#belowGround)" />

      {/* ---------------- "1" : roots → trunk → flag ---------------- */}
      <g fill="none" stroke="url(#tenRing)" strokeLinecap="round" opacity=".7">
        {roots.map((d, i) => (
          <motion.path key={d} d={d} strokeWidth={i < 2 ? 3 : 2} {...draw(T.roots + i * 0.06, 0.9, reduce)} />
        ))}
      </g>

      <motion.path d={trunk} fill="none" stroke="url(#tenTrunk)" strokeWidth="30" strokeLinecap="round" filter="url(#tenGlow)" {...draw(T.trunk, 1.2, reduce)} />
      <g fill="none" stroke="#04130d" strokeOpacity=".35" strokeWidth="1.4" strokeLinecap="round">
        {grain.map((d, i) => <motion.path key={d} d={d} {...draw(T.trunk + 0.25 + i * 0.1, 1.1, reduce)} />)}
      </g>
      <motion.path d={flag} fill="none" stroke="url(#tenTrunk)" strokeWidth="15" strokeLinecap="round" {...draw(T.flag, 0.6, reduce)} />

      {flagLeaves.map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <motion.path
            d="M0 0 C7 -10 19 -10 25 0 C19 10 7 10 0 0Z"
            fill={i === 1 ? '#3a8590' : '#9ef0ac'}
            style={{ originX: 0, originY: 0.5 }}
            {...(reduce ? {} : { initial: { scale: 0, opacity: 0 }, animate: { scale: 1, opacity: 0.9 }, transition: { delay: T.flag + 0.35 + i * 0.1, type: 'spring', stiffness: 220, damping: 13 } })}
          />
        </g>
      ))}

      {/* sap rising through the trunk */}
      {!reduce && (
        <circle r="3" fill="#eafff0" opacity="0">
          <animateMotion dur="2.2s" begin={`${T.copy}s`} repeatCount="indefinite" path={trunk} keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
          <animate attributeName="opacity" values="0;1;1;0" dur="2.2s" begin={`${T.copy}s`} repeatCount="indefinite" />
        </circle>
      )}

      {/* ---------------- "0" : a trunk slice rolling in ---------------- */}
      <motion.g
        {...(reduce ? {} : { initial: { x: 240, rotate: 140, opacity: 0 }, animate: { x: 0, rotate: 0, opacity: 1 }, transition: { delay: T.zeroIn, duration: 1.6, ease: [0.16, 1, 0.3, 1] } })}
      >
        <ellipse cx={ZERO.cx} cy={ZERO.cy} rx={ZERO.rx * 0.5} ry={ZERO.ry * 0.5} fill="url(#tenCore)" />
        <g fill="none" stroke="url(#tenRing)" strokeLinecap="round">
          {rings.map((r, k) => (
            <motion.path
              key={k}
              d={r.d}
              strokeWidth={r.width}
              strokeOpacity={r.opacity}
              filter={k === 9 ? 'url(#tenGlow)' : undefined}
              {...draw(T.ringStart + k * T.ringStep, 0.75, reduce)}
            />
          ))}
        </g>
        {/* medullary rays — the radial cracks you see in a real trunk slice */}
        <g stroke="#9ef0ac" strokeOpacity=".18" strokeWidth="1">
          {[-60, 20, 115, 200].map((a) => {
            const rad = (a * Math.PI) / 180
            const p = (s) => [ZERO.cx + ZERO.rx * s * Math.cos(rad), ZERO.cy + ZERO.ry * s * Math.sin(rad)]
            const [x1, y1] = p(0.6)
            const [x2, y2] = p(0.93)
            return <motion.line key={a} x1={x1} y1={y1} x2={x2} y2={y2} {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: T.copy - 0.3 } })} />
          })}
        </g>
      </motion.g>

      {/* ring counter HUD */}
      <motion.g
        className="ten-hud"
        {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: T.ringStart } })}
      >
        <path d={`M${ZERO.cx + ZERO.rx + 6} 92 L${ZERO.cx + ZERO.rx + 26} 72 H508`} fill="none" stroke="#9ef0ac" strokeOpacity=".35" strokeWidth="1" />
        <circle cx={ZERO.cx + ZERO.rx + 6} cy="92" r="2.5" fill="#9ef0ac" />
        <text x="508" y="64" textAnchor="end" className="ten-hud-label">GROWTH RING</text>
        <text x="508" y="90" textAnchor="end" className="ten-hud-value">
          {String(year).padStart(2, '0')}<tspan className="ten-hud-of"> / 10</tspan>
        </text>
      </motion.g>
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
                Ten years of<br /><span className="grad-text">growing with you.</span>
              </motion.h2>
              <motion.p {...copyAnim(2)}>
                One root in Kolkata, ten rings of growth, clients in 17+ countries. Thank you for a decade of trust.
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
            <span>Rooted in Kolkata</span>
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
  const text = 'TEN YEARS OF TRIMPLIN  •  ROOTED IN GROWTH  •  '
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
            <stop offset="0" stopColor="#3a8590" />
            <stop offset="1" stopColor="#b6f7c1" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="58" className="ten-seal-bg" />
        <circle cx="60" cy="60" r="36" fill="none" stroke="rgba(158,240,172,.18)" />
        <g className="ten-seal-text">
          <text>
            <textPath href="#sealCircle" textLength="292" lengthAdjust="spacing">{text}</textPath>
          </text>
        </g>
        {/* mini 1 */}
        <path d="M47 78 V43 M47 45 L39 51" stroke="url(#sealG)" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M39 79 Q47 75 55 79" stroke="#6fd483" strokeOpacity=".6" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        {/* mini 0 rings */}
        {[1, 0.82, 0.64].map((s, i) => (
          <ellipse key={s} cx="70" cy="61" rx={11 * s} ry={17.5 * s} fill="none" stroke="url(#sealG)" strokeWidth={i === 0 ? 3.4 : 1.2} strokeOpacity={i === 0 ? 1 : 0.7} />
        ))}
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
