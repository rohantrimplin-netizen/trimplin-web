// Calls to the private API. A 401 sends the user back to the login page.
export const SIGNED_OUT = 'trimplin-signed-out'

export async function call(action, body) {
  let res, out
  try {
    res = await fetch(`/api/admin?action=${encodeURIComponent(action)}`, body === undefined ? {} : {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-trimplin-admin': '1' },
      body: JSON.stringify(body),
    })
    out = await res.json()
  } catch {
    throw new Error('The admin server is not reachable. Check your connection and try again.')
  }
  if (res.status === 401 && action !== 'login') window.dispatchEvent(new Event(SIGNED_OUT))
  if (!res.ok || !out.ok) throw new Error(out.error || 'Something went wrong. Please try again.')
  return out
}

// Shrinks a picture in the browser before uploading, so pages stay fast.
export async function uploadImage(file, max = 1200) {
  const bitmap = await createImageBitmap(file).catch(() => null)
  if (!bitmap) throw new Error('This file is not a picture the browser can open. Use JPG, PNG or WebP.')
  const k = Math.min(1, max / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(bitmap.width * k))
  canvas.height = Math.max(1, Math.round(bitmap.height * k))
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  const { url } = await call('media.upload', { data: canvas.toDataURL('image/webp', 0.86).split(',')[1] })
  return url
}

// ---- enquiry helpers ----
export const STATUS = {
  new: { label: 'New', cls: 'st-new' },
  progress: { label: 'In progress', cls: 'st-progress' },
  done: { label: 'Completed', cls: 'st-done' },
  archived: { label: 'Archived', cls: 'st-archived' },
}
const PAGE_SERVICE = {
  '/academic-writing-services-kolkata': 'Academic Writing',
  '/journal-publication-readiness-kolkata': 'Journal Publication',
  '/graphics-designing-kolkata': 'Graphics Design',
  '/it-development-services-kolkata': 'IT & Development',
}
export const serviceOf = (e) => PAGE_SERVICE[e.page] || e.fields.service || 'Other'
export const when = (iso) =>
  new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
export const dayKey = (d) => {
  const x = new Date(d)
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`
}
