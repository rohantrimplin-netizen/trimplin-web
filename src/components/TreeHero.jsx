import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

// The signature "growing tree" graphic. The trunk grows from the roots,
// branches spread out, and each branch tip blossoms into a Trimplin service.
const W = 600
const H = 640

const trunk = 'M300 600 C302 540 294 480 300 410 C305 350 296 300 300 240 C302 200 299 160 300 120'
const branches = [
  { d: 'M300 440 C260 425 205 410 150 350', tip: [150, 350] },
  { d: 'M300 415 C345 398 405 385 458 322', tip: [458, 322] },
  { d: 'M300 330 C268 300 230 262 196 196', tip: [196, 196] },
  { d: 'M300 300 C336 268 372 232 404 168', tip: [404, 168] },
]
const twigs = [
  'M205 405 C190 410 165 412 140 404',
  'M412 380 C430 388 455 392 478 386',
  'M240 268 C222 268 205 262 188 250',
  'M360 240 C378 244 398 242 418 232',
  'M300 200 C285 185 280 170 268 150',
  'M300 180 C315 168 322 150 334 136',
]
const roots = [
  'M300 600 C270 610 230 612 170 630',
  'M300 600 C330 610 372 612 430 630',
  'M300 600 C290 615 270 625 250 640',
  'M300 600 C310 615 330 625 352 640',
  'M300 600 C250 600 190 598 110 612',
  'M300 600 C350 600 410 598 490 612',
]

const leafSpots = [
  [140, 404, -20], [128, 340, 30], [168, 330, -60], [478, 386, 15], [470, 300, -30], [440, 310, 60],
  [188, 250, -10], [180, 186, 40], [214, 178, -40], [418, 232, 20], [396, 152, -50], [422, 160, 30],
  [268, 150, -30], [334, 136, 30], [300, 108, 0], [282, 118, -60], [318, 116, 60],
]

const labels = [
  { tip: branches[0].tip, title: 'Academic Writing', icon: 'book', to: '/academic-writing-services-kolkata', side: 'left' },
  { tip: branches[1].tip, title: 'Journal Publication', icon: 'journal', to: '/journal-publication-readiness-kolkata', side: 'right' },
  { tip: branches[2].tip, title: 'Graphics Design', icon: 'pen', to: '/graphics-designing-kolkata', side: 'left' },
  { tip: branches[3].tip, title: 'IT & Development', icon: 'code', to: '/it-development-services-kolkata', side: 'right' },
]

const draw = (delay, duration = 1.4) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { pathLength: { delay, duration, ease: [0.65, 0, 0.35, 1] }, opacity: { delay, duration: 0.2 } },
})

export default function TreeHero({ children }) {
  return (
    <div className="tree-hero">
      <div className="beam" aria-hidden="true" />
      <div className="beam beam-soft" aria-hidden="true" />
      <svg viewBox={`0 0 ${W} ${H}`} className="tree-svg" role="img" aria-label="A tree growing into Trimplin's four services">
        <defs>
          <linearGradient id="trunkG" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#3a8590" />
            <stop offset=".6" stopColor="#5bbf8a" />
            <stop offset="1" stopColor="#b6f7c1" />
          </linearGradient>
          <linearGradient id="branchG" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6fd483" />
            <stop offset="1" stopColor="#3a8590" />
          </linearGradient>
          <radialGradient id="nodeG">
            <stop offset="0" stopColor="#eafff0" />
            <stop offset=".5" stopColor="#7be08f" />
            <stop offset="1" stopColor="#7be08f" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="groundG">
            <stop offset="0" stopColor="#6fd483" stopOpacity=".55" />
            <stop offset="1" stopColor="#6fd483" stopOpacity="0" />
          </radialGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <ellipse cx="300" cy="612" rx="260" ry="40" fill="url(#groundG)" />

        {/* roots */}
        <g fill="none" stroke="url(#branchG)" strokeWidth="2" strokeLinecap="round" opacity=".55">
          {roots.map((d, i) => <motion.path key={d} d={d} {...draw(0.1 + i * 0.05, 1.1)} />)}
        </g>

        {/* trunk */}
        <motion.path d={trunk} fill="none" stroke="url(#trunkG)" strokeWidth="10" strokeLinecap="round" filter="url(#glow)" {...draw(0.4, 1.6)} />

        {/* branches */}
        <g fill="none" stroke="url(#branchG)" strokeWidth="5" strokeLinecap="round" filter="url(#glow)">
          {branches.map((b, i) => <motion.path key={b.d} d={b.d} {...draw(1.1 + i * 0.18, 1.1)} />)}
        </g>
        <g fill="none" stroke="url(#branchG)" strokeWidth="2.5" strokeLinecap="round" opacity=".85">
          {twigs.map((d, i) => <motion.path key={d} d={d} {...draw(1.8 + i * 0.1, 0.8)} />)}
        </g>

        {/* data flowing through the tree */}
        {[trunk, ...branches.map((b) => b.d)].map((d, i) => (
          <circle key={'p' + i} r={i === 0 ? 3.5 : 2.6} fill="#d9ffe1" opacity=".9">
            <animateMotion dur={`${2.6 + i * 0.4}s`} begin={`${2.4 + i * 0.3}s`} repeatCount="indefinite" path={d} keyPoints={i === 0 ? '1;0' : '0;1'} keyTimes="0;1" calcMode="linear" />
          </circle>
        ))}

        {/* leaves */}
        {leafSpots.map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <motion.path
              d="M0 0 C6 -9 17 -9 22 0 C17 9 6 9 0 0Z"
              fill={i % 3 === 0 ? '#9ef0ac' : i % 3 === 1 ? '#5cc39a' : '#3a8590'}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.85 }}
              transition={{ delay: 2.2 + i * 0.06, type: 'spring', stiffness: 200, damping: 12 }}
              style={{ originX: 0, originY: 0.5 }}
            />
          </g>
        ))}

        {/* crown */}
        <motion.circle cx="300" cy="112" r="26" fill="url(#nodeG)" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.4, duration: 0.6 }} />

        {/* branch tip nodes */}
        {branches.map((b, i) => (
          <g key={'n' + i}>
            <motion.circle cx={b.tip[0]} cy={b.tip[1]} r="22" fill="url(#nodeG)" initial={{ scale: 0 }} animate={{ scale: [0, 1.2, 1] }} transition={{ delay: 2 + i * 0.18, duration: 0.6 }} />
            <circle cx={b.tip[0]} cy={b.tip[1]} r="6" fill="#eafff0">
              <animate attributeName="r" values="5;8;5" dur="2.4s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
            </circle>
          </g>
        ))}
      </svg>

      {labels.map((l, i) => (
        <motion.div
          key={l.title}
          className={`tree-label ${l.side}`}
          style={{ left: `${(l.tip[0] / W) * 100}%`, top: `${(l.tip[1] / H) * 100}%` }}
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 2.4 + i * 0.15, duration: 0.6 }}
        >
          <div className="tree-label-pos">
            <Link to={l.to} className="tree-chip">
              <span className="tree-chip-icon"><Icon name={l.icon} size={16} /></span>
              {l.title}
            </Link>
          </div>
        </motion.div>
      ))}
      <motion.div
        className="tree-root-label"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Rooted in Kolkata · Growing in 17+ countries
      </motion.div>
      {children}
    </div>
  )
}
