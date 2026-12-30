// Tiny storage layer used by the admin panel. Data is kept in named hashes
// (enquiries, content, blob:<id>).
//   - On Vercel: Upstash Redis over HTTPS (KV_REST_API_* or UPSTASH_REDIS_REST_* variables).
//   - Locally (npm run dev): submissions/store.json, which is git-ignored.
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'

const PREFIX = 'trimplin:'
const CHUNK = 600 * 1024 // keeps each Redis request well below its size limit

const remote = () => {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN
  return url && token ? { url, token } : null
}
const isLocal = () => !process.env.VERCEL && process.env.NODE_ENV !== 'production'

export const storeKind = () => (remote() ? 'redis' : isLocal() ? 'local' : null)

async function redis(...command) {
  const { url, token } = remote()
  const r = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
  })
  const out = await r.json().catch(() => ({}))
  if (!r.ok || out.error) throw new Error(`Storage error: ${out.error || r.status}`)
  return out.result
}

// ---- local JSON file ----
const file = () => path.join(process.cwd(), 'submissions', 'store.json')
let queue = Promise.resolve()

async function readLocal() {
  try {
    return JSON.parse(await readFile(file(), 'utf8'))
  } catch (err) {
    if (err.code === 'ENOENT') return {}
    throw err // never overwrite a file we could not read
  }
}
function changeLocal(fn) {
  const run = queue.then(async () => {
    const db = await readLocal()
    const result = fn(db)
    await mkdir(path.dirname(file()), { recursive: true })
    await writeFile(`${file()}.tmp`, JSON.stringify(db))
    await rename(`${file()}.tmp`, file())
    return result
  })
  queue = run.catch(() => {})
  return run
}

function need() {
  const kind = storeKind()
  if (!kind) throw Object.assign(new Error('Storage is not connected. Add an Upstash Redis database in Vercel.'), { status: 503 })
  return kind
}

// ---- hashes of JSON values ----
export async function hset(hash, key, value) {
  if (need() === 'redis') return redis('HSET', PREFIX + hash, key, JSON.stringify(value))
  return changeLocal((db) => { (db[hash] ||= {})[key] = value })
}
export async function hget(hash, key) {
  if (need() === 'redis') {
    const v = await redis('HGET', PREFIX + hash, key)
    return v == null ? null : JSON.parse(v)
  }
  return (await readLocal())[hash]?.[key] ?? null
}
export async function hgetall(hash) {
  if (need() === 'redis') {
    const flat = (await redis('HGETALL', PREFIX + hash)) || []
    const out = {}
    for (let i = 0; i < flat.length; i += 2) out[flat[i]] = JSON.parse(flat[i + 1])
    return out
  }
  return (await readLocal())[hash] || {}
}
export async function hdel(hash, key) {
  if (need() === 'redis') return redis('HDEL', PREFIX + hash, key)
  return changeLocal((db) => { if (db[hash]) delete db[hash][key] })
}

// ---- files (attachments and uploaded pictures) ----
export async function putBlob(id, { name, type, buffer }) {
  const data = buffer.toString('base64')
  const parts = Math.ceil(data.length / CHUNK)
  for (let i = 0; i < parts; i++) await hset(`blob:${id}`, `p${i}`, data.slice(i * CHUNK, (i + 1) * CHUNK))
  await hset(`blob:${id}`, 'meta', { name, type, parts })
}
export async function getBlob(id) {
  const all = await hgetall(`blob:${id}`)
  if (!all.meta) return null
  let data = ''
  for (let i = 0; i < all.meta.parts; i++) data += all[`p${i}`] || ''
  return { ...all.meta, buffer: Buffer.from(data, 'base64') }
}
export async function deleteBlob(id) {
  if (need() === 'redis') return redis('DEL', `${PREFIX}blob:${id}`)
  return changeLocal((db) => { delete db[`blob:${id}`] })
}

// ---- failed-login counter ----
const local = (globalThis.__trimplinAttempts ||= new Map())
export async function countAttempt(key, seconds) {
  if (need() === 'redis') {
    const k = `${PREFIX}attempt:${key}`
    // SET NX creates the counter together with its expiry, so it can never get stuck.
    await redis('SET', k, 0, 'EX', seconds, 'NX')
    return redis('INCR', k)
  }
  const now = Date.now()
  const hit = local.get(key)
  const next = hit && hit.until > now ? { n: hit.n + 1, until: hit.until } : { n: 1, until: now + seconds * 1000 }
  local.set(key, next)
  return next.n
}
export async function clearAttempts(key) {
  if (need() === 'redis') return redis('DEL', `${PREFIX}attempt:${key}`)
  local.delete(key)
}
