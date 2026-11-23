# Pubblicazione e configurazione — LEKAVOX DIGITAL

Il sito supporta due modalità di pubblicazione dallo stesso codice:

| | **GitHub Pages** (attuale) | **Vercel / server Node** (opzionale) |
|---|---|---|
| Hosting | statico, gratuito | con funzioni server |
| Modulo preventivi | provider esterno (Web3Forms o Formspree) | API interna `/api/contact` (Resend + Supabase) |
| Redirect di lingua da `/` | JavaScript | server (Accept-Language) |
| Redirect 301 / header di sicurezza | non disponibili su Pages | sì |

---

## 1. GitHub Pages (modalità attuale)

Il workflow `.github/workflows/pages.yml` ricostruisce e pubblica il sito **a ogni push su `main`**.

- Indirizzo attuale: `https://lekadaniel58-dotcom.github.io/NEXORA-DIGITAL/`
- Attivazione (già fatta): **Settings → Pages → Source: GitHub Actions**
- Ripubblicazione manuale: **Actions → "Deploy site to GitHub Pages" → Run workflow**

Tutte le impostazioni si fanno con **variabili del repository** (non segrete):
**Settings → Secrets and variables → Actions → tab "Variables" → New repository variable**.

| Variabile | Esempio | Effetto |
|---|---|---|
| `FORM_PROVIDER` | `web3forms` | attiva l'invio reale del modulo |
| `FORM_KEY` | access key Web3Forms / ID form Formspree | chiave pubblica del provider |
| `CUSTOM_DOMAIN` | `www.lekavox.com` | sito servito alla radice del dominio, file CNAME generato |
| `INDEXABLE` | `true` | consente l'indicizzazione (default: sì solo con dominio proprio) |
| `GA_ID` | `G-XXXXXXXXXX` | Google Analytics 4 (caricato solo dopo il consenso) |
| `GTM_ID` | `GTM-XXXXXXX` | Google Tag Manager (in alternativa a GA_ID) |
| `GOOGLE_SITE_VERIFICATION` | valore `content` del meta tag | verifica Search Console |
| `CONTACT_EMAIL` | `hello@…` | email pubblica mostrata nel sito |
| `ASSISTANT_ENDPOINT` | `https://<app>.vercel.app/api/assistant` | attiva la modalità AI dell'assistente (vedi 1.5) |

Dopo aver aggiunto o modificato una variabile: **Actions → Run workflow** (oppure un nuovo push).

### 1.1 Attivare il modulo preventivi (invio reale)

**Web3Forms (consigliato, gratuito fino a 250 invii/mese)**
1. Vai su https://web3forms.com, inserisci l'email su cui vuoi ricevere le richieste → ricevi l'**Access Key**.
2. Crea le variabili `FORM_PROVIDER = web3forms` e `FORM_KEY = <access key>`.
3. Esegui il workflow. Invia una richiesta di prova dalla pagina Contatti: arriva nella tua casella,
   con "Rispondi" impostato sull'email del cliente.

**Formspree (alternativa, gratuito fino a 50 invii/mese)**
1. Crea un form su https://formspree.io → copia l'ID (la parte dopo `/f/` nell'endpoint).
2. Variabili `FORM_PROVIDER = formspree` e `FORM_KEY = <ID>`.
3. Nelle impostazioni del form su Formspree, disattiva reCAPTCHA (l'invio avviene via JavaScript).

Note: la chiave è **pubblica per progettazione** (può solo recapitare messaggi alla tua casella).
Protezioni attive: validazione dei campi, honeypot, tempo minimo di compilazione, limite di 3 invii/ora
per browser, più i filtri antispam lato server del provider. Finché le variabili non sono configurate,
il modulo **non simula l'invio**: mostra un messaggio che invita a usare WhatsApp.
L'email di conferma automatica al cliente richiede i piani a pagamento dei provider; sul sito
la conferma di ricezione è mostrata subito dopo l'invio.

### 1.2 Dominio proprio (quando sarà pronto)

1. Acquista il dominio (es. `lekavox.com` — verificare disponibilità).
2. Presso il registrar crea i record DNS:
   - `CNAME  www  →  lekadaniel58-dotcom.github.io`
   - per il dominio "nudo": 4 record `A` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. Crea la variabile `CUSTOM_DOMAIN = www.lekavox.com` ed esegui il workflow.
4. **Settings → Pages → Custom domain**: inserisci lo stesso dominio, poi spunta **Enforce HTTPS**.
5. Canonical, hreflang, sitemap e Open Graph useranno automaticamente il nuovo dominio, e il sito
   diventa indicizzabile.

### 1.3 Google Search Console

1. https://search.google.com/search-console → **Aggiungi proprietà**
   - con dominio proprio: proprietà **Dominio** (verifica con record TXT nel DNS), oppure
   - **Prefisso URL** → metodo "Tag HTML" → copia solo il valore `content` nella variabile
     `GOOGLE_SITE_VERIFICATION`, esegui il workflow e clicca **Verifica**.
2. **Sitemap** → invia `https://<dominio>/sitemap.xml` (28 URL EN + IT con hreflang).
3. **Controllo URL** → richiedi l'indicizzazione di `/en/` e `/it/`.

> Sull'indirizzo `github.io/NEXORA-DIGITAL` il sito è attualmente `noindex`: l'URL contiene ancora il
> vecchio nome e verrà sostituito dal dominio proprio. Per indicizzarlo comunque: `INDEXABLE = true`.

### 1.4 Google Analytics 4 / Tag Manager + Consent Mode v2

1. Crea una proprietà GA4 → stream Web → copia l'ID `G-…` nella variabile `GA_ID`
   (oppure un contenitore GTM `GTM-…` in `GTM_ID`).
2. Esegui il workflow: compare il banner cookie. Consent Mode v2 parte con tutto `denied` e i tag
   Google vengono caricati **solo dopo** il consenso.
3. In GA4 imposta la conservazione dei dati a 14 mesi (come indicato nella Cookie Policy).

### 1.5 Assistente virtuale, calcolatore e audit SEO

- **Assistente**: funziona subito anche su GitHub Pages, rispondendo con i contenuti del sito (servizi, FAQ,
  strumenti) in italiano e inglese, senza servizi esterni. Per risposte generate da AI (Claude) serve un server:
  1. pubblica il progetto anche su Vercel (sezione 2) con le variabili `ANTHROPIC_API_KEY` (segreta, da
     https://console.anthropic.com) e `ASSISTANT_ALLOWED_ORIGINS=https://lekadaniel58-dotcom.github.io`;
  2. su GitHub crea la variabile `ASSISTANT_ENDPOINT = https://<tuo-progetto>.vercel.app/api/assistant`
     ed esegui il workflow. La chiave non viene mai esposta nel browser.
- **Calcolatore preventivi** (`/quote-calculator`): le fasce di prezzo sono in `src/config/pricing.ts`.
  **Sono valori di partenza da verificare e adattare alle tue tariffe** prima di considerarli definitivi.
- **Audit SEO** (`/seo-audit`): usa lo stesso provider del modulo contatti (`FORM_PROVIDER`/`FORM_KEY`);
  la richiesta arriva nella stessa casella con oggetto "SEO audit request".

---

## 2. Vercel / server Node (opzionale)

Necessario solo se vuoi il modulo gestito dal tuo server (email con Resend + database Supabase),
redirect 301 e header di sicurezza.

1. https://vercel.com → **Add New → Project** → importa il repository → Deploy
   (**Framework Preset = Next.js**; se il progetto era stato creato con il repository vuoto,
   impostalo in Settings → Build and Deployment e fai **Redeploy**).
2. Variabili in **Settings → Environment Variables** (vedi `.env.example`):
   `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`,
   opzionali `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `IP_HASH_SALT`, `TURNSTILE_*`.
3. Resend: verifica il dominio su https://resend.com (record SPF/DKIM) e crea una API key.
4. Supabase (opzionale): esegui `docs/supabase-leads.sql` nell'editor SQL.

---

## 3. Checklist prima della messa online definitiva

- [ ] `FORM_PROVIDER` + `FORM_KEY` configurati e invio di prova ricevuto
- [ ] Dominio proprio configurato (`CUSTOM_DOMAIN`) con HTTPS
- [ ] Search Console verificata e sitemap inviata
- [ ] Email pubblica (`CONTACT_EMAIL`) e dati legali (ragione sociale, indirizzo, P.IVA) — per Vercel come
      `NEXT_PUBLIC_LEGAL_*`; per GitHub Pages da aggiungere al workflow se necessari
- [ ] Privacy e Cookie Policy riviste da un professionista
- [ ] Foto del founder in `public/images/daniel-leka.webp` (opzionale)
- [ ] Progetti reali in `src/content/portfolio.ts` (`concept: false`, `liveUrl`)
