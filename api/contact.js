// Vercel serverless function: receives every website form submission and
//   1) emails it (with any attachment) to the Trimplin inbox, and
//   2) saves it for the admin panel (/admin → Enquiries) when storage is connected, and
//   3) optionally appends it to a Google Sheet (if SHEET_WEBHOOK_URL is set).
//
// Environment variables (Vercel → Project → Settings → Environment Variables):
//   SMTP_USER          Gmail / Google Workspace address that sends the mail
//   SMTP_PASS          its 16-character App Password (not the normal password)
//   SMTP_HOST          optional, default smtp.gmail.com
//   SMTP_PORT          optional, default 465
//   CONTACT_TO         where submissions go (comma-separated), default support@trimplin.com
//   SHEET_WEBHOOK_URL  optional Google Apps Script web-app URL (see README)
//
// When running locally (npm run dev) every submission is also saved to
// submissions/submissions.jsonl, with attachments in submissions/files/.
import nodemailer from 'nodemailer'
import { mkdir, appendFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { randomBytes } from 'node:crypto'
import { hset, putBlob, storeKind } from './_lib/store.js'

const MAX_FILE_BYTES = 3 * 1024 * 1024 // Vercel caps request bodies at 4.5 MB; base64 adds ~33%
const ALLOWED_EXT = /\.(pdf|docx?|jpe?g|png)$/i
const LABELS = {
  name: 'Name', email: 'Email', mobile: 'Mobile', isWhatsApp: 'WhatsApp number', subject: 'Subject',
  service: 'Service', message: 'Message',
}

const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const clean = (v, max = 5000) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  const body = typeof req.body === 'string' ? safeJson(req.body) : req.body || {}
  // Honeypot: real visitors never fill this hidden field.
  if (body.website) return res.status(200).json({ ok: true })

  const fields = {}
  for (const [k, v] of Object.entries(body.fields || {})) {
    if (/^[a-zA-Z0-9_]{1,40}$/.test(k)) fields[k] = clean(v)
  }
  const form = clean(body.form, 120) || 'Website form'
  const page = clean(body.page, 300)

  if (!fields.name || !fields.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return res.status(400).json({ ok: false, error: 'Please provide your name and a valid email address.' })
  }

  // Optional attachment, sent as { name, type, data(base64) }
  const attachments = []
  if (body.file && body.file.data) {
    const name = clean(body.file.name, 150).replace(/[^\w.\- ]/g, '_')
    const buf = Buffer.from(String(body.file.data), 'base64')
    if (!ALLOWED_EXT.test(name)) return res.status(400).json({ ok: false, error: 'Unsupported file type.' })
    if (buf.length > MAX_FILE_BYTES) return res.status(400).json({ ok: false, error: 'Attachment must be 3 MB or smaller.' })
    attachments.push({ filename: name, content: buf, contentType: clean(body.file.type, 100) || undefined })
  }

  const submittedAt = new Date().toISOString()
  const rows = Object.entries(fields).filter(([, v]) => v)
  const html = `
    <h2 style="font-family:sans-serif">New enquiry — ${esc(form)}</h2>
    <table cellpadding="6" style="font-family:sans-serif;border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="vertical-align:top;color:#555"><b>${esc(LABELS[k] || k)}</b></td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`).join('')}
      ${attachments.length ? `<tr><td><b>Attachment</b></td><td>${esc(attachments[0].filename)}</td></tr>` : ''}
      <tr><td style="color:#555"><b>Page</b></td><td>${esc(page)}</td></tr>
      <tr><td style="color:#555"><b>Received</b></td><td>${esc(submittedAt)}</td></tr>
    </table>`
  const text = rows.map(([k, v]) => `${LABELS[k] || k}: ${v}`).join('\n') + `\nPage: ${page}\nReceived: ${submittedAt}`

  const record = { submittedAt, form, page, fields, file: attachments[0]?.filename || '' }
  const results = await Promise.allSettled([
    sendMail({ form, fields, html, text, attachments }),
    saveToSheet(record),
    saveToFile(record, attachments),
    saveToAdmin(record, attachments),
  ])
  results.forEach((r, i) => r.status === 'rejected' && console.error(`contact: ${['email', 'sheet', 'file', 'admin'][i]} failed`, r.reason))

  // Succeed if at least one destination stored the enquiry.
  const delivered = results.some((r) => r.status === 'fulfilled' && r.value)
  if (!delivered) {
    console.error('contact: no destination configured — set SMTP_USER/SMTP_PASS, SHEET_WEBHOOK_URL or connect storage')
    return res.status(500).json({ ok: false, error: 'Could not send your request. Please try WhatsApp or email us.' })
  }
  return res.status(200).json({ ok: true })
}

async function sendMail({ form, fields, html, text, attachments }) {
  const { SMTP_USER, SMTP_PASS } = process.env
  if (!SMTP_USER || !SMTP_PASS) return false
  const port = Number(process.env.SMTP_PORT || 465)
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  })
  await transporter.sendMail({
    from: `"Trimplin Website" <${SMTP_USER}>`,
    to: process.env.CONTACT_TO || 'support@trimplin.com',
    replyTo: `"${fields.name.replace(/"/g, '')}" <${fields.email}>`,
    subject: `New enquiry: ${fields.subject || fields.service || form} — ${fields.name}`,
    text,
    html,
    attachments,
  })
  return true
}

async function saveToAdmin(record, attachments) {
  if (!storeKind()) return false
  const id = `${Date.now().toString(36)}-${randomBytes(6).toString('hex')}`
  const item = { ...record, id, status: 'new', note: '' }
  const file = attachments[0]
  if (file) {
    // A failed attachment must not lose the enquiry itself.
    try {
      await putBlob(`att-${id}`, { name: file.filename, type: file.contentType || '', buffer: file.content })
      item.fileId = `att-${id}`
    } catch (err) {
      console.error('contact: attachment not saved', err)
    }
  }
  await hset('enquiries', id, item)
  return true
}

async function saveToSheet(record) {
  const url = process.env.SHEET_WEBHOOK_URL
  if (!url) return false
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(record) })
  if (!r.ok) throw new Error(`Sheet webhook responded ${r.status}`)
  return true
}

// Local development only: Vercel's file system is read-only, so this is skipped there.
async function saveToFile(record, attachments) {
  if (process.env.VERCEL || process.env.NODE_ENV === 'production') return false
  const dir = path.join(process.cwd(), 'submissions')
  await mkdir(path.join(dir, 'files'), { recursive: true })
  if (attachments[0]) {
    const stored = `${record.submittedAt.replace(/[:.]/g, '-')}_${attachments[0].filename}`
    await writeFile(path.join(dir, 'files', stored), attachments[0].content)
    record = { ...record, file: `files/${stored}` }
  }
  await appendFile(path.join(dir, 'submissions.jsonl'), JSON.stringify(record) + '\n')
  return true
}

function safeJson(s) {
  try { return JSON.parse(s) } catch { return {} }
}
