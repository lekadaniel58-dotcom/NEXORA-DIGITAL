# DANTON DIGITAL — Website

**We Build. We Automate. We Innovate.**

International website for DANTON DIGITAL: web development, business
automation, artificial intelligence and digital growth. Bilingual (English default, Italian),
SEO-first, with a WebGL 3D hero and a working lead-generation system.

## Stack

| Area | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, static generation) · React 19 · TypeScript |
| Styling | Tailwind CSS 4 + custom design tokens (glassmorphism, gradients) |
| 3D | Three.js (custom GLSL shaders, lazy-loaded, paused off-screen) |
| Motion | Framer Motion (LazyMotion) + CSS animations, `prefers-reduced-motion` respected |
| Forms | Next.js Route Handler · shared validation · Resend (email) · optional Supabase · optional Turnstile |
| SEO | Metadata API, hreflang, canonical, JSON-LD, multilingual sitemap, robots, dynamic OG images |

No UI kits, no i18n library, no form library: only 4 runtime dependencies besides React/Next.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit tests (form validation) |
| `npm run test:e2e` | End-to-end suite (build first with `NEXT_PUBLIC_SITE_URL=http://localhost:3100`) |
| `bash scripts/build-pages.sh` | Static export for GitHub Pages into `out/` (see docs/DEPLOYMENT.md) |

## Project structure

```
src/
  app/
    [locale]/                 # /en/… and /it/… (all pages statically generated)
      page.tsx                # Home
      web-development/ business-automation/ artificial-intelligence/ digital-growth-seo/
      portfolio/ about/ contact/ blog/ blog/[slug]/ privacy-policy/ cookie-policy/
      not-found.tsx [...rest]/ layout.tsx
    api/contact/route.ts      # lead endpoint (validation, anti-spam, email, storage)
    sitemap.ts robots.ts manifest.ts icon.svg globals.css
  proxy.ts                    # locale detection & 301s for unprefixed URLs
  components/                 # layout, sections, three (3D hero), portfolio, blog, consent, contact, ui
  content/                    # ALL copy, per language: ui, pages, services, portfolio, blog, legal
  lib/                        # i18n, seo (metadata + JSON-LD), site config, validation, server/*
docs/                         # DEPLOYMENT.md, CONTENT-STRATEGY.md, supabase-leads.sql
tests/                        # unit + e2e
```

## Brand configuration

Everything brand-related lives in **`src/config/brand.ts`**: name, wordmark, founder, payoff,
WhatsApp number and message, domain, email, logo/favicon paths, social profiles and legal data.
Components, metadata, JSON-LD, manifest, OG image and emails all read from it.

## Images

All images are original and stored in `public/images/<section>/` as AVIF + WebP in two sizes
(`name.avif|webp` and `name-sm.avif|webp`), with intrinsic sizes in `src/content/image-manifest.json`.
Use `<Picture src="/images/…" alt="…" />`: a missing image fails the build.

- 3D illustrations: `scripts/image-studio/render.html` (Three.js scenes, bloom, brand lighting) rendered with
  `render.cjs`.
- Mockups/screenshots: real screenshots of the demos in `public/demos/` (`shoot.cjs`, `mockup.html`);
  the home page films are recorded with `record.cjs`.
- Optimisation: `node scripts/optimize-images.mjs mapping.json` (sharp).

## Portfolio demos

`public/demos/` contains six navigable concept demos (corporate site, e-commerce, dashboard, landing page +
UI kit, automation system, AI chatbot). They are static HTML, clearly labelled as concepts with fictional data.
Each follows the site's language (`?lang=it|en`). `node tests/e2e/demos.mjs` checks that they work.

## Lead-generation tools

- **Website assistant** (`src/components/assistant/`, `src/lib/assistant-kb.ts`): answers from a knowledge base generated
  from the site content (EN/IT); optional server mode via `/api/assistant` (Claude, key server-side only).
- **Quote calculator** (`/quote-calculator`, prices in `src/config/pricing.ts`) → pre-fills the contact form.
- **SEO audit request** (`/seo-audit`): delivered through the form provider (static) or `/api/seo-audit` (server).

## Editing content

- **Texts**: `src/content/*.ts` — each file exports `{ en, it }`. TypeScript enforces that every
  language has every key.
- **Add a blog article**: copy one in `src/content/blog/`, register it in `blog/index.ts`.
  See `docs/CONTENT-STRATEGY.md` for the 15-article plan.
- **Add a portfolio project**: `src/content/portfolio.ts`. Real projects: `concept: false` + `liveUrl`
  (+ optional `image`). Concepts must keep `concept: true` (shown as "Concept project").
- **Add a language** (e.g. `de`): add it to `locales` in `src/lib/i18n.ts`, add `localeMeta`,
  then add a `de` entry to each content file (the compiler lists every missing key).
  Routes, hreflang, sitemap and the language switcher update automatically.
- **Business data** (email, legal entity, VAT, address): environment variables, see `.env.example`.

## Deployment

See **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** (GitHub Pages, contact form provider, custom domain, Search Console, GA4, optional Vercel).
