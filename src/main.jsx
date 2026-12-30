import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import '@fontsource/sora/400.css'
import '@fontsource/sora/600.css'
import '@fontsource/sora/700.css'
import '@fontsource/sora/800.css'
import '@fontsource/manrope/400.css'
import '@fontsource/manrope/500.css'
import '@fontsource/manrope/600.css'
import '@fontsource/manrope/700.css'
import './styles.css'
import { applyContent } from './data/content.js'

// Edits made in /admin: use the copy from the last visit straight away, then refresh it.
// Without the API (or if it is slow) the site simply shows the text in src/data/.
const CACHE = 'trimplin-content'
let current = null
try {
  current = localStorage.getItem(CACHE)
  if (current) applyContent(JSON.parse(current))
} catch { /* storage blocked or damaged: fall back to defaults */ }

const refresh = fetch('/api/content', { cache: 'no-cache' })
  .then((r) => r.json())
  .then(({ ok, content }) => {
    const text = JSON.stringify(content)
    if (!ok || !content || text === current) return
    applyContent(content)
    try { localStorage.setItem(CACHE, text) } catch { /* private mode */ }
  })
  .catch(() => {})
// First visit only: wait a moment so edited text does not flash in after the default.
const wait = !current && !location.pathname.startsWith('/admin')
const ready = wait ? Promise.race([refresh, new Promise((r) => setTimeout(r, 600))]) : Promise.resolve()

ready.then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>,
  )
})
