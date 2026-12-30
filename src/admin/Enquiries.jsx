import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { call, dayKey, serviceOf, STATUS, when } from './api.js'

const LABELS = { name: 'Name', email: 'Email', mobile: 'Mobile', isWhatsApp: 'WhatsApp number', docType: 'Document type' }
const label = (k) => LABELS[k] || k.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase())
const PER_PAGE = 25

export default function Enquiries({ items, total, setItems }) {
  const [params, setParams] = useSearchParams()
  const [q, setQ] = useState('')
  const [service, setService] = useState('')
  const [page, setPage] = useState(0)
  const [error, setError] = useState('')
  useEffect(() => { document.title = 'Enquiries | Trimplin Admin' }, [])

  const status = params.get('status') || ''
  const setParam = (k, v) => setParams((p) => { v ? p.set(k, v) : p.delete(k); return p }, { replace: true })
  const open = items.find((e) => e.id === params.get('id'))

  const text = q.trim().toLowerCase()
  const shown = items.filter((e) =>
    (status ? e.status === status : e.status !== 'archived') &&
    (!service || serviceOf(e) === service) &&
    (!text || Object.values(e.fields).join(' ').toLowerCase().includes(text)))
  const pages = Math.max(1, Math.ceil(shown.length / PER_PAGE))
  const at = Math.min(page, pages - 1)

  const update = async (id, change) => {
    setError('')
    try {
      const { item } = await call('enquiry.update', { id, ...change })
      setItems((list) => list.map((e) => (e.id === id ? item : e)))
      return true
    } catch (e) {
      setError(e.message)
      return false
    }
  }
  const remove = async (e) => {
    if (!window.confirm(`Permanently delete the enquiry from ${e.fields.name}? This cannot be undone.`)) return
    setError('')
    try {
      await call('enquiry.delete', { id: e.id })
      setItems((list) => list.filter((x) => x.id !== e.id))
      setParam('id', '')
    } catch (err) {
      setError(err.message)
    }
  }

  const exportCsv = () => {
    const keys = [...new Set(shown.flatMap((e) => Object.keys(e.fields)))]
    // A leading ' stops spreadsheet apps from running visitor text as a formula.
    const cell = (v) => `"${String(v ?? '').replace(/^(?=[=+\-@\t\r])/, "'").replace(/"/g, '""')}"`
    const rows = [
      ['Received', 'Status', 'Service area', ...keys.map(label), 'Attachment', 'Page', 'Note'],
      ...shown.map((e) => [when(e.submittedAt), STATUS[e.status].label, serviceOf(e), ...keys.map((k) => e.fields[k]), e.file, e.page, e.note]),
    ]
    const url = URL.createObjectURL(new Blob(['\ufeff' + rows.map((r) => r.map(cell).join(',')).join('\r\n')], { type: 'text/csv' }))
    Object.assign(document.createElement('a'), { href: url, download: `trimplin-enquiries-${dayKey(new Date())}.csv` }).click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <>
      <div className="adm-head">
        <div><h1>Enquiries</h1><p>Every message sent through the website forms.</p></div>
        <button className="btn btn-ghost btn-sm" onClick={exportCsv} disabled={!shown.length}>Export CSV</button>
      </div>
      {error && !open && <div className="adm-alert" role="alert">{error}</div>}
      {total > items.length && <div className="adm-alert">Showing the newest {items.length} of {total} enquiries. Delete old ones to see the rest.</div>}

      <div className="adm-filters">
        <input type="search" placeholder="Search name, email or message" aria-label="Search enquiries" value={q} onChange={(e) => { setQ(e.target.value); setPage(0) }} />
        <select aria-label="Status" value={status} onChange={(e) => { setParam('status', e.target.value); setPage(0) }}>
          <option value="">All except archived</option>
          {Object.entries(STATUS).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}
        </select>
        <select aria-label="Service" value={service} onChange={(e) => { setService(e.target.value); setPage(0) }}>
          <option value="">All services</option>
          {[...new Set(items.map(serviceOf))].sort().map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      <div className="adm-card adm-tablewrap">
        {shown.length ? (
          <table className="adm-table">
            <thead><tr><th>Name</th><th>Service</th><th>Received</th><th>Status</th></tr></thead>
            <tbody>
              {shown.slice(at * PER_PAGE, (at + 1) * PER_PAGE).map((e) => (
                <tr key={e.id} onClick={() => setParam('id', e.id)}>
                  <td><button className="adm-rowbtn">{e.fields.name}</button><small>{e.fields.email}{e.file && ' · has attachment'}</small></td>
                  <td>{serviceOf(e)}</td>
                  <td>{when(e.submittedAt)}</td>
                  <td><span className={`adm-status ${STATUS[e.status].cls}`}>{STATUS[e.status].label}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <p className="adm-empty">{items.length ? 'No enquiries match these filters.' : 'No enquiries yet. Messages from the website forms will appear here.'}</p>}
      </div>
      {pages > 1 && (
        <div className="adm-pager">
          <button className="btn btn-ghost btn-sm" disabled={!at} onClick={() => setPage(at - 1)}>Previous</button>
          <span>Page {at + 1} of {pages}</span>
          <button className="btn btn-ghost btn-sm" disabled={at >= pages - 1} onClick={() => setPage(at + 1)}>Next</button>
        </div>
      )}
      {open && <Detail key={open.id} e={open} error={error} update={update} remove={remove} close={() => { setError(''); setParam('id', '') }} />}
    </>
  )
}

function Detail({ e, error, update, remove, close }) {
  const [note, setNote] = useState(e.note || '')
  const [saved, setSaved] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (!d.open) d.showModal()
  }, [])

  const { message, ...rest } = e.fields
  const digits = (e.fields.mobile || '').replace(/\D/g, '').replace(/^0+/, '')
  const phone = digits.length === 10 ? `91${digits}` : digits
  const subject = encodeURIComponent(`Re: ${e.fields.subject || `your ${serviceOf(e)} enquiry`}`)
  const tryClose = () => {
    if (note !== (e.note || '') && !window.confirm('Close without saving your note?')) return
    close()
  }

  return (
    <dialog ref={ref} className="adm-drawer" aria-labelledby="enq-title"
      onCancel={(ev) => { ev.preventDefault(); tryClose() }}
      onClick={(ev) => ev.target === ev.currentTarget && tryClose()}>
      <div className="adm-drawer-in">
        <div className="adm-drawer-head">
          <div><h2 id="enq-title">{e.fields.name}</h2><small>{when(e.submittedAt)}</small></div>
          <button className="adm-iconbtn" onClick={tryClose} aria-label="Close"><Icon name="x" /></button>
        </div>
        {error && <div className="adm-alert" role="alert">{error}</div>}
        <div className="adm-quick">
          <a className="btn btn-primary btn-sm" href={`mailto:${encodeURIComponent(e.fields.email)}?subject=${subject}`}><Icon name="mail" size={16} /> Reply by email</a>
          {phone.length > 9 && <a className="btn btn-ghost btn-sm" href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={16} /> WhatsApp</a>}
        </div>
        <label className="field"><span>Status</span>
          <select value={e.status} onChange={(ev) => update(e.id, { status: ev.target.value })}>
            {Object.entries(STATUS).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}
          </select>
        </label>
        {message && <div className="adm-message"><h3>Message</h3><p>{message}</p></div>}
        <dl className="adm-dl">
          {Object.entries(rest).filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{label(k)}</dt><dd>{v}</dd></div>)}
          <div><dt>Form</dt><dd>{e.form}</dd></div>
          <div><dt>Page</dt><dd>{e.page}</dd></div>
          {e.file && <div><dt>Attachment</dt><dd>{e.fileId ? <a className="adm-link" href={`/api/admin?action=file&id=${e.id}`}>{e.fileId ? `Download ${e.file.replace(/^files\//, '')}` : ''}</a> : `${e.file} (sent by email only)`}</dd></div>}
        </dl>
        <label className="field"><span>Private note</span>
          <textarea rows={4} value={note} onChange={(ev) => { setNote(ev.target.value); setSaved(false) }} placeholder="Only visible in the admin panel" />
        </label>
        <div className="adm-drawer-foot">
          <button className="btn btn-primary btn-sm" disabled={note === (e.note || '')} onClick={async () => setSaved(await update(e.id, { note }))}>{saved ? 'Note saved' : 'Save note'}</button>
          <button className="btn btn-sm adm-danger" onClick={() => remove(e)}>Delete</button>
        </div>
      </div>
    </dialog>
  )
}
