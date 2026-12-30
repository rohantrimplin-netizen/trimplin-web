// ------------------------------------------------------------------
//  Registry of everything the admin panel can edit.
//  The text in site.js / servicePages.js / policies.js stays the default;
//  edits saved in /admin are applied on top of it when the site loads.
//  Shared by the website, the admin panel and the API.
// ------------------------------------------------------------------
import * as site from './site.js'
import { servicePages } from './servicePages.js'
import { policies } from './policies.js'

// fixed: the page design needs exactly this many items, so none can be added or removed.
export const sections = {
  blogPosts: { label: 'Blog posts', group: 'Main', icon: 'pen', item: 'post', view: '/blog', data: site.blogPosts, hint: 'Posts with article text get their own page. Without it they show as “Coming soon”.' },
  testimonials: { label: 'Testimonials', group: 'Main', icon: 'chat', item: 'testimonial', view: '/testimonials', data: site.testimonials },
  team: { label: 'Team', group: 'Main', icon: 'users', item: 'person', view: '/about', data: site.team },
  faqGroups: { label: 'FAQs', group: 'Main', icon: 'book', item: 'FAQ group', view: '/faq', data: site.faqGroups },
  partners: { label: 'Partner logos', group: 'Main', icon: 'globe', item: 'partner', view: '/', data: site.partners },
  company: { label: 'Company details', group: 'Main', icon: 'pin', view: '/contacts', data: site.company, hint: 'Contact details, social links and badges used across the whole site.' },

  services: { label: 'Service cards', group: 'Home & listing pages', icon: 'layers', item: 'service', view: '/services', data: site.services, fixed: true },
  extraServices: { label: 'Extra services', group: 'Home & listing pages', icon: 'plane', item: 'service', view: '/services', data: site.extraServices },
  stats: { label: 'Statistics', group: 'Home & listing pages', icon: 'chart', item: 'statistic', view: '/', data: site.stats, fixed: true },
  homeFaq: { label: 'Home page FAQ', group: 'Home & listing pages', icon: 'chat', item: 'question', view: '/', data: site.homeFaq },
  industries: { label: 'Industries', group: 'Home & listing pages', icon: 'flask', item: 'industry', view: '/', data: site.industries },
  homeProcess: { label: 'Home process steps', group: 'Home & listing pages', icon: 'leaf', item: 'step', view: '/', data: site.homeProcess, fixed: true },
  fullProcess: { label: 'Full process', group: 'Home & listing pages', icon: 'refresh', item: 'stage', view: '/process', data: site.fullProcess },
  processAdvantages: { label: 'Process advantages', group: 'Home & listing pages', icon: 'shield', item: 'advantage', view: '/process', data: site.processAdvantages },
  deliverSteps: { label: 'Delivery steps', group: 'Home & listing pages', icon: 'check', item: 'step', view: '/services', data: site.deliverSteps },
  values: { label: 'Company values', group: 'Home & listing pages', icon: 'star', item: 'value', view: '/about', data: site.values },
  timeline: { label: 'Company timeline', group: 'Home & listing pages', icon: 'clock', item: 'milestone', view: '/about', data: site.timeline },
  serviceOptions: { label: 'Contact form services', group: 'Home & listing pages', icon: 'menu', item: 'option', view: '/contacts', data: site.serviceOptions },

  'page-academic': { label: 'Academic writing', group: 'Service pages', icon: 'book', view: servicePages.academic.path, data: servicePages.academic },
  'page-journal': { label: 'Journal publication', group: 'Service pages', icon: 'journal', view: servicePages.journal.path, data: servicePages.journal },
  'page-design': { label: 'Graphics designing', group: 'Service pages', icon: 'pen', view: servicePages.design.path, data: servicePages.design },
  'page-it': { label: 'IT & development', group: 'Service pages', icon: 'code', view: servicePages.it.path, data: servicePages.it },

  'policy-privacy': { label: 'Privacy policy', group: 'Policies', icon: 'lock', view: policies.privacy.path, data: policies.privacy },
  'policy-terms': { label: 'Terms & conditions', group: 'Policies', icon: 'scale', view: policies.terms.path, data: policies.terms },
  'policy-payment': { label: 'Payment policy', group: 'Policies', icon: 'journal', view: policies.payment.path, data: policies.payment },
  'policy-refund': { label: 'Refund & cancellation', group: 'Policies', icon: 'refresh', view: policies.refund.path, data: policies.refund },
}

// ---- shapes: worked out from the default content, used to build forms and check data ----
function shapeOf(v) {
  if (Array.isArray(v)) return { t: 'array', item: v.map(shapeOf).reduce(merge, null) || { t: 'string' } }
  if (v && typeof v === 'object') {
    return { t: 'object', props: Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shapeOf(x)])) }
  }
  return { t: typeof v }
}
function merge(a, b) {
  if (!a) return b
  if (a.t === 'array' && b.t === 'array') return { t: 'array', item: merge(a.item, b.item) }
  if (a.t !== 'object' || b.t !== 'object') return a
  const props = {}
  for (const k of new Set([...Object.keys(a.props), ...Object.keys(b.props)])) {
    const x = a.props[k], y = b.props[k]
    props[k] = { ...(x && y ? merge(x, y) : x || y), optional: !x || !y || x.optional || y.optional }
  }
  return { t: 'object', props }
}

// A copy taken before any edits are applied: the admin's "original" version.
const copy = (v) => JSON.parse(JSON.stringify(v))
export const defaults = Object.fromEntries(Object.entries(sections).map(([k, s]) => [k, copy(s.data)]))
export const shapes = Object.fromEntries(Object.entries(defaults).map(([k, v]) => [k, shapeOf(v)]))

export function blank(shape) {
  if (shape.t === 'array') return []
  if (shape.t === 'object') {
    return Object.fromEntries(Object.entries(shape.props).filter(([, s]) => !s.optional).map(([k, s]) => [k, blank(s)]))
  }
  return { string: '', number: 0, boolean: false }[shape.t]
}

const UNSAFE_URL = /^[\s\u0000-\u001f]*(javascript|data|vbscript)\s*:/i

function conform(shape, v, fallback) {
  if (v === undefined || v === null) return fallback === undefined ? blank(shape) : copy(fallback)
  if (shape.t === 'array') return (Array.isArray(v) ? v : []).slice(0, 300).map((x) => conform(shape.item, x))
  if (shape.t === 'object') {
    const src = typeof v === 'object' && !Array.isArray(v) ? v : {}
    const out = {}
    for (const [k, s] of Object.entries(shape.props)) {
      if (src[k] == null && s.optional && fallback?.[k] === undefined) continue
      out[k] = conform(s, src[k], fallback?.[k])
    }
    return out
  }
  if (shape.t === 'number') return Number.isFinite(Number(v)) ? Number(v) : 0
  if (shape.t === 'boolean') return Boolean(v)
  const text = typeof v === 'object' ? '' : String(v).slice(0, 60000)
  return UNSAFE_URL.test(text) ? '' : text
}

export const slugify = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 90)

// Returns saved data in exactly the structure the pages expect.
export function cleanSection(key, value) {
  const s = sections[key]
  const original = defaults[key]
  const out = conform(shapes[key], value, original)
  if (s.fixed && out.length !== original.length) {
    return original.map((d, i) => (out[i] ? out[i] : copy(d)))
  }
  if (key === 'company') out.phoneHref = `tel:${out.phone.replace(/[^\d+]/g, '')}`
  if (key === 'blogPosts') {
    const used = new Set()
    for (const p of out) {
      const base = slugify(p.slug || p.title) || 'post'
      let slug = base
      for (let n = 2; used.has(slug); n++) slug = `${base}-${n}`
      used.add(slug)
      p.slug = slug
    }
  }
  return out
}

// ---- website side: put saved edits into the live data objects ----
let version = 0
const listeners = new Set()
export const contentVersion = () => version
export const onContentChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn) }

export function applyContent(saved = {}) {
  for (const [key, s] of Object.entries(sections)) {
    const next = Object.hasOwn(saved, key) ? cleanSection(key, saved[key]) : copy(defaults[key])
    if (Array.isArray(s.data)) s.data.splice(0, s.data.length, ...next)
    else {
      for (const k of Object.keys(s.data)) if (!(k in next)) delete s.data[k]
      Object.assign(s.data, next)
    }
  }
  version++
  listeners.forEach((fn) => fn())
}
