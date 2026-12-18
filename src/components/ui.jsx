import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useInView, animate } from 'framer-motion'
import Icon from './Icon.jsx'

export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  )
}

export function SectionHead({ eyebrow, title, text, center = true, light = false }) {
  return (
    <Reveal className={`section-head ${center ? 'center' : ''} ${light ? 'light' : ''}`}>
      {eyebrow && (
        <span className="eyebrow">
          <Icon name="leaf" size={14} /> {eyebrow}
        </span>
      )}
      <h2 dangerouslySetInnerHTML={{ __html: title }} />
      {text && <p className="lead">{text}</p>}
    </Reveal>
  )
}

export function Counter({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 2, ease: 'easeOut', onUpdate: (v) => setN(v) })
    return () => c.stop()
  }, [inView, value])
  return (
    <span ref={ref}>
      {n.toFixed(decimals)}
      {suffix}
    </span>
  )
}

export function Marquee({ items }) {
  const row = [...items, ...items]
  return (
    <div className="marquee" aria-label="Our partners">
      <div className="marquee-track">
        {row.map((p, i) => (
          <span className="partner-tile" key={i} title={p.name} aria-hidden={i >= items.length || undefined}>
            <img src={p.logo} alt={p.name} loading="lazy" decoding="async" />
          </span>
        ))}
      </div>
    </div>
  )
}

export function FAQList({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq-list">
      {items.map((it, i) => (
        <div className={`faq-item ${open === i ? 'open' : ''}`} key={it.q}>
          <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            <span>{it.q}</span>
            <span className="faq-icon"><Icon name="plus" size={18} /></span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                className="faq-a"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <p>{it.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

export function CTABand({ title = 'Ready to grow your next project?', text = 'Discuss your project and receive a tailored solution — with quality and confidentiality guaranteed.', button = 'Request Free Consultation', to = '/contacts' }) {
  return (
    <section className="section">
      <div className="container">
        <Reveal className="cta-band">
          <svg className="cta-tree" viewBox="0 0 400 300" aria-hidden="true">
            <g fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="2" strokeLinecap="round">
              <path d="M200 300V170" />
              <path d="M200 210c-30-20-70-25-110-60" />
              <path d="M200 190c30-25 70-30 120-70" />
              <path d="M200 170c-10-40-5-80 0-130" />
              <path d="M130 172c-10-20-30-30-50-30" />
              <path d="M270 150c10-25 30-40 60-40" />
            </g>
            <g fill="rgba(255,255,255,.7)">
              <circle cx="90" cy="150" r="6" /><circle cx="320" cy="120" r="6" /><circle cx="200" cy="40" r="8" />
              <circle cx="80" cy="142" r="3" /><circle cx="330" cy="110" r="3" />
            </g>
          </svg>
          <div className="cta-copy">
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta-actions">
            <Link to={to} className="btn btn-light">
              {button} <Icon name="arrow" size={18} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Check({ children, bad = false }) {
  return (
    <li className={`check ${bad ? 'bad' : ''}`}>
      <span className="check-dot"><Icon name={bad ? 'x' : 'check'} size={14} stroke={2.4} /></span>
      <span>{children}</span>
    </li>
  )
}
