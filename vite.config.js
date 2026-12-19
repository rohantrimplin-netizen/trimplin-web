import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Runs the serverless form handler (api/contact.js) inside `npm run dev`,
// so the contact form works locally exactly as it does on Vercel.
function localApi() {
  return {
    name: 'local-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        let raw = ''
        for await (const chunk of req) raw += chunk
        let body = {}
        try { body = raw ? JSON.parse(raw) : {} } catch { /* handled by the function */ }

        const reply = {
          statusCode: 200,
          setHeader: (k, v) => res.setHeader(k, v),
          status(code) { this.statusCode = code; return this },
          json(data) {
            res.statusCode = this.statusCode
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(data))
          },
        }
        try {
          const { default: handler } = await server.ssrLoadModule('/api/contact.js')
          await handler({ method: req.method, headers: req.headers, body }, reply)
        } catch (err) {
          console.error('[local-api]', err)
          reply.status(500).json({ ok: false, error: 'Local form handler crashed — see the terminal.' })
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  // make SMTP_* / CONTACT_TO / SHEET_WEBHOOK_URL from .env.local available to the handler
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''))
  return { plugins: [react(), localApi()] }
})
