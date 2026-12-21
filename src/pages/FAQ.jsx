import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import Icon from '../components/Icon.jsx'
import { Reveal, FAQList, CTABand } from '../components/ui.jsx'
import { faqGroups } from '../data/site.js'

export default function FAQ() {
  const [active, setActive] = useState('All')
  const groups = active === 'All' ? faqGroups : faqGroups.filter((g) => g.group === active)
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        text="Everything you need to know about our academic, publication, design and IT services."
        crumbs={[{ label: 'FAQ' }]}
        art="faq"
      />
      <section className="section">
        <div className="container narrow">
          <div className="tabs">
            {['All', ...faqGroups.map((g) => g.group)].map((g) => (
              <button key={g} className={active === g ? 'on' : ''} onClick={() => setActive(g)}>{g}</button>
            ))}
          </div>
          {groups.map((g) => (
            <Reveal key={g.group} className="faq-group">
              <h3><Icon name="leaf" size={18} /> {g.group}</h3>
              <FAQList items={g.items} />
            </Reveal>
          ))}
        </div>
      </section>
      <CTABand title="Still have questions?" text="Our experts are available 24/7 to help you choose the right service." button="Contact Us" />
    </>
  )
}
