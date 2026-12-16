import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import { company, footerLinks } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer">
      <svg className="footer-roots" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
        <g fill="none" stroke="url(#fr)" strokeWidth="1.5" strokeLinecap="round">
          <defs>
            <linearGradient id="fr" x1="0" x2="1">
              <stop offset="0" stopColor="#6fd483" stopOpacity="0" />
              <stop offset=".5" stopColor="#6fd483" stopOpacity=".7" />
              <stop offset="1" stopColor="#3a8590" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M600 0 C580 60 420 80 200 160" />
          <path d="M600 0 C620 60 780 80 1000 160" />
          <path d="M600 0 C560 80 300 110 0 140" />
          <path d="M600 0 C640 80 900 110 1200 140" />
          <path d="M600 0 C600 60 560 110 520 160" />
          <path d="M600 0 C600 60 640 110 680 160" />
        </g>
      </svg>
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>{company.description}</p>
          <div className="badges">
            {company.badges.map((b) => <span key={b} className="badge">{b}</span>)}
          </div>
          <div className="socials">
            {company.socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}>
                {s.name === 'X' ? <span className="x-logo">𝕏</span> : <Icon name={s.icon} size={18} />}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4>Services</h4>
          {footerLinks.services.map((l) => <Link key={l.label} to={l.to}>{l.label}</Link>)}
        </div>
        <div>
          <h4>Company</h4>
          {footerLinks.company.map((l) => <Link key={l.label} to={l.to}>{l.label}</Link>)}
        </div>
        <div>
          <h4>Policies</h4>
          {footerLinks.policies.map((l) => <Link key={l.label} to={l.to}>{l.label}</Link>)}
        </div>
        <div>
          <h4>Contact</h4>
          <a href={`mailto:${company.email}`}><Icon name="mail" size={15} /> {company.email}</a>
          <a href={company.phoneHref}><Icon name="phone" size={15} /> {company.phone}</a>
          <a href={company.whatsapp} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={15} /> WhatsApp us</a>
          <span className="muted-line"><Icon name="globe" size={15} /> Global Service · 24/7</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Trimplin. All rights reserved.</span>
        <span>Guidance, editing, tutoring & formatting — not ghostwriting.</span>
      </div>
    </footer>
  )
}
