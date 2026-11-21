# Tributum Group — Website

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · fully responsive.

## Getting started (Antigravity / VS Code / any editor)

Requirements: **Node.js 20 or newer** (check with `node -v`) and npm.

1. Unzip and open the `tributum-group` folder in your IDE (File → Open Folder).
2. Open the integrated terminal and install dependencies:

   ```bash
   npm install
   ```

3. Start the development server, then open http://localhost:3000:

   ```bash
   npm run dev
   ```

4. Production build (what you deploy):

   ```bash
   npm run build
   npm start
   ```

### Deploying

The easiest host is **Vercel** (made by the Next.js team): push this folder to a GitHub
repository, import it at vercel.com, and it deploys with no extra settings.
Any Node.js host (Netlify, Render, AWS, a VPS with `npm run build && npm start`) also works.

### Notes

- Photography is loaded from Unsplash (free licence) — see `src/data/photos.ts`. Replace with
  your own photos in `/public` whenever you like.
- The animated background uses WebGL with an automatic CSS fallback; dark sections are pure CSS.
- The partners strip (`src/data/partners.ts`) is hidden on the live site until you add real partners.

## Where to edit

| What | File |
| --- | --- |
| All copy (companies, values, FAQs, team, footer disclaimer, contact email) | `src/data/site.ts` |
| Global-presence map countries + which company is active where | `src/data/markets.ts` |
| AtmosPOLE™ features, models, developer benefits | `src/data/atmospole.ts` |
| Company logos / AtmosPOLE photos | `public/companies/`, `public/atmospole/` |
| Partners strip (logos scrolling after the hero) | `src/data/partners.ts` + logos in `public/partners/` |
| Website photos (hero, company cards) | `src/data/photos.ts` |
| Brand colours & fonts | `src/app/globals.css` (`@theme`) and `src/app/layout.tsx` |
| Logo files | `public/logo-mark.png`, `public/logo.png`, `public/logo-full.png` |
| Contact form email delivery | `src/app/api/contact/route.ts` (currently logs only) |

## Pages

`/` · `/about` · `/companies` · `/companies/[slug]` (4 companies) · `/industries` · `/team` · `/contact` · `/privacy-policy` · `/terms-of-use`

## Before launch (TODO)

- Add real partners (with permission to use their logos) in `src/data/partners.ts`.
- Replace placeholder team members in `src/data/site.ts` (add `photo: "/team/name.jpg"` to show portraits).
- Confirm the markets/company assignments on the map.
- Add track-record figures (years, mandates, partners, clients) once confirmed.
- Connect an email service (Resend / SendGrid / SMTP) in the contact API route.
- Have Privacy Policy and Terms reviewed by your legal advisor.
