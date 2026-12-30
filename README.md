# Trimplin â€” new website (React + Vite)

A full redesign of trimplin.com with the "Living Tree" theme (brand gradient #6FD483 â†’ #3A8590).
All pages from the old site are included with the same URLs, so existing links and Google rankings keep working.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Build for hosting
```bash
npm run build      # output in /dist
```
Upload the contents of `dist/` to your host. A ready-built `dist/` folder is already included in this zip.

Routing for page refreshes is pre-configured for:
- **Apache / cPanel / Hostinger** â†’ `dist/.htaccess`
- **Netlify** â†’ `dist/_redirects`
- **Vercel** â†’ `vercel.json`

## Editing content
All text lives in `src/data/`:
- `site.js` â€” company details, services, stats, team, testimonials, FAQ, partners, blog teasers
- `servicePages.js` â€” the four detailed service pages
- `policies.js` â€” Privacy, Terms, Payment, Refund policies

## Pages / routes
`/`, `/about`, `/services`, `/process`, `/testimonials`, `/faq`, `/blog`, `/contacts`,
`/academic-writing-services-kolkata`, `/journal-publication-readiness-kolkata`,
`/graphics-designing-kolkata`, `/it-development-services-kolkata`,
`/privacy_policy`, `/terms_and_conditions`, `/payment_policy`, `/refund_and_cancellation_policy`

## Forms (backend)
Every form (Contact page + service pages) posts to the Vercel serverless function `api/contact.js`.
It **emails each submission, including the attachment, to your inbox** and can also **add a row to a Google Sheet**.
Visitors then see the "Request Submitted" popup with the WhatsApp option.

### 1. Email (recommended)
1. On the Gmail / Google Workspace account that will send the mails, turn on 2-Step Verification,
   then create an **App Password** (Google Account → Security → App passwords).
2. In Vercel → Project → Settings → Environment Variables add:
   - `SMTP_USER` = that email address
   - `SMTP_PASS` = the 16-character app password
   - `CONTACT_TO` = where enquiries should arrive (e.g. `support@trimplin.com, trimplin01@gmail.com`)
   - (other providers: also set `SMTP_HOST` and `SMTP_PORT`)
3. Redeploy. Replying to the email replies straight to the visitor.

### 2. Google Sheet log (optional)
1. Create a Google Sheet → Extensions → Apps Script, paste:
   ```js
   function doPost(e) {
     const d = JSON.parse(e.postData.contents), f = d.fields || {}
     SpreadsheetApp.getActiveSheet().appendRow([d.submittedAt, d.form, f.name, f.email, f.mobile,
       f.isWhatsApp, f.subject, f.service, f.message, d.file, d.page, JSON.stringify(f)])
     return ContentService.createTextOutput('ok')
   }
   ```
2. Deploy → New deployment → Web app → Execute as *Me*, access *Anyone* → copy the URL.
3. Add it in Vercel as `SHEET_WEBHOOK_URL` and redeploy.

A submission succeeds if at least one of the two destinations is configured and works.
Attachments are limited to 3 MB (Vercel request limit). A hidden honeypot field filters basic spam bots.

**Local testing:** `npm run dev` runs the `/api` functions too
(put the variables in a `.env.local` file, which is git-ignored).

## Admin panel (`/admin`)
Dashboard, enquiries (status, notes, attachments, CSV export), blog, testimonials, team, FAQs, partner logos,
service pages, policies and company details. Text in `src/data/` stays the default; edits saved in the admin
are applied on top of it, and "Restore original" goes back to the default.

**Locally:** `npm run dev` → http://localhost:5173/admin. The login is in `.env.local`. Data is saved in
`submissions/store.json` on your computer only (git-ignored) and is not copied to the live site.

**On Vercel (once):**
1. Vercel → Project → Storage → add an **Upstash for Redis** database and connect it to this project.
   This adds the `KV_REST_API_URL` / `KV_REST_API_TOKEN` variables automatically.
2. Settings → Environment Variables, add:
   - `ADMIN_USER` = the username or email you want to sign in with
   - `ADMIN_PASSWORD` = a strong password (at least 10 characters)
   - `ADMIN_SECRET` = a long random text (at least 32 characters), e.g. from `openssl rand -hex 32`
3. Redeploy. To change the password later, change the variable and redeploy; everyone is signed out.

The admin needs the `/api` functions, so it works on Vercel but not on static hosting (cPanel / Hostinger / Netlify upload of `dist/`).

## Logo
The main logo is `public/logo-full.jpg`. The transparent "T" mark cut from it (`public/logo-mark.png`) is used in the navbar/footer via `src/components/Logo.jsx`, and `public/favicon.png` is the browser-tab icon.
