// Public: pictures uploaded in the admin panel. Only "img-" ids are served, so
// client attachments can never be reached from here.
import { getBlob, storeKind } from './_lib/store.js'

export default async function handler(req, res) {
  const id = new URL(req.url, 'http://localhost').searchParams.get('id') || ''
  try {
    const blob = /^img-[a-f0-9]{24}$/.test(id) && storeKind() ? await getBlob(id) : null
    if (!blob) return res.status(404).json({ ok: false })
    res.setHeader('Content-Type', blob.type)
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
    return res.status(200).send(blob.buffer)
  } catch (err) {
    console.error('media:', err)
    return res.status(503).json({ ok: false })
  }
}
