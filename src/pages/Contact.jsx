import PageHero from '../components/PageHero.jsx'
import InquiryForm from '../components/InquiryForm.jsx'
import Icon from '../components/Icon.jsx'
import { Reveal } from '../components/ui.jsx'
import { company, serviceOptions } from '../data/site.js'

const fields = [
  { name: 'name', label: 'Your Name', type: 'text', required: true },
  { name: 'email', label: 'Email Address', type: 'email', required: true },
  { name: 'mobile', label: 'Mobile Number', type: 'tel', required: true },
  { name: 'isWhatsApp', label: 'WhatsApp', type: 'checkbox', checkLabel: 'This is my WhatsApp number' },
  { name: 'subject', label: 'Subject', type: 'text', required: true },
  { name: 'service', label: 'Service Needed', type: 'select', options: serviceOptions, required: true },
  { name: 'message', label: 'Your Message', type: 'textarea', required: true },
  { name: 'file', label: 'Attachments (optional)', type: 'file' },
]

export default function Contact() {
  const cards = [
    { icon: 'mail', title: 'Enquiries', lines: [company.email, company.altEmail], href: `mailto:${company.email}` },
    { icon: 'users', title: 'Careers', lines: [company.hrEmail, company.hrAltEmail], href: `mailto:${company.hrEmail}` },
    { icon: 'phone', title: 'Call us', lines: [company.phone, '24/7 support'], href: company.phoneHref },
    { icon: 'whatsapp', title: 'WhatsApp', lines: [company.phone, 'Fastest response'], href: company.whatsapp },
  ]
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let’s plant the seed of your next project"
        text="Tell us what you need — our team responds quickly, 24/7. Trusted by clients in 17+ countries."
        crumbs={[{ label: 'Contact' }]}
        art="contact"
      />
      <section className="section">
        <div className="container">
          <div className="contact-cards">
            {cards.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06}>
                <a className="contact-card" href={c.href} target={c.icon === 'whatsapp' ? '_blank' : undefined} rel="noreferrer">
                  <div className="icon-bubble"><Icon name={c.icon} /></div>
                  <h3>{c.title}</h3>
                  {c.lines.map((l) => <span key={l}>{l}</span>)}
                </a>
              </Reveal>
            ))}
          </div>

          <div className="contact-split">
            <Reveal>
              <InquiryForm title="Send us a message" fields={fields} submit="Send Message" note="Your details are kept confidential." />
            </Reveal>
            <Reveal delay={0.1} className="office">
              <div className="office-card">
                <div className="icon-bubble"><Icon name="pin" /></div>
                <h3>Our Office</h3>
                <p>{company.address}</p>
                <div className="hours"><Icon name="clock" size={16} /> Open 24/7 · Global Service</div>
              </div>
              <div className="map-wrap">
                <iframe
                  title="Trimplin office map"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="socials big">
                {company.socials.map((s) => (
                  <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}>
                    {s.name === 'X' ? <span className="x-logo">𝕏</span> : <Icon name={s.icon} size={20} />}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
