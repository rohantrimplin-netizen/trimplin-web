import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero.jsx'
import GrowthRings from '../components/GrowthRings.jsx'
import Icon from '../components/Icon.jsx'
import { Reveal, SectionHead, CTABand } from '../components/ui.jsx'
import { company, values, timeline, team } from '../data/site.js'

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Trimplin"
        title="Your academic & EdTech partner across 17+ nations"
        text="Born in Kolkata, Trimplin offers academic writing support, journal publication guidance, graphics design and IT development — grown on a foundation of ethics, expertise and care."
        crumbs={[{ label: 'About' }]}
      >
        <div className="badges hero-badges">
          {company.badges.map((b) => <span key={b} className="badge"><Icon name="shield" size={14} /> {b}</span>)}
        </div>
      </PageHero>

      {/* Mission / Vision */}
      <section className="section">
        <div className="container grid-2">
          <Reveal className="mv-card">
            <div className="icon-bubble big"><Icon name="target" size={28} /></div>
            <span className="eyebrow">Mission</span>
            <h3>Affordable excellence, powered by innovation</h3>
            <p>To deliver affordable academic and IT solutions powered by data analytics and innovation — with a user-centric, ethical and high-quality service model.</p>
          </Reveal>
          <Reveal delay={0.1} className="mv-card">
            <div className="icon-bubble big"><Icon name="eye" size={28} /></div>
            <span className="eyebrow">Vision</span>
            <h3>A trusted global hub</h3>
            <p>To become a reliable, trusted global hub for academic support, journal publication and digital development — always embracing new technologies.</p>
          </Reveal>
        </div>
      </section>

      {/* Story timeline as a growing trunk */}
      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="Our Story" title='How a seed became a <span class="grad-text">forest</span>' />
          <div className="trunk-timeline">
            <motion.div className="trunk-line" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease: 'easeInOut' }} />
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.12} className={`trunk-item ${i % 2 ? 'right' : 'left'}`}>
                <div className="trunk-node"><Icon name="leaf" size={16} /></div>
                <div className="trunk-card">
                  <span className="year">{t.year}</span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Core Values" title="The roots that hold us steady" />
          <div className="grid-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06} className="glass-card hover-lift">
                <div className="icon-bubble"><Icon name={v.icon} /></div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="By the Numbers" title="Growth you can measure" />
          <GrowthRings />
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Leadership" title="Meet the team" />
          <div className="team-grid">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.07} className="team-card">
                <div className="leaf-avatar"><span>{m.name.replace(/^(Mr|Mrs|Ms|Dr)\.\s*/, '').split(' ').map((w) => w[0]).join('')}</span></div>
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="center-row">
            <Link to="/services" className="btn btn-ghost">Explore Our Services <Icon name="arrow" size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <CTABand title="Get started today" button="Get Proposal" />
    </>
  )
}
