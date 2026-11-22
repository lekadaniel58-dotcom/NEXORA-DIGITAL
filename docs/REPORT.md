# NEXORA DIGITAL — Report di consegna

Data: 22 novembre 2026 · Branch: `claude/zealous-brahmagupta-nq9h3m`

## 1. Pagine create (28 URL indicizzabili, EN + IT)

| Pagina | EN | IT |
|---|---|---|
| Home | `/en` | `/it` |
| Web Development | `/en/web-development` | `/it/web-development` |
| Business Automation | `/en/business-automation` | `/it/business-automation` |
| Artificial Intelligence | `/en/artificial-intelligence` | `/it/artificial-intelligence` |
| Digital Growth & SEO | `/en/digital-growth-seo` | `/it/digital-growth-seo` |
| Portfolio | `/en/portfolio` | `/it/portfolio` |
| About Us | `/en/about` | `/it/about` |
| Contact | `/en/contact` | `/it/contact` |
| Blog | `/en/blog` | `/it/blog` |
| 3 articoli completi | `/en/blog/…` | `/it/blog/…` |
| Privacy Policy | `/en/privacy-policy` | `/it/privacy-policy` |
| Cookie Policy | `/en/cookie-policy` | `/it/cookie-policy` |
| 404 localizzata | qualsiasi URL inesistente → HTTP 404 + noindex | |

`/` reindirizza (307) a `/it` o `/en` in base alla lingua del browser o alla scelta salvata;
gli URL senza prefisso lingua fanno 301 verso `/en/…`.

## 2. Funzionalità implementate

- **Hero 3D WebGL** (Three.js, shader GLSL personalizzati): nucleo "vivo" deformato da noise con
  fresnel blu/viola, guscio geodetico con nodi luminosi, dodecaedro controrotante, 3 anelli orbitali con
  satelliti, campo di 500–1600 particelle, parallasse col mouse, uscita cinematica allo scroll.
  Ottimizzazioni: caricamento differito, orb CSS immediato come fallback, pausa fuori schermo / tab
  nascosta, DPR limitato, 30 fps e geometrie ridotte su dispositivi touch/poco potenti, rispetto di
  `prefers-reduced-motion`, nessun WebGL con Save-Data.
- **Design**: palette richiesta (#07090F, #386BFF, #8757FF, #FFFFFF, #A5A9B5), glassmorphism, card con
  luce che segue il puntatore e tilt 3D, gradienti animati, grafiche SVG animate dedicate a ogni
  servizio, mockup desktop+mobile in CSS, reveal allo scroll (Framer Motion), microinterazioni sui bottoni,
  marquee competenze, indicatore di scroll.
- **Sistema contatti**: WhatsApp (+393883231455, messaggio precompilato) in header, menu mobile, pulsante
  flottante, pagina contatti, CTA e footer. Form preventivo con tutti i campi richiesti + consenso privacy.
- **Invio reale**: API `/api/contact` → email di notifica (Resend, reply-to = cliente) + email di conferma
  al cliente nella sua lingua + salvataggio opzionale su Supabase. Se nulla è configurato risponde 503 e il
  form indirizza a WhatsApp: **nessun invio simulato**.
- **Anti-spam e sicurezza**: honeypot, timing trap, rate limit (5/10 min per IP), controllo Origin,
  limite dimensione payload, euristica anti-link, Cloudflare Turnstile opzionale, validazione
  server-side condivisa con il client, escaping HTML nelle email, chiavi solo lato server, IP salvato solo
  come hash.
- **Multilingua**: EN predefinito + IT, contenuti tradotti a mano (non automatici), selettore lingua che
  mantiene la pagina corrente, cookie di preferenza, struttura pronta per nuove lingue (TypeScript
  segnala ogni traduzione mancante).
- **Cookie banner + Google Consent Mode v2** (default *denied*, tag Google caricati solo dopo il consenso,
  preferenze modificabili dal footer). Il banner compare solo se GA4/GTM è configurato.
- **Portfolio** aggiornabile da un solo file, filtri per categoria, 4 concept chiaramente etichettati
  "Concept project / Progetto dimostrativo", supporto a `liveUrl` e screenshot reali.
- **Blog** con 3 articoli approfonditi EN+IT, indice, articoli correlati, link al servizio collegato.

## 3. Tecnologie

Next.js 16.4 (App Router, Turbopack, generazione statica di tutte le pagine), React 19.3, TypeScript 5.9,
Tailwind CSS 4.3, Three.js 0.187, Framer Motion 14 (LazyMotion), Resend (HTTP API, senza SDK),
Supabase REST (opzionale), Cloudflare Turnstile (opzionale). Dipendenze runtime: next, react, react-dom,
three, framer-motion, server-only. `npm audit`: 0 vulnerabilità.

React Three Fiber è stato valutato e scartato: Three.js diretto evita ~40 kB di reconciler e consente
un controllo più fine del ciclo di render (pausa, cap fps), a vantaggio delle prestazioni mobile.

## 4. Risultati Lighthouse effettivi

Lighthouse 13.6, build di produzione locale, Chromium headless. Tutte le 28 URL × mobile e desktop
(56 misurazioni). Ambiente container senza GPU: il WebGL è renderizzato via software, quindi i valori
mobile sono prudenziali.

| | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| **Desktop** (28 URL) | **100** su tutte | **100** | **100** | **100** |
| **Mobile** (28 URL) | **93–100** (media ≈ 97) | **100** | **100** | **100** |

Mobile: LCP 0,8–1,1 s, CLS 0 su tutte le pagine, TBT 70–320 ms.
Durante i test sono stati corretti: home mobile da 74 a 93–99 (avvio 3D differito su touch),
LCP fino a 4,1 s su alcune pagine servizio portato a 0,9 s, ordine dei titoli e nome accessibile del logo
(Accessibility 98 → 100).

## 5. SEO implementata

- HTML5 semantico, un solo H1 per pagina (verificato automaticamente), URL descrittivi.
- Title e meta description unici per pagina e lingua (lunghezze verificate ≤ 70 / 70–160 caratteri).
- Canonical, hreflang `en` / `it` / `x-default` su ogni pagina, `<html lang>` corretto.
- Sitemap XML multilingua (`/sitemap.xml`, 28 URL con alternates hreflang), `robots.txt`
  (blocca `/api/`; blocca tutto su preview e staging).
- JSON-LD: Organization, WebSite, BreadcrumbList, Service + OfferCatalog, FAQPage, BlogPosting, Blog,
  CollectionPage, AboutPage, ContactPage.
- Open Graph + Twitter Card con immagine OG generata dinamicamente per lingua.
- Immagini AVIF/WebP via `next/image` (pronto per foto e screenshot reali), alt obbligatori, lazy loading.
- Link interni (menu servizi, servizi correlati, articoli→servizi, breadcrumb), 0 link rotti.
- 404 reale con noindex, 301 per URL legacy/alternativi (`/contatti`, `/chi-siamo`, `/seo`, `/privacy`…).
- Nessuna doorway page o pagina geografica duplicata.
- Piano editoriale con 15 articoli (keyword, intento, title, description, H1/H2, link interni):
  `docs/CONTENT-STRATEGY.md`.

## 6. Test eseguiti

- `npm run build` ✔ · `tsc --noEmit` ✔ · unit test validazione 5/5 ✔
- Suite e2e (`npm run test:e2e`) — **tutti i controlli superati**: redirect e lingue, 404, sitemap (28 URL
  tutte 200), robots, SEO per pagina (H1, canonical, hreflang, lang, OG/Twitter, JSON-LD, breadcrumb,
  title/description unici), 0 link interni rotti, 0 errori in console su 28 pagine, link WhatsApp,
  API (503 non configurato, 422 validazione, timing trap, honeypot, 415, 403 cross-origin, 429 rate
  limit, 200 con invio di notifica + conferma verso un'API email mock), form UI (errori inline e
  messaggio di conferma).
- Consent Mode: 0 richieste a Google prima del consenso, `gtag.js` caricato dopo "Accetta", banner non
  più mostrato dopo il reload.
- Responsive: screenshot 390 / 820 / 1440 px, nessuno scroll orizzontale a 360, 390, 820, 1024 px;
  menu mobile verificato.
- Sicurezza: nessun segreto nel bundle client (scansione di `.next/static`), header CSP, HSTS,
  X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP.

## 7. Configurazioni mancanti (dati reali che non possiedo)

| Cosa | Dove | Effetto se assente |
|---|---|---|
| Dominio definitivo | `NEXT_PUBLIC_SITE_URL` | canonical/sitemap puntano a localhost o al dominio Vercel |
| Account Resend + dominio verificato | `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | il form risponde "non disponibile, usa WhatsApp" |
| Email pubblica aziendale | `NEXT_PUBLIC_CONTACT_EMAIL` | email non mostrata (resta WhatsApp + form) |
| Ragione sociale, indirizzo, P.IVA | `NEXT_PUBLIC_LEGAL_*`, `NEXT_PUBLIC_VAT_NUMBER` | titolare indicato come "NEXORA DIGITAL — Daniel Leka" |
| Codice verifica Search Console | `GOOGLE_SITE_VERIFICATION` | verificare via DNS |
| GA4 / GTM | `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_GTM_ID` | nessuna analytics, nessun banner cookie |
| Foto del founder | `public/images/daniel-leka.webp` | monogramma "DL" |
| Progetti reali del portfolio | `src/content/portfolio.ts` | solo concept etichettati |
| Revisione legale | Privacy & Cookie Policy | testi redatti sull'implementazione reale, da far validare a un professionista (anche il periodo di conservazione di 24 mesi) |

## 8. Pubblicazione, dominio e Search Console

Istruzioni passo-passo in **`docs/DEPLOYMENT.md`**: deploy su Vercel, collegamento del dominio (DNS),
Resend, Supabase (`docs/supabase-leads.sql`), Turnstile, verifica Search Console + invio sitemap,
GA4/GTM con Consent Mode v2, checklist pre go-live. Tutte le variabili sono documentate in `.env.example`.
