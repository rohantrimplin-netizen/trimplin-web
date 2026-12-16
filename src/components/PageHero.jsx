import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Icon from './Icon.jsx'

// Inner-page header with a growing branch graphic on the right.
export default function PageHero({ eyebrow, title, text, crumbs = [], children }) {
  return (
    <section className="page-hero">
      <div className="page-hero-glow" aria-hidden="true" />
      <svg className="page-hero-branch" viewBox="0 0 500 400" aria-hidden="true">
        <defs>
          <linearGradient id="phg" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#3a8590" />
            <stop offset="1" stopColor="#9ef0ac" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#phg)" strokeLinecap="round">
          {[
            ['M500 380 C420 360 360 320 300 250', 5],
            ['M380 330 C360 290 365 250 380 200', 3],
            ['M300 250 C250 200 230 150 240 80', 3.5],
            ['M300 250 C260 250 210 240 160 210', 3],
            ['M240 140 C210 120 190 100 170 60', 2],
            ['M250 110 C270 90 290 70 320 60', 2],
            ['M200 228 C180 210 150 200 120 205', 2],
          ].map(([d, w], i) => (
            <motion.path key={i} d={d} strokeWidth={w} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.2 + i * 0.12, duration: 1.2, ease: 'easeInOut' }} />
          ))}
        </g>
        {[[380, 200], [240, 80], [160, 210], [170, 60], [320, 60], [120, 205]].map(([x, y], i) => (
          <motion.circle key={i} cx={x} cy={y} r="6" fill="#c9ffd3" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2 + i * 0.1 }} />
        ))}
      </svg>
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
