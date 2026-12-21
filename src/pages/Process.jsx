import { motion } from 'framer-motion'
import PageHero from '../components/PageHero.jsx'
import Icon from '../components/Icon.jsx'
import { Reveal, SectionHead, CTABand, Check } from '../components/ui.jsx'
import { fullProcess, processAdvantages } from '../data/site.js'

export default function Process() {
  return (
    <>
      <PageHero
        eyebrow="Our Process"
        title="A transparent, structured path from idea to delivery"
        text="Our five-stage methodology is designed for strong results and complete client satisfaction — across academic, IT, design and visa services."
        crumbs={[{ label: 'Process' }]}
        art="process"
      >
        <div className="process-chips">
          {fullProcess.map((p, i) => (
            <span key={p.short}><b>{i + 1}</b> {p.short}</span>
          ))}
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="vine">
            <motion.svg className="vine-svg" viewBox="0 0 40 1000" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="vineG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#9ef0ac" /><stop offset="1" stopColor="#3a8590" />
                </linearGradient>
              </defs>
              <motion.path d="M20 0 C35 100 5 200 20 300 S35 500 20 600 S5 800 20 1000" fill="none" stroke="url(#vineG)" strokeWidth="3" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.4 }} />
            </motion.svg>
            {fullProcess.map((p, i) => (
              <Reveal key={p.title} delay={0.1} className="vine-step">
                <div className="vine-node">{i + 1}</div>
                <div className="vine-card">
                  <span className="eyebrow">Stage {i + 1} · {p.short}</span>
                  <h3>{p.title}</h3>
                  <ul className="checks two-col">{p.points.map((pt) => <Check key={pt}>{pt}</Check>)}</ul>
                  {p.note && <p className="muted">{p.note}</p>}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="Advantages" title="Why clients choose our process" />
          <div className="grid-3">
            {processAdvantages.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.06} className="glass-card hover-lift">
                <div className="icon-bubble"><Icon name={a.icon} /></div>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand title="Ready to start your project?" button="Begin Your Project" />
    </>
  )
}
