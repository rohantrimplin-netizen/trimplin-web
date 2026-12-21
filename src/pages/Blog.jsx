import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import Icon from '../components/Icon.jsx'
import { Reveal } from '../components/ui.jsx'
import { blogPosts } from '../data/site.js'

export default function Blog() {
  const [email, setEmail] = useState('')
  const [ok, setOk] = useState(false)
  return (
    <>
      <PageHero
        eyebrow="Knowledge Hub"
        title="Insights for researchers, students & builders"
        text="Practical guides on academic writing, journal publication, research visuals and technology."
        crumbs={[{ label: 'Blog' }]}
        art="blog"
      />
      <section className="section">
        <div className="container">
          <h2 className="h-small">Latest Articles</h2>
          <div className="grid-3">
            {blogPosts.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08} className="blog-card">
                <div className={`blog-art art-${i}`}><Icon name={i === 1 ? 'chart' : 'journal'} size={40} /></div>
                <div className="blog-body">
                  <div className="blog-meta"><span className="ktag">{b.tag}</span><small>Coming soon</small></div>
                  <h3>{b.title}</h3>
                  <p>{b.excerpt}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="newsletter">
            <div>
              <h3>New articles are growing</h3>
              <p>Check back soon — or leave your email and we’ll let you know when new guides are published.</p>
            </div>
            {ok ? (
              <p className="ok"><Icon name="check" /> Thanks! We’ll be in touch.</p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setOk(true) }}>
                <input type="email" required placeholder="you@university.edu" value={email} onChange={(e) => setEmail(e.target.value)} />
                <button className="btn btn-primary">Notify me</button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  )
}
