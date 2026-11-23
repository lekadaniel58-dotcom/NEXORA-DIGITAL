import type { Locale } from "@/lib/i18n";
import type { ServiceSlug } from "@/lib/routes";

/** Extra service-page content: problems solved, features, illustrated gallery and the CTA to use. */
export interface ServiceExtra {
  heroImage: string;
  heroAlt: string;
  problemsTitle: string;
  problems: { title: string; text: string }[];
  featuresTitle: string;
  features: string[];
  examplesTitle: string;
  examples: { title: string; text: string }[];
  galleryTitle: string;
  gallery: { src: string; title: string; alt: string; device?: "desktop" | "mobile" | "art" }[];
  cta: "letsBuild" | "automate" | "requestQuote" | "contactTeam";
}

const en: Record<ServiceSlug, ServiceExtra> = {
  "web-development": {
    heroImage: "/images/services/web-development",
    heroAlt: "3D render of floating glass browser windows and interface panels lit in blue and violet",
    problemsTitle: "Problems we solve",
    problems: [
      { title: "An outdated website that loses credibility", text: "Old design, slow pages and unclear messages make visitors doubt your company before they even contact you." },
      { title: "Traffic that doesn't turn into enquiries", text: "Visitors arrive but leave without acting because calls to action, structure and forms are not designed to convert." },
      { title: "Poor experience on smartphones", text: "Most visits come from mobile devices: layouts that break or load slowly cost you clients every day." },
      { title: "A site that is hard to update or extend", text: "Rigid templates and plugins make every change slow and risky, blocking new pages, languages and features." },
    ],
    featuresTitle: "Features included",
    features: [
      "Responsive design for every screen size",
      "Server-side rendering and static generation for speed",
      "Technical SEO, structured data and multilingual setup",
      "Accessible interfaces (WCAG) and semantic HTML",
      "Contact forms, WhatsApp and CRM integrations",
      "Content management for your team",
      "Analytics and consent management (GDPR)",
      "Security headers, HTTPS and protected APIs",
    ],
    examplesTitle: "Practical examples",
    examples: [
      { title: "Corporate website with quote requests", text: "A multilingual company website where each service page leads to a short quote form connected to the sales inbox or CRM." },
      { title: "E-commerce for a growing shop", text: "A fast online store with filters, product pages and checkout, connected to stock management and automated order emails." },
      { title: "Client portal web application", text: "A private area where clients download documents, follow the status of their orders and send requests without email back-and-forth." },
    ],
    galleryTitle: "What we design and build",
    gallery: [
      { src: "/images/web-development/corporate-desktop", title: "Corporate websites", alt: "Desktop view of a corporate website concept with a dark hero section and project gallery", device: "desktop" },
      { src: "/images/web-development/ecommerce-desktop", title: "E-commerce", alt: "Desktop view of an e-commerce store concept with product grid, filters and shopping cart", device: "desktop" },
      { src: "/images/web-development/landing-desktop", title: "Landing pages", alt: "Desktop view of a product landing page concept with headline, benefits and call to action", device: "desktop" },
      { src: "/images/web-development/dashboard-desktop", title: "Web applications & dashboards", alt: "Web application dashboard concept with KPI cards, revenue chart and recent activity", device: "desktop" },
      { src: "/images/web-development/uiux", title: "UI/UX design systems", alt: "UI kit concept showing buttons, colour palette, typography and interface components", device: "desktop" },
      { src: "/images/web-development/responsive", title: "Responsive design", alt: "The same website concept displayed on a laptop, a tablet and a smartphone", device: "art" },
    ],
    cta: "letsBuild",
  },
  "business-automation": {
    heroImage: "/images/services/automation",
    heroAlt: "3D render of glowing nodes connected by flowing light paths, representing automated workflows",
    problemsTitle: "Problems we solve",
    problems: [
      { title: "Hours lost on repetitive tasks", text: "Copying data, sending the same emails and updating spreadsheets by hand takes time away from valuable work." },
      { title: "Leads answered too late", text: "Enquiries wait in inboxes for hours or days, and potential clients choose faster competitors." },
      { title: "Tools that don't talk to each other", text: "CRM, e-commerce, accounting and email live in separate silos, creating duplicates and errors." },
      { title: "No visibility on processes", text: "Without a clear flow it is hard to know where requests are stuck and who is responsible." },
    ],
    featuresTitle: "Features included",
    features: [
      "Process mapping and automation roadmap",
      "Multi-step workflows with conditions and approvals",
      "CRM pipelines, lead routing and task creation",
      "Personalised email sequences and notifications",
      "Automatic quotes and document generation",
      "API, webhook and middleware integrations",
      "Error handling, logs and alerts",
      "Documentation and team training",
    ],
    examplesTitle: "Practical examples",
    examples: [
      { title: "From enquiry to CRM in seconds", text: "Website and email enquiries become CRM deals, assigned to the right person, with an immediate confirmation to the client." },
      { title: "Administrative tasks on autopilot", text: "Invoice reminders, document collection and weekly reports generated automatically from the tools you already use." },
      { title: "Synchronised platforms", text: "E-commerce, accounting and spreadsheets kept in sync, removing manual copy-and-paste and duplicate data." },
    ],
    galleryTitle: "Automation in practice",
    gallery: [
      { src: "/images/automation/workflow", title: "Automated workflows", alt: "Workflow builder concept showing connected steps from web form to CRM, quote and email", device: "desktop" },
      { src: "/images/automation/crm", title: "CRM & client management", alt: "CRM pipeline concept with deal stages, client cards and follow-up tasks", device: "desktop" },
      { src: "/images/automation/email", title: "Email automation", alt: "Email sequence concept with timed messages, open rates and automatic triggers", device: "desktop" },
      { src: "/images/automation/integrations", title: "Software & API integrations", alt: "Integrations concept showing connected business applications and synchronisation status", device: "desktop" },
    ],
    cta: "automate",
  },
  "artificial-intelligence": {
    heroImage: "/images/services/artificial-intelligence",
    heroAlt: "3D render of a luminous neural sphere made of connected nodes in blue and violet light",
    problemsTitle: "Problems we solve",
    problems: [
      { title: "Customers waiting for answers", text: "The same questions arrive every day, outside office hours and in different languages, and response times grow." },
      { title: "Knowledge scattered everywhere", text: "Procedures, documents and product information are hard to find for both customers and employees." },
      { title: "Unstructured data that nobody reads", text: "Emails, documents and requests contain valuable information that is processed slowly by hand." },
      { title: "AI projects without a clear return", text: "Generic tools are adopted without goals, guardrails or measurement, creating risks instead of value." },
    ],
    featuresTitle: "Features included",
    features: [
      "Chatbots grounded in your verified content (RAG)",
      "Multilingual conversations, 24/7",
      "Human hand-off to email, helpdesk or WhatsApp",
      "Secure server-side LLM integration",
      "Document analysis, classification and extraction",
      "Intelligent data analysis and insights",
      "Guardrails, privacy by design and GDPR awareness",
      "Quality evaluation and continuous improvement",
    ],
    examplesTitle: "Practical examples",
    examples: [
      { title: "Website assistant for pre-sales questions", text: "An assistant that answers questions about services and processes from your verified content and invites visitors to request a quote." },
      { title: "Internal knowledge assistant", text: "A private assistant that helps the team find procedures, manuals and answers in company documents." },
      { title: "Automatic email triage", text: "Incoming emails classified by topic and urgency, with key data extracted and a draft reply prepared for review." },
    ],
    galleryTitle: "AI solutions in practice",
    gallery: [
      { src: "/images/artificial-intelligence/chatbot", title: "AI chatbots & virtual assistants", alt: "AI customer support chatbot concept answering a question with cited knowledge-base sources", device: "desktop" },
      { src: "/images/artificial-intelligence/insights", title: "Intelligent data analysis", alt: "AI insights dashboard concept highlighting trends, anomalies and recommendations", device: "desktop" },
      { src: "/images/artificial-intelligence/neural", title: "Custom AI systems", alt: "3D render of a neural network structure with glowing connections", device: "art" },
      { src: "/images/artificial-intelligence/api", title: "LLM & API integration", alt: "3D render of modular blocks exchanging light signals, representing AI APIs connected to business software", device: "art" },
    ],
    cta: "requestQuote",
  },
  "digital-growth-seo": {
    heroImage: "/images/services/seo",
    heroAlt: "3D render of rising luminous bars and a growth curve, representing digital growth and search visibility",
    problemsTitle: "Problems we solve",
    problems: [
      { title: "Invisible on Google", text: "Potential clients search for your services but find competitors, because pages are not structured for search intent." },
      { title: "Slow pages and poor Core Web Vitals", text: "Heavy pages frustrate visitors, reduce conversions and weaken search performance." },
      { title: "International markets not reached", text: "Missing hreflang, translations and localised keywords prevent you from ranking in other countries." },
      { title: "Decisions without data", text: "Without reliable analytics it is impossible to know which pages and channels actually generate clients." },
    ],
    featuresTitle: "Features included",
    features: [
      "Technical SEO audit and fixes",
      "International SEO with hreflang and localisation",
      "Keyword research and content plan",
      "Core Web Vitals optimisation (LCP, INP, CLS)",
      "Structured data and rich results",
      "GA4, Tag Manager and Consent Mode v2 setup",
      "Conversion analysis of pages and forms",
      "Monthly reporting and roadmap",
    ],
    examplesTitle: "Practical examples",
    examples: [
      { title: "Technical SEO audit and fixes", text: "Crawling, indexing, structured data and Core Web Vitals analysed and corrected, with a prioritised action list." },
      { title: "International launch", text: "English and Italian versions with hreflang, localised keywords and translated metadata for each market." },
      { title: "Conversion improvements", text: "Analysis of pages and forms to reduce friction and increase enquiries from the traffic you already have." },
    ],
    galleryTitle: "Growth tools and analysis",
    gallery: [
      { src: "/images/seo/analytics", title: "Analytics dashboards", alt: "Analytics dashboard concept with organic traffic trend, conversions and traffic sources", device: "desktop" },
      { src: "/images/seo/rankings", title: "Search positioning", alt: "Keyword ranking report concept showing positions, search volume and trends", device: "desktop" },
      { src: "/images/seo/performance", title: "Web performance", alt: "Core Web Vitals report concept with LCP, INP and CLS scores in the good range", device: "desktop" },
      { src: "/images/seo/growth", title: "Digital growth", alt: "3D render of luminous growth bars and an ascending light curve", device: "art" },
    ],
    cta: "requestQuote",
  },
};

const it: Record<ServiceSlug, ServiceExtra> = {
  "web-development": {
    ...en["web-development"],
    heroAlt: "Render 3D di finestre del browser e pannelli di interfaccia in vetro illuminati di blu e viola",
    problemsTitle: "I problemi che risolviamo",
    problems: [
      { title: "Un sito datato che fa perdere credibilità", text: "Design vecchio, pagine lente e messaggi poco chiari fanno dubitare della tua azienda prima ancora del contatto." },
      { title: "Visite che non diventano richieste", text: "I visitatori arrivano ma se ne vanno senza agire, perché call to action, struttura e moduli non sono pensati per convertire." },
      { title: "Esperienza scadente da smartphone", text: "La maggior parte delle visite arriva da mobile: layout che si rompono o caricano lentamente fanno perdere clienti ogni giorno." },
      { title: "Un sito difficile da aggiornare", text: "Template rigidi e plugin rendono ogni modifica lenta e rischiosa, bloccando nuove pagine, lingue e funzionalità." },
    ],
    featuresTitle: "Funzionalità incluse",
    features: [
      "Responsive design per ogni dimensione di schermo",
      "Rendering lato server e generazione statica per la velocità",
      "SEO tecnica, dati strutturati e struttura multilingua",
      "Interfacce accessibili (WCAG) e HTML semantico",
      "Moduli di contatto, WhatsApp e integrazione CRM",
      "Gestione dei contenuti per il tuo team",
      "Analytics e gestione del consenso (GDPR)",
      "Header di sicurezza, HTTPS e API protette",
    ],
    examplesTitle: "Esempi pratici",
    examples: [
      { title: "Sito aziendale con richieste di preventivo", text: "Un sito multilingua in cui ogni pagina servizio porta a un breve modulo di preventivo collegato alla casella commerciale o al CRM." },
      { title: "E-commerce per un negozio in crescita", text: "Un negozio online veloce con filtri, schede prodotto e checkout, collegato alla gestione del magazzino e alle email automatiche sugli ordini." },
      { title: "Web application con area clienti", text: "Un'area riservata dove i clienti scaricano documenti, seguono lo stato degli ordini e inviano richieste senza scambi continui di email." },
    ],
    galleryTitle: "Cosa progettiamo e sviluppiamo",
    gallery: [
      { src: "/images/web-development/corporate-desktop", title: "Siti aziendali", alt: "Vista desktop di un concept di sito aziendale con hero scura e galleria progetti", device: "desktop" },
      { src: "/images/web-development/ecommerce-desktop", title: "E-commerce", alt: "Vista desktop di un concept di negozio online con griglia prodotti, filtri e carrello", device: "desktop" },
      { src: "/images/web-development/landing-desktop", title: "Landing page", alt: "Vista desktop di un concept di landing page con titolo, vantaggi e call to action", device: "desktop" },
      { src: "/images/web-development/dashboard-desktop", title: "Web application e dashboard", alt: "Concept di dashboard per web application con KPI, grafico dei ricavi e attività recenti", device: "desktop" },
      { src: "/images/web-development/uiux", title: "Design system UI/UX", alt: "Concept di UI kit con pulsanti, palette colori, tipografia e componenti di interfaccia", device: "desktop" },
      { src: "/images/web-development/responsive", title: "Responsive design", alt: "Lo stesso concept di sito mostrato su laptop, tablet e smartphone", device: "art" },
    ],
  },
  "business-automation": {
    ...en["business-automation"],
    heroAlt: "Render 3D di nodi luminosi collegati da percorsi di luce, simbolo di workflow automatizzati",
    problemsTitle: "I problemi che risolviamo",
    problems: [
      { title: "Ore perse in attività ripetitive", text: "Copiare dati, inviare sempre le stesse email e aggiornare fogli di calcolo a mano sottrae tempo al lavoro di valore." },
      { title: "Contatti gestiti troppo tardi", text: "Le richieste restano nelle caselle email per ore o giorni e i potenziali clienti scelgono concorrenti più rapidi." },
      { title: "Strumenti che non comunicano", text: "CRM, e-commerce, contabilità ed email vivono in silos separati, creando duplicati ed errori." },
      { title: "Nessuna visibilità sui processi", text: "Senza un flusso chiaro è difficile capire dove si bloccano le richieste e chi ne è responsabile." },
    ],
    featuresTitle: "Funzionalità incluse",
    features: [
      "Mappatura dei processi e roadmap di automazione",
      "Workflow multi-step con condizioni e approvazioni",
      "Pipeline CRM, smistamento dei lead e creazione attività",
      "Sequenze email personalizzate e notifiche",
      "Preventivi e documenti generati automaticamente",
      "Integrazioni tramite API, webhook e middleware",
      "Gestione degli errori, log e avvisi",
      "Documentazione e formazione del team",
    ],
    examplesTitle: "Esempi pratici",
    examples: [
      { title: "Dalla richiesta al CRM in pochi secondi", text: "Le richieste dal sito e via email diventano trattative nel CRM, assegnate alla persona giusta, con conferma immediata al cliente." },
      { title: "Attivit\u00e0 amministrative in automatico", text: "Solleciti di pagamento, raccolta documenti e report settimanali generati automaticamente dagli strumenti che gi\u00e0 usi." },
      { title: "Piattaforme sincronizzate", text: "E-commerce, contabilit\u00e0 e fogli di calcolo allineati, eliminando copia-incolla manuali e dati duplicati." },
    ],
    galleryTitle: "L'automazione in pratica",
    gallery: [
      { src: "/images/automation/workflow", title: "Workflow automatizzati", alt: "Concept di workflow builder con passaggi collegati dal modulo web al CRM, al preventivo e all'email", device: "desktop" },
      { src: "/images/automation/crm", title: "CRM e gestione clienti", alt: "Concept di pipeline CRM con fasi delle trattative, schede clienti e attività di follow-up", device: "desktop" },
      { src: "/images/automation/email", title: "Automazione email", alt: "Concept di sequenza email con messaggi programmati, tassi di apertura e trigger automatici", device: "desktop" },
      { src: "/images/automation/integrations", title: "Integrazioni software e API", alt: "Concept di integrazioni con applicazioni aziendali collegate e stato di sincronizzazione", device: "desktop" },
    ],
  },
  "artificial-intelligence": {
    ...en["artificial-intelligence"],
    heroAlt: "Render 3D di una sfera neurale luminosa composta da nodi collegati in luce blu e viola",
    problemsTitle: "I problemi che risolviamo",
    problems: [
      { title: "Clienti in attesa di risposte", text: "Le stesse domande arrivano ogni giorno, anche fuori orario e in lingue diverse, e i tempi di risposta si allungano." },
      { title: "Conoscenza dispersa", text: "Procedure, documenti e informazioni sui prodotti sono difficili da trovare sia per i clienti sia per i dipendenti." },
      { title: "Dati non strutturati che nessuno legge", text: "Email, documenti e richieste contengono informazioni preziose elaborate lentamente a mano." },
      { title: "Progetti AI senza un ritorno chiaro", text: "Strumenti generici adottati senza obiettivi, regole o misurazioni creano rischi invece di valore." },
    ],
    featuresTitle: "Funzionalità incluse",
    features: [
      "Chatbot basati sui tuoi contenuti verificati (RAG)",
      "Conversazioni multilingua, 24/7",
      "Passaggio a un operatore via email, helpdesk o WhatsApp",
      "Integrazione sicura degli LLM lato server",
      "Analisi, classificazione ed estrazione da documenti",
      "Analisi intelligente dei dati e insight",
      "Regole di sicurezza, privacy by design e attenzione al GDPR",
      "Valutazione della qualità e miglioramento continuo",
    ],
    examplesTitle: "Esempi pratici",
    examples: [
      { title: "Assistente sul sito per le domande pre-vendita", text: "Un assistente che risponde alle domande su servizi e processi partendo dai tuoi contenuti verificati e invita i visitatori a chiedere un preventivo." },
      { title: "Assistente interno per la conoscenza aziendale", text: "Un assistente riservato che aiuta il team a trovare procedure, manuali e risposte nei documenti aziendali." },
      { title: "Smistamento automatico delle email", text: "Email in arrivo classificate per argomento e urgenza, con estrazione dei dati principali e bozza di risposta da revisionare." },
    ],
    galleryTitle: "L'intelligenza artificiale in pratica",
    gallery: [
      { src: "/images/artificial-intelligence/chatbot", title: "Chatbot AI e assistenti virtuali", alt: "Concept di chatbot per l'assistenza clienti che risponde citando le fonti della knowledge base", device: "desktop" },
      { src: "/images/artificial-intelligence/insights", title: "Analisi intelligente dei dati", alt: "Concept di dashboard di insight AI che evidenzia tendenze, anomalie e raccomandazioni", device: "desktop" },
      { src: "/images/artificial-intelligence/neural", title: "Sistemi AI personalizzati", alt: "Render 3D di una struttura di rete neurale con connessioni luminose", device: "art" },
      { src: "/images/artificial-intelligence/api", title: "Integrazione LLM e API", alt: "Render 3D di blocchi modulari che si scambiano segnali luminosi, simbolo di API AI collegate ai software aziendali", device: "art" },
    ],
  },
  "digital-growth-seo": {
    ...en["digital-growth-seo"],
    heroAlt: "Render 3D di barre luminose in crescita e di una curva ascendente, simbolo di crescita digitale e visibilità",
    problemsTitle: "I problemi che risolviamo",
    problems: [
      { title: "Invisibili su Google", text: "I potenziali clienti cercano i tuoi servizi ma trovano i concorrenti, perché le pagine non rispondono all'intento di ricerca." },
      { title: "Pagine lente e Core Web Vitals scarsi", text: "Pagine pesanti frustrano i visitatori, riducono le conversioni e indeboliscono il posizionamento." },
      { title: "Mercati internazionali non raggiunti", text: "Senza hreflang, traduzioni e parole chiave localizzate non ti posizioni negli altri paesi." },
      { title: "Decisioni senza dati", text: "Senza analytics affidabili è impossibile sapere quali pagine e canali generano davvero clienti." },
    ],
    featuresTitle: "Funzionalità incluse",
    features: [
      "Audit SEO tecnico e interventi correttivi",
      "SEO internazionale con hreflang e localizzazione",
      "Ricerca delle parole chiave e piano dei contenuti",
      "Ottimizzazione dei Core Web Vitals (LCP, INP, CLS)",
      "Dati strutturati e risultati arricchiti",
      "Configurazione GA4, Tag Manager e Consent Mode v2",
      "Analisi delle conversioni di pagine e moduli",
      "Report mensili e roadmap",
    ],
    examplesTitle: "Esempi pratici",
    examples: [
      { title: "Audit SEO tecnico e correzioni", text: "Scansione, indicizzazione, dati strutturati e Core Web Vitals analizzati e corretti, con un elenco di interventi per priorit\u00e0." },
      { title: "Lancio internazionale", text: "Versioni in italiano e inglese con hreflang, parole chiave localizzate e metadati tradotti per ogni mercato." },
      { title: "Miglioramento delle conversioni", text: "Analisi di pagine e moduli per ridurre gli attriti e aumentare le richieste dal traffico che hai gi\u00e0." },
    ],
    galleryTitle: "Strumenti e analisi per la crescita",
    gallery: [
      { src: "/images/seo/analytics", title: "Dashboard analytics", alt: "Concept di dashboard analytics con andamento del traffico organico, conversioni e sorgenti", device: "desktop" },
      { src: "/images/seo/rankings", title: "Posizionamento sui motori di ricerca", alt: "Concept di report sul posizionamento delle parole chiave con posizioni, volumi e tendenze", device: "desktop" },
      { src: "/images/seo/performance", title: "Performance web", alt: "Concept di report Core Web Vitals con punteggi LCP, INP e CLS nella fascia buona", device: "desktop" },
      { src: "/images/seo/growth", title: "Crescita digitale", alt: "Render 3D di barre di crescita luminose e di una curva di luce ascendente", device: "art" },
    ],
  },
};

export const serviceExtras: Record<Locale, Record<ServiceSlug, ServiceExtra>> = { en, it };
