import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Icon from '../components/Icon.jsx'
import { Reveal, SectionHead, CTABand, Check } from '../components/ui.jsx'
import { services, extraServices, deliverSteps } from '../data/site.js'

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Expert services for academic & professional excellence"
        text="Academic guidance, IT solutions, journal publication support, design and visa services — specialised help for students, researchers and businesses."
        crumbs={[{ label: 'Services' }]}
        art="services"
      />

      <section className="section">
        <div className="container service-rows">
          {services.map((s, i) => (
            <Reveal key={s.key} className={`service-row ${i % 2 ? 'flip' : ''}`}>
              <div className="service-visual">
                <ServiceArt icon={s.icon} index={i} />
              </div>
              <div className="service-copy">
                <span className="step-no">0{i + 1}</span>
                <h2>{s.title}</h2>
                <p className="lead">{s.description}</p>
                <ul className="checks">{s.points.map((p) => <Check key={p}>{p}</Check>)}</ul>
                <Link to={s.to} className="btn btn-primary">Know More <Icon name="arrow" size={16} /></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="More Branches" title="Tutorials, conferences & visa support" />
          <div className="grid-3">
            {extraServices.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08} className="glass-card hover-lift">
                <div className="icon-bubble"><Icon name={s.icon} /></div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <ul className="mini-list">{s.points.map((p) => <li key={p}><Icon name="check" size={14} /> {p}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How We Deliver Excellence" title="A four-step path to results" />
          <div className="steps-4">
            {deliverSteps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1} className="step-card">
                <span className="step-big">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand title="Ready to get started?" />
    </>
  )
}

export function ServiceArt({ icon, index = 0 }) {
  return (
    <div className={`service-art art-${index % 4}`}>
      <svg viewBox="0 0 400 300" aria-hidden="true">
        <g fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="1.5" strokeLinecap="round">
          <path d="M200 300 C198 240 205 200 200 150" strokeWidth="4" />
          <path d="M200 220 C160 200 120 190 80 150" />
          <path d="M200 200 C240 180 290 170 330 120" />
          <path d="M200 170 C180 130 160 100 150 60" />
          <path d="M200 160 C230 130 250 90 260 50" />
        </g>
        {[[80, 150], [330, 120], [150, 60], [260, 50]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="8" fill="rgba(255,255,255,.8)">
            <animate attributeName="r" values="6;10;6" dur="3s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
      <div className="service-art-icon"><Icon name={icon} size={46} stroke={1.5} /></div>
    </div>
  )
}
