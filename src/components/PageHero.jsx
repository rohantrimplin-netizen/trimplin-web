import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Icon from './Icon.jsx'
import ParticleMorph from './ParticleMorph.jsx'

// Inner-page header with a page-specific particle graphic on the right.
export default function PageHero({ eyebrow, title, text, crumbs = [], art = 'about', children }) {
  return (
    <section className="page-hero">
      <div className="page-hero-glow" aria-hidden="true" />
      <ParticleMorph art={art} />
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
