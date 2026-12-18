# Aguilar Roofings LLC — Multi-Page Authority Website

High-authority, mobile-responsive React website built for **Aguilar Roofings LLC** (Smithfield, NC & Johnston County).

## Features

- **Custom Brand Logo & Identity**: Geometric roof-peak "A" emblem (`public/images/aguilar-logo.png`) + vector favicon (`public/favicon.svg`) + crisp dark/light lockup.
- **Multi-Page Authority Hub** (React Router v6 + Vercel SPA rewrites):
  - **Home** (`/`) — Authority hero, verified credential badges, 3-pillar services, live CertainTeed & GAF visualizer preview, storm claims highlight, featured case studies, testimonials, and conversion CTA.
  - **Residential Roofing** (`/residential-roofing`) — Full interactive **CertainTeed® Landmark PRO & GAF® Timberline HDZ Shingle Color Visualizer** with alpha-masked roof overlay and original comparison toggle, 5-layer roof assembly breakdown, warranty tier comparison table, and residential project showcase.
  - **Storm Damage Claims** (`/storm-damage-claims`) — Interactive ground-level storm damage self-check diagnostic, 6-step insurance claims assistance roadmap, and expandable FAQ accordion.
  - **Case Studies** (`/case-studies`) — Filterable portfolio (`All` / `Residential` / `Commercial` / `Storm Claim`) featuring scope, area, timeline, contract value, and verified outcomes.
  - **Free Drone Inspection** (`/free-inspection`) — Pre-fillable inspection request form (connected seamlessly to the visualizer and storm checklist), local photo preview uploader, inline validation, and confirmation ticket with Reference ID.
- **Mobile Responsive & Aligned Navbar**: Single-row sticky desktop header (`whitespace-nowrap`, balanced 3-zone alignment) with slide-down mobile drawer and click-to-call phone access.

## Tech Stack

- React 18 + Vite 6
- React Router DOM 6
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Lucide React Icons

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Push to GitHub

1. Create a new empty repository on GitHub (e.g., `aguilar-roofings-llc`).
2. Run in this folder:

```bash
git init -b main
git add .
git commit -m "Initial commit: Aguilar Roofings LLC multi-page website"
git remote add origin https://github.com/<YOUR-USERNAME>/aguilar-roofings-llc.git
git push -u origin main
```

## Deploy to Vercel

`vercel.json` is already configured with SPA rewrites so every route (`/residential-roofing`, `/storm-damage-claims`, `/case-studies`, `/free-inspection`) loads cleanly without 404 errors, plus long-term immutable caching for `/images/*`.

### Option A — Vercel Dashboard (Recommended)
1. Go to https://vercel.com/new and import your `aguilar-roofings-llc` GitHub repository.
2. Framework Preset is automatically detected as **Vite**.
3. Build Command: `npm run build` · Output Directory: `dist`.
4. Click **Deploy**.

### Option B — Vercel CLI
```bash
npm install -g vercel
vercel
vercel --prod
```

## Production Notes
- Update placeholder phone `(919) 555-0184` and email `estimates@aguilarroofings.com` in `src/data/siteData.js` with the client's real business contact info before going live.
- Connect the Free Drone Inspection form (`src/pages/FreeInspectionPage.jsx`) to your preferred lead handler (Formspree, Resend, Web3Forms, or HubSpot/CRM webhook).
