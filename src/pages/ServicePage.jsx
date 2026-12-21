import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero.jsx'
import InquiryForm from '../components/InquiryForm.jsx'
import Icon from '../components/Icon.jsx'
import { Reveal, SectionHead, FAQList, CTABand, Check } from '../components/ui.jsx'
import { servicePages } from '../data/servicePages.js'
import { services } from '../data/site.js'

export default function ServicePage({ id }) {
  const d = servicePages[id]
  const others = services.filter((s) => s.to !== d.path)

  return (
    <>
      <PageHero eyebrow={d.eyebrow} title={d.title} text={d.summary} crumbs={[{ label: 'Services', to: '/services' }, { label: d.eyebrow }]} art={id}>
        <div className="tag-cloud">
          {d.tags.map((t) => <span key={t}><Icon name="check" size={13} /> {t}</span>)}
        </div>
        <div className="hero-actions">
          <a href="#hero-form" className="btn btn-primary btn-glow">{d.primaryCta} <Icon name="arrow" size={18} /></a>
          <a href="#process" className="btn btn-ghost">See How It Works</a>
        </div>
      </PageHero>

      {/* Form + why */}
      <section className="section" id="hero-form">
        <div className="container form-split">
          <div>
            {d.trust && (
              <div className="trust-grid">
                {d.trust.map((t) => (
                  <Reveal key={t.label} className="trust-item"><strong>{t.value}</strong><span>{t.label}</span></Reveal>
                ))}
              </div>
            )}
            {d.why && (
              <>
                <SectionHead center={false} eyebrow="Why Choose Us" title="Built on expertise & integrity" />
                <div className="why-cols">
                  <Reveal className="why-box">
                    <h4>{d.why.problemsTitle}</h4>
                    <ul className="checks">{d.why.problems.map((p) => <Check key={p}>{p}</Check>)}</ul>
                  </Reveal>
                  <Reveal delay={0.1} className="why-box">
                    <h4>{d.why.offersTitle}</h4>
                    <ul className="checks">{d.why.offers.map((p) => <Check key={p}>{p}</Check>)}</ul>
                  </Reveal>
                </div>
              </>
            )}
            {d.highlights && (
              <>
                <SectionHead center={false} eyebrow="Why Choose Us" title="Precision meets creativity" />
                <div className="highlight-grid">
                  {d.highlights.map((h, i) => (
                    <Reveal key={h.title} delay={i * 0.06} className="why-box">
                      <div className="icon-bubble"><Icon name={h.icon} /></div>
                      <h4>{h.title}</h4>
                      <p>{h.text}</p>
                    </Reveal>
                  ))}
                </div>
              </>
            )}
          </div>
          <Reveal className="sticky-form">
            <InquiryForm title={d.form.title} fields={d.form.fields} submit={d.form.submit} note={d.form.note} compact />
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="What We Offer" title={`Our ${d.eyebrow} services`} />
          <div className={d.services.length > 4 ? 'grid-3' : 'grid-2'}>
            {d.services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.08} className="glass-card hover-lift offer-card">
                <span className="offer-no">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <ul className="mini-list">{s.points.map((p) => <li key={p}><Icon name="check" size={14} /> {p}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Avoid rejection (journal) */}
      {d.avoid && (
        <section className="section">
          <div className="container">
            <SectionHead eyebrow="Avoid Rejection" title="The four reasons papers get rejected — solved" />
            <div className="grid-2">
              {d.avoid.map((a, i) => (
                <Reveal key={a.problem} delay={i * 0.06} className="avoid-card">
                  <div className="avoid-problem"><Icon name="x" size={16} stroke={2.4} /> {a.problem}</div>
                  <div className="avoid-fix"><Icon name="check" size={16} stroke={2.4} /> {a.fix}</div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tech stack (IT) */}
      {d.stack && (
        <section className="section">
          <div className="container">
            <SectionHead eyebrow="Tech Stack" title="Modern tools, proven at scale" />
            <div className="grid-3">
              {d.stack.map((g, i) => (
                <Reveal key={g.group} delay={i * 0.08} className="glass-card">
                  <h3>{g.group}</h3>
                  <div className="chip-row">{g.items.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Ethics */}
      {d.ethics && (
        <section className="section">
          <div className="container">
            <SectionHead eyebrow="Our Ethics" title="Clear lines we never cross" />
            <div className="grid-2">
              <Reveal className="ethic-box never">
                <h4>We never</h4>
                <ul className="checks">{d.ethics.never.map((p) => <Check bad key={p}>{p}</Check>)}</ul>
              </Reveal>
              <Reveal delay={0.1} className="ethic-box always">
                <h4>We always</h4>
                <ul className="checks">{d.ethics.always.map((p) => <Check key={p}>{p}</Check>)}</ul>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* Process */}
      <section className="section section-alt" id="process">
        <div className="container">
          <SectionHead eyebrow="Our Process" title="Five steps, start to finish" />
          <div className="branch-steps">
            <svg className="branch-steps-line" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
              <motion.path d="M0 20 C100 0 200 40 300 20 S500 0 600 20 S800 40 1000 20" fill="none" stroke="#6fd483" strokeWidth="2" strokeDasharray="6 8" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.8 }} />
            </svg>
            {d.process.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1} className="branch-step">
                <div className="branch-dot">{i + 1}</div>
                <h4>{p.title}</h4>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Audience + outcomes */}
      <section className="section">
        <div className="container grid-2">
          <Reveal className="glass-card">
            <span className="eyebrow"><Icon name="users" size={14} /> Who Benefits Most</span>
            <div className="chip-row spaced">{d.audience.map((a) => <span className="chip" key={a}>{a}</span>)}</div>
          </Reveal>
          <Reveal delay={0.1} className="glass-card">
            <span className="eyebrow"><Icon name="star" size={14} /> Real Outcomes</span>
            <ul className="checks">{d.outcomes.map((o) => <Check key={o}>{o}</Check>)}</ul>
          </Reveal>
        </div>
      </section>

      {/* Specs (design) */}
      {d.specs && (
        <section className="section section-alt">
          <div className="container">
            <SectionHead eyebrow="Technical Specifications" title="Publication-ready, every time" />
            <div className="spec-grid">
              {d.specs.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.05} className="spec"><small>{s.label}</small><strong>{s.value}</strong></Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Security (IT) */}
      {d.security && (
        <section className="section section-alt">
          <div className="container grid-2">
            <Reveal className="glass-card">
              <div className="icon-bubble"><Icon name="lock" /></div>
              <h3>Security</h3>
              <ul className="checks">{d.security.security.map((s) => <Check key={s}>{s}</Check>)}</ul>
            </Reveal>
            <Reveal delay={0.1} className="glass-card">
              <div className="icon-bubble"><Icon name="shield" /></div>
              <h3>Your IP, protected</h3>
              <ul className="checks">{d.security.ip.map((s) => <Check key={s}>{s}</Check>)}</ul>
            </Reveal>
          </div>
        </section>
      )}

      {/* Pricing */}
      <section className="section">
        <div className="container">
          {d.engagement ? (
            <>
              <SectionHead eyebrow="Pricing & Engagement" title="Flexible models for every project" text="Timelines and costs depend on scope — a consultation gives you a detailed quote." />
              <div className="grid-3">
                {d.engagement.map((e, i) => (
                  <Reveal key={e.title} delay={i * 0.08} className={`price-card ${i === 1 ? 'hot' : ''}`}>
                    <h3>{e.title}</h3>
                    <p>{e.text}</p>
                    <Link to="/contacts" className="btn btn-ghost btn-sm">Discuss <Icon name="arrow" size={14} /></Link>
                  </Reveal>
                ))}
              </div>
            </>
          ) : (
            <Reveal className="pricing-band">
              <div>
                <span className="eyebrow"><Icon name="clock" size={14} /> Pricing & Turnaround</span>
                <p>{d.pricing.text}</p>
              </div>
              <div className="turnaround">
                <small>Typical turnaround</small>
                <strong>{d.pricing.turnaround}</strong>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container faq-split">
          <SectionHead center={false} eyebrow="FAQ" title="Common questions" text="Answers to what clients ask us most about this service." />
          <Reveal><FAQList items={d.faq} /></Reveal>
        </div>
      </section>

      {/* Local SEO + other services */}
      <section className="section">
        <div className="container">
          <div className="seo-chips">
            {d.seo.map((s) => <span key={s}><Icon name="pin" size={13} /> {s}</span>)}
          </div>
          <h3 className="h-small center">Explore other branches</h3>
          <div className="grid-3">
            {others.map((o) => (
              <Link key={o.key} to={o.to} className="glass-card hover-lift mini-service">
                <div className="icon-bubble"><Icon name={o.icon} /></div>
                <div><h4>{o.title}</h4><span className="link-arrow">Know more <Icon name="arrow" size={14} /></span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand title={d.cta.title} button={d.cta.button} />
    </>
  )
}
