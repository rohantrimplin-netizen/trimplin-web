import { motion, useReducedMotion } from 'framer-motion'
import { Counter } from './ui.jsx'
import { stats } from '../data/site.js'

/* A decade of growth: one column per year from 2017 to 2026, rising like
   seedlings into saplings, with the milestones of the story marked on top. */
const YEARS = Array.from({ length: 10 }, (_, i) => 2017 + i)
const MILESTONES = { 2017: 'Founded', 2019: 'Design', 2021: 'IT', 2023: 'Global', 2026: '10 years' }
const COLORS = ['#0a3f8f', '#0277ac', '#0590c4', '#04aad8', '#04c2e6', '#12d39a', '#3ddc6a', '#6fe04a', '#97ea2a', '#b8f007']

const BASE = 352
const COL_W = 30
const STEP = 46
const X0 = 32
const heightOf = (i) => 34 + Math.pow(i / 9, 1.6) * 236
const colX = (i) => X0 + i * STEP
const topOf = (i) => BASE - heightOf(i)

const trend = YEARS.map((_, i) => `${i ? 'L' : 'M'}${colX(i) + COL_W / 2} ${topOf(i) - 30}`).join(' ')
const statLabels = ['Since 2017', 'Every year', 'And counting', 'Worldwide']

function Sprout({ x, y, size, delay, reduce }) {
  const s = 0.55 + size * 0.75
  return (
    <motion.g
      transform={`translate(${x} ${y})`}
      {...(reduce ? {} : { initial: { opacity: 0, scale: 0 }, whileInView: { opacity: 1, scale: 1 }, viewport: { once: true }, transition: { delay, type: 'spring', stiffness: 200, damping: 12 } })}
    >
      <g transform={`scale(${s})`}>
        <path d="M0 0 V-16" stroke="#9ef0ac" strokeWidth="2" strokeLinecap="round" />
        <path d="M0 -9 C-4 -14 -12 -15 -15 -11 C-11 -6 -4 -6 0 -9Z" fill="#6fe04a" />
        <path d="M0 -13 C4 -19 12 -20 15 -16 C11 -10 4 -10 0 -13Z" fill="#b8f007" />
      </g>
    </motion.g>
  )
}

export default function GrowthTimeline() {
  const reduce = useReducedMotion()
  return (
    <div className="rings-wrap">
      <div className="decade-visual" aria-hidden="true">
        <svg viewBox="0 0 520 400">
          <defs>
            <linearGradient id="decTrend" x1="0" x2="1">
              <stop offset="0" stopColor="#04c2e6" />
              <stop offset="1" stopColor="#b8f007" />
            </linearGradient>
            <linearGradient id="decFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity=".25" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* soft guide lines */}
          {[0, 1, 2, 3].map((k) => (
            <line key={k} x1="16" x2="504" y1={BASE - 70 * (k + 1)} y2={BASE - 70 * (k + 1)} stroke="currentColor" strokeOpacity=".08" strokeDasharray="3 7" />
          ))}
          {/* soil */}
          <rect x="10" y={BASE} width="500" height="3" rx="1.5" fill="#3a8590" opacity=".6" />

          {YEARS.map((y, i) => {
            const h = heightOf(i)
            const x = colX(i)
            const d = 0.1 + i * 0.09
            return (
              <g key={y}>
                <motion.rect
                  x={x} width={COL_W} rx="8"
                  y={BASE - h} height={h}
                  fill={COLORS[i]}
                  style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
                  {...(reduce ? {} : { initial: { scaleY: 0 }, whileInView: { scaleY: 1 }, viewport: { once: true }, transition: { delay: d, duration: 0.8, ease: [0.22, 1, 0.36, 1] } })}
                />
                <motion.rect
                  x={x + 4} width="7" rx="3.5" y={BASE - h + 6} height={Math.max(h - 12, 0)} fill="url(#decFade)"
                  {...(reduce ? {} : { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: { once: true }, transition: { delay: d + 0.6 } })}
                />
                <Sprout x={x + COL_W / 2} y={BASE - h} size={i / 9} delay={d + 0.7} reduce={reduce} />
                <text x={x + COL_W / 2} y={BASE + 22} textAnchor="middle" className={`decade-year ${MILESTONES[y] ? 'on' : ''}`}>
                  {`'${String(y).slice(2)}`}
                </text>
                {MILESTONES[y] && (
                  <motion.text
                    x={x + COL_W / 2} y={BASE - h - (i > 6 ? 46 : 32)} textAnchor="middle" className="decade-tag"
                    {...(reduce ? {} : { initial: { opacity: 0, y: 6 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: d + 0.9 } })}
                  >
                    {MILESTONES[y]}
                  </motion.text>
                )}
              </g>
            )
          })}

          {/* rising trend line through the canopy */}
          <motion.path
            d={trend} fill="none" stroke="url(#decTrend)" strokeWidth="2" strokeDasharray="5 6" strokeLinecap="round" opacity=".7"
            {...(reduce ? {} : { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true }, transition: { delay: 0.9, duration: 1.6 } })}
          />
          <text x="16" y="28" className="decade-caption">2017 → 2026 · a decade of growth</text>
        </svg>
      </div>
      <div className="rings-stats">
        {stats.map((s, i) => (
          <div className="ring-stat" key={s.label}>
            <span className="ring-index">{statLabels[i] || ''}</span>
            <strong><Counter value={s.value} decimals={s.decimals || 0} suffix={s.suffix} /></strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
