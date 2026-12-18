import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { centre, limb, rosette, LEAF_D, LEAF_RIB } from './treeKit.js'

/* =====================================================================
   Hero tree, drawn in the Trimplin "T" style:
   - a tapered trunk that runs navy → blue → cyan like the logo's stem
   - a sweeping lime → green crown that curls over like the logo's top bar
   - four branches whose tips blossom into Trimplin's services
   All wood is drawn as filled, tapered shapes (not flat lines) and is
   revealed by animated strokes in a mask, so it still "grows".
   ===================================================================== */
const W = 600
const H = 640

// ---- the tree ------------------------------------------------------------
const TRUNK = [[300, 612], [292, 470], [312, 300], [300, 100]]
const CROWN_L = [[178, 66], [222, 98], [262, 106], [300, 99]] // the thick head of the "T"
const CROWN_R = [[300, 99], [372, 86], [474, 30], [462, 110]] // sweeping curl to the right

const BRANCHES = [
  { P: [[298, 462], [248, 452], [168, 420], [150, 350]], w: [15, 3] },
  { P: [[302, 432], [362, 420], [442, 390], [458, 322]], w: [15, 3] },
  { P: [[299, 330], [262, 312], [200, 272], [196, 196]], w: [12, 2.5] },
  { P: [[301, 300], [340, 282], [400, 240], [404, 168]], w: [12, 2.5] },
]
const TWIGS = [
  [[226, 440], [208, 432], [188, 436], [170, 452]],
  [[398, 406], [420, 400], [442, 406], [458, 424]],
  [[232, 290], [214, 282], [204, 266], [210, 248]],
  [[364, 262], [384, 256], [404, 262], [418, 278]],
  [[302, 210], [284, 194], [272, 178], [266, 156]],
  [[301, 190], [318, 176], [330, 160], [338, 142]],
]
const ROOTS = [
  { P: [[300, 604], [268, 614], [220, 620], [158, 634]], w: [13, 1.5] },
  { P: [[300, 604], [334, 614], [382, 620], [444, 634]], w: [13, 1.5] },
  { P: [[298, 608], [290, 620], [278, 630], [264, 642]], w: [9, 1] },
  { P: [[302, 608], [312, 620], [326, 630], [342, 642]], w: [9, 1] },
  { P: [[296, 604], [248, 604], [180, 600], [110, 612]], w: [8, 1] },
  { P: [[304, 604], [352, 604], [420, 600], [490, 612]], w: [8, 1] },
]

const TIPS = BRANCHES.map((b) => b.P[3])

// Leaves: [x, y, rotation, scale]. Clusters at each blossoming tip, plus foliage along the limbs.
const LEAVES = [
  ...rosette(TIPS[0], -150),
  ...rosette(TIPS[1], -30),
  ...rosette(TIPS[2], -120, 0.9),
  ...rosette(TIPS[3], -60, 0.9),
  // along limbs and twigs
  [170, 452, 150, 0.9], [176, 446, 200, 0.75], [458, 424, 30, 0.9], [452, 420, -20, 0.75],
  [210, 248, -110, 0.85], [206, 258, -160, 0.7], [418, 278, 40, 0.85], [414, 270, -10, 0.7],
  [266, 156, -110, 0.9], [262, 166, -160, 0.7], [338, 142, -60, 0.9], [342, 150, -10, 0.7],
  [228, 436, 120, 0.6], [402, 404, 60, 0.6], [246, 300, 200, 0.6], [356, 270, -20, 0.6],
  // crown foliage — the top of the "T" sprouting
  [178, 66, 200, 0.95], [184, 60, 150, 0.8], [190, 74, 240, 0.7],
  [462, 110, 70, 0.95], [468, 102, 20, 0.8], [454, 116, 120, 0.7],
  [300, 99, -90, 0.8], [290, 96, -130, 0.65], [312, 96, -50, 0.65],
]
// Colour leaves by height, like the logo: lime up top, green, cyan, then blue lower down.
const leafFill = (y) => (y < 130 ? 'url(#lfLime)' : y < 260 ? 'url(#lfGreen)' : y < 380 ? 'url(#lfCyan)' : 'url(#lfBlue)')

const SPORES = Array.from({ length: 10 }, (_, i) => ({
  x: 140 + ((i * 53) % 330),
  y: 420 + ((i * 37) % 160),
  r: 1.4 + (i % 3) * 0.7,
  dur: 7 + (i % 4) * 1.6,
  delay: (i * 0.9) % 6,
  c: ['#b8f007', '#04d6ef', '#12d39a'][i % 3],
}))

const labels = [
  { tip: TIPS[0], title: 'Academic Writing', icon: 'book', to: '/academic-writing-services-kolkata', side: 'left' },
  { tip: TIPS[1], title: 'Journal Publication', icon: 'journal', to: '/journal-publication-readiness-kolkata', side: 'right' },
  { tip: TIPS[2], title: 'Graphics Design', icon: 'pen', to: '/graphics-designing-kolkata', side: 'left' },
  { tip: TIPS[3], title: 'IT & Development', icon: 'code', to: '/it-development-services-kolkata', side: 'right' },
]

const EASE = [0.65, 0, 0.35, 1]
const grow = (delay, duration, reduce) =>
  reduce
    ? {}
    : {
        initial: { pathLength: 0 },
        animate: { pathLength: 1 },
        transition: { delay, duration, ease: EASE },
      }

export default function TreeHero({ children }) {
  const reduce = useReducedMotion()

  return (
    <div className="tree-hero">
      <div className="beam beam-soft" aria-hidden="true" />
      <svg viewBox={`0 0 ${W} ${H}`} className="tree-svg" role="img" aria-label="A tree in Trimplin's colours, its branches growing into Trimplin's four services">
        <defs>
          {/* wood: the logo's stem, cyan at the top → navy at the root */}
          <linearGradient id="woodG" gradientUnits="userSpaceOnUse" x1="0" y1="640" x2="0" y2="80">
            <stop offset="0" stopColor="#0a3f8f" />
            <stop offset=".3" stopColor="#0277ac" />
            <stop offset=".62" stopColor="#04c2e6" />
            <stop offset=".85" stopColor="#12d39a" />
            <stop offset="1" stopColor="#7fe04a" />
          </linearGradient>
          {/* crown: the logo's top bar, green on the left → lime on the curl */}
          <linearGradient id="crownG" gradientUnits="userSpaceOnUse" x1="170" y1="100" x2="480" y2="60">
            <stop offset="0" stopColor="#0fd0b4" />
            <stop offset=".45" stopColor="#3ddc6a" />
            <stop offset="1" stopColor="#b8f007" />
          </linearGradient>
          {/* bark sheen: a soft light down the left of every limb */}
          <linearGradient id="sheenG" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".35" stopColor="#fff" stopOpacity=".28" />
            <stop offset=".6" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lfLime" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d6ff4a" /><stop offset="1" stopColor="#6fd62a" /></linearGradient>
          <linearGradient id="lfGreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8ef06a" /><stop offset="1" stopColor="#10c08f" /></linearGradient>
          <linearGradient id="lfCyan" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5df0d0" /><stop offset="1" stopColor="#04a9d6" /></linearGradient>
          <linearGradient id="lfBlue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#38d9f0" /><stop offset="1" stopColor="#0670b0" /></linearGradient>
          <radialGradient id="budG">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset=".35" stopColor="#c9fbff" stopOpacity=".9" />
            <stop offset=".6" stopColor="#04d6ef" stopOpacity=".35" />
            <stop offset="1" stopColor="#04d6ef" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="canopyG" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#04d6ef" stopOpacity=".18" />
            <stop offset=".6" stopColor="#12d39a" stopOpacity=".07" />
            <stop offset="1" stopColor="#12d39a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="crownGlowG" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#b8f007" stopOpacity=".22" />
            <stop offset="1" stopColor="#b8f007" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="groundG">
            <stop offset="0" stopColor="#04d6ef" stopOpacity=".35" />
            <stop offset=".5" stopColor="#0277ac" stopOpacity=".15" />
            <stop offset="1" stopColor="#0277ac" stopOpacity="0" />
          </radialGradient>
          <filter id="treeGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.2" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>

          {/* growth mask: thick strokes along each limb's centre line draw in over time */}
          <mask id="growMask" maskUnits="userSpaceOnUse" x="-40" y="-40" width="680" height="740">
            <g fill="none" stroke="#fff" strokeLinecap="round">
              {ROOTS.map((r, i) => <motion.path key={'mr' + i} d={centre(r.P)} strokeWidth="24" {...grow(0.1 + i * 0.05, 1.0, reduce)} />)}
              <motion.path d={centre(TRUNK)} strokeWidth="64" {...grow(0.35, 1.5, reduce)} />
              {BRANCHES.map((b, i) => <motion.path key={'mb' + i} d={centre(b.P)} strokeWidth="34" {...grow(1.0 + i * 0.16, 1.0, reduce)} />)}
              {TWIGS.map((t, i) => <motion.path key={'mt' + i} d={centre(t)} strokeWidth="16" {...grow(1.6 + i * 0.08, 0.6, reduce)} />)}
              <motion.path d={centre(CROWN_R)} strokeWidth="40" {...grow(1.7, 0.9, reduce)} />
              <motion.path d={centre([...CROWN_L].reverse())} strokeWidth="44" {...grow(1.7, 0.7, reduce)} />
            </g>
          </mask>
        </defs>

        {/* atmosphere */}
        <ellipse cx="300" cy="250" rx="280" ry="230" fill="url(#canopyG)" />
        <ellipse cx="330" cy="90" rx="190" ry="90" fill="url(#crownGlowG)" />
        <ellipse cx="300" cy="616" rx="270" ry="38" fill="url(#groundG)" />

        {/* ---------- wood ---------- */}
        <g mask="url(#growMask)">
          <g fill="url(#woodG)" filter="url(#treeGlow)">
            {ROOTS.map((r, i) => <path key={'r' + i} d={limb(r.P, r.w[0], r.w[1])} opacity=".75" />)}
            {BRANCHES.map((b, i) => <path key={'b' + i} d={limb(b.P, b.w[0], b.w[1])} />)}
            {TWIGS.map((t, i) => <path key={'t' + i} d={limb(t, 4.5, 1)} opacity=".9" />)}
            <path d={limb(TRUNK, 34, 13)} />
          </g>
          {/* the "T" crown */}
          <g fill="url(#crownG)" filter="url(#treeGlow)">
            <path d={limb(CROWN_R, 15, 2.5)} />
            <path d={limb(CROWN_L, 22, 15)} />
            <circle cx={CROWN_L[0][0]} cy={CROWN_L[0][1]} r="11" />
          </g>
          {/* bark sheen */}
          <g fill="url(#sheenG)">
            <path d={limb(TRUNK, 34, 13)} />
            {BRANCHES.map((b, i) => <path key={'s' + i} d={limb(b.P, b.w[0], b.w[1])} />)}
          </g>
        </g>

        {/* sap / data flowing up through the tree */}
        {!reduce &&
          [TRUNK, ...BRANCHES.map((b) => b.P), CROWN_R].map((P, i) => (
            <circle key={'p' + i} r={i === 0 ? 3 : 2.2} fill="#eaffff" filter="url(#softGlow)" opacity="0">
              <animateMotion dur={`${2.8 + i * 0.4}s`} begin={`${2.6 + i * 0.3}s`} repeatCount="indefinite" path={centre(P)} />
              <animate attributeName="opacity" values="0;1;1;0" dur={`${2.8 + i * 0.4}s`} begin={`${2.6 + i * 0.3}s`} repeatCount="indefinite" />
            </circle>
          ))}

        {/* ---------- leaves ---------- */}
        {LEAVES.map(([x, y, r, s], i) => (
          <g key={'l' + i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s * 1.3})`}>
            <g className="leaf-sway" style={{ animationDelay: `${(i % 7) * -0.6}s`, animationDuration: `${4 + (i % 5) * 0.7}s` }}>
              <motion.g
                style={{ originX: 0, originY: 0.5 }}
                {...(reduce ? {} : { initial: { scale: 0, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { delay: 2.0 + (i % 12) * 0.05 + Math.floor(i / 12) * 0.12, type: 'spring', stiffness: 180, damping: 13 } })}
              >
                <path d={LEAF_D} fill={leafFill(y)} opacity=".95" />
                <path d={LEAF_RIB} fill="none" stroke="#02233f" strokeOpacity=".35" strokeWidth=".9" strokeLinecap="round" />
              </motion.g>
            </g>
          </g>
        ))}

        {/* ---------- blossoming tips ---------- */}
        {TIPS.map(([x, y], i) => (
          <g key={'n' + i}>
            <motion.circle cx={x} cy={y} r="24" fill="url(#budG)" {...(reduce ? {} : { initial: { scale: 0 }, animate: { scale: [0, 1.25, 1] }, transition: { delay: 2.1 + i * 0.16, duration: 0.7 } })} />
            <circle cx={x} cy={y} r="5.5" fill="#fff" filter="url(#softGlow)">
              {!reduce && <animate attributeName="r" values="4.5;7;4.5" dur="2.6s" begin={`${i * 0.45}s`} repeatCount="indefinite" />}
            </circle>
          </g>
        ))}

        {/* drifting pollen */}
        {!reduce && (
          <g className="spores">
            {SPORES.map((p, i) => (
              <circle key={'sp' + i} cx={p.x} cy={p.y} r={p.r} fill={p.c} style={{ animationDuration: `${p.dur}s`, animationDelay: `${2.5 + p.delay}s` }} />
            ))}
          </g>
        )}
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
      <motion.div className="tree-root-label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
        Rooted in Kolkata · Growing in 17+ countries
      </motion.div>
      {children}
    </div>
  )
}
