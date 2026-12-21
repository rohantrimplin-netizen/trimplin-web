import PageHero from '../components/PageHero.jsx'
import GrowthRings from '../components/GrowthRings.jsx'
import Icon from '../components/Icon.jsx'
import { Reveal, SectionHead, CTABand } from '../components/ui.jsx'
import { testimonials, videoTestimonials } from '../data/site.js'

const initials = (n) => n.replace(/^(Dr|Prof)\.\s*/, '').split(' ').map((w) => w[0]).join('')

export default function Testimonials() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="Stories from the people we’ve helped grow"
        text="Researchers, students and professionals share their experience working with Trimplin."
        crumbs={[{ label: 'Testimonials' }]}
        art="testimonials"
      />

      <section className="section">
        <div className="container">
          <div className="masonry">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={(i % 3) * 0.08} className={`testi-card ${i === 0 ? 'featured' : ''}`}>
                <div className="quote-mark">“</div>
                <p>{t.quote}</p>
                <div className="testi-person">
                  <span className="testi-av">{initials(t.name)}</span>
                  <div><strong>{t.name}</strong><small>{t.role}</small></div>
                  <span className="ktag">{t.service}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="Video Stories" title="Hear it from them" />
          <div className="grid-2">
            {videoTestimonials.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1} className="video-card">
                <div className={`video-thumb art-${i + 1}`}>
                  <button className="play" aria-label={`Play ${v.title}`}><Icon name="play" size={56} stroke={1.3} /></button>
                </div>
                <div className="video-meta">
                  <span className="ktag">{v.title}</span>
                  <h3>{v.name}</h3>
                  <p>{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Our Impact" title="Numbers that keep growing" />
          <GrowthRings />
        </div>
      </section>

      <CTABand title="Ready to experience our services?" button="Start Your Project" />
    </>
  )
}
