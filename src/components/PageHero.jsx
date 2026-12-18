import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Icon from './Icon.jsx'
import { centre, limb, rosette, LEAF_D, LEAF_RIB } from './treeKit.js'

/* ---- the branch: same Trimplin "T" styling as the home-page tree ---- */
// [P, startWidth, endWidth, growDelay]. The bough enters from the right edge.
const LIMBS = [
  [[[530, 396], [440, 372], [360, 322], [300, 252]], 24, 10, 0.15], // bough
  [[[392, 340], [360, 300], [362, 252], [380, 200]], 10, 2.5, 0.75],
  [[[302, 256], [252, 206], [228, 150], [240, 84]], 12, 6, 0.8], // rises into the crown
  [[[300, 254], [258, 254], [210, 242], [160, 210]], 10, 2.5, 0.9],
  [[[240, 146], [212, 126], [190, 102], [172, 62]], 5, 1.5, 1.25],
  [[[206, 232], [184, 214], [154, 204], [122, 206]], 4.5, 1.2, 1.3],
  [[[340, 296], [322, 276], [304, 270], [284, 276]], 4.5, 1.2, 1.35],
]
// The crown: a lime curl like the top of the Trimplin "T".
const CURL = [[240, 86], [266, 40], [344, 22], [370, 70]]
const BUDS = [[380, 200], [160, 210], [172, 62], [122, 206], [370, 70]]
const PH_LEAVES = [
  ...rosette([380, 200], -60, 0.85),
  ...rosette([160, 210], -150, 0.85),
  ...rosette([172, 62], -120, 0.8),
  ...rosette([370, 70], 40, 0.8),
  [122, 206, 170, 0.8], [124, 204, 220, 0.65], [284, 276, 170, 0.75], [286, 274, 120, 0.6],
  [440, 372, 110, 0.7], [470, 384, 80, 0.6], [330, 300, -150, 0.6], [236, 120, -20, 0.65],
]
const phFill = (y) => (y < 110 ? 'url(#phLfLime)' : y < 220 ? 'url(#phLfGreen)' : 'url(#phLfCyan)')

function BranchArt() {
  const reduce = useReducedMotion()
  const grow = (delay, duration) =>
    reduce ? {} : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { delay, duration, ease: [0.65, 0, 0.35, 1] } }

  return (
    <svg className="page-hero-branch" viewBox="0 0 500 400" aria-hidden="true">
      <defs>
        <linearGradient id="phWood" gradientUnits="userSpaceOnUse" x1="520" y1="400" x2="200" y2="60">
          <stop offset="0" stopColor="#0a3f8f" />
          <stop offset=".35" stopColor="#0277ac" />
          <stop offset=".65" stopColor="#04c2e6" />
          <stop offset="1" stopColor="#12d39a" />
        </linearGradient>
        <linearGradient id="phCrown" gradientUnits="userSpaceOnUse" x1="236" y1="80" x2="372" y2="40">
          <stop offset="0" stopColor="#12d39a" />
          <stop offset=".5" stopColor="#5ce05a" />
          <stop offset="1" stopColor="#b8f007" />
        </linearGradient>
        <linearGradient id="phSheen" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".35" stopColor="#fff" stopOpacity=".25" />
          <stop offset=".6" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="phLfLime" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d6ff4a" /><stop offset="1" stopColor="#6fd62a" /></linearGradient>
        <linearGradient id="phLfGreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8ef06a" /><stop offset="1" stopColor="#10c08f" /></linearGradient>
        <linearGradient id="phLfCyan" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5df0d0" /><stop offset="1" stopColor="#04a9d6" /></linearGradient>
        <radialGradient id="phBud">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".35" stopColor="#c9fbff" stopOpacity=".9" />
          <stop offset=".6" stopColor="#04d6ef" stopOpacity=".35" />
          <stop offset="1" stopColor="#04d6ef" stopOpacity="0" />
        </radialGradient>
        <filter id="phGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <mask id="phGrow" maskUnits="userSpaceOnUse" x="-20" y="-20" width="580" height="460">
          <g fill="none" stroke="#fff" strokeLinecap="round">
            {LIMBS.map(([P, w0, , d], i) => <motion.path key={i} d={centre(P)} strokeWidth={w0 * 2 + 12} {...grow(d, 1.0)} />)}
            <motion.path d={centre(CURL)} strokeWidth="30" {...grow(1.3, 0.8)} />
          </g>
        </mask>
      </defs>

      <g mask="url(#phGrow)">
        <g fill="url(#phWood)" filter="url(#phGlow)">
          {LIMBS.map(([P, w0, w1], i) => <path key={i} d={limb(P, w0, w1)} />)}
        </g>
        <path d={limb(CURL, 9, 2)} fill="url(#phCrown)" filter="url(#phGlow)" />
        <g fill="url(#phSheen)">
          {LIMBS.slice(0, 4).map(([P, w0, w1], i) => <path key={i} d={limb(P, w0, w1)} />)}
        </g>
      </g>

      {/* sap flowing out along the bough */}
      {!reduce &&
        [LIMBS[0][0], LIMBS[2][0], CURL].map((P, i) => (
          <circle key={'s' + i} r="2.4" fill="#eaffff" opacity="0">
            <animateMotion dur={`${2.6 + i * 0.5}s`} begin={`${1.8 + i * 0.4}s`} repeatCount="indefinite" path={centre(P)} />
            <animate attributeName="opacity" values="0;1;1;0" dur={`${2.6 + i * 0.5}s`} begin={`${1.8 + i * 0.4}s`} repeatCount="indefinite" />
          </circle>
        ))}

      {PH_LEAVES.map(([x, y, r, s], i) => (
        <g key={'l' + i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s * 1.2})`}>
          <g className="leaf-sway" style={{ animationDelay: `${(i % 7) * -0.6}s`, animationDuration: `${4 + (i % 5) * 0.7}s` }}>
            <motion.g
              style={{ originX: 0, originY: 0.5 }}
              {...(reduce ? {} : { initial: { scale: 0, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { delay: 1.5 + (i % 10) * 0.05, type: 'spring', stiffness: 180, damping: 13 } })}
            >
              <path d={LEAF_D} fill={phFill(y)} opacity=".95" />
              <path d={LEAF_RIB} fill="none" stroke="#02233f" strokeOpacity=".35" strokeWidth=".9" strokeLinecap="round" />
            </motion.g>
          </g>
        </g>
      ))}

      {BUDS.map(([x, y], i) => (
        <g key={'b' + i}>
          <motion.circle cx={x} cy={y} r="18" fill="url(#phBud)" {...(reduce ? {} : { initial: { scale: 0 }, animate: { scale: [0, 1.25, 1] }, transition: { delay: 1.6 + i * 0.12, duration: 0.6 } })} />
          <circle cx={x} cy={y} r="4.5" fill="#fff">
            {!reduce && <animate attributeName="r" values="3.5;5.5;3.5" dur="2.6s" begin={`${i * 0.45}s`} repeatCount="indefinite" />}
          </circle>
        </g>
      ))}
    </svg>
  )
}

// Inner-page header with a growing branch graphic on the right.
export default function PageHero({ eyebrow, title, text, crumbs = [], children }) {
  return (
    <section className="page-hero">
      <div className="page-hero-glow" aria-hidden="true" />
      <BranchArt />
      <div className="container page-hero-inner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}>
              <Icon name="arrow" size={12} />
              {c.to ? <Link to={c.to}>{c.label}</Link> : c.label}
            </span>
          ))}
        </nav>
        <motion.span className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Icon name="leaf" size={14} /> {eyebrow}
        </motion.span>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }}>
          {title}
        </motion.h1>
        {text && (
          <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}>
            {text}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }}>
            {children}
          </motion.div>
        )}
      </div>
    </section>
  )
}
