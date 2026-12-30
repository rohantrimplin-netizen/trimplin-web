import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import { CTABand } from '../components/ui.jsx'
import { postDate } from './Blog.jsx'
import { blogPosts } from '../data/site.js'

export default function BlogPost({ notFound }) {
  const { slug } = useParams()
  const post = blogPosts.find((p) => p.slug === slug && p.body)
  useEffect(() => { document.title = `${post ? post.title : 'Blog'} | Trimplin` }, [post?.title])
  if (!post) return notFound
  const blocks = post.body
    .replace(/^## .*$/gm, (line) => `\n\n${line}\n\n`)
    .split(/\n\s*\n/)
    .map((t) => t.trim())
    .filter(Boolean)

  return (
    <>
      <PageHero
        eyebrow={[post.tag, postDate(post.date)].filter(Boolean).join(' · ')}
        title={post.title}
        text={post.excerpt}
        crumbs={[{ label: 'Blog', to: '/blog' }, { label: post.title }]}
        art="blog"
      />
      <section className="section">
        <article className="container narrow article">
          {post.image && <img src={post.image} alt="" />}
          {blocks.map((t, i) =>
            t.startsWith('## ') ? <h2 key={i}>{t.slice(3)}</h2> : <p key={i}>{t}</p>)}
        </article>
      </section>
      <CTABand />
    </>
  )
}
