# Neon: Corporate Export and Import Homepage

Homepage for **Neon**, an international export, import and logistics business.
Built for the Klanvision Full-Stack Developer Internship assignment (homepage only, 17 mandatory sections).

- **Front end:** React 19 + Vite, plain CSS, `lucide-react` icons (explicit imports, small bundle), fonts self-hosted through `@fontsource` (no Google Fonts requests)
- **Back end:** Node.js (22.13 or newer) + Express 5, built-in `node:sqlite` for storage, `helmet` and `express-rate-limit` for hardening
- **No external image or video assets.** Visuals are inline SVG, so the page works offline and has no licensing issues.
- The dotted world map behind the hero is generated from real country outlines (Natural Earth data through `world-atlas`) by a dev script, and committed as a small static file. It is artwork only.

## Quick start

```bash
npm run install:all     # installs root, client and server dependencies
npm run dev             # API on :4000, Vite dev server on :5173 (proxies /api)
```

Open http://localhost:5173.

Production build (Express serves the built React app on one port):

```bash
npm run build
npm start               # http://localhost:4000
```

## Configuration

Environment variables (see `.env.example`):

| Variable | Purpose | Default |
| --- | --- | --- |
| `PORT` | Server port | `4000` |
| `ADMIN_TOKEN` | Enables the admin endpoints when set. Leave empty to disable them. | empty |
| `DB_FILE` | SQLite file path | `server/data/neon.db` |

Company contact details are optional and live in `client/src/config.js`.
Anything left empty is not rendered, so the site never shows invented contact information.
Fill in a real email, phone number and address before publishing.

## The 17 homepage sections

| # | Section | Component | Anchor |
| --- | --- | --- | --- |
| 1 | Corporate header and sticky navigation | `Header.jsx` | top |
| 2 | Global trade hero (slides, shipment enquiry panel, multi-modal options) | `Hero.jsx`, `WorldMap.jsx` | `#home` |
| 3 | Our comprehensive services | `Sections.jsx` | `#services` |
| 4 | Global product portfolio | `Sections.jsx` | `#products` |
| 5 | Procurement solutions | `Sections.jsx` | `#procurement` |
| 6 | Why choose our procurement network | `Sections.jsx` | `#why-procurement` |
| 7 | Documentation and compliance | `Sections.jsx` | `#documentation` |
| 8 | Customs and trade compliance | `Sections.jsx` | `#customs` |
| 9 | Quality assurance | `Sections.jsx` | `#quality` |
| 10 | End-to-end logistics supply chain | `Sections.jsx` | `#supply-chain` |
| 11 | How Neon global trade works (timeline) | `Sections.jsx` | `#process` |
| 12 | Warehousing and distribution | `Sections.jsx` | `#warehousing` |
| 13 | Global buyers and suppliers | `Sections.jsx` | `#network` |
| 14 | Why businesses choose Neon | `Sections.jsx` | `#about` |
| 15 | Trusted by businesses worldwide | `Reviews.jsx` | `#reviews` |
| 16 | Global business enquiry and call to action | `Enquiry.jsx` | `#contact` |
| 17 | Corporate footer | `Footer.jsx` | bottom |

Navigation mapping: Home `#home`, About Us `#about`, Products `#products`, Services `#services`, Global Network `#network`, Contact `#contact`.
The active link follows scroll position.

All copy is in `client/src/data.js`.

## Design identity

The look is built around shipping itself, so it reads as a freight company and not a generic template:

- **Container wall.** The orange sections carry soft vertical ribs, like corrugated container steel (`--ribs` in `styles.css`). The hero also has a stencil line down its left edge on wide screens.
- **Mono labels.** Section labels, chips and form captions use a monospace face, like lettering on cargo documents.
- **Cargo-tag cards.** Cards have a running item number and a dashed tear-off line under the icon. On hover they lift with a hard offset shadow.
- **Route-style timeline.** Square numbered stops on a dashed line.
- **Blueprint grid** dots on the tinted sections, dashed rules instead of solid ones.
- **Type.** Bricolage Grotesque for headings, Inter for text, IBM Plex Mono for labels, all self-hosted.
- **Palette.** Orange and white only, with a deep burnt orange for contrast.

None of this changes the content or adds claims. It is all CSS plus one decorative SVG.

## What works (nothing is decorative)

- **Hero slider:** 3 slides, auto-advance, pause on hover, previous/next/dot/pause controls, respects reduced-motion.
- **Shipment enquiry panel:** transport mode and direction toggles, validation, saved to the database, reference number returned.
- **Product cards:** "Request a quote" scrolls to the final form with the category pre-selected.
- **Network cards:** register buttons open the partner form with the role pre-selected.
- **Final section:** four tabs (quote, partner, import/export, contact) in an accessible tab set.
- **Reviews:** see the content policy below.
- **Mobile menu**, skip link, keyboard focus styles, ARIA labels on carousel, tabs and form errors.

## Content policy (follows the assignment rules)

The brief forbids fabricated certifications, testimonials, statistics and business claims.
This project therefore contains **no numbers about shipments, countries, clients or years of experience, no certification badges and no invented quotes**.

Section 15 is wired to the database instead: visitors can submit feedback, it is stored as *pending*, and only reviews
you approve are returned by `GET /api/reviews` and shown on the page. Until then the section shows an honest empty state.

Approve a review (admin token required):

```bash
curl -H "Authorization: Bearer $ADMIN_TOKEN" localhost:4000/api/admin/reviews/pending
curl -X POST -H "Authorization: Bearer $ADMIN_TOKEN" localhost:4000/api/admin/reviews/1/approve
```

## API

| Method and path | Description |
| --- | --- |
| `GET /api/health` | Health check |
| `POST /api/enquiries` | Store an enquiry. `kind` is one of `shipment`, `quote`, `partner`, `trade`, `contact`. Returns `{ ok, reference }` or `{ ok:false, errors }` (400). |
| `GET /api/reviews` | Approved reviews only (email addresses are never returned) |
| `POST /api/reviews` | Submit a review for moderation |
| `GET /api/admin/enquiries` | List stored enquiries (admin token) |
| `GET /api/admin/reviews/pending` | List pending reviews (admin token) |
| `POST /api/admin/reviews/:id/approve` | Approve a review (admin token) |

Server-side validation lives in `server/validate.js` and mirrors what the forms ask for.
Forms include a hidden honeypot field, submissions are rate limited (20 per 15 minutes per IP),
request bodies are capped at 20 KB, and a Content Security Policy is set through `helmet`.
If you deploy behind a reverse proxy, add `app.set('trust proxy', 1)` in `server/index.js` so rate limiting sees real client IPs.

## Project structure

```
neon-website/
  client/
    index.html
    vite.config.js
    src/
      App.jsx             page composition, enquiry tab state, scroll reveal
      data.js             all homepage copy
      config.js           optional company contact details
      api.js              fetch helpers
      styles.css          design tokens and all styles
      route.js            arc geometry for the decorative shipping lanes
      worldMap.js         GENERATED dotted world map and city positions
      components/         Header, Hero, WorldMap, Sections, Reviews, Enquiry, Footer, Form, Icon, Logo, Section
    scripts/
      generate-world.mjs  rebuilds worldMap.js (npm run generate:map --prefix client)
  server/
    index.js              Express app and routes
    db.js                 SQLite schema and prepared statements
    validate.js           input validation
    data/                 SQLite file is created here (git-ignored)
  .env.example
```

## Possible next steps

- Send an email notification on each enquiry (for example with Nodemailer).
- Add a small admin page on top of the admin endpoints.
- Replace or extend the hero with real photography or video once Neon has licensed assets.
