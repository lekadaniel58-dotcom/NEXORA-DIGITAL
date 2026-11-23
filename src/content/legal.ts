import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { brand } from "@/config/brand";

export interface LegalDoc {
  metaTitle: string;
  metaDescription: string;
  title: string;
  updated: string;
  intro: string;
  sections: { h: string; p?: string[]; ul?: string[] }[];
}

const controller = () => {
  const parts = [site.legal.entity || `${site.name} — ${site.founder}`];
  if (site.legal.address) parts.push(site.legal.address);
  if (site.legal.vat) parts.push(`VAT/P.IVA ${site.legal.vat}`);
  return parts.join(", ");
};
const contactLine = (it: boolean) =>
  `${it ? "WhatsApp" : "WhatsApp"}: ${site.whatsappDisplay}${site.publicEmail ? ` · Email: ${site.publicEmail}` : ""}`;

export function getPrivacy(locale: Locale): LegalDoc {
  if (locale === "it") {
    return {
      metaTitle: "Informativa sulla Privacy",
      metaDescription: `Informativa sul trattamento dei dati personali di ${brand.name} ai sensi del Regolamento (UE) 2016/679 (GDPR).`,
      title: "Privacy Policy",
      updated: "23 novembre 2026",
      intro:
        `Questa informativa descrive come ${brand.name} tratta i dati personali degli utenti che visitano il sito e ci contattano, ai sensi degli articoli 13 e 14 del Regolamento (UE) 2016/679 (GDPR).`,
      sections: [
        { h: "1. Titolare del trattamento", p: [`Titolare del trattamento è ${controller()}.`, `Contatti: ${contactLine(true)}.`] },
        {
          h: "2. Dati trattati",
          ul: [
            "Dati forniti tramite il modulo di contatto: nome e cognome, nome dell'azienda, email, paese, numero di telefono (facoltativo), servizio richiesto, budget indicativo e descrizione del progetto.",
            "Dati forniti tramite il modulo di richiesta audit SEO: indirizzo del sito, nome, email, obiettivo principale ed eventuali note.",
            "Assistente virtuale: le domande vengono elaborate nel browser sulla base dei contenuti del sito e non vengono salvate. Solo se è attivato il servizio di intelligenza artificiale opzionale, il testo delle domande viene inviato al nostro server e al fornitore del modello (Anthropic) per generare la risposta; ti chiediamo di non inserire dati personali nella chat.",
            "Il calcolatore preventivi funziona interamente nel browser: le scelte non vengono inviate a meno che tu non decida di trasmetterle tramite il modulo di contatto.",
            "Dati di navigazione tecnici (indirizzo IP, tipo di browser, data e ora della richiesta) trattati dai sistemi che erogano il sito per garantirne sicurezza e funzionamento. L'indirizzo IP inviato con il modulo è usato per la protezione antispam e, se conservato, solo in forma cifrata (hash).",
            "Dati statistici raccolti tramite Google Analytics 4, solo previo tuo consenso.",
            "Dati scambiati via WhatsApp se scegli di contattarci tramite questo canale.",
          ],
        },
        {
          h: "3. Finalità e basi giuridiche",
          ul: [
            "Rispondere alle tue richieste, predisporre preventivi ed effettuare l'audit SEO richiesto: esecuzione di misure precontrattuali adottate su tua richiesta (art. 6.1.b GDPR).",
            "Sicurezza del sito e prevenzione di spam e abusi: legittimo interesse del titolare (art. 6.1.f GDPR).",
            "Statistiche di utilizzo del sito: consenso (art. 6.1.a GDPR), revocabile in qualsiasi momento dalle preferenze cookie.",
            "Adempimento di obblighi di legge, ove applicabili (art. 6.1.c GDPR).",
          ],
        },
        {
          h: "4. Destinatari e responsabili del trattamento",
          p: [
            "I dati sono trattati da fornitori che agiscono come responsabili del trattamento e solo nella misura necessaria al servizio: fornitore di hosting del sito, fornitore del servizio di invio email (ad es. Resend), servizio di gestione dei moduli usato sul sito statico (Web3Forms o Formspree), eventuale database per l'archiviazione delle richieste (ad es. Supabase), Anthropic (solo se è attivo l'assistente AI opzionale), Google (Google Analytics, solo con consenso), Cloudflare (verifica antispam Turnstile, se attiva) e Meta (WhatsApp) se scegli di usare questo canale.",
            "I dati non vengono venduti né ceduti a terzi per finalità di marketing.",
          ],
        },
        {
          h: "5. Trasferimenti extra UE",
          p: [
            "Alcuni fornitori possono trattare dati al di fuori dello Spazio Economico Europeo. In tal caso il trasferimento avviene sulla base di decisioni di adeguatezza della Commissione europea (es. EU-U.S. Data Privacy Framework) o di clausole contrattuali standard.",
          ],
        },
        {
          h: "6. Conservazione",
          p: [
            "I dati delle richieste sono conservati per il tempo necessario a gestirle e, se non segue un rapporto contrattuale, per un massimo di 24 mesi, salvo obblighi di legge. I dati statistici sono conservati secondo le impostazioni di Google Analytics (massimo 14 mesi).",
          ],
        },
        {
          h: "7. I tuoi diritti",
          p: [
            "Hai diritto di accedere ai tuoi dati, chiederne la rettifica, la cancellazione, la limitazione del trattamento, la portabilità e di opporti al trattamento basato sul legittimo interesse. Puoi revocare il consenso in qualsiasi momento senza pregiudicare la liceità del trattamento precedente.",
            "Per esercitare i tuoi diritti contattaci ai recapiti indicati sopra. Hai inoltre il diritto di proporre reclamo all'autorità di controllo competente (in Italia, il Garante per la protezione dei dati personali – www.garanteprivacy.it).",
          ],
        },
        { h: "8. Natura del conferimento", p: ["Il conferimento dei dati contrassegnati come obbligatori nel modulo è necessario per rispondere alla richiesta; in mancanza non potremo dare seguito al contatto."] },
        { h: "9. Sicurezza", p: ["Adottiamo misure tecniche e organizzative adeguate: connessione cifrata (HTTPS), validazione dei dati lato server, chiavi di accesso conservate solo sul server, protezione antispam e accesso ai dati limitato alle persone autorizzate."] },
        { h: "10. Modifiche", p: ["Questa informativa può essere aggiornata. La data dell'ultimo aggiornamento è indicata in cima alla pagina."] },
      ],
    };
  }
  return {
    metaTitle: "Privacy Policy",
    metaDescription: `How ${brand.name} processes personal data in accordance with Regulation (EU) 2016/679 (GDPR).`,
    title: "Privacy Policy",
    updated: "23 November 2026",
    intro:
      `This policy explains how ${brand.name} processes the personal data of users who visit this website and contact us, in accordance with Articles 13 and 14 of Regulation (EU) 2016/679 (GDPR).`,
    sections: [
      { h: "1. Data controller", p: [`The data controller is ${controller()}.`, `Contact: ${contactLine(false)}.`] },
      {
        h: "2. Data we process",
        ul: [
          "Data you provide through the contact form: full name, company name, email, country, phone number (optional), service required, estimated budget and project description.",
          "Data you provide through the SEO audit request form: website address, name, email, main goal and optional notes.",
          "Virtual assistant: questions are processed in your browser using the website content and are not stored. Only if the optional AI service is enabled, the text of your questions is sent to our server and to the model provider (Anthropic) to generate the answer; please do not enter personal data in the chat.",
          "The quote calculator runs entirely in your browser: your choices are not sent unless you decide to submit them through the contact form.",
          "Technical browsing data (IP address, browser type, date and time of the request) processed by the systems that deliver the website to keep it secure and working. The IP address sent with the form is used for spam protection and, if stored, only in hashed form.",
          "Usage statistics collected through Google Analytics 4, only with your consent.",
          "Data exchanged on WhatsApp if you choose to contact us through that channel.",
        ],
      },
      {
        h: "3. Purposes and legal bases",
        ul: [
          "Replying to your requests, preparing quotes and carrying out the SEO audit you request: steps taken at your request prior to entering into a contract (Art. 6(1)(b) GDPR).",
          "Website security and prevention of spam and abuse: our legitimate interest (Art. 6(1)(f) GDPR).",
          "Website usage statistics: your consent (Art. 6(1)(a) GDPR), which you can withdraw at any time from the cookie settings.",
          "Compliance with legal obligations, where applicable (Art. 6(1)(c) GDPR).",
        ],
      },
      {
        h: "4. Recipients and processors",
        p: [
          "Data is processed by providers acting as data processors and only as far as needed for the service: the website hosting provider, the email delivery provider (e.g. Resend), the form-handling service used on the static website (Web3Forms or Formspree), an optional database used to store requests (e.g. Supabase), Anthropic (only if the optional AI assistant is enabled), Google (Google Analytics, only with consent), Cloudflare (Turnstile spam protection, if enabled) and Meta (WhatsApp) if you choose that channel.",
          "We never sell your data or share it with third parties for marketing purposes.",
        ],
      },
      { h: "5. International transfers", p: ["Some providers may process data outside the European Economic Area. In that case transfers rely on European Commission adequacy decisions (e.g. the EU-U.S. Data Privacy Framework) or standard contractual clauses."] },
      { h: "6. Retention", p: ["Request data is kept for as long as needed to handle your request and, if no contract follows, for a maximum of 24 months unless the law requires otherwise. Analytics data is retained according to Google Analytics settings (maximum 14 months)."] },
      {
        h: "7. Your rights",
        p: [
          "You have the right to access your data, request rectification, erasure, restriction of processing and data portability, and to object to processing based on legitimate interest. You can withdraw consent at any time without affecting the lawfulness of prior processing.",
          "To exercise your rights, contact us using the details above. You also have the right to lodge a complaint with a supervisory authority (in Italy, the Garante per la protezione dei dati personali – www.garanteprivacy.it).",
        ],
      },
      { h: "8. Whether providing data is mandatory", p: ["Fields marked as required in the form are necessary to answer your request; without them we cannot follow up on your enquiry."] },
      { h: "9. Security", p: ["We apply appropriate technical and organisational measures: encrypted connections (HTTPS), server-side validation, access keys stored only on the server, spam protection and access to data limited to authorised people."] },
      { h: "10. Changes", p: ["This policy may be updated. The date of the latest update is shown at the top of this page."] },
    ],
  };
}

export function getCookies(locale: Locale): LegalDoc {
  if (locale === "it") {
    return {
      metaTitle: "Informativa sui Cookie",
      metaDescription: `Informazioni sui cookie e sulle tecnologie simili utilizzate dal sito ${brand.name} e su come gestire il consenso.`,
      title: "Cookie Policy",
      updated: "23 novembre 2026",
      intro: "Questa pagina spiega quali cookie e tecnologie simili utilizza il sito, per quali finalità e come puoi gestire le tue preferenze.",
      sections: [
        { h: "1. Cosa sono i cookie", p: ["I cookie sono piccoli file di testo che i siti salvano sul dispositivo dell'utente. Tecnologie simili, come il local storage del browser, svolgono funzioni analoghe."] },
        {
          h: "2. Cookie tecnici e di preferenza (sempre attivi)",
          ul: [
            "nx_consent (local storage) — memorizza le tue scelte sui cookie per 12 mesi.",
            "NEXT_LOCALE (cookie) — ricorda la lingua scelta tramite il selettore lingua, per 12 mesi.",
            "lv_intro_played (session storage) — evita di ripetere l'animazione del logo nella stessa sessione; viene eliminato alla chiusura del browser.",
            "lv_form_sends (local storage) — limita il numero di invii dei moduli dallo stesso browser (protezione antispam), per 1 ora.",
          ],
          p: ["Questi strumenti sono necessari al funzionamento del sito o a fornire un servizio da te richiesto e non richiedono consenso."],
        },
        {
          h: "3. Cookie statistici (solo con consenso)",
          p: [
            "Se lo autorizzi, utilizziamo Google Analytics 4 (Google Ireland Ltd.) per raccogliere statistiche aggregate sull'utilizzo del sito. Utilizziamo Google Consent Mode v2: finché non presti il consenso i tag di Google non vengono caricati e nessun cookie statistico viene installato. I cookie di Google Analytics (es. _ga, _ga_*) hanno una durata massima di 24 mesi.",
            "Non utilizziamo cookie di profilazione pubblicitaria.",
          ],
        },
        { h: "4. Servizi di terze parti", p: ["Cliccando sui pulsanti WhatsApp verrai indirizzato a un servizio di Meta, che applica la propria informativa. I moduli inviati dal sito sono recapitati tramite un servizio di gestione moduli (Web3Forms o Formspree), che non installa cookie sul sito. Se è attiva la protezione antispam Cloudflare Turnstile sul modulo di contatto, Cloudflare può trattare dati tecnici necessari alla verifica."] },
        { h: "5. Come gestire le preferenze", p: ["Puoi modificare o revocare il consenso in qualsiasi momento tramite il link \"Preferenze cookie\" nel footer del sito. Puoi inoltre cancellare o bloccare i cookie dalle impostazioni del browser."] },
        { h: "6. Contatti", p: [`Per qualsiasi domanda: ${contactLine(true)}. Consulta anche la nostra Privacy Policy.`] },
      ],
    };
  }
  return {
    metaTitle: "Cookie Policy",
    metaDescription: `Information about the cookies and similar technologies used by the ${brand.name} website and how to manage consent.`,
    title: "Cookie Policy",
    updated: "23 November 2026",
    intro: "This page explains which cookies and similar technologies this website uses, why, and how you can manage your preferences.",
    sections: [
      { h: "1. What cookies are", p: ["Cookies are small text files that websites store on a user's device. Similar technologies, such as the browser's local storage, serve comparable purposes."] },
      {
        h: "2. Technical and preference cookies (always active)",
        ul: [
          "nx_consent (local storage) — stores your cookie choices for 12 months.",
          "NEXT_LOCALE (cookie) — remembers the language you selected with the language switcher, for 12 months.",
          "lv_intro_played (session storage) — avoids replaying the logo animation in the same session; deleted when the browser is closed.",
          "lv_form_sends (local storage) — limits how many forms can be sent from the same browser (spam protection), for 1 hour.",
        ],
        p: ["These are necessary for the website to work or to provide a service you requested, and do not require consent."],
      },
      {
        h: "3. Analytics cookies (only with consent)",
        p: [
          "If you allow it, we use Google Analytics 4 (Google Ireland Ltd.) to collect aggregated statistics about how the site is used. We implement Google Consent Mode v2: until you consent, Google tags are not loaded and no analytics cookies are set. Google Analytics cookies (e.g. _ga, _ga_*) last up to 24 months.",
          "We do not use advertising or profiling cookies.",
        ],
      },
      { h: "4. Third-party services", p: ["Clicking a WhatsApp button takes you to a service operated by Meta, which applies its own privacy policy. Forms sent from the website are delivered through a form-handling service (Web3Forms or Formspree), which sets no cookies on this website. If Cloudflare Turnstile spam protection is enabled on the contact form, Cloudflare may process technical data needed for the check."] },
      { h: "5. Managing your preferences", p: ["You can change or withdraw your consent at any time using the \"Cookie settings\" link in the website footer. You can also delete or block cookies in your browser settings."] },
      { h: "6. Contact", p: [`For any question: ${contactLine(false)}. See also our Privacy Policy.`] },
    ],
  };
}
