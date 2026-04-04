# Lihaxa — Production Website

Light-theme, SEO-optimised React/Vite marketing site.

## Stack
- React 19 + Vite 7
- Tailwind CSS v4
- Framer Motion (animations)
- React Router v6 (SPA routing)
- React Helmet Async (per-page SEO)
- Google Analytics 4 (GA4)

## Project structure
```
src/
  components/
    Navbar.jsx       — sticky glass navbar, mobile menu
    Hero.jsx         — animated WhatsApp chat mockup
    WhyLihaxa.jsx    — patient + doctor benefit cards
    HowItWorks.jsx   — 3-step numbered flow
    About.jsx        — mission + stats grid
    CTA.jsx          — dark conversion section
    Footer.jsx       — links + legal
  pages/
    Home.jsx         — assembles all sections
    Privacy.jsx      — full privacy policy
    Terms.jsx        — full terms & conditions
  utils/
    analytics.js     — GA4 event helpers
  App.jsx            — router + page tracker
  main.jsx           — entry point
public/
  favicon.svg
  robots.txt
  sitemap.xml
  _redirects         — Netlify/Render SPA routing fix
```

## Setup

```bash
npm install
npm run dev        # local dev
npm run build      # production build → dist/
npm run preview    # preview production build locally
```

## Before going live — checklist

### 1. WhatsApp link
Replace `2348000000000` in three files with your real WhatsApp number:
- `src/components/Navbar.jsx`
- `src/components/Hero.jsx`
- `src/components/CTA.jsx`
- `src/components/Footer.jsx`

### 2. Google Analytics
In `index.html`, replace both instances of `G-XXXXXXXXXX` with your
real GA4 Measurement ID (found in Google Analytics → Admin → Data Streams).

### 3. OG image
Add a `public/og-image.png` (1200×630px) for social sharing previews.

### 4. Deploy
- **Netlify**: connect repo, build command `npm run build`, publish dir `dist/`
- **Render**: Static Site, same settings. The `public/_redirects` file handles SPA routing.
- **Vercel**: zero-config, auto-detects Vite.

### 5. Analytics dashboard
After deploying, check Google Analytics → Reports → Engagement for:
- Page views per page
- CTA click events (`cta_click`)
- Section views (`section_view`)
- Nav clicks (`nav_click`)

All WhatsApp CTA clicks are tagged with their button label so you can see
which section drives the most WhatsApp opens.