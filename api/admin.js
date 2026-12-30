// Private API behind /admin. One function handles every action: /api/admin?action=<name>
// Environment variables: ADMIN_USER, ADMIN_PASSWORD, ADMIN_SECRET + storage (see README).
import { randomBytes } from 'node:crypto'
import { checkCredentials, endSession, isSignedIn, setupProblems, startSession } from './_lib/auth.js'
import {
  clearAttempts, countAttempt, deleteBlob, getBlob, hdel, hget, hgetall, hset, putBlob, storeKind,
} from './_lib/store.js'
import { cleanSection, sections } from '../src/data/content.js'

const STATUSES = ['new', 'progress', 'done', 'archived']
const MAX_LISTED = 1500
const MAX_IMAGE = 1.5 * 1024 * 1024
const MAX_SECTION = 700 * 1024

const fail = (status, message) => { throw Object.assign(new Error(message), { status }) }
const isImage = (b) =>
  b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) ? 'image/png'
    : b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff ? 'image/jpeg'
      : b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP' ? 'image/webp'
        : null

const reads = {
  async enquiries() {
    const items = Object.values(await hgetall('enquiries')).sort((a, b) => (a.submittedAt < b.submittedAt ? 1 : -1))
    return {
      items: items.slice(0, MAX_LISTED),
      total: items.length,
      system: {
        storage: storeKind(),
        email: Boolean(process.env.SMTP_USER && process.env.SMTP_PASS),
        sheet: Boolean(process.env.SHEET_WEBHOOK_URL),
      },
    }
  },
  async content() {
    return { content: await hgetall('content') }
  },
}

const writes = {
  async 'enquiry.update'({ id, status, note }) {
    const item = await hget('enquiries', String(id))
    if (!item) fail(404, 'This enquiry no longer exists.')
    if (status !== undefined) {
      if (!STATUSES.includes(status)) fail(400, 'Unknown status.')
      item.status = status
    }
    if (note !== undefined) item.note = String(note).slice(0, 5000)
    await hset('enquiries', item.id, item)
    return { item }
  },
  async 'enquiry.delete'({ id }) {
    const item = await hget('enquiries', String(id))
    if (item?.fileId) await deleteBlob(item.fileId)
    await hdel('enquiries', String(id))
    return {}
  },
  async 'content.save'({ section, value }) {
    if (!Object.hasOwn(sections, section)) fail(400, 'Unknown section.')
    const clean = cleanSection(section, value)
    if (Buffer.byteLength(JSON.stringify(clean)) > MAX_SECTION) fail(413, 'This section is too large to save.')
    await hset('content', section, clean)
    return { value: clean }
  },
  async 'content.reset'({ section }) {
    if (!Object.hasOwn(sections, section)) fail(400, 'Unknown section.')
    await hdel('content', section)
    return {}
  },
  async 'media.upload'({ data }) {
    const buffer = Buffer.from(String(data || ''), 'base64')
    const type = isImage(buffer)
    if (!type) fail(400, 'Please choose a JPG, PNG or WebP picture.')
    if (buffer.length > MAX_IMAGE) fail(413, 'Picture is too large.')
    const id = `img-${randomBytes(12).toString('hex')}`
    await putBlob(id, { name: id, type, buffer })
    return { url: `/api/media?id=${id}` }
  },
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  try {
    const url = new URL(req.url, 'http://localhost')
    const action = url.searchParams.get('action') || ''
    const body = typeof req.body === 'object' && req.body ? req.body : {}
    const problems = setupProblems()
    if (!storeKind()) problems.push('Storage is not connected (Upstash Redis)')

    if (action === 'me') return res.status(200).json({ ok: true, signedIn: isSignedIn(req), problems })

    if (req.method === 'POST') {
      // Browsers cannot send this header cross-site without permission, which blocks forged requests.
      if (req.headers['x-trimplin-admin'] !== '1') fail(403, 'Request blocked.')
      if (action === 'login') return await login(req, res, body, problems)
      if (action === 'logout') {
        endSession(res)
        return res.status(200).json({ ok: true })
      }
    }

    if (!isSignedIn(req)) fail(401, 'Please sign in again.')

    if (req.method === 'GET' && action === 'file') {
      const id = url.searchParams.get('id') || ''
      const item = await hget('enquiries', id)
      const blob = item?.fileId && (await getBlob(item.fileId))
      if (!blob) fail(404, 'Attachment not found.')
      res.setHeader('Content-Type', 'application/octet-stream')
      res.setHeader('X-Content-Type-Options', 'nosniff')
      res.setHeader('Content-Disposition', `attachment; filename="${blob.name.replace(/[^\w.\- ]/g, '_')}"`)
      return res.status(200).send(blob.buffer)
    }

    const table = req.method === 'GET' ? reads : req.method === 'POST' ? writes : {}
    if (!Object.hasOwn(table, action)) fail(404, 'Unknown action.')
    return res.status(200).json({ ok: true, ...(await table[action](body)) })
  } catch (err) {
    if (!err.status) console.error('admin:', err)
    return res.status(err.status || 500).json({ ok: false, error: err.status ? err.message : 'Something went wrong on the server.' })
  }
}

async function login(req, res, body, problems) {
  if (problems.length) fail(503, 'The admin panel is not set up yet.')
  const ip = String(req.headers['x-forwarded-for'] || 'local').split(',')[0].trim()
  if ((await countAttempt(ip, 15 * 60)) > 8) fail(429, 'Too many attempts. Please wait 15 minutes and try again.')
  if (!checkCredentials(body.user || '', body.password || '')) fail(401, 'Incorrect username or password.')
  await clearAttempts(ip)
  startSession(res, Boolean(body.remember))
  return res.status(200).json({ ok: true })
}
