import { useEffect, useId, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Icon, { iconNames } from '../components/Icon.jsx'
import { blank, defaults, sections, shapes } from '../data/content.js'
import { call, dayKey, uploadImage } from './api.js'

// ---- unsaved-changes guard, shared with the sidebar ----
let dirty = false
export const okToLeave = () => {
  if (dirty && !window.confirm('You have unsaved changes. Leave without saving?')) return false
  dirty = false
  return true
}

// ---- how each field is shown ----
const HIDDEN = new Set(['path', 'key', 'to', 'phoneHref', 'fields']) // links and form wiring the design depends on
const LONG = new Set(['text', 'description', 'quote', 'a', 'p', 'excerpt', 'summary', 'intro', 'address', 'note', 'fix'])
const IMAGES = new Set(['photo', 'logo', 'image'])
const LABELS = {
  q: 'Question', a: 'Answer', h: 'Heading', p: 'Text', tag: 'Category', slug: 'Web address (made from the title if empty)',
  body: 'Article text', image: 'Cover picture', published: 'Published on the website', href: 'Link', altEmail: 'Second email',
  hrEmail: 'Careers email', hrAltEmail: 'Second careers email', whatsapp: 'WhatsApp link', mapQuery: 'Google Maps search',
  short: 'Short description', faq: 'FAQs', cta: 'Closing banner', seo: 'Local search phrases', why: 'Why choose us',
  primaryCta: 'Main button text', eyebrow: 'Small heading', specs: 'Technical specifications', stack: 'Tech stack',
  avoid: 'Rejection reasons and fixes', trust: 'Trust figures', never: 'We never', always: 'We always', ip: 'Your IP, protected',
  suffix: 'Text after the number', decimals: 'Decimal places', form: 'Form texts', group: 'Group name', role: 'Role',
}
const labelOf = (k) => LABELS[k] || k.replace(/([A-Z])/g, ' $1').toLowerCase().replace(/^./, (c) => c.toUpperCase())
const titleOf = (v) => (typeof v === 'object' ? v.title || v.name || v.q || v.h || v.label || v.group || v.problem || '' : v)
const singular = (s) => s.replace(/ies$/, 'y').replace(/s$/, '')

export function ContentIndex({ content }) {
  useEffect(() => { document.title = 'Content | Trimplin Admin' }, [])
  const groups = [...new Set(Object.values(sections).map((s) => s.group))]
  return (
    <>
      <div className="adm-head"><div><h1>All pages & policies</h1><p>Choose what you want to edit.</p></div></div>
      {groups.map((g) => (
        <section key={g} className="adm-group">
          <h2>{g}</h2>
          <div className="adm-index">
            {Object.entries(sections).filter(([, s]) => s.group === g).map(([key, s]) => (
              <Link key={key} to={`/admin/content/${key}`} className="adm-card">
                <Icon name={s.icon} size={20} />
                <span><strong>{s.label}</strong><small>{content[key] ? 'Edited' : 'Original text'}</small></span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  )
}

export default function ContentEditor(props) {
  const { section } = useParams()
  if (!Object.hasOwn(sections, section)) return <Navigate to="/admin/content" replace />
  return <Editor key={section} id={section} {...props} />
}

function Editor({ id, content, setContent }) {
  const s = sections[id]
  const start = content[id] || defaults[id]
  const [value, setValue] = useState(start)
  const [state, setState] = useState({ kind: 'idle' })
  const changed = value !== start && JSON.stringify(value) !== JSON.stringify(start)

  useEffect(() => { document.title = `${s.label} | Trimplin Admin` }, [s.label])
  useEffect(() => {
    dirty = changed
    const warn = (e) => { if (changed) e.preventDefault() }
    window.addEventListener('beforeunload', warn)
    return () => { dirty = false; window.removeEventListener('beforeunload', warn) }
  }, [changed])

  const edit = (v) => { setValue(v); setState({ kind: 'idle' }) }
  const save = async () => {
    const untitled = Array.isArray(value) ? value.findIndex((v) => !String(titleOf(v)).trim()) : -1
    if (untitled >= 0) return setState({ kind: 'error', text: `Item ${untitled + 1} has no title or name. Fill it in or remove it.` })
    setState({ kind: 'busy' })
    try {
      const out = await call('content.save', { section: id, value })
      setContent(id, out.value)
      setValue(out.value)
      setState({ kind: 'saved', text: 'Saved. The website updates within a minute or two.' })
    } catch (e) {
      setState({ kind: 'error', text: e.message })
    }
  }
  const reset = async () => {
    if (!window.confirm(`Replace all your edits in “${s.label}” with the original text?`)) return
    setState({ kind: 'busy' })
    try {
      await call('content.reset', { section: id })
      setContent(id, undefined)
      setValue(defaults[id])
      setState({ kind: 'saved', text: 'Original text restored.' })
    } catch (e) {
      setState({ kind: 'error', text: e.message })
    }
  }

  const add = id === 'blogPosts'
    ? () => ({ ...blank(shapes[id].item), date: dayKey(new Date()) }) // new posts start as drafts
    : undefined

  return (
    <>
      <div className="adm-head">
        <div><h1>{s.label}</h1><p>{s.hint || (s.fixed ? 'The page design uses a fixed number of items here, so you can edit but not add or remove them.' : 'Edit the text, then save.')}</p></div>
        <div className="adm-quick">
          <a className="btn btn-ghost btn-sm" href={s.view} target="_blank" rel="noreferrer"><Icon name="eye" size={16} /> View page</a>
          {content[id] && <button className="btn btn-ghost btn-sm" onClick={reset} disabled={state.kind === 'busy'}>Restore original</button>}
        </div>
      </div>
      <fieldset className="adm-editor" disabled={state.kind === 'busy'}>
        {Array.isArray(value)
          ? <List shape={shapes[id].item} value={value} onChange={edit} noun={s.item} fixed={s.fixed} make={add} />
          : <Group shape={shapes[id]} value={value} onChange={edit} top />}
      </fieldset>
      <div className="adm-savebar">
        <span role="status" className={state.kind}>{state.text || (changed ? 'You have unsaved changes.' : 'No unsaved changes.')}</span>
        {changed && <button className="btn btn-ghost btn-sm" onClick={() => edit(start)} disabled={state.kind === 'busy'}>Discard</button>}
        <button className="btn btn-primary btn-sm" onClick={save} disabled={!changed || state.kind === 'busy'}>{state.kind === 'busy' ? 'Saving…' : 'Save changes'}</button>
      </div>
    </>
  )
}

// An object: simple fields first, then its lists and sub-groups.
function Group({ shape, value, onChange, top }) {
  const keys = Object.keys(shape.props).filter((k) => !HIDDEN.has(k) && (value[k] !== undefined || shape.props[k].t !== 'object'))
  const simple = keys.filter((k) => !['array', 'object'].includes(shape.props[k].t))
  const nested = keys.filter((k) => !simple.includes(k))
  const set = (k, v) => onChange({ ...value, [k]: v })
  const fields = (
    <div className="form-grid">
      {simple.map((k) => <Field key={k} name={k} type={shape.props[k].t} value={value[k]} onChange={(v) => set(k, v)} />)}
    </div>
  )
  return (
    <>
      {simple.length > 0 && (top ? <div className="adm-card">{fields}</div> : fields)}
      {nested.map((k) => {
        const sub = shape.props[k]
        return (
          <section key={k} className={top ? 'adm-card' : 'adm-sub'}>
            <h2>{labelOf(k)}</h2>
            {sub.t === 'array'
              ? <List shape={sub.item} value={value[k] || []} onChange={(v) => set(k, v)} noun={singular(labelOf(k).toLowerCase())} />
              : <Group shape={sub} value={value[k]} onChange={(v) => set(k, v)} />}
          </section>
        )
      })}
    </>
  )
}

function List({ shape, value, onChange, noun = 'item', fixed, make }) {
  const [open, setOpen] = useState(-1)
  const simple = shape.t !== 'object'
  const set = (i, v) => onChange(value.map((x, j) => (j === i ? v : x)))
  const move = (i, by) => {
    const next = [...value]
    const [x] = next.splice(i, 1)
    next.splice(i + by, 0, x)
    onChange(next)
    if (open === i) setOpen(i + by)
    else if (open === i + by) setOpen(i)
  }
  const remove = (i) => {
    const name = titleOf(value[i])
    if (!simple && !window.confirm(`Remove ${name ? `“${name}”` : `this ${noun}`}?`)) return
    onChange(value.filter((_, j) => j !== i))
    setOpen(-1)
  }
  const tools = (i) => (
    <span className="adm-tools">
      <button type="button" className="adm-iconbtn up" disabled={!i} onClick={() => move(i, -1)} aria-label={`Move item ${i + 1} up`}><Icon name="arrow" size={15} /></button>
      <button type="button" className="adm-iconbtn down" disabled={i === value.length - 1} onClick={() => move(i, 1)} aria-label={`Move item ${i + 1} down`}><Icon name="arrow" size={15} /></button>
      {!fixed && <button type="button" className="adm-iconbtn" onClick={() => remove(i)} aria-label={`Remove item ${i + 1}`}><Icon name="x" size={15} /></button>}
    </span>
  )

  return (
    <div className="adm-list">
      {value.map((v, i) => simple ? (
        <div key={i} className="adm-line">
          <input value={v} aria-label={`${noun} ${i + 1}`} onChange={(e) => set(i, e.target.value)} />{tools(i)}
        </div>
      ) : (
        <div key={i} className={`adm-item ${open === i ? 'open' : ''}`}>
          <div className="adm-item-head">
            <button type="button" className="adm-item-btn" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
              <Icon name={open === i ? 'x' : 'pen'} size={16} />
              {(v.photo || v.logo) && <img src={v.photo || v.logo} alt="" />}
              <span>{titleOf(v) || `New ${noun}`}</span>
              {v.published === false && <em className="adm-status st-archived">Draft</em>}
            </button>
            {tools(i)}
          </div>
          {open === i && <div className="adm-item-body"><Group shape={shape} value={v} onChange={(x) => set(i, x)} /></div>}
        </div>
      ))}
      {!fixed && (
        <button type="button" className="btn btn-ghost btn-sm adm-add" onClick={() => {
          onChange([...value, make ? make() : blank(shape)])
          setOpen(value.length)
        }}><Icon name="plus" size={16} /> Add {noun}</button>
      )}
    </div>
  )
}

function Field({ name, type, value, onChange }) {
  const id = useId()
  const label = labelOf(name)
  if (type === 'boolean') {
    return <label className="checkbox-row field-full"><input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} /> {label}</label>
  }
  if (IMAGES.has(name)) return <ImageField label={label} value={value || ''} onChange={onChange} />
  const text = value ?? ''
  const common = { id, value: text, onChange: (e) => onChange(e.target.value) }
  const long = name === 'body' || LONG.has(name)
  return (
    <div className={`field ${long ? 'full' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {name === 'icon' ? (
        <span className="adm-icon-pick"><Icon name={text} />
          <select {...common}>{iconNames.map((n) => <option key={n}>{n}</option>)}</select>
        </span>
      ) : long ? <textarea {...common} rows={name === 'body' ? 16 : 3} />
        : type === 'number' ? <NumberInput id={id} value={value ?? 0} onChange={onChange} />
          : <input {...common} type={name === 'date' ? 'date' : 'text'} />}
      {name === 'body' && <small>Leave a blank line between paragraphs. Start a line with ## to make it a heading.</small>}
    </div>
  )
}

// Keeps what is being typed (such as "20.") while passing on real numbers only.
function NumberInput({ id, value, onChange }) {
  const [text, setText] = useState(String(value))
  useEffect(() => { setText((t) => (Number(t) === value ? t : String(value))) }, [value])
  return <input id={id} type="number" step="any" min="0" value={text} onChange={(e) => { setText(e.target.value); onChange(Number(e.target.value) || 0) }} />
}

function ImageField({ label, value, onChange }) {
  const [state, setState] = useState('')
  const pick = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setState('Uploading…')
    try {
      onChange(await uploadImage(file))
      setState('Uploaded. Save to use it.')
    } catch (err) {
      setState(err.message)
    }
  }
  return (
    <div className="field full">
      <span>{label}</span>
      <div className="adm-image">
        {value ? <img src={value} alt="Current picture" /> : <span className="adm-noimg">No picture</span>}
        <label className="btn btn-ghost btn-sm"><Icon name="upload" size={16} /> Choose picture<input type="file" accept="image/png,image/jpeg,image/webp" onChange={pick} /></label>
        {value && <button type="button" className="adm-link" onClick={() => { onChange(''); setState('') }}>Remove</button>}
        <small role="status">{state}</small>
      </div>
    </div>
  )
}
