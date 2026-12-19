import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from './Icon.jsx'
import { company } from '../data/site.js'

/*
  Sends the form to the serverless function in /api/contact.js, which emails the
  enquiry (with any attachment) to the Trimplin inbox and can also log it to a
  Google Sheet. On success we show the "Request Submitted" confirmation and offer
  to continue on WhatsApp with the details pre-filled.
*/
const MAX_FILE = 3 * 1024 * 1024

const readAsBase64 = (file) =>
  new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(String(r.result).split(',')[1] || '')
    r.onerror = () => reject(r.error)
    r.readAsDataURL(file)
  })

export default function InquiryForm({ fields, submit = 'Send Request', title, note, compact = false }) {
  const [data, setData] = useState({})
  const [done, setDone] = useState(false)
  const [fileName, setFileName] = useState({})
  const [files, setFiles] = useState({})
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const set = (k, v) => setData((d) => ({ ...d, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (sending) return
    setSending(true)
    setError('')
    try {
      const file = Object.values(files).find(Boolean)
      const payload = {
        form: title || submit,
        page: window.location.pathname,
        fields: data,
        website: e.currentTarget.elements.website?.value || '',
        file: file ? { name: file.name, type: file.type, data: await readAsBase64(file) } : null,
      }
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const out = await res.json().catch(() => null)
      if (!out) throw new Error('Our form server is not reachable right now. Please email or WhatsApp us instead.')
      if (!res.ok || !out.ok) throw new Error(out.error || 'Something went wrong. Please try again.')
      setDone(true)
      setData({})
      setFiles({})
      setFileName({})
      e.target.reset()
    } catch (err) {
      setError(err.message || 'Could not send your request. Please try again or reach us on WhatsApp.')
    } finally {
      setSending(false)
    }
  }

  const waText = encodeURIComponent(
    'Hello Trimplin, I just submitted a request:\n' +
      Object.entries(data)
        .filter(([, v]) => v && typeof v === 'string')
        .map(([k, v]) => `${k}: ${v}`)
        .join('\n'),
  )

  return (
    <>
      <form className={`form-card ${compact ? 'compact' : ''}`} onSubmit={handleSubmit}>
        {title && <h3>{title}</h3>}
        <div className="form-grid">
          {fields.map((f) => {
            const full = f.type === 'textarea' || f.type === 'file' || f.full
            return (
              <label key={f.name} className={`field ${full ? 'full' : ''}`}>
                <span>{f.label}{f.required && ' *'}</span>
                {f.type === 'select' ? (
                  <select required={f.required} value={data[f.name] || ''} onChange={(e) => set(f.name, e.target.value)}>
                    <option value="" disabled>Select…</option>
                    {f.options.map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : f.type === 'textarea' ? (
                  <textarea rows={4} required={f.required} value={data[f.name] || ''} onChange={(e) => set(f.name, e.target.value)} />
                ) : f.type === 'file' ? (
                  <div className="file-drop">
                    <Icon name="upload" size={18} />
                    <span>{fileName[f.name] || 'Click to upload — PDF, DOC, DOCX, JPG, PNG (max 3MB)'}</span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file && file.size > MAX_FILE) {
                          alert('File is larger than 3MB')
                          e.target.value = ''
                          return
                        }
                        setFileName((n) => ({ ...n, [f.name]: file?.name }))
                        setFiles((n) => ({ ...n, [f.name]: file || null }))
                      }}
                    />
                  </div>
                ) : f.type === 'checkbox' ? (
                  <span className="checkbox-row">
                    <input type="checkbox" checked={!!data[f.name]} onChange={(e) => set(f.name, e.target.checked ? 'yes' : '')} /> {f.checkLabel}
                  </span>
                ) : (
                  <input type={f.type} required={f.required} value={data[f.name] || ''} onChange={(e) => set(f.name, e.target.value)} />
                )}
              </label>
            )
          })}
        </div>
        {/* honeypot for bots — hidden from people and screen readers */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp-field" />
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn btn-primary btn-block" type="submit" disabled={sending} aria-busy={sending}>
          {sending ? 'Sending…' : <>{submit} <Icon name="arrow" size={18} /></>}
        </button>
        {note && <p className="form-note"><Icon name="lock" size={14} /> {note}</p>}
      </form>

      <AnimatePresence>
        {done && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDone(false)}>
            <motion.div
              className="modal"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
            >
              <div className="modal-icon"><Icon name="check" size={30} stroke={2.4} /></div>
              <h3>Request Submitted</h3>
              <p>Thank you! Our team will contact you shortly. For a faster response, continue the conversation on WhatsApp.</p>
              <div className="modal-actions">
                <a className="btn btn-primary" href={`${company.whatsapp}?text=${waText}`} target="_blank" rel="noreferrer">
                  <Icon name="whatsapp" size={18} /> Continue on WhatsApp
                </a>
                <button className="btn btn-ghost" onClick={() => setDone(false)}>Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
