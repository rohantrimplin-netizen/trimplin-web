import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { defaults } from '../data/content.js'
import { dayKey, serviceOf, STATUS, when } from './api.js'

const DAYS = 30

export default function Dashboard({ data, reload }) {
  useEffect(() => { document.title = 'Dashboard | Trimplin Admin' }, [])
  const { items, total, system, content } = data

  const days = Array.from({ length: DAYS }, (_, i) => {
    const d = new Date()
    d.setHours(12, 0, 0, 0)
    d.setDate(d.getDate() - (DAYS - 1 - i))
    return { key: dayKey(d), label: d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }), n: 0 }
  })
  const byDay = Object.fromEntries(days.map((d) => [d.key, d]))
  const services = {}
  let recent = 0
  for (const e of items) {
    const day = byDay[dayKey(e.submittedAt)]
    if (!day) continue
    day.n++
    recent++
    services[serviceOf(e)] = (services[serviceOf(e)] || 0) + 1
  }
  const count = (s) => items.filter((e) => e.status === s).length
  const posts = content.blogPosts || defaults.blogPosts
  const live = posts.filter((p) => p.published && p.body).length

  const tiles = [
    { label: 'New enquiries', value: count('new'), note: 'waiting for a reply', to: '/admin/enquiries?status=new', icon: 'mail' },
    { label: 'In progress', value: count('progress'), note: 'being handled', to: '/admin/enquiries?status=progress', icon: 'clock' },
    { label: 'Last 30 days', value: recent, note: `${total} in total`, to: '/admin/enquiries', icon: 'chart' },
    { label: 'Published articles', value: live, note: `${posts.length - live} draft or coming soon`, to: '/admin/content/blogPosts', icon: 'pen' },
  ]
  const checks = [
    { ok: true, label: system.storage === 'redis' ? 'Online storage connected' : 'Saving on this computer only (local mode)' },
    { ok: system.email, label: system.email ? 'Email alerts are on' : 'Email alerts are off: SMTP_USER / SMTP_PASS not set' },
    { ok: system.sheet, optional: true, label: system.sheet ? 'Google Sheet log is on' : 'Google Sheet log is off (optional)' },
  ]

  return (
    <>
      <div className="adm-head">
        <div><h1>Dashboard</h1><p>Enquiries and website content at a glance.</p></div>
        <button className="btn btn-ghost btn-sm" onClick={reload}><Icon name="refresh" size={16} /> Refresh</button>
      </div>

      <div className="adm-tiles">
        {tiles.map((t) => (
          <Link key={t.label} to={t.to} className="adm-card adm-tile">
            <span>{t.label}<Icon name={t.icon} size={18} /></span>
            <strong>{t.value}</strong>
            <small>{t.note}</small>
          </Link>
        ))}
      </div>

      <div className="adm-cols">
        <section className="adm-card">
          <h2>Enquiries per day <small>last 30 days</small></h2>
          {recent ? <DayChart days={days} /> : <Empty>No enquiries in the last 30 days.</Empty>}
        </section>
        <section className="adm-card">
          <h2>By service <small>last 30 days</small></h2>
          {recent ? <ServiceBars data={services} /> : <Empty>Services appear here once enquiries arrive.</Empty>}
        </section>
      </div>

      <div className="adm-cols">
        <section className="adm-card">
          <h2>Latest enquiries <Link to="/admin/enquiries" className="adm-link">View all</Link></h2>
          {items.length ? (
            <ul className="adm-recent">
              {items.slice(0, 6).map((e) => (
                <li key={e.id}>
                  <Link to={`/admin/enquiries?id=${e.id}`}>
                    <span><strong>{e.fields.name}</strong><small>{serviceOf(e)} · {when(e.submittedAt)}</small></span>
                    <span className={`adm-status ${STATUS[e.status].cls}`}>{STATUS[e.status].label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : <Empty>Messages sent through the website forms will appear here.</Empty>}
        </section>
        <section className="adm-card">
          <h2>System status</h2>
          <ul className="adm-checks">
            {checks.map((c) => (
              <li key={c.label} className={c.ok ? 'ok' : c.optional ? '' : 'warn'}><Icon name={c.ok ? 'check' : c.optional ? 'clock' : 'x'} size={16} /> {c.label}</li>
            ))}
          </ul>
          <h2>Quick actions</h2>
          <div className="adm-quick">
            <Link to="/admin/content/blogPosts" className="btn btn-ghost btn-sm">Write a post</Link>
            <Link to="/admin/content/testimonials" className="btn btn-ghost btn-sm">Add a testimonial</Link>
            <Link to="/admin/content/company" className="btn btn-ghost btn-sm">Edit contact details</Link>
          </div>
        </section>
      </div>
    </>
  )
}

const Empty = ({ children }) => <p className="adm-empty">{children}</p>

function DayChart({ days }) {
  const [on, setOn] = useState(null)
  const peak = Math.max(...days.map((d) => d.n))
  const step = Math.ceil(peak / 4)
  const top = Math.ceil(peak / step) * step
  const ticks = Array.from({ length: top / step + 1 }, (_, i) => i * step)
  const W = 640, H = 220, L = 30, B = 24, T = 10
  const col = (W - L) / days.length
  const y = (n) => T + (H - T - B) * (1 - n / top)
  const bar = Math.min(col - 4, 16)
  const active = on === null ? null : days[on]

  return (
    <>
      <div className="adm-chart" onMouseLeave={() => setOn(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Enquiries per day for the last 30 days. Busiest day: ${peak}.`}>
          {ticks.map((t) => (
            <g key={t}><line x1={L} x2={W} y1={y(t)} y2={y(t)} /><text x={L - 8} y={y(t) + 4} textAnchor="end">{t}</text></g>
          ))}
          {days.map((d, i) => {
            const x = L + i * col + (col - bar) / 2
            const h = y(0) - y(d.n)
            const r = Math.min(4, h)
            return (
              <g key={d.key} onMouseEnter={() => setOn(i)}>
                <rect x={L + i * col} y={T} width={col} height={H - T - B} className={`hit ${on === i ? 'on' : ''}`} />
                {d.n > 0 && <path className="bar" d={`M${x} ${y(0)}V${y(d.n) + r}q0 ${-r} ${r} ${-r}h${bar - 2 * r}q${r} 0 ${r} ${r}V${y(0)}Z`} />}
                {(days.length - 1 - i) % 7 === 0 && <text x={L + i * col + col / 2} y={H - 6} textAnchor={i === days.length - 1 ? 'end' : 'middle'}>{d.label}</text>}
              </g>
            )
          })}
        </svg>
        {active && (
          <div className="adm-tip" style={{ left: `${Math.min(88, Math.max(12, ((L + (on + 0.5) * col) / W) * 100))}%` }}>
            <strong>{active.n}</strong> {active.n === 1 ? 'enquiry' : 'enquiries'}<small>{active.label}</small>
          </div>
        )}
      </div>
      <details className="adm-table-alt">
        <summary>Show as table</summary>
        <table><thead><tr><th>Day</th><th>Enquiries</th></tr></thead>
          <tbody>{days.filter((d) => d.n).map((d) => <tr key={d.key}><td>{d.label}</td><td>{d.n}</td></tr>)}</tbody></table>
      </details>
    </>
  )
}

function ServiceBars({ data }) {
  const rows = Object.entries(data).sort((a, b) => b[1] - a[1])
  const max = rows[0][1]
  return (
    <ul className="adm-bars">
      {rows.map(([name, n]) => (
        <li key={name} title={`${name}: ${n}`}>
          <span>{name}</span><strong>{n}</strong>
          <div><i style={{ width: `${(n / max) * 100}%` }} /></div>
        </li>
      ))}
    </ul>
  )
}
