import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Icon from '../components/Icon.jsx'
import { Reveal } from '../components/ui.jsx'
import { blogPosts } from '../data/site.js'

export const postLink = (b) => (b.body ? `/blog/${b.slug}` : '/blog')
export const postDate = (d) =>
  d ? new Date(`${d}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''

export function BlogArt({ post, index }) {
  if (post.image) return <img className="blog-cover" src={post.image} alt="" loading="lazy" />
  return <div className={`blog-art art-${index % 4}`}><Icon name={index % 3 === 1 ? 'chart' : 'journal'} size={40} /></div>
}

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
                <BlogArt post={b} index={i} />
                <div className="blog-body">
                  <div className="blog-meta"><span className="ktag">{b.tag}</span><small>{b.body ? postDate(b.date) : 'Coming soon'}</small></div>
                  <h3>{b.title}</h3>
                  <p>{b.excerpt}</p>
                  {b.body && <Link to={postLink(b)} className="link-arrow">Read article <Icon name="arrow" size={16} /></Link>}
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
