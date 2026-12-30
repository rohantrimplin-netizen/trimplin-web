// Public: content edited in the admin panel. The website merges it over src/data/.
import { hgetall, storeKind } from './_lib/store.js'

export default async function handler(req, res) {
  try {
    const content = storeKind() ? await hgetall('content') : {}
    // Drafts must never leave the admin panel.
    if (Array.isArray(content.blogPosts)) content.blogPosts = content.blogPosts.filter((p) => p.published !== false)
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=30, stale-while-revalidate=60')
    return res.status(200).json({ ok: true, content })
  } catch (err) {
    console.error('content:', err)
    res.setHeader('Cache-Control', 'no-store')
    return res.status(503).json({ ok: false })
  }
}
