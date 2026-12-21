import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Icon from '../components/Icon.jsx'
import { Reveal, FAQList } from '../components/ui.jsx'
import { policies } from '../data/policies.js'
import { company, footerLinks } from '../data/site.js'

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export default function PolicyPage({ id }) {
  const d = policies[id]
  return (
    <>
      <PageHero eyebrow="Policies" title={d.title} text={d.intro} crumbs={[{ label: d.title }]} art="policy" />
      <section className="section">
        <div className="container policy-layout">
          <aside className="policy-toc">
            <h4>On this page</h4>
            {d.sections.map((s, i) => <a key={s.h} href={`#${slug(s.h)}`}><span>{i + 1}</span>{s.h}</a>)}
            <h4 className="mt">Other policies</h4>
            {footerLinks.policies.filter((p) => p.to !== d.path).map((p) => <Link key={p.to} to={p.to}>{p.label}</Link>)}
          </aside>
          <div className="policy-body">
            {d.sections.map((s, i) => (
              <Reveal key={s.h} className="policy-section" y={16}>
                <h2 id={slug(s.h)}><span>{String(i + 1).padStart(2, '0')}</span>{s.h}</h2>
                <p>{s.p}</p>
              </Reveal>
            ))}
            {d.faq && (
              <div className="policy-section">
                <h2><span><Icon name="chat" size={18} /></span>FAQs</h2>
                <FAQList items={d.faq} />
              </div>
            )}
            <div className="policy-contact">
              <Icon name="mail" /> Questions? Email <a href={`mailto:${company.email}`}>{company.email}</a> or call <a href={company.phoneHref}>{company.phone}</a>.
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
