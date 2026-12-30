// Admin sign-in: one account defined by environment variables, kept in a signed,
// http-only cookie. Changing ADMIN_PASSWORD or ADMIN_SECRET signs everyone out.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto'

const COOKIE = 'trimplin_admin'
const sha = (v) => createHash('sha256').update(String(v)).digest()
const same = (a, b) => timingSafeEqual(sha(a), sha(b))

// Returns a list of what is still missing, so the login page can explain it.
export function setupProblems() {
  const p = []
  if (!process.env.ADMIN_USER) p.push('ADMIN_USER is not set')
  if ((process.env.ADMIN_PASSWORD || '').length < 10) p.push('ADMIN_PASSWORD must be at least 10 characters')
  if ((process.env.ADMIN_SECRET || '').length < 32) p.push('ADMIN_SECRET must be at least 32 characters')
  return p
}

const sign = (payload) =>
  createHmac('sha256', `${process.env.ADMIN_SECRET}|${process.env.ADMIN_PASSWORD}`).update(payload).digest('base64url')

export function checkCredentials(user, password) {
  const u = same(String(user).trim().toLowerCase(), process.env.ADMIN_USER.trim().toLowerCase())
  const p = same(password, process.env.ADMIN_PASSWORD)
  return u && p
}

const cookie = (value, maxAge) =>
  `${COOKIE}=${value}; Path=/api; HttpOnly; SameSite=Strict${process.env.VERCEL ? '; Secure' : ''}${maxAge == null ? '' : `; Max-Age=${maxAge}`}`

export function startSession(res, remember) {
  const seconds = remember ? 30 * 86400 : 12 * 3600
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + seconds * 1000 })).toString('base64url')
  res.setHeader('Set-Cookie', cookie(`${payload}.${sign(payload)}`, remember ? seconds : null))
}
export const endSession = (res) => res.setHeader('Set-Cookie', cookie('', 0))

export function isSignedIn(req) {
  if (setupProblems().length) return false
  const raw = (req.headers.cookie || '').split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`))
  const [payload, mac] = (raw || '').slice(COOKIE.length + 1).split('.')
  if (!payload || !mac || !same(mac, sign(payload))) return false
  try {
    return JSON.parse(Buffer.from(payload, 'base64url').toString()).exp > Date.now()
  } catch {
    return false
  }
}
