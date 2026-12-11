import type { Locale } from "@/lib/i18n";
import { Q_CHOICES, type ChoiceId, type ContactField, type QuestionId, type SectionId } from "@/lib/questionnaire";

type Question = { label: string; placeholder?: string };
type Choice<K extends ChoiceId> = { label: string; options: Record<(typeof Q_CHOICES)[K][number], string> };

export interface QuestionnaireDict {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  howTitle: string;
  how: string[];
  afterTitle: string;
  after: string[];
  contactTitle: string;
  contact: Record<ContactField, string>;
  sections: Record<SectionId, { title: string; note?: string }>;
  questions: Record<QuestionId, Question>;
  choices: { [K in ChoiceId]: Choice<K> };
  submit: string;
  success: string;
  successNext: string;
  required: string;
}

const en: QuestionnaireDict = {
  metaTitle: "New Website Questionnaire — Tell Me About Your Project",
  metaDescription:
    "Fill in the project questionnaire: your business, audience, content, style, features, budget and timeline. We read every answer and reply with a tailored proposal.",
  eyebrow: "Project questionnaire",
  h1: "Questionnaire for your new website.",
  lead: "Your answers let me design a website built around your business, not a template like everyone else's. It takes 15–20 minutes. Only name and email are required: leave blank anything you're unsure about and we'll discuss it together.",
  howTitle: "How to fill it in",
  how: [
    "Write your answers in the boxes and tick the options that apply.",
    "Short answers are fine: a few words are often enough.",
    "If a question doesn't apply to you, skip it.",
  ],
  afterTitle: "What happens next",
  after: [
    "We read your answers ourselves.",
    "We contact you to clear up any open points.",
    "You receive a written, tailored quote.",
  ],
  contactTitle: "Your details",
  contact: {
    name: "Name and surname",
    company: "Company name",
    sector: "Business sector",
    city: "City / area",
    phone: "Phone",
    email: "Email",
  },
  sections: {
    business: { title: "1. Your business and goals" },
    audience: { title: "2. Your audience" },
    content: { title: "3. Content and pages" },
    style: { title: "4. Style and visual identity" },
    features: { title: "5. Features" },
    technical: { title: "6. Technical details", note: "Don't write passwords or access codes here: we'll exchange them securely when needed." },
    legal: { title: "7. Legal", note: "If the website collects data through forms or uses tracking cookies, a privacy policy and a cookie policy are mandatory." },
    budget: { title: "8. Budget, timeline and support" },
  },
  questions: {
    activity: { label: "What does your business do?" },
    difference: { label: "What sets you apart from competitors?" },
    whyNow: { label: "Why do you want a website now?", placeholder: "New business, outdated website, few clients from the web…" },
    success: { label: "How will you know the website works?", placeholder: "More enquiries, more sales, more visibility…" },
    customer: { label: "Who is your typical customer?", placeholder: "Age, consumers or businesses, habits" },
    area: { label: "Do you work locally, nationwide or abroad?" },
    languages: { label: "Should the website be in other languages? Which ones?" },
    device: { label: "Do your customers look for you more on phone or computer?" },
    channels: { label: "How do new customers find you today?", placeholder: "Word of mouth, Google, social media…" },
    otherPages: { label: "Any other pages you'd like?" },
    logo: { label: "Do you already have a logo? In what format?" },
    texts: { label: "Do you have texts ready, or should I write them?" },
    photos: { label: "Do you have good photos and videos, or are new ones needed?" },
    catalogue: { label: "Is there a catalogue or price list to publish? Roughly how many products or services?" },
    updates: { label: "Who will update the content after delivery, and how often?" },
    brandColors: { label: "Do you have brand colours or fonts? Which ones?" },
    likedSites: { label: "2 or 3 websites you like (any sector), and what you like about them" },
    dislikedSite: { label: "A website you DON'T like, and why" },
    competitors: { label: "Who are your main competitors?", placeholder: "If they have a website, write the address" },
    ecommerce: { label: "If you want to sell online: how will you handle payments, shipping and returns?" },
    integrations: { label: "Should the website connect to other software?", placeholder: "Management software, CRM, invoicing, Google Business…" },
    special: { label: "Do you need a feature specific to your sector?", placeholder: "Configurator, quote calculation, search filters…" },
    domain: { label: "Do you already have a domain? Which one?", placeholder: "e.g. www.yourcompany.com" },
    hosting: { label: "Do you already have hosting? With which provider?" },
    emails: { label: "Do you have email addresses on your domain?" },
    credentials: { label: "Who holds the login details for domain and hosting?" },
    currentSite: { label: "Do you already have a website? Address and what you'd like to keep" },
    analytics: { label: "Do you need visitor statistics (e.g. Google Analytics)?" },
    ads: { label: "Do you plan to advertise online (Google, Facebook, Instagram)?" },
    policies: { label: "Do you already have a privacy policy and cookie policy, or should they be prepared?" },
    companyData: { label: "Which company details go on the website?", placeholder: "VAT number, legal name, registered office…" },
    budget: { label: "What budget do you have in mind, even roughly?" },
    deadline: { label: "When do you need the website? Is there a key date?", placeholder: "Opening, trade fair, event…" },
    decisionMaker: { label: "Who makes the final decisions and approves the drafts?" },
    notes: { label: "Anything else I should know?" },
  },
  choices: {
    mainAction: {
      label: "What should visitors do on the website? (tick one or more)",
      options: { call: "Call", whatsapp: "Message on WhatsApp", form: "Fill in a contact form", quote: "Request a quote", booking: "Book an appointment or service", buy: "Buy online", visit: "Visit the shop / office" },
    },
    pages: {
      label: "Which pages do you imagine?",
      options: { home: "Home", about: "About us", services: "Services", products: "Products / catalogue", gallery: "Photo gallery or past work", reviews: "Reviews / testimonials", blog: "Blog / news", faq: "FAQ", contacts: "Contacts and map" },
    },
    mood: {
      label: "What feeling should the website give? (up to three)",
      options: { elegant: "Elegant", modern: "Modern", dynamic: "Young and dynamic", reliable: "Reliable and professional", warm: "Warm and friendly", technical: "Technical", luxury: "Luxury", minimal: "Simple and essential" },
    },
    features: {
      label: "Which features do you need?",
      options: { contactForm: "Contact form", whatsapp: "WhatsApp button or chat", booking: "Online bookings", quote: "Quote request", ecommerce: "Online sales (e-commerce)", clientArea: "Private client area", newsletter: "Newsletter", social: "Social media links", googleReviews: "Google reviews on the site", map: "Map and directions" },
    },
    aftercare: {
      label: "After launch, you'd prefer:",
      options: { monthly: "Support and maintenance with a monthly fee", onDemand: "Work on request, when needed", selfManaged: "Managing the website myself" },
    },
  },
  submit: "Send the questionnaire",
  success: "Questionnaire received, thank you!",
  successNext: "I'll read your answers and contact you to arrange a call and prepare a tailored quote.",
  required: "required",
};

const it: QuestionnaireDict = {
  metaTitle: "Questionario per il Nuovo Sito Web — Raccontaci il Progetto",
  metaDescription:
    "Compila il questionario di progetto: attività, pubblico, contenuti, stile, funzionalità, budget e tempi. Leggiamo ogni risposta e ti proponiamo un preventivo su misura.",
  eyebrow: "Questionario di progetto",
  h1: "Questionario per il tuo nuovo sito web.",
  lead: "Le tue risposte mi servono per progettare un sito costruito sulla tua attività, non un modello uguale per tutti. Bastano 15-20 minuti. Sono obbligatori solo nome ed email: se una domanda non ti riguarda o non sai rispondere, lasciala vuota e ne parliamo insieme.",
  howTitle: "Come compilarlo",
  how: [
    "Scrivi le risposte nei riquadri e spunta le opzioni che ti interessano.",
    "Vanno bene risposte brevi: spesso bastano poche parole.",
    "Se una domanda non ti riguarda, saltala.",
  ],
  afterTitle: "Cosa succede dopo",
  after: [
    "Leggiamo personalmente le tue risposte.",
    "Ti contattiamo per chiarire eventuali punti aperti.",
    "Ricevi un preventivo scritto e su misura.",
  ],
  contactTitle: "I tuoi dati",
  contact: {
    name: "Nome e cognome",
    company: "Ragione sociale",
    sector: "Settore di attività",
    city: "Città / zona",
    phone: "Telefono",
    email: "Email",
  },
  sections: {
    business: { title: "1. La tua attività e gli obiettivi" },
    audience: { title: "2. Il tuo pubblico" },
    content: { title: "3. Contenuti e pagine" },
    style: { title: "4. Stile e identità visiva" },
    features: { title: "5. Funzionalità" },
    technical: { title: "6. Aspetti tecnici", note: "Non scrivere qui password o codici di accesso: li scambieremo in modo sicuro quando servirà." },
    legal: { title: "7. Aspetti legali", note: "Se il sito raccoglie dati con moduli di contatto o usa cookie di tracciamento, privacy policy e cookie policy sono obbligatorie." },
    budget: { title: "8. Budget, tempi e assistenza" },
  },
  questions: {
    activity: { label: "Di cosa si occupa la tua attività?" },
    difference: { label: "Cosa ti distingue dai concorrenti?" },
    whyNow: { label: "Perché vuoi un sito proprio adesso?", placeholder: "Nuova attività, sito vecchio, pochi clienti dal web…" },
    success: { label: "Come capirai che il sito funziona?", placeholder: "Più contatti, più vendite, più visibilità…" },
    customer: { label: "Chi è il tuo cliente tipo?", placeholder: "Età, privati o aziende, abitudini" },
    area: { label: "Lavori solo nella tua zona, in tutta Italia o anche all'estero?" },
    languages: { label: "Il sito deve essere in altre lingue oltre all'italiano? Quali?" },
    device: { label: "I tuoi clienti ti cercano più da telefono o da computer?" },
    channels: { label: "Come ti trovano oggi i nuovi clienti?", placeholder: "Passaparola, Google, social…" },
    otherPages: { label: "Altre pagine che vorresti?" },
    logo: { label: "Hai già un logo? In che formato?" },
    texts: { label: "Hai già testi pronti, o devo scriverli io?" },
    photos: { label: "Hai foto e video di qualità, o servono foto nuove?" },
    catalogue: { label: "Hai un catalogo o un listino da pubblicare? Quanti prodotti o servizi sono, circa?" },
    updates: { label: "Chi aggiornerà i contenuti dopo la consegna, e quanto spesso?" },
    brandColors: { label: "Hai colori o font aziendali già definiti? Quali?" },
    likedSites: { label: "2 o 3 siti che ti piacciono (anche di altri settori) e cosa ti piace" },
    dislikedSite: { label: "Un sito che NON ti piace, e perché" },
    competitors: { label: "Chi sono i tuoi concorrenti principali?", placeholder: "Se hanno un sito, scrivi l'indirizzo" },
    ecommerce: { label: "Se vuoi vendere online: come gestirai pagamenti, spedizioni e resi?" },
    integrations: { label: "Il sito deve collegarsi ad altri programmi?", placeholder: "Gestionale, CRM, fatturazione, Google Business…" },
    special: { label: "Ti serve una funzione particolare per il tuo settore?", placeholder: "Configuratore, calcolo preventivo, filtri di ricerca…" },
    domain: { label: "Hai già un dominio? Quale?", placeholder: "es. www.tuaazienda.it" },
    hosting: { label: "Hai già un hosting? Con quale fornitore?" },
    emails: { label: "Hai caselle email collegate al dominio?" },
    credentials: { label: "Chi ha le credenziali di accesso a dominio e hosting?" },
    currentSite: { label: "Hai già un sito? Indirizzo e cosa vorresti tenere" },
    analytics: { label: "Ti servono statistiche delle visite (es. Google Analytics)?" },
    ads: { label: "Prevedi di fare pubblicità online (Google, Facebook, Instagram)?" },
    policies: { label: "Hai già privacy policy e cookie policy, o vanno preparate?" },
    companyData: { label: "Quali dati aziendali vanno nel sito?", placeholder: "P.IVA, ragione sociale, sede legale, PEC" },
    budget: { label: "Che budget hai in mente, anche indicativo?" },
    deadline: { label: "Entro quando ti serve il sito? C'è una data importante?", placeholder: "Apertura, fiera, evento…" },
    decisionMaker: { label: "Chi prende le decisioni finali e approva le bozze?" },
    notes: { label: "C'è altro che dovrei sapere?" },
  },
  choices: {
    mainAction: {
      label: "Cosa deve fare chi visita il sito? (anche più di una)",
      options: { call: "Telefonare", whatsapp: "Scrivere su WhatsApp", form: "Compilare un modulo di contatto", quote: "Chiedere un preventivo", booking: "Prenotare un appuntamento o un servizio", buy: "Acquistare online", visit: "Venire in negozio / in sede" },
    },
    pages: {
      label: "Quali pagine ti immagini?",
      options: { home: "Home", about: "Chi siamo", services: "Servizi", products: "Prodotti / catalogo", gallery: "Galleria foto o lavori realizzati", reviews: "Recensioni / testimonianze", blog: "Blog / news", faq: "Domande frequenti", contacts: "Contatti e mappa" },
    },
    mood: {
      label: "Che sensazione deve dare il sito? (fino a tre)",
      options: { elegant: "Elegante", modern: "Moderno", dynamic: "Giovane e dinamico", reliable: "Affidabile e professionale", warm: "Caldo e familiare", technical: "Tecnico", luxury: "Lussuoso", minimal: "Semplice ed essenziale" },
    },
    features: {
      label: "Di quali funzioni avresti bisogno?",
      options: { contactForm: "Modulo di contatto", whatsapp: "Pulsante WhatsApp o chat", booking: "Prenotazioni online", quote: "Richiesta preventivo", ecommerce: "Vendita online (e-commerce)", clientArea: "Area riservata per i clienti", newsletter: "Newsletter", social: "Collegamento ai social", googleReviews: "Recensioni Google sul sito", map: "Mappa e indicazioni" },
    },
    aftercare: {
      label: "Dopo la pubblicazione preferisci:",
      options: { monthly: "Assistenza e manutenzione con canone mensile", onDemand: "Interventi a richiesta, quando servono", selfManaged: "Gestire il sito in autonomia" },
    },
  },
  submit: "Invia il questionario",
  success: "Questionario ricevuto, grazie!",
  successNext: "Leggerò le tue risposte e ti contatterò per fissare un incontro e preparare un preventivo su misura.",
  required: "obbligatorio",
};

export const questionnaire: Record<Locale, QuestionnaireDict> = { en, it };
