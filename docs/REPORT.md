# LEKAVOX DIGITAL — Report revisione completa e foto del fondatore

Data: 23 novembre 2026 · Branch: `claude/zealous-brahmagupta-nq9h3m` · Base: `main` (`c02a7ea`, dopo le PR #3 e #4).
Report precedenti nella cronologia Git di questo file.

## 1. Modifiche effettuate

**Fotografia del fondatore**
- File originale (JPEG 1610×2000, 147 KB, buona qualità) conservato intatto in `public/images/about/original/daniel-leka.jpg`.
- Versioni web senza filtri né ritocchi: ritratto 4:5 (desktop) e ritaglio quadrato centrato sul volto (smartphone), AVIF/WebP in 2 dimensioni (12–76 KB).
- About: sezione "Founder & Director" con foto in cornice blu/viola, presentazione, approccio a tecnologia e innovazione, link a Contatti e Portfolio.
  Home: sezione About con la foto. Alt text descrittivo in EN e IT. Ruolo aggiornato ovunque in **Founder & Director**.

**Homepage**: CTA "Start Your Project" e **"Explore Our Work"** (→ portfolio), **value proposition** (4 card), **settori** (6:
Professional Services, Retail & E-commerce, Manufacturing, Real Estate, Startups, PMI), **problemi e soluzioni** (6 esempi con link
al servizio), **portfolio con tutte e 6 le demo** (pulsanti "Try the demo" e "Request a similar project"), CTA finale con 3 opzioni
(consulenza, calcolatore, audit SEO). Animazione del logo più contenuta su smartphone, per non coprire il titolo.

**Servizi**: voci aggiornate secondo il brief (Integrazioni e sviluppo personalizzato; Automazione attività amministrative; Riduzione
operazioni manuali; SEO on-page; Ottimizzazione contenuti), nuova sezione **esempi pratici** (3 per servizio), link a calcolatore
e audit. Restano descrizione, problemi risolti, funzionalità, processo, FAQ, galleria, CTA dedicata. Nessun risultato garantito.

**Portfolio**: pulsante "Richiedi un progetto simile" che apre il modulo già compilato (servizio + riferimento al progetto); dicitura
"Concept project / Progetto dimostrativo" mantenuta.

**About**: metodo di gestione dei progetti (5 fasi), invito a collaborare, foto come elemento principale.

**Blog**: 6 categorie (Web Development, Artificial Intelligence, Business Automation, SEO & Digital Marketing, E-commerce,
Technology & Innovation) con filtro e contatori; box CTA a fine articolo con link al servizio collegato.

**Privacy e Cookie Policy** aggiornate ai servizi realmente presenti: modulo audit SEO, provider dei moduli (Web3Forms/Formspree),
assistente (locale; Anthropic solo se attivata la modalità AI), calcolatore (solo nel browser), chiavi `lv_intro_played` e `lv_form_sends`.

## 2. File creati e modificati

Creati: `src/components/assistant/AssistantLauncher.tsx`, `AssistantPanel.tsx`, `src/lib/assistant-kb.ts`,
`src/app/api/assistant/route.ts`, `src/components/tools/QuoteCalculator.tsx`, `SeoAuditForm.tsx`, `src/config/pricing.ts`,
`src/content/tools.ts`, `src/app/[locale]/quote-calculator/page.tsx`, `src/app/[locale]/seo-audit/page.tsx`,
`src/app/api/seo-audit/route.ts`, `src/components/blog/BlogList.tsx`, `public/images/about/daniel-leka*` (+ originale).

Modificati: homepage, About, Blog (indice e articolo), Portfolio, `ServicePage.tsx`, `PortfolioCard.tsx`, `CTASection.tsx`,
`ContactForm.tsx` (precompilazione), `Footer.tsx`, `layout.tsx`, `Icons.tsx`, `content/pages.ts`, `services.ts`, `services-extra.ts`,
`ui.ts`, `legal.ts`, `blog/types.ts`, `lib/form-provider.ts`, `lib/validation.ts`, `lib/routes.ts`, `lib/server/email.ts`,
`scripts/build-pages.sh` (ora sposta e ripristina automaticamente i file solo-server), `.github/workflows/pages.yml`,
`.env.example`, `README.md`, `docs/DEPLOYMENT.md`, test unitari ed e2e. Dipendenza aggiunta: `@anthropic-ai/sdk` (solo lato server).

## 3. Funzionalità completate

- **Assistente virtuale**: attivo anche su GitHub Pages. Risponde in IT/EN con una knowledge base generata dai contenuti del
  sito (servizi, FAQ, strumenti), indirizza al servizio corretto e alla richiesta di contatto, e quando non sa ammette di non
  sapere invece di inventare. Si carica solo quando viene aperto. Modalità AI opzionale con Claude
  tramite `/api/assistant` (chiave solo sul server, CORS limitato, rate limit, regole: niente prezzi o clienti inventati).
- **Calcolatore preventivi** `/quote-calculator`: tipologia, funzionalità, complessità, budget, con stima e tempi indicativi,
  confronto con il budget, avviso "non è un preventivo" e invio al modulo di contatto precompilato.
- **Audit SEO** `/seo-audit`: URL, nome, email, obiettivo, note e consenso; invio reale tramite provider (GitHub Pages) o API
  (Vercel); validazione, honeypot, tempo minimo, limite di invii.

## 4. Test superati e falliti

Superati:
- Build GitHub Pages e build Node; TypeScript; 7 unit test (validazione contatti e audit).
- E2E server: routing, 404, sitemap (32 URL), SEO di ogni pagina, link, API contatti (422/415/403/429/503/200 + email), API
  audit (422, 200 con email, 503 senza configurazione), API assistente (503 senza chiave, 403 da origini esterne), calcolatore →
  modulo precompilato, assistente (risposta in italiano con link al calcolatore; ammette di non sapere), 0 errori console, no "NEXORA".
- Static (GitHub Pages): 64 combinazioni pagina/dispositivo, 454 immagini caricate, foto del fondatore, logo in header e footer
  ovunque, 52 link interni e 6 demo raggiungibili, 0 errori, 0 overflow.
- Moduli su GitHub Pages con provider di test intercettato: audit SEO e contatti (anche da "progetto simile") inviano i
  dati corretti e mostrano la conferma; senza provider mostrano un errore con link a WhatsApp, mai un falso successo.
- 6 demo: navigabili, barra "concept", link di ritorno, interazioni (carrello, tab, workflow, chatbot, prezzi, filtri, UI kit).
- Animazione del logo: 7,92 s, una volta per sessione, fallback statico, reduced motion, no-JS, 720p su mobile.
- Navigazione da tastiera: skip link e ordine di focus corretti.

Falliti: nessun test funzionale fallito. Obiettivo Performance ≥ 90 non raggiunto su alcune pagine mobile (vedi §5).

## 5. Risultati Lighthouse (build GitHub Pages, gzip, 32 URL × mobile/desktop)

| | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Desktop (32 URL) | media 99,8 (min 98) | 100 | 100 | **100** con build indicizzabile |
| Mobile (32 URL) | media 94,6; 25 pagine su 32 ≥ 90 | 100 | 100 | **100** con build indicizzabile |

- Sotto 90 su mobile: About (75–87), alcuni articoli del blog (89–93). La homepage risulta 82–97 tra run diverse
  (94 e 97 nelle ripetizioni). Su queste pagine l'elemento principale è un'immagine (foto del fondatore, copertine):
  Lighthouse stima 3–5 s in simulazione, ma il **caricamento reale misurato è 0,15–0,5 s** su tutte le 32 pagine.
- **CLS 0** ovunque.
- **SEO 66** sull'anteprima github.io perché il sito è volutamente `noindex` finché non c'è il dominio proprio; con la build
  indicizzabile (`INDEXABLE=true` o `CUSTOM_DOMAIN`) **SEO = 100** su tutte le pagine verificate.

## 6. Problemi ancora presenti

- Modulo contatti e audit SEO **non ancora attivi sul sito pubblicato**: le variabili `FORM_PROVIDER`/`FORM_KEY` non risultano
  configurate (verificato sui file pubblicati). Finché non lo sono, i moduli rimandano a WhatsApp.
- Prezzi del calcolatore: valori di partenza in `src/config/pricing.ts`, **da verificare con le tue tariffe**.
- Performance mobile < 90 su About e alcuni articoli (stima simulata; reale < 0,5 s).
- URL con "NEXORA-DIGITAL" (nome del repository) fino al dominio proprio o alla rinomina del repository.
- Su GitHub Pages niente redirect 301 o header di sicurezza HTTP lato server (disponibili su Vercel).
- Privacy e Cookie Policy da far validare a un professionista (anche conservazione 24 mesi, uso di Anthropic se attivato).

## 7. Configurazioni che richiedono il tuo intervento

1. **Modulo (obbligatorio per ricevere richieste)**: chiave gratuita su https://web3forms.com, poi variabili repository
   `FORM_PROVIDER = web3forms` e `FORM_KEY = <access key>` → Actions → Run workflow.
2. **Prezzi del calcolatore**: rivedere `src/config/pricing.ts` (o dimmi le tue fasce e le aggiorno).
3. **Assistente AI (opzionale)**: progetto Vercel con `ANTHROPIC_API_KEY` e `ASSISTANT_ALLOWED_ORIGINS`, poi variabile
   GitHub `ASSISTANT_ENDPOINT`. Senza questo l'assistente funziona con le risposte dei contenuti del sito.
4. Opzionali: `CUSTOM_DOMAIN`, `GOOGLE_SITE_VERIFICATION`, `GA_ID`/`GTM_ID`, `CONTACT_EMAIL`, dati legali, profili social.

Procedura completa: `docs/DEPLOYMENT.md`.

## 8. Pull Request

Il link alla Pull Request verso `main` è riportato nel messaggio di consegna (creata senza merge automatico).
