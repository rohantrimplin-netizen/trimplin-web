import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import { nav, company } from '../data/site.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span><Icon name="globe" size={14} /> Global Service · 24/7 Support</span>
          <span className="topbar-links">
            <a href={`mailto:${company.email}`}><Icon name="mail" size={14} /> {company.email}</a>
            <a href={company.phoneHref}><Icon name="phone" size={14} /> {company.phone}</a>
          </span>
        </div>
      </div>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <Logo />
          <nav className="nav-links" aria-label="Main">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="nav-actions">
            <a className="nav-wa" href={company.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <Icon name="whatsapp" size={18} />
            </a>
            <Link to="/contacts" className="btn btn-primary btn-sm">
              Get Proposal <Icon name="arrow" size={16} />
            </Link>
            <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
              <Icon name={open ? 'x' : 'menu'} />
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              className="mobile-nav"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {nav.map((n) => (
                <NavLink key={n.to} to={n.to} end={n.to === '/'}>{n.label}</NavLink>
              ))}
              <Link to="/contacts" className="btn btn-primary">Get Proposal</Link>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
