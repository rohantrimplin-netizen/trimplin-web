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

## Forms
Forms show the "Request Submitted" popup and offer to continue on WhatsApp with the details pre-filled.
To also email submissions, connect a service such as Formspree or EmailJS in `src/components/InquiryForm.jsx` (`handleSubmit`).

## Logo
The main logo is `public/logo-full.jpg`. The transparent "T" mark cut from it (`public/logo-mark.png`) is used in the navbar/footer via `src/components/Logo.jsx`, and `public/favicon.png` is the browser-tab icon.
