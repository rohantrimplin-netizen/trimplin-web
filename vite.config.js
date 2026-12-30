import { defineConfig, loadEnv } from 'vite'
import { existsSync } from 'node:fs'
import react from '@vitejs/plugin-react'

// Runs the serverless functions in api/ inside `npm run dev`, so the contact form
// and the admin panel work locally exactly as they do on Vercel.
function localApi() {
  return {
    name: 'local-api',
    configureServer(server) {
      server.middlewares.use('/api', async (req, res, next) => {
        const name = req.url.match(/^\/([a-z]+)(?:\?|$)/)?.[1]
        if (!name || !existsSync(`api/${name}.js`)) return next()
        let raw = ''
        for await (const chunk of req) raw += chunk
        let body = {}
        try { body = raw ? JSON.parse(raw) : {} } catch { /* handled by the function */ }

        const reply = {
          statusCode: 200,
          setHeader: (k, v) => res.setHeader(k, v),
          send(data) {
            res.statusCode = this.statusCode
            res.end(data)
          },
          status(code) { this.statusCode = code; return this },
          json(data) {
            res.statusCode = this.statusCode
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(data))
          },
        }
        try {
          const { default: handler } = await server.ssrLoadModule(`/api/${name}.js`)
          await handler({ method: req.method, url: req.originalUrl, headers: req.headers, body }, reply)
        } catch (err) {
          console.error('[local-api]', err)
          reply.status(500).json({ ok: false, error: 'Local API crashed — see the terminal.' })
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  // make SMTP_* / CONTACT_TO / SHEET_WEBHOOK_URL / ADMIN_* from .env.local available to the handlers
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''))
  return {
    plugins: [react(), localApi()],
    // never serve saved enquiries or secrets as plain files from the dev server
    server: { fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/submissions/**'] }, watch: { ignored: ['**/submissions/**'] } },
  }
})
