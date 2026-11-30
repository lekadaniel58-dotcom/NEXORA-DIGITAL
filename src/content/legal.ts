import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { brand } from "@/config/brand";

export interface LegalDoc {
  metaTitle: string;
  metaDescription: string;
  title: string;
  updated: string;
  intro: string;
  /** lead: one sentence shown before the list; p: paragraphs shown after it. */
  sections: { h: string; lead?: string; p?: string[]; ul?: string[] }[];
}

/*
 * The legal texts describe the site as it is actually built and configured, never a
 * hypothetical setup: every third-party service is mentioned only when it is enabled
 * through its environment variable. These flags are read at build time.
 */
const uses = {
  /** Static export published on GitHub Pages (scripts/build-pages.sh). */
  githubPages: process.env.GITHUB_PAGES === "true",
  analytics: Boolean(process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_GTM_ID),
  formProvider: (process.env.NEXT_PUBLIC_FORM_KEY && process.env.NEXT_PUBLIC_FORM_PROVIDER) || "",
  aiAssistant: Boolean(process.env.NEXT_PUBLIC_ASSISTANT_ENDPOINT || process.env.ANTHROPIC_API_KEY),
  turnstile: Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY),
  resend: Boolean(process.env.RESEND_API_KEY),
  supabase: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY),
};
const formName = uses.formProvider === "formspree" ? "Formspree (Formspree, Inc., USA)" : "Web3Forms";

const UPDATED = { it: "30 novembre 2026", en: "30 November 2026" };

const controller = () => {
  const parts = [site.legal.entity || `${site.name} — ${site.founder}`];
  if (site.legal.address) parts.push(site.legal.address);
  if (site.legal.vat) parts.push(`P.IVA/VAT ${site.legal.vat}`);
  return parts.join(", ");
};
const contactLine = () => `WhatsApp: ${site.whatsappDisplay}${site.publicEmail ? ` · Email: ${site.publicEmail}` : ""}`;

/** Providers that actually receive data, in the order a visitor meets them. */
function recipients(it: boolean): string[] {
  const list: string[] = [];
  list.push(
    uses.githubPages
      ? it
        ? "GitHub, Inc. (GitHub Pages, USA), che ospita il sito e, come ogni server web, registra dati tecnici di accesso come l'indirizzo IP per sicurezza e funzionamento"
        : "GitHub, Inc. (GitHub Pages, USA), which hosts the website and, like any web server, logs technical access data such as the IP address for security and operation"
      : it
        ? "il fornitore di hosting del sito, che registra dati tecnici di accesso per sicurezza e funzionamento"
        : "the website hosting provider, which logs technical access data for security and operation",
  );
  if (uses.formProvider) list.push(it ? `${formName}, che recapita via email i moduli inviati dal sito` : `${formName}, which delivers the forms sent from the website by email`);
  if (uses.resend) list.push(it ? "Resend, per l'invio delle email delle richieste" : "Resend, which sends the request emails");
  if (uses.supabase) list.push(it ? "Supabase, per l'archiviazione delle richieste" : "Supabase, which stores the requests");
  if (uses.turnstile) list.push(it ? "Cloudflare, per la verifica antispam Turnstile del modulo" : "Cloudflare, for the Turnstile spam check on the form");
  if (uses.aiAssistant) list.push(it ? "Anthropic, solo per le domande poste all'assistente AI" : "Anthropic, only for questions asked to the AI assistant");
  if (uses.analytics) list.push(it ? "Google, per le statistiche di Google Analytics, solo con il tuo consenso" : "Google, for Google Analytics statistics, only with your consent");
  list.push(it ? "Meta (WhatsApp), solo se scegli di contattarci con WhatsApp" : "Meta (WhatsApp), only if you choose to contact us on WhatsApp");
  return list;
}

export function getPrivacy(locale: Locale): LegalDoc {
  const it = locale === "it";
  if (it) {
    return {
      metaTitle: "Informativa sulla Privacy",
      metaDescription: `Informativa sul trattamento dei dati personali di ${brand.name} ai sensi del Regolamento (UE) 2016/679 (GDPR).`,
      title: "Privacy Policy",
      updated: UPDATED.it,
      intro: `Questa informativa descrive come ${brand.name} tratta i dati personali degli utenti che visitano il sito e ci contattano, ai sensi degli articoli 13 e 14 del Regolamento (UE) 2016/679 (GDPR) e del Codice in materia di protezione dei dati personali (D.Lgs. 196/2003).`,
      sections: [
        { h: "1. Titolare del trattamento", p: [`Titolare del trattamento è ${controller()}.`, `Contatti: ${contactLine()}.`] },
        {
          h: "2. Dati trattati",
          ul: [
            "Dati forniti tramite il modulo di contatto: nome e cognome, nome dell'azienda, email, paese, numero di telefono (facoltativo), servizio richiesto, budget indicativo e descrizione del progetto.",
            "Dati forniti tramite il modulo di richiesta audit SEO: indirizzo del sito, nome, email, obiettivo principale ed eventuali note.",
            uses.aiAssistant
              ? "Assistente virtuale: il testo delle domande viene inviato al nostro server e al fornitore del modello (Anthropic) solo per generare la risposta e non viene usato per altro; ti chiediamo di non inserire dati personali nella chat."
              : "Assistente virtuale: le domande vengono elaborate interamente nel tuo browser sulla base dei contenuti del sito; non vengono inviate né salvate.",
            "Il calcolatore preventivi funziona interamente nel browser: le scelte non vengono inviate a meno che tu non decida di trasmetterle tramite il modulo di contatto.",
            "Dati di navigazione tecnici (indirizzo IP, tipo di browser, pagina richiesta, data e ora) registrati dai sistemi che erogano il sito per garantirne sicurezza e funzionamento.",
            "Piccole informazioni salvate nel browser per il funzionamento del sito, descritte nella Cookie Policy.",
            ...(uses.analytics ? ["Dati statistici raccolti tramite Google Analytics 4, solo previo tuo consenso."] : []),
            "Dati scambiati via WhatsApp se scegli di contattarci tramite questo canale.",
          ],
        },
        {
          h: "3. Finalità e basi giuridiche",
          ul: [
            "Rispondere alle tue richieste, predisporre proposte e preventivi ed effettuare l'audit SEO richiesto: esecuzione di misure precontrattuali adottate su tua richiesta (art. 6.1.b GDPR).",
            "Sicurezza del sito e prevenzione di spam e abusi: legittimo interesse del titolare (art. 6.1.f GDPR).",
            ...(uses.analytics ? ["Statistiche di utilizzo del sito: consenso (art. 6.1.a GDPR), revocabile in qualsiasi momento dalle preferenze cookie."] : []),
            "Adempimento di obblighi di legge, ad esempio fiscali, se nasce un rapporto contrattuale (art. 6.1.c GDPR).",
          ],
          p: ["Non usiamo i tuoi dati per marketing né per decisioni automatizzate o profilazione."],
        },
        {
          h: "4. Destinatari e responsabili del trattamento",
          lead: "I dati sono accessibili solo al titolare e, nella misura necessaria al servizio, ai seguenti fornitori, che agiscono come responsabili del trattamento o come titolari autonomi per i propri servizi:",
          ul: [...recipients(true), "I dati non vengono venduti né ceduti a terzi per finalità di marketing."],
        },
        {
          h: "5. Trasferimenti extra UE",
          p: ["Alcuni fornitori indicati sopra hanno sede o server fuori dallo Spazio Economico Europeo, in particolare negli Stati Uniti. In tal caso il trasferimento avviene sulla base della decisione di adeguatezza della Commissione europea (EU-U.S. Data Privacy Framework), per i fornitori aderenti, o di clausole contrattuali standard."],
        },
        {
          h: "6. Conservazione",
          p: [
            "I dati delle richieste sono conservati per il tempo necessario a gestirle e, se non segue un rapporto contrattuale, per un massimo di 24 mesi. Se nasce un rapporto contrattuale, i documenti contabili e fiscali sono conservati per 10 anni come previsto dalla legge.",
            ...(uses.analytics ? ["I dati statistici sono conservati secondo le impostazioni di Google Analytics, per un massimo di 14 mesi."] : []),
          ],
        },
        {
          h: "7. I tuoi diritti",
          p: [
            "Hai diritto di accedere ai tuoi dati, chiederne la rettifica, la cancellazione, la limitazione del trattamento, la portabilità e di opporti al trattamento basato sul legittimo interesse (artt. 15-22 GDPR). Puoi revocare in qualsiasi momento un consenso già dato, senza pregiudicare la liceità del trattamento precedente.",
            "Per esercitare i tuoi diritti contattaci ai recapiti indicati sopra: rispondiamo entro un mese. Hai inoltre il diritto di proporre reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).",
          ],
        },
        { h: "8. Natura del conferimento", p: ["Il conferimento dei dati contrassegnati come obbligatori nel modulo è necessario per rispondere alla richiesta; in mancanza non potremo dare seguito al contatto. I dati facoltativi possono essere omessi."] },
        { h: "9. Minori", p: ["Il sito è rivolto ad aziende e professionisti e non è destinato a minori di 14 anni. Non raccogliamo consapevolmente i loro dati."] },
        { h: "10. Sicurezza", p: ["Adottiamo misure tecniche e organizzative adeguate: connessione cifrata (HTTPS), politiche di sicurezza del browser che limitano le fonti dei contenuti, validazione dei dati, chiavi di accesso conservate solo sul server, protezione antispam e accesso ai dati limitato alle persone autorizzate."] },
        { h: "11. Modifiche", p: ["Questa informativa può essere aggiornata. La data dell'ultimo aggiornamento è indicata in cima alla pagina."] },
      ],
    };
  }
  return {
    metaTitle: "Privacy Policy",
    metaDescription: `How ${brand.name} processes personal data in accordance with Regulation (EU) 2016/679 (GDPR).`,
    title: "Privacy Policy",
    updated: UPDATED.en,
    intro: `This policy explains how ${brand.name} processes the personal data of users who visit this website and contact us, in accordance with Articles 13 and 14 of Regulation (EU) 2016/679 (GDPR) and the Italian Personal Data Protection Code (Legislative Decree 196/2003).`,
    sections: [
      { h: "1. Data controller", p: [`The data controller is ${controller()}.`, `Contact: ${contactLine()}.`] },
      {
        h: "2. Data we process",
        ul: [
          "Data you provide through the contact form: full name, company name, email, country, phone number (optional), service required, estimated budget and project description.",
          "Data you provide through the SEO audit request form: website address, name, email, main goal and optional notes.",
          uses.aiAssistant
            ? "Virtual assistant: the text of your questions is sent to our server and to the model provider (Anthropic) only to generate the answer and is not used for anything else; please do not enter personal data in the chat."
            : "Virtual assistant: questions are processed entirely in your browser using the website content; they are neither sent nor stored.",
          "The quote calculator runs entirely in your browser: your choices are not sent unless you decide to submit them through the contact form.",
          "Technical browsing data (IP address, browser type, requested page, date and time) logged by the systems that deliver the website to keep it secure and working.",
          "Small pieces of information stored in your browser for the website to work, described in the Cookie Policy.",
          ...(uses.analytics ? ["Usage statistics collected through Google Analytics 4, only with your consent."] : []),
          "Data exchanged on WhatsApp if you choose to contact us through that channel.",
        ],
      },
      {
        h: "3. Purposes and legal bases",
        ul: [
          "Replying to your requests, preparing proposals and quotes and carrying out the SEO audit you request: steps taken at your request prior to entering into a contract (Art. 6(1)(b) GDPR).",
          "Website security and prevention of spam and abuse: our legitimate interest (Art. 6(1)(f) GDPR).",
          ...(uses.analytics ? ["Website usage statistics: your consent (Art. 6(1)(a) GDPR), which you can withdraw at any time from the cookie settings."] : []),
          "Compliance with legal obligations, such as tax rules, if a contract follows (Art. 6(1)(c) GDPR).",
        ],
        p: ["We do not use your data for marketing, automated decision-making or profiling."],
      },
      {
        h: "4. Recipients and processors",
        lead: "Data is accessible only to the controller and, as far as needed for the service, to the following providers, acting as processors or as independent controllers for their own services:",
        ul: [...recipients(false), "We never sell your data or share it with third parties for marketing purposes."],
      },
      { h: "5. International transfers", p: ["Some of the providers above are based, or have servers, outside the European Economic Area, in particular in the United States. Such transfers rely on the European Commission adequacy decision (EU-U.S. Data Privacy Framework) for participating providers, or on standard contractual clauses."] },
      {
        h: "6. Retention",
        p: [
          "Request data is kept for as long as needed to handle your request and, if no contract follows, for a maximum of 24 months. If a contract follows, accounting and tax records are kept for 10 years as required by Italian law.",
          ...(uses.analytics ? ["Analytics data is retained according to Google Analytics settings, for a maximum of 14 months."] : []),
        ],
      },
      {
        h: "7. Your rights",
        p: [
          "You have the right to access your data, request rectification, erasure, restriction of processing and data portability, and to object to processing based on legitimate interest (Articles 15-22 GDPR). You can withdraw any consent at any time without affecting the lawfulness of prior processing.",
          "To exercise your rights, contact us using the details above: we reply within one month. You also have the right to lodge a complaint with the Italian supervisory authority, the Garante per la protezione dei dati personali (www.garanteprivacy.it).",
        ],
      },
      { h: "8. Whether providing data is mandatory", p: ["Fields marked as required in the form are necessary to answer your request; without them we cannot follow up on your enquiry. Optional fields can be left empty."] },
      { h: "9. Children", p: ["The website is aimed at businesses and professionals and is not intended for children under 14. We do not knowingly collect their data."] },
      { h: "10. Security", p: ["We apply appropriate technical and organisational measures: encrypted connections (HTTPS), browser security policies that restrict where content can load from, data validation, access keys stored only on the server, spam protection and access to data limited to authorised people."] },
      { h: "11. Changes", p: ["This policy may be updated. The date of the latest update is shown at the top of this page."] },
    ],
  };
}

export function getCookies(locale: Locale): LegalDoc {
  if (locale === "it") {
    return {
      metaTitle: "Informativa sui Cookie",
      metaDescription: `Informazioni sui cookie e sulle tecnologie simili utilizzate dal sito ${brand.name} e su come gestire le preferenze.`,
      title: "Cookie Policy",
      updated: UPDATED.it,
      intro: "Questa pagina spiega quali cookie e tecnologie simili utilizza il sito, per quali finalità e come puoi gestire le tue preferenze, secondo le Linee guida del Garante privacy sui cookie (10 giugno 2021).",
      sections: [
        { h: "1. Cosa sono i cookie", p: ["I cookie sono piccoli file di testo che i siti salvano sul dispositivo dell'utente. Tecnologie simili, come il local storage e il session storage del browser, svolgono funzioni analoghe e sono trattate allo stesso modo."] },
        {
          h: "2. Strumenti tecnici (sempre attivi)",
          ul: [
            "nx_consent (local storage) — ricorda la presa visione dell'avviso cookie e le tue scelte, per 12 mesi.",
            "NEXT_LOCALE (cookie) — ricorda la lingua scelta tramite il selettore lingua, per 12 mesi.",
            "lv_preloader_seen (session storage) — evita di ripetere l'animazione d'apertura nella stessa sessione; si cancella alla chiusura del browser.",
            "lv_intro_played (session storage) — evita di ripetere l'animazione del logo nella stessa sessione; si cancella alla chiusura del browser.",
            "lv_form_sends (local storage) — limita il numero di invii dei moduli dallo stesso browser (protezione antispam), per 1 ora.",
          ],
          p: ["Questi strumenti sono necessari al funzionamento del sito o a fornire un servizio da te richiesto, non servono a profilarti e non richiedono consenso."],
        },
        uses.analytics
          ? {
              h: "3. Cookie statistici (solo con consenso)",
              p: [
                "Se lo autorizzi, utilizziamo Google Analytics 4 (Google Ireland Ltd.) per raccogliere statistiche aggregate sull'utilizzo del sito. Utilizziamo Google Consent Mode v2: finché non presti il consenso i tag di Google non vengono caricati e nessun cookie statistico viene installato. I cookie di Google Analytics (es. _ga, _ga_*) hanno una durata massima di 24 mesi.",
                "Non utilizziamo cookie di profilazione pubblicitaria.",
              ],
            }
          : {
              h: "3. Cookie statistici e di profilazione",
              p: ["Al momento il sito non utilizza cookie statistici, di marketing o di profilazione. Se in futuro verranno attivati, saranno caricati solo dopo il tuo consenso esplicito e questa pagina sarà aggiornata prima."],
            },
        {
          h: "4. Servizi di terze parti",
          p: [
            "Caratteri, immagini, video e librerie del sito sono distribuiti dal sito stesso: la navigazione non contatta Google Fonts né altri servizi esterni.",
            "Cliccando sui pulsanti WhatsApp verrai indirizzato a un servizio di Meta, che applica la propria informativa.",
            ...(uses.formProvider ? [`I moduli inviati dal sito sono recapitati tramite ${formName}, che non installa cookie sul sito.`] : []),
            ...(uses.turnstile ? ["Sul modulo di contatto è attiva la protezione antispam Cloudflare Turnstile: Cloudflare può trattare dati tecnici necessari alla verifica."] : []),
          ],
        },
        {
          h: "5. Come gestire le preferenze",
          p: [
            uses.analytics
              ? "Puoi modificare o revocare il consenso in qualsiasi momento tramite il link \"Preferenze cookie\" nel footer del sito."
              : "Puoi rivedere l'avviso sui cookie in qualsiasi momento tramite il link \"Preferenze cookie\" nel footer del sito.",
            "Puoi inoltre cancellare o bloccare cookie e dati dei siti dalle impostazioni del browser; il sito continuerà a funzionare, ma alcune preferenze non verranno ricordate.",
          ],
        },
        { h: "6. Contatti", p: [`Per qualsiasi domanda: ${contactLine()}. Consulta anche la nostra Privacy Policy.`] },
      ],
    };
  }
  return {
    metaTitle: "Cookie Policy",
    metaDescription: `Information about the cookies and similar technologies used by the ${brand.name} website and how to manage your preferences.`,
    title: "Cookie Policy",
    updated: UPDATED.en,
    intro: "This page explains which cookies and similar technologies this website uses, why, and how you can manage your preferences, following the Italian Data Protection Authority cookie guidelines (10 June 2021).",
    sections: [
      { h: "1. What cookies are", p: ["Cookies are small text files that websites store on a user's device. Similar technologies, such as the browser's local storage and session storage, serve comparable purposes and are treated the same way."] },
      {
        h: "2. Technical tools (always active)",
        ul: [
          "nx_consent (local storage) — remembers that you saw the cookie notice and your choices, for 12 months.",
          "NEXT_LOCALE (cookie) — remembers the language you selected with the language switcher, for 12 months.",
          "lv_preloader_seen (session storage) — avoids replaying the opening animation in the same session; deleted when the browser is closed.",
          "lv_intro_played (session storage) — avoids replaying the logo animation in the same session; deleted when the browser is closed.",
          "lv_form_sends (local storage) — limits how many forms can be sent from the same browser (spam protection), for 1 hour.",
        ],
        p: ["These are necessary for the website to work or to provide a service you requested, are not used to profile you and do not require consent."],
      },
      uses.analytics
        ? {
            h: "3. Analytics cookies (only with consent)",
            p: [
              "If you allow it, we use Google Analytics 4 (Google Ireland Ltd.) to collect aggregated statistics about how the site is used. We implement Google Consent Mode v2: until you consent, Google tags are not loaded and no analytics cookies are set. Google Analytics cookies (e.g. _ga, _ga_*) last up to 24 months.",
              "We do not use advertising or profiling cookies.",
            ],
          }
        : {
            h: "3. Analytics and profiling cookies",
            p: ["The website currently uses no analytics, marketing or profiling cookies. If they are ever enabled, they will load only after your explicit consent, and this page will be updated first."],
          },
      {
        h: "4. Third-party services",
        p: [
          "Fonts, images, videos and libraries are served by the website itself: browsing does not contact Google Fonts or any other external service.",
          "Clicking a WhatsApp button takes you to a service operated by Meta, which applies its own privacy policy.",
          ...(uses.formProvider ? [`Forms sent from the website are delivered through ${formName}, which sets no cookies on this website.`] : []),
          ...(uses.turnstile ? ["Cloudflare Turnstile spam protection is active on the contact form: Cloudflare may process technical data needed for the check."] : []),
        ],
      },
      {
        h: "5. Managing your preferences",
        p: [
          uses.analytics
            ? "You can change or withdraw your consent at any time using the \"Cookie settings\" link in the website footer."
            : "You can review the cookie notice at any time using the \"Cookie settings\" link in the website footer.",
          "You can also delete or block cookies and site data in your browser settings; the website will keep working, but some preferences will not be remembered.",
        ],
      },
      { h: "6. Contact", p: [`For any question: ${contactLine()}. See also our Privacy Policy.`] },
    ],
  };
}
