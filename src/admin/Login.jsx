import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { LogoMark } from '../components/Logo.jsx'
import { company } from '../data/site.js'
import { call } from './api.js'

export default function Login({ problems, onDone }) {
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [help, setHelp] = useState(false)
  useEffect(() => { document.title = 'Sign in | Trimplin Admin' }, [])

  const submit = async (e) => {
    e.preventDefault()
    const f = e.currentTarget.elements
    setBusy(true)
    setError('')
    try {
      await call('login', { user: f.user.value, password: f.password.value, remember: f.remember.checked })
      onDone()
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <div className="adm adm-center">
      <div className="bg-noise" aria-hidden="true" />
      <form className="form-card adm-login" onSubmit={submit}>
        <LogoMark size={60} />
        <h1>Welcome back</h1>
        <p>Sign in to the Trimplin admin panel</p>
        {problems.length > 0 && (
          <div className="adm-alert">
            <strong>Setup is not finished</strong>
            <ul>{problems.map((p) => <li key={p}>{p}</li>)}</ul>
            See “Admin panel” in README.md.
          </div>
        )}
        <label className="field"><span>Username or email</span>
          <input name="user" autoComplete="username" autoCapitalize="none" required autoFocus />
        </label>
        <div className="field"><label htmlFor="adm-pass">Password</label>
          <span className="adm-pass">
            <input id="adm-pass" name="password" type={show ? 'text' : 'password'} autoComplete="current-password" required />
            <button type="button" className="adm-iconbtn" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'} aria-pressed={show}><Icon name="eye" size={18} /></button>
          </span>
        </div>
        <div className="adm-login-row">
          <label className="checkbox-row"><input type="checkbox" name="remember" /> Remember me</label>
          <button type="button" className="adm-link" onClick={() => setHelp(!help)} aria-expanded={help}>Forgot password?</button>
        </div>
        {help && <p className="adm-help">The password is set as ADMIN_PASSWORD in the hosting settings. Ask the website administrator to change it, or email <a href={`mailto:${company.email}`}>{company.email}</a>.</p>}
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn btn-primary btn-block" disabled={busy}>{busy ? 'Signing in…' : <>Sign in <Icon name="arrow" size={18} /></>}</button>
        <Link to="/" className="adm-link">Back to website</Link>
      </form>
    </div>
  )
}
