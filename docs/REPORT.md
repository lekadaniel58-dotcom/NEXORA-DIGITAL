# LEKAVOX DIGITAL — Report rebranding, restyling e ottimizzazione

Data: 23 novembre 2026 · Branch: `claude/zealous-brahmagupta-nq9h3m` · Punto di ripristino: tag locale
`pre-lekavox-rebrand` = commit `b4a5731` su `main` (stato pubblicato prima del lavoro, sempre recuperabile).

## 1. Elenco delle modifiche

**Rebranding completo NEXORA DIGITAL → LEKAVOX DIGITAL**
- Configurazione centralizzata `src/config/brand.ts`: nome, wordmark, founder, payoff *We Build. We Automate. We Innovate.*,
  WhatsApp e messaggio precompilato, dominio, email, logo, favicon, social, dati legali.
- Nuovo logo originale: rombo con monogramma "LV" (leggibile fino a 16 px) + wordmark LEKAVOX DIGITAL; favicon, manifest,
  immagine Open Graph dinamica (EN/IT), Twitter Card, Schema.org (Organization, WebSite, `sameAs` social opzionali),
  copyright, email di notifica/conferma, testi EN e IT.
- Nessun riferimento visibile a NEXORA (verificato automaticamente su 56 combinazioni pagina/lingua/dispositivo).
  Resta solo nell'URL attuale `…github.io/NEXORA-DIGITAL/` (nome del repository, non rinominato senza autorizzazione).

**Homepage — 12 sezioni**: Hero 3D cinematografica (nuovo sottotitolo, CTA START YOUR PROJECT / EXPLORE OUR SERVICES,
logo, particelle, indicatore di scroll) · Presentazione aziendale (nuova) · Servizi con illustrazioni 3D · Vantaggi
competitivi con immagine · Processo con immagine · Portfolio con mockup reali · Tecnologie · About Us (nuova, con la
filosofia del founder) · Blog con copertine · FAQ · CTA finale · Footer.

**Pagine servizio (4)**: hero con illustrazione, descrizione, **problemi risolti** (nuovo), soluzioni (aggiornate come
da brief: + Responsive design, + Analisi intelligente dei dati; SEO riorganizzata in SEO tecnica, SEO internazionale,
Ottimizzazione Google, Digital strategy, Performance, Conversion, Analytics, Digital marketing), **galleria illustrata**
(nuova), **funzionalità incluse** (nuova), benefici, processo, tecnologie, FAQ, servizi correlati, CTA dedicate
(LET'S BUILD SOMETHING, AUTOMATE YOUR BUSINESS, REQUEST A QUOTE).

**Portfolio**: 6 progetti dimostrativi (prima 4), ognuno con copertina mockup laptop + smartphone, screenshot desktop,
screenshot mobile, descrizione, tecnologie e **demo realmente navigabile**. Etichetta "Concept project / Progetto
dimostrativo" su ogni card e barra di avviso in ogni demo ("azienda e dati fittizi").

**About**: nuova filosofia ("We believe technology should simplify work…" + traduzione IT), immagini per innovazione e
visione. Nessuna esperienza, certificazione, cliente o risultato inventato.

**Contatti**: grafica tecnologica (globo 3D), modulo con invio reale tramite provider (vedi §5), WhatsApp ovunque.

**Blog**: copertina per ogni articolo + immagine illustrativa pertinente dentro ogni articolo; JSON-LD con immagine.

## 2. File creati e modificati

Creati: `src/config/brand.ts`, `src/content/services-extra.ts`, `src/content/image-manifest.json`,
`src/components/ui/Picture.tsx`, `src/lib/form-provider.ts`, `scripts/optimize-images.mjs`,
`scripts/image-studio/*` (studio 3D Three.js, mockup, script di rendering e screenshot),
`public/demos/**` (6 demo + UI kit + indice), `public/images/**` (196 file).

Modificati (principali): `src/lib/site.ts` (ora facciata di brand.ts), `src/lib/seo.ts`, `src/components/ui/Logo.tsx`,
`src/app/[locale]/page.tsx`, `ServicePage.tsx`, `PageHero.tsx`, `PortfolioCard.tsx`, `PortfolioGrid.tsx`, `PostCard.tsx`,
pagine About/Contact/Blog/Portfolio/articolo, `ContactForm.tsx`, `Footer.tsx`, `opengraph-image.tsx`, `manifest.ts`,
`robots.ts`, `content/*.ts`, `globals.css`, `next.config.ts`, `scripts/build-pages.sh`, `.github/workflows/pages.yml`,
`public/logo.svg`, `src/app/icon.svg`, `.env.example`, `README.md`, `docs/*`, `tests/e2e/run.mjs`.

Rimossi (con motivazione): `ServiceVisual.tsx`, `ConceptScreen.tsx`, `DeviceMockup.tsx` — illustrazioni CSS/SVG
sostituite da immagini reali (render 3D e screenshot delle demo).

## 3. Nuove immagini — 49 immagini originali (AVIF + WebP in 2 dimensioni = 196 file, 5 MB totali)

Tutte create appositamente per LEKAVOX DIGITAL, senza copyright di terzi: 16 illustrazioni 3D renderizzate con
Three.js (materiali vetro/metallo, bloom, luce blu/viola) e 33 screenshot/mockup delle demo reali.

| Cartella | Immagini |
|---|---|
| `hero/` | intro (presentazione aziendale) |
| `services/` | web-development, automation, artificial-intelligence, seo, advantages, process |
| `web-development/` | corporate-desktop, ecommerce-desktop, landing-desktop, dashboard-desktop, uiux, responsive (laptop + tablet + smartphone) |
| `automation/` | workflow, crm, email, integrations |
| `artificial-intelligence/` | chatbot, insights, neural, api |
| `seo/` | analytics, rankings, performance, growth |
| `portfolio/` | per ciascuno dei 6 progetti: cover, desktop, mobile (18) |
| `about/` | innovation, vision |
| `blog/` | plan-website, automation-guide, ai-chatbot |
| `contact/` | contact |

Ogni immagine ha alt text descrittivo (EN e IT), dimensioni intrinseche (CLS 0), lazy loading, e preload ad alta
priorità per quelle above the fold. Un'immagine mancante blocca la build: non si possono pubblicare riquadri vuoti.

## 4. Pagine migliorate

Tutte le 28 URL (14 pagine × EN/IT): Home, 4 servizi, Portfolio, About, Contact, Blog, 3 articoli, Privacy, Cookie.
In più 7 pagine demo navigabili in `/demos/`.

## 5. Funzionalità implementate

- **Modulo preventivi reale su GitHub Pages** tramite Web3Forms (consigliato) o Formspree, attivabile con 2 variabili
  del repository. Validazione completa, honeypot, tempo minimo di compilazione, limite di invii per browser, filtri
  antispam lato server del provider, conferma di ricezione a schermo. Testato: payload corretto verso il provider e
  messaggio di successo. Senza configurazione **nessun invio simulato** (messaggio onesto + WhatsApp).
  La versione server (Vercel) mantiene l'API con Resend/Supabase e validazione lato server.
- Workflow GitHub Pages configurabile con variabili: modulo, dominio proprio (CNAME automatico), indicizzazione,
  GA4/GTM, Search Console, email pubblica.
- 6 demo navigabili: sito aziendale con filtri; e-commerce con filtri, scheda prodotto, carrello e totali; dashboard con
  5 sezioni (KPI, CRM, Analytics & SEO, Core Web Vitals, AI insights); landing page con prezzi e UI kit; sistema di
  automazione con workflow eseguibile; chatbot AI con fonti e passaggio a un operatore.

## 6. Problemi risolti

- Sezioni prive di immagini (home, servizi, about, blog, contatti) → tutte illustrate.
- Mockup del portfolio disegnati in CSS → screenshot reali e mockup di dispositivi.
- Modulo su GitHub Pages che apriva WhatsApp → invio reale tramite provider.
- Canonical/hreflang/sitemap senza slash finale su GitHub Pages (generavano redirect) → URL esatti.
- Link alle demo non serviti su server Node (URL di cartella) → link a `index.html`, validi su entrambi gli hosting.
- Etichetta hero sovrapposta all'oggetto 3D su smartphone; overflow orizzontale di 8 px su mobile.
- Due titoli SEO oltre i 70 caratteri; chatbot demo che citava la fonte sbagliata per le fatture.

## 7. Ottimizzazioni SEO

Meta title/description unici per pagina e lingua (verificati), canonical e hreflang en/it/x-default allineati agli URL
pubblicati, sitemap multilingua (28 URL), robots.txt, JSON-LD (Organization, WebSite, BreadcrumbList, Service +
OfferCatalog, FAQPage, BlogPosting con immagine, Blog, CollectionPage con immagini, AboutPage, ContactPage), Open Graph e
Twitter Card con immagine generata, alt text su tutte le immagini, AVIF/WebP, lazy loading, preload dell'immagine LCP,
link interni (servizi correlati, articoli → servizi, breadcrumb). Piano editoriale con 15 articoli aggiornato con
l'immagine di copertina per ciascuno (`docs/CONTENT-STRATEGY.md`).

## 8. Punteggi Lighthouse effettivi

Lighthouse 13.6 sulla build GitHub Pages servita con compressione gzip, Chromium headless senza GPU.

| Pagina | Mobile Perf. | Desktop Perf. | Accessibility | Best Practices |
|---|---|---|---|---|
| /en/ (home) | 89–100 (3 run: 89, 98, 100) | 100 | 100 | 100 |
| /it/ | 96 | 100 | 100 | 100 |
| /en/web-development/ | 89–94 | 100 | 100 | 100 |
| /it/business-automation/ | 97 | 100 | 100 | 100 |
| /en/artificial-intelligence/ | 91–93 | 100 | 100 | 100 |
| /it/digital-growth-seo/ | 96 | 100 | 100 | 100 |
| /en/portfolio/ | 100 | 100 | 100 | 100 |
| /it/about/ | 99 | 100 | 100 | 100 |
| /en/contact/ | 99 | 99 | 100 | 100 |
| /en/blog/ | 89–90 | 100 | 100 | 100 |
| /it/blog/ai-chatbot…/ | 93–94 | 100 | 100 | 100 |
| /en/privacy-policy/ | 99 | 100 | 100 | 100 |

- **CLS 0** su tutte le pagine.
- **SEO 100** su tutte le pagine verificate con la build indicizzabile (dominio proprio o `INDEXABLE=true`).
  Sull'anteprima `github.io` attuale il punteggio SEO risulta 63–66 solo perché il sito è volutamente `noindex`.
- Sulle pagine il cui elemento LCP è un'immagine, il valore mobile simulato è di circa 3 s, mentre il caricamento
  osservato è di circa 0,1–0,3 s (immagini da 7–15 KB, richieste a 80 ms). È una stima prudenziale della simulazione
  Lighthouse con CPU rallentata.

## 9. Configurazioni mancanti

| Cosa | Dove | Stato attuale |
|---|---|---|
| Chiave provider modulo | variabili repo `FORM_PROVIDER`, `FORM_KEY` | il modulo invita a usare WhatsApp |
| Dominio proprio | variabile `CUSTOM_DOMAIN` + DNS | URL github.io/NEXORA-DIGITAL, `noindex` |
| Search Console | `GOOGLE_SITE_VERIFICATION` | da verificare |
| GA4 / GTM | `GA_ID` / `GTM_ID` | nessuna analytics, nessun banner cookie |
| Email pubblica | `CONTACT_EMAIL` | non mostrata |
| Social | `NEXT_PUBLIC_SOCIAL_*` | non mostrati |
| Dati legali (ragione sociale, indirizzo, P.IVA) | `NEXT_PUBLIC_LEGAL_*` | non mostrati |
| Foto del founder | `public/images/daniel-leka.webp` | monogramma |
| Revisione legale Privacy/Cookie Policy | professionista | da fare |

## 10. Procedura per pubblicare la nuova versione

1. Unire la pull request su `main` → il workflow "Deploy site to GitHub Pages" pubblica automaticamente (2–3 minuti).
2. Attivare il modulo: creare la chiave su web3forms.com, aggiungere le variabili `FORM_PROVIDER=web3forms` e
   `FORM_KEY=…` in Settings → Secrets and variables → Actions → Variables, poi Actions → Run workflow.
3. Dettagli su dominio proprio, Search Console e GA4: `docs/DEPLOYMENT.md`.

## 11. Credenziali da configurare

Per GitHub Pages non serve alcuna credenziale segreta: la chiave Web3Forms/Formspree è pubblica per progettazione.
Solo per la versione Vercel opzionale: `RESEND_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `TURNSTILE_SECRET_KEY` (segrete,
mai nel codice).

## 12. Problemi ancora aperti

- L'URL contiene ancora `NEXORA-DIGITAL` (nome del repository). Si risolve con il dominio proprio (consigliato) oppure
  rinominando il repository in Settings → General (richiede la tua autorizzazione; il workflow si adatta da solo).
- Su GitHub Pages non sono possibili redirect 301 lato server né header di sicurezza HTTP: disponibili con Vercel o con
  un CDN davanti al dominio proprio.
- Il robots.txt di un sito di progetto `github.io/…` non viene letto dai motori (vale solo alla radice del dominio):
  diventa effettivo con il dominio proprio. La sitemap va comunque inviata in Search Console.
- L'email di conferma automatica al cliente richiede un piano a pagamento del provider (oppure la versione Vercel).
- Mancano fotografie reali (founder, team, uffici): il sito usa illustrazioni 3D e mockup originali, coerenti tra loro.
- Il tag di ripristino `pre-lekavox-rebrand` è solo locale (il push dei tag non è stato consentito); lo stato precedente
  resta comunque recuperabile dal commit `b4a5731` su `main`.
