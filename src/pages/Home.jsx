import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import TreeHero from '../components/TreeHero.jsx'
import GrowthBoard from '../components/GrowthBoard.jsx'
import GrowthRings from '../components/GrowthRings.jsx'
import Icon from '../components/Icon.jsx'
import { AnniversaryIntro, AnniversarySeal, useAnniversaryIntro } from '../components/Anniversary.jsx'
import { Reveal, SectionHead, Marquee, FAQList, CTABand } from '../components/ui.jsx'
import {
  company, services, industries, homeProcess, team, testimonials, partners, blogPosts, faqGroups,
} from '../data/site.js'

const homeFaq = [
  { q: 'Do you write assignments or theses from scratch?', a: faqGroups[0].items[0].a },
  { q: 'How do you ensure the work is plagiarism-free?', a: faqGroups[0].items[1].a },
  { q: 'Can you help with urgent deadlines?', a: faqGroups[0].items[2].a },
  { q: 'How are your experts selected?', a: faqGroups[4].items[0].a },
]

export default function Home() {
  const intro = useAnniversaryIntro()
  return (
    <>
      <AnniversaryIntro open={intro.open} onClose={intro.close} />
      {/* ---------------- HERO ---------------- */}
      <section className="hero">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <motion.span className="pill" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <span className="pill-dot" /><span><strong className="pill-ten">Celebrating 10 years</strong> · ISO 9001:2015 · 17+ countries</span>
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
              One root.<br />
              <span className="grad-text">Every branch</span> of<br />
              your success.
            </motion.h1>
            <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.8 }}>
              Academic Writing Support, Journal Publication Guidance, Graphics Designing & IT Development — under one roof.
              Ethical help for researchers and businesses: guidance, editing, tutoring & formatting, <strong>not ghostwriting</strong>.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <Link to="/contacts" className="btn btn-primary btn-glow">Get a Free Proposal <Icon name="arrow" size={18} /></Link>
              <Link to="/services" className="btn btn-ghost">Explore Services</Link>
            </motion.div>
            <motion.div className="hero-trust" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              <div className="avatars">
                {['SW', 'MC', 'JA', 'ER'].map((a) => <span key={a}>{a}</span>)}
              </div>
              <div>
                <strong>6L+ happy clients</strong>
                <span>98% satisfaction · 24/7 support</span>
              </div>
            </motion.div>
          </div>
          <TreeHero>
            <AnniversarySeal onClick={intro.replay} hidden={intro.open} />
          </TreeHero>
        </div>
      </section>

      {/* ---------------- WORKSPACE MOCK ---------------- */}
      <section className="board-section">
        <div className="container">
          <GrowthBoard />
        </div>
      </section>

      {/* ---------------- PARTNERS ---------------- */}
      <section className="partners">
        <div className="container">
          <p className="partners-label">Trusted by teams and learners at</p>
        </div>
        <Marquee items={partners} />
      </section>

      {/* ---------------- SERVICES (BENTO) ---------------- */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Our Branches"
            title='Four branches. <span class="grad-text">One strong root.</span>'
            text="Every service grows from the same foundation — subject experts, ethical practice and obsessive quality checks."
          />
          <div className="bento">
            {services.map((s, i) => (
              <Reveal key={s.key} delay={i * 0.08} className={`bento-card b${i}`}>
                <div className="bento-icon"><Icon name={s.icon} size={26} /></div>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
                <ul className="mini-list">
                  {s.points.slice(0, 3).map((p) => <li key={p}><Icon name="check" size={14} /> {p}</li>)}
                </ul>
                <Link to={s.to} className="link-arrow">Know more <Icon name="arrow" size={16} /></Link>
                <svg className="bento-branch" viewBox="0 0 200 120" aria-hidden="true">
                  <path d="M200 120 C150 100 120 70 100 20 M140 88 C120 80 90 80 60 90 M115 50 C130 40 150 35 175 38" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </Reveal>
            ))}
          </div>
          <Reveal className="center-row">
            <Link to="/services" className="btn btn-ghost">See all services incl. Tutorials, Conferences & UK Visa <Icon name="arrow" size={16} /></Link>
          </Reveal>
        </div>
      </section>

      {/* ---------------- STATS (RINGS) ---------------- */}
      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="Growth Rings" title='Every ring tells a <span class="grad-text">story of growth</span>' text="Like the rings of a tree, our numbers grow every year — one project, one client, one country at a time." />
          <GrowthRings />
        </div>
      </section>

      {/* ---------------- INDUSTRIES ---------------- */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Industries We Serve" title="Deep roots in every domain" text="Domain specialists matched to your field — so feedback is not just correct, but relevant." />
          <div className="grid-3">
            {industries.map((ind, i) => (
              <Reveal key={ind.title} delay={i * 0.06} className="glass-card hover-lift">
                <div className="icon-bubble"><Icon name={ind.icon} /></div>
                <h3>{ind.title}</h3>
                <p>{ind.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- PROCESS ---------------- */}
      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="How It Works" title='From seed to <span class="grad-text">harvest</span> in four steps' />
          <div className="seed-process">
            <svg className="seed-line" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
              <motion.path d="M0 60 C150 0 250 120 400 60 S650 0 750 60 S900 120 1000 60" fill="none" stroke="url(#branchLine)" strokeWidth="3" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2 }} />
              <defs>
                <linearGradient id="branchLine"><stop offset="0" stopColor="#9ef0ac" /><stop offset="1" stopColor="#3a8590" /></linearGradient>
              </defs>
            </svg>
            {homeProcess.map((p, i) => (
              <Reveal key={p.title} delay={0.2 + i * 0.15} className="seed-step">
                <div className="seed-icon">
                  <SeedStage stage={i} />
                </div>
                <span className="step-no">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="center-row">
            <Link to="/process" className="link-arrow">See our full 5-stage process <Icon name="arrow" size={16} /></Link>
          </Reveal>
        </div>
      </section>

      {/* ---------------- ETHICS BAND ---------------- */}
      <section className="section">
        <div className="container">
          <Reveal className="ethics-band">
            <div>
              <span className="eyebrow"><Icon name="shield" size={14} /> Our Promise</span>
              <h2>Guidance, not ghostwriting.</h2>
              <p>We offer guidance, editing, tutoring and formatting — never ghostwritten work for submission. You stay the author; we help you grow.</p>
            </div>
            <div className="ethics-pills">
              {['Plagiarism-free', 'AI-generation-free', 'University-compliant', 'NDA protected', 'Subject experts', '24/7 support'].map((t) => (
                <span key={t}><Icon name="check" size={14} /> {t}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- TEAM ---------------- */}
      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="Leadership" title="The people who tend the tree" />
          <div className="team-grid">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.07} className="team-card">
                <div className="leaf-avatar">
                  <span>{m.name.replace(/^(Mr|Mrs|Ms|Dr)\.\s*/, '').split(' ').map((w) => w[0]).join('')}</span>
                </div>
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- TESTIMONIALS ---------------- */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Client Stories" title='Fruits of <span class="grad-text">our work</span>' />
          <div className="testi-scroller">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.05} className="testi-card">
                <div className="quote-mark">“</div>
                <p>“{t.quote}”</p>
                <div className="testi-person">
                  <span className="testi-av">{t.name.replace(/^(Dr|Prof)\.\s*/, '').split(' ').map((w) => w[0]).join('')}</span>
                  <div><strong>{t.name}</strong><small>{t.role}</small></div>
                  <span className="ktag">{t.service}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="center-row"><Link to="/testimonials" className="link-arrow">Read all testimonials <Icon name="arrow" size={16} /></Link></Reveal>
        </div>
      </section>

      {/* ---------------- BLOG ---------------- */}
      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="Knowledge Hub" title="Fresh from our blog" />
          <div className="grid-3">
            {blogPosts.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08} className="blog-card">
                <div className={`blog-art art-${i}`}><Icon name={i === 1 ? 'chart' : 'journal'} size={40} /></div>
                <div className="blog-body">
                  <span className="ktag">{b.tag}</span>
                  <h3>{b.title}</h3>
                  <p>{b.excerpt}</p>
                  <Link to="/blog" className="link-arrow">Read more <Icon name="arrow" size={16} /></Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="section">
        <div className="container faq-split">
          <div>
            <SectionHead center={false} eyebrow="FAQ" title="Questions, answered" text="Can’t find what you’re looking for? Our team is available 24/7." />
            <Reveal>
              <div className="contact-mini">
                <a href={`mailto:${company.email}`}><Icon name="mail" size={18} /> {company.email}</a>
                <a href={company.phoneHref}><Icon name="phone" size={18} /> {company.phone}</a>
                <Link to="/faq" className="link-arrow">All FAQs <Icon name="arrow" size={16} /></Link>
              </div>
            </Reveal>
          </div>
          <Reveal><FAQList items={homeFaq} /></Reveal>
        </div>
      </section>

      <CTABand />
    </>
  )
}

// Little seed → sprout → sapling → tree icons for the 4 process steps
function SeedStage({ stage }) {
  const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' }
  return (
    <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
      <path d="M6 42h36" {...s} opacity=".5" />
      {stage === 0 && <ellipse cx="24" cy="38" rx="6" ry="4" fill="currentColor" />}
      {stage >= 1 && <path d="M24 42V28" {...s} />}
      {stage === 1 && <><path d="M24 30c-4-1-7-4-7-8 4 0 7 3 7 8zM24 30c4-1 7-4 7-8-4 0-7 3-7 8z" fill="currentColor" /></>}
      {stage >= 2 && <path d="M24 42V18M24 30l-8-6M24 26l8-6" {...s} />}
      {stage === 2 && <><circle cx="16" cy="24" r="3" fill="currentColor" /><circle cx="32" cy="20" r="3" fill="currentColor" /><circle cx="24" cy="16" r="3" fill="currentColor" /></>}
      {stage === 3 && <><circle cx="24" cy="16" r="10" fill="currentColor" opacity=".35" /><circle cx="15" cy="23" r="6" fill="currentColor" opacity=".5" /><circle cx="33" cy="20" r="7" fill="currentColor" opacity=".5" /><circle cx="24" cy="12" r="3" fill="#06130f" /></>}
    </svg>
  )
}
