import { useCallback, useEffect, useState } from 'react'
import { Link, Navigate, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { LogoMark } from '../components/Logo.jsx'
import { sections } from '../data/content.js'
import { call, SIGNED_OUT } from './api.js'
import Login from './Login.jsx'
import Dashboard from './Dashboard.jsx'
import Enquiries from './Enquiries.jsx'
import ContentEditor, { ContentIndex, okToLeave } from './ContentEditor.jsx'
import './admin.css'

const main = Object.entries(sections).filter(([, s]) => s.group === 'Main')

export default function AdminApp() {
  const [me, setMe] = useState(null)
  const [error, setError] = useState('')

  const check = useCallback(() => {
    setError('')
    call('me').then(setMe).catch((e) => setError(e.message))
  }, [])
  useEffect(() => {
    check()
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex, nofollow'
    document.head.append(robots)
    const out = () => setMe((m) => ({ ...m, signedIn: false }))
    window.addEventListener(SIGNED_OUT, out)
    return () => { robots.remove(); window.removeEventListener(SIGNED_OUT, out) }
  }, [check])

  if (error) {
    return (
      <div className="adm adm-center">
        <div className="adm-card adm-narrow">
          <h1>Admin is unavailable</h1>
          <p>{error}</p>
          <button className="btn btn-primary btn-sm" onClick={check}>Try again</button>
        </div>
      </div>
    )
  }
  if (!me) return <div className="adm adm-center" role="status">Loading…</div>
  if (!me.signedIn) return <Login problems={me.problems} onDone={check} />
  return <Shell onLogout={() => setMe({ ...me, signedIn: false })} />
}

function Shell({ onLogout }) {
  const [open, setOpen] = useState(false)
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const load = useCallback(async () => {
    setError('')
    try {
      const [enq, con] = await Promise.all([call('enquiries'), call('content')])
      setData({ ...enq, content: con.content })
    } catch (e) {
      setError(e.message)
    }
  }, [])
  useEffect(() => { load() }, [load])
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])

  const setContent = (key, value) => setData((d) => {
    const content = { ...d.content }
    if (value === undefined) delete content[key]
    else content[key] = value
    return { ...d, content }
  })
  const setItems = (fn) => setData((d) => {
    const items = fn(d.items)
    return { ...d, items, total: d.total + items.length - d.items.length }
  })

  const guard = (e) => { if (!okToLeave()) e.preventDefault() }
  const logout = async () => {
    if (!okToLeave()) return
    try {
      await call('logout', {})
      navigate('/admin')
      onLogout()
    } catch (e) {
      setError(e.message)
    }
  }
  const fresh = data?.items.filter((e) => e.status === 'new').length

  return (
    <div className="adm adm-shell">
      <header className="adm-mobilebar">
        <button className="adm-iconbtn" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}><Icon name={open ? 'x' : 'menu'} /></button>
        <strong>Trimplin Admin</strong>
      </header>
      {open && <div className="adm-shade" onClick={() => setOpen(false)} />}
      <aside className={`adm-side ${open ? 'open' : ''}`}>
        <Link to="/admin" onClick={guard} className="adm-brand"><LogoMark size={36} /><span>Trimplin<small>Admin panel</small></span></Link>
        <nav aria-label="Admin">
          <NavLink to="/admin" end onClick={guard}><Icon name="chart" size={18} /> Dashboard</NavLink>
          <NavLink to="/admin/enquiries" onClick={guard}>
            <Icon name="mail" size={18} /> Enquiries {fresh > 0 && <span className="adm-count" aria-label={`${fresh} new`}>{fresh}</span>}
          </NavLink>
          <h2>Content</h2>
          {main.map(([key, s]) => (
            <NavLink key={key} to={`/admin/content/${key}`} onClick={guard}><Icon name={s.icon} size={18} /> {s.label}</NavLink>
          ))}
          <NavLink to="/admin/content" end onClick={guard}><Icon name="layers" size={18} /> All pages & policies</NavLink>
        </nav>
        <div className="adm-side-foot">
          <a href="/" target="_blank" rel="noreferrer"><Icon name="eye" size={18} /> View website</a>
          <button onClick={logout}><Icon name="lock" size={18} /> Sign out</button>
        </div>
      </aside>
      <main className="adm-main">
        {error && <div className="adm-alert" role="alert">{error} <button className="adm-link" onClick={load}>Try again</button></div>}
        {!data ? !error && <p role="status">Loading…</p> : (
          <Routes>
            <Route path="/admin" element={<Dashboard data={data} reload={load} />} />
            <Route path="/admin/enquiries" element={<Enquiries items={data.items} total={data.total} setItems={setItems} />} />
            <Route path="/admin/content" element={<ContentIndex content={data.content} />} />
            <Route path="/admin/content/:section" element={<ContentEditor content={data.content} setContent={setContent} />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        )}
      </main>
    </div>
  )
}
