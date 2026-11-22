# Deployment & go-live guide

## 1. Recommended hosting: Vercel

Vercel is built by the creators of Next.js and supports every feature used here (proxy, SSG,
API routes, OG image generation) with no extra configuration.

1. Push this repository to GitHub (already done).
2. On https://vercel.com → **Add New… → Project** → import `nexora-digital`.
   Framework preset: Next.js (auto-detected). Build command: `npm run build`. Node 20+.
3. Add the environment variables from `.env.example` (**Settings → Environment Variables**).
   At minimum: `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
4. Deploy. Preview deployments are automatically `Disallow: /` in robots.txt.

Any Node.js host also works: `npm ci && npm run build && npm start` (port 3000) behind HTTPS.

## 2. Domain

1. Buy/choose the domain (e.g. `nexoradigital.com` — check availability; not chosen yet).
2. Vercel → Project → **Settings → Domains** → add `www.your-domain.com` and `your-domain.com`.
3. At your registrar, set the DNS records Vercel shows (typically `A @ 76.76.21.21` and
   `CNAME www cname.vercel-dns.com`).
4. Choose one primary host (recommended: `www`) and let Vercel 308-redirect the other.
5. Set `NEXT_PUBLIC_SITE_URL=https://www.your-domain.com` (exactly the primary host) and **redeploy**
   — canonical URLs, hreflang, sitemap and OG images use this value at build time.
6. HTTPS certificates are issued automatically. HSTS is already sent by the app.

## 3. Contact form email (Resend)

1. Create an account at https://resend.com, add your domain under **Domains** and create the
   DNS records it shows (SPF/DKIM). Wait for "Verified".
2. Create an API key (**Sending access**) → `RESEND_API_KEY`.
3. `CONTACT_FROM_EMAIL="NEXORA DIGITAL <noreply@your-domain.com>"` (verified domain).
4. `CONTACT_TO_EMAIL=` the inbox that should receive requests.
5. Redeploy, then submit the form once: you should receive the request and the sender should
   receive the automatic confirmation.

If neither email nor database is configured, the API answers **503** and the form tells visitors
to use WhatsApp — submissions are never silently "faked".

## 4. Optional: store leads in a database (Supabase)

1. Create a project at https://supabase.com.
2. SQL Editor → run `docs/supabase-leads.sql`.
3. Set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (server-only), `IP_HASH_SALT` (random string).
   Leads are then stored *and* emailed; if email fails the lead is still saved.

## 5. Optional: Cloudflare Turnstile (CAPTCHA)

Built-in protection already includes honeypot, timing trap, rate limiting (5 requests / 10 min / IP),
origin check and link-spam heuristics. If spam still gets through: create a Turnstile widget at
https://dash.cloudflare.com → Turnstile, then set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and
`TURNSTILE_SECRET_KEY`. The widget appears automatically and is verified server-side.

> The rate limiter is in-memory (per server instance). For a strict global limit on serverless,
> back it with Redis (e.g. Upstash) in `src/lib/server/rate-limit.ts`.

## 6. Google Search Console

1. https://search.google.com/search-console → **Add property**.
   - Recommended: **Domain** property (verify via DNS TXT record at your registrar), or
   - **URL prefix** property → "HTML tag" method → copy only the `content` value into
     `GOOGLE_SITE_VERIFICATION` and redeploy, then click **Verify**.
2. **Sitemaps** → submit `https://www.your-domain.com/sitemap.xml` (28 URLs, EN + IT with hreflang).
3. **URL inspection** → request indexing for `/en` and `/it`.
4. Optional: Bing Webmaster Tools → import from Search Console, or use `BING_SITE_VERIFICATION`.

## 7. Google Analytics 4 / Tag Manager + Consent Mode v2

1. Create a GA4 property → Web data stream → copy the Measurement ID `G-…` → `NEXT_PUBLIC_GA_ID`.
   (Or create a GTM container `GTM-…` → `NEXT_PUBLIC_GTM_ID` and configure GA4 inside GTM.)
2. Redeploy. The cookie banner appears only when an ID is set.
3. Consent Mode v2 defaults are `denied` for all storage types; Google tags are loaded **only after**
   the visitor accepts analytics ("basic" mode, the safest choice under Italian/EU guidance).
4. In GA4 set data retention to 14 months (Admin → Data retention) to match the Cookie Policy.

## 8. Before going live — checklist

- [ ] Real public email (`NEXT_PUBLIC_CONTACT_EMAIL`) and legal data (entity, address, VAT) set
- [ ] Privacy & Cookie Policy reviewed by a legal professional
- [ ] Founder photo added at `public/images/daniel-leka.webp` (optional, appears automatically)
- [ ] Real portfolio projects added (`src/content/portfolio.ts`, `concept: false`, `liveUrl`)
- [ ] Form tested end-to-end in production
- [ ] Sitemap submitted to Search Console

## 9. Anteprima su GitHub Pages (solo per valutazione)

Il workflow `.github/workflows/pages.yml` pubblica una **versione statica di anteprima** a ogni push su
`main`, all'indirizzo `https://lekadaniel58-dotcom.github.io/NEXORA-DIGITAL/`.

Attivazione (una sola volta): GitHub → repository → **Settings → Pages → Build and deployment →
Source: GitHub Actions**. Poi **Actions → Deploy preview to GitHub Pages → Run workflow** (oppure un
nuovo push su `main`).

Differenze rispetto al sito completo (GitHub Pages serve solo file statici):
- il modulo preventivi apre WhatsApp con la richiesta già compilata (nessun invio email);
- `/` sceglie la lingua via JavaScript; niente redirect 301 né header di sicurezza lato server;
- l'anteprima è `noindex` e `robots.txt` blocca tutto, per non competere su Google con il dominio reale.

Il sito di produzione va comunque pubblicato su Vercel (sezione 1).

Build locale dell'anteprima: `bash scripts/build-pages.sh` (rimuove temporaneamente i file solo-server;
ripristinali con `git checkout HEAD -- src/proxy.ts src/app/api "src/app/[locale]/[...rest]"`).
