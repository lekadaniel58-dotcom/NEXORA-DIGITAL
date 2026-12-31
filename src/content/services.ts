import type { Locale } from "@/lib/i18n";
import type { ServiceSlug } from "@/lib/routes";
import { brand } from "@/config/brand";

export interface ServiceContent {
  slug: ServiceSlug;
  index: string;
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  intro: string[];
  offerings: { title: string; text: string }[];
  benefits: { title: string; text: string }[];
  process: { title: string; text: string }[];
  stack: string[];
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  ctaText: string;
  related: ServiceSlug[];
}

const en: Record<ServiceSlug, ServiceContent> = {
  "web-development": {
    slug: "web-development",
    index: "01",
    name: "Web Development",
    short:
      "Corporate websites, landing pages, e-commerce and web applications engineered for speed, search visibility and conversion.",
    metaTitle: "Web Development Agency & Custom Website Design",
    metaDescription:
      "Professional website development services: custom websites, landing pages, e-commerce and web applications built with modern technology, fast and SEO-ready.",
    h1: "Web development that turns visitors into clients",
    lead:
      "We design and build custom websites, e-commerce platforms and web applications that load fast, rank well and are built around one goal: growing your business.",
    intro: [
      "Your website is often the first conversation a potential client has with your company. It has a few seconds to communicate who you are, why you are credible and what the next step is. A template that looks like everyone else's rarely does that job well.",
      `At ${brand.name} every project starts from your business objectives, your audience and the actions you want visitors to take. We then design a clear user experience and develop it with a modern, maintainable technology stack, so the result is fast, secure, accessible and ready to grow with you.`,
    ],
    offerings: [
      { title: "Corporate websites", text: "Professional multi-page websites that present your company, services and values with clarity and credibility." },
      { title: "Landing pages", text: "Focused pages built for a single campaign or offer, with persuasive copy structure and measurable conversion goals." },
      { title: "E-commerce", text: "Online stores with intuitive catalogues, smooth checkout, secure payments and integrations with your logistics and tools." },
      { title: "Web applications (on request)", text: "Custom portals, dashboards, booking systems and internal tools that digitise the way your team and clients work." },
      { title: "Custom websites", text: "Bespoke design and development for brands that need something distinctive, with interactions and 3D experiences when they add value." },
      { title: "Website redesign", text: "Restyling of outdated websites: new design, better structure and performance, while protecting existing SEO rankings." },
      { title: "UI/UX design", text: "User research, information architecture, wireframes and interface design focused on usability and conversion." },
      { title: "Responsive design", text: "Layouts designed mobile-first that adapt perfectly to smartphones, tablets, laptops and large screens." },
      { title: "Performance optimisation", text: "Core Web Vitals improvements, image optimisation, caching and code refactoring to make slow sites fast." },
      { title: "Integrations & custom development", text: "Connections with CRMs, payment systems, booking tools and APIs, plus custom features built around your processes." },
    ],
    benefits: [
      { title: "Fast by design", text: "Modern frameworks, optimised assets and server-side rendering for excellent loading times on any device." },
      { title: "SEO-ready foundations", text: "Semantic HTML, structured data, clean URLs and technical SEO built in from the first line of code." },
      { title: "Built to convert", text: "Clear messaging, strategic calls to action and frictionless forms that turn interest into enquiries." },
      { title: "Scalable & maintainable", text: "Modular components and clean architecture, so adding pages, languages or features stays simple." },
    ],
    process: [
      { title: "Discovery", text: "We analyse goals, audience, competitors and requirements and define the scope together." },
      { title: "UX & design", text: "Site architecture, wireframes and a visual design aligned with your brand." },
      { title: "Development", text: "Responsive, accessible development with regular previews so you always see progress." },
      { title: "Testing & launch", text: "Cross-device testing, performance and SEO checks, then a careful go-live." },
      { title: "Growth", text: "Monitoring, improvements and new features as your business evolves." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js", "Headless CMS", "Shopify", "WooCommerce", "Node.js", "Vercel"],
    faqs: [
      { q: "How long does it take to build a website?", a: "It depends on scope. A focused landing page can be completed in a few weeks, while a multi-page corporate website, an e-commerce store or a web application requires more time. After the discovery call we give you a clear timeline in writing." },
      { q: "How much does a professional website cost?", a: "With the online calculator you get an estimated price in a few clicks, in line with market rates. It is only an estimate: the final price is set directly with us, once we have understood in detail how your site needs to be — pages, features, integrations and content." },
      { q: "Will I be able to update the content myself?", a: "Yes. When content needs to change frequently we integrate an easy-to-use content management system, so your team can edit texts, images and articles without writing code." },
      { q: "Is the website optimised for mobile and search engines?", a: "Always. Every website is responsive and built following technical SEO best practices: semantic structure, metadata, structured data, sitemaps and fast loading times." },
      { q: "Do you work with clients outside Italy?", a: `Yes, we can work remotely, in English and Italian, and build multilingual websites for international markets.` },
    ],
    ctaTitle: "Ready for a website that works as hard as you do?",
    ctaText: "Tell us about your project and get a tailored proposal.",
    related: ["digital-growth-seo", "artificial-intelligence"],
  },
  "business-automation": {
    slug: "business-automation",
    index: "02",
    name: "Business Automation",
    short:
      "Custom workflows, software integrations and CRM automation that remove repetitive work and connect your tools.",
    metaTitle: "Business Process Automation Solutions",
    metaDescription:
      "Business automation solutions: custom workflows, CRM and email automation, API integrations and automated quotes that save time.",
    h1: "Business automation that gives your team time back",
    lead:
      "We map your processes, remove repetitive manual tasks and connect the software you already use, so information flows automatically and your team can focus on work that matters.",
    intro: [
      "In many companies a surprising amount of time goes into copying data between tools, sending the same emails, chasing approvals and preparing documents by hand. These tasks are slow, error-prone and rarely the best use of skilled people.",
      "Business process automation replaces those manual steps with reliable, monitored workflows. We start by understanding how work actually happens today, identify where automation creates the most value, and then design solutions that fit your tools and your team rather than forcing you to change everything.",
    ],
    offerings: [
      { title: "Process automation", text: "Analysis and automation of repetitive business processes, from data entry to approvals and reporting." },
      { title: "Custom workflows", text: "Multi-step workflows with conditions, notifications and human approval steps where they are needed." },
      { title: "Software integrations", text: "Connections between CRM, ERP, e-commerce, accounting, spreadsheets and communication tools." },
      { title: "CRM automation", text: "Automatic lead capture, assignment, follow-ups, pipeline updates and task creation in your CRM." },
      { title: "Email automation", text: "Triggered and personalised email sequences for onboarding, nurturing, reminders and notifications." },
      { title: "Automated client management", text: "Client onboarding, document collection, scheduling and status updates without manual chasing." },
      { title: "Quote automation", text: "Generate accurate quotes and proposals automatically from forms, price lists and business rules." },
      { title: "API integration", text: "Custom integrations with REST and GraphQL APIs, webhooks and middleware built for reliability." },
      { title: "Administrative task automation", text: "Invoices, reminders, document collection and reports handled by workflows instead of manual work." },
      { title: "Fewer manual operations", text: "We identify repetitive steps across your processes and remove them, reducing errors and response times." },
    ],
    benefits: [
      { title: "Less manual work", text: "Repetitive tasks run on their own, freeing hours every week for higher-value activities." },
      { title: "Fewer errors", text: "Data moves between systems consistently, without copy-and-paste mistakes." },
      { title: "Faster response", text: "Leads and clients receive immediate, consistent answers and follow-ups." },
      { title: "Full visibility", text: "Every automation is documented and monitored, with alerts if something needs attention." },
    ],
    process: [
      { title: "Process mapping", text: "We document current workflows, tools and pain points with your team." },
      { title: "Opportunity analysis", text: "We prioritise automations by impact and effort and define success criteria." },
      { title: "Solution design", text: "We design the workflows, data flows and integrations, including error handling." },
      { title: "Implementation", text: "We build, test with real scenarios and deploy step by step." },
      { title: "Monitoring", text: "We monitor, document and refine the automations over time." },
    ],
    stack: ["Make", "Zapier", "n8n", "REST APIs", "Webhooks", "HubSpot", "Pipedrive", "Google Workspace", "Microsoft 365", "Airtable", "Node.js", "PostgreSQL"],
    faqs: [
      { q: "Which processes can be automated?", a: "Any process that is repetitive and rule-based is a good candidate: lead management, data entry, quotes, invoicing workflows, email follow-ups, reporting, onboarding and synchronisation between tools. In the first call we help you identify the most valuable ones." },
      { q: "Do I need to change the software I use?", a: "Usually not. We prefer to integrate the tools you already use through their APIs or automation platforms. If a tool is a real bottleneck we will tell you and suggest alternatives." },
      { q: "What happens if an automation fails?", a: "We design automations with error handling, logging and notifications, so problems are detected and can be fixed quickly instead of going unnoticed." },
      { q: "Is my data secure?", a: "We apply the principle of least privilege, use secure authentication for every integration and avoid storing data that is not needed. Credentials are never exposed in client-side code." },
    ],
    ctaTitle: "Let's find the hours your team is losing every week.",
    ctaText: "Describe your current process: we'll show you what can be automated.",
    related: ["artificial-intelligence", "web-development"],
  },
  "artificial-intelligence": {
    slug: "artificial-intelligence",
    index: "03",
    name: "Artificial Intelligence",
    short:
      "AI chatbots, virtual assistants and custom AI systems that integrate large language models into your business.",
    metaTitle: "AI Automation Agency & AI Chatbot Development",
    metaDescription:
      "AI solutions for businesses: AI chatbot development, virtual assistants, LLM integration, intelligent automation and AI customer support.",
    h1: "Artificial intelligence, applied to real business problems",
    lead:
      "We design and integrate AI chatbots, virtual assistants and intelligent automations built on modern language models, connected to your data and governed by clear rules.",
    intro: [
      "Artificial intelligence has moved from experiment to practical tool. Language models can answer customer questions, summarise documents, classify requests, extract data and assist your team, when they are implemented with care.",
      "Our approach is pragmatic: we start from a concrete use case and a measurable goal, choose the most appropriate models, connect them to your knowledge and systems, and add guardrails, human oversight and monitoring. The result is AI that helps your business instead of creating new risks.",
    ],
    offerings: [
      { title: "AI chatbots", text: "Conversational assistants for your website and messaging channels, trained on your content and connected to your systems." },
      { title: "Virtual assistants", text: "Internal assistants that help your team find information, draft documents and complete tasks faster." },
      { title: "AI integration", text: "Integration of AI capabilities into existing software, websites, CRMs and workflows through secure APIs." },
      { title: "Intelligent automation", text: "Automations that understand unstructured inputs: emails, documents, forms and requests." },
      { title: "Custom AI systems", text: "Tailored solutions such as document analysis, classification, data extraction and knowledge search (RAG)." },
      { title: "LLM integration", text: "Selection, prompt design, evaluation and integration of large language models with cost and quality control." },
      { title: "AI customer support", text: "First-level support that answers common questions 24/7 and hands complex cases to your team." },
      { title: "Intelligent data analysis", text: "AI that analyses business data, documents and feedback to surface trends, anomalies and actionable insights." },
    ],
    benefits: [
      { title: "Always available", text: "AI assistants respond instantly at any hour and in multiple languages." },
      { title: "Grounded in your data", text: "Answers are based on your verified content, reducing generic or invented responses." },
      { title: "Human in the loop", text: "Clear escalation paths and review steps keep people in control of important decisions." },
      { title: "Privacy-aware", text: "We design data flows that minimise personal data and respect GDPR requirements." },
    ],
    process: [
      { title: "Use-case definition", text: "We identify where AI creates value and define measurable goals." },
      { title: "Data & knowledge", text: "We organise the content and data sources the AI will rely on." },
      { title: "Prototype", text: "We build a working prototype and test it with real questions and scenarios." },
      { title: "Integration", text: "We connect the solution to your website, tools and processes with guardrails." },
      { title: "Evaluation", text: "We monitor quality, costs and feedback and improve continuously." },
    ],
    stack: ["Claude", "OpenAI", "Open-source LLMs", "RAG", "Vector databases", "LangChain", "Node.js", "Python", "Next.js", "WhatsApp Business API"],
    faqs: [
      { q: "Can an AI chatbot answer questions about my specific business?", a: "Yes. Using retrieval techniques (RAG), the chatbot searches your verified content, such as documentation, FAQs and product information, before answering, so responses are specific to your company." },
      { q: "What if the AI doesn't know the answer?", a: "We configure the assistant to admit uncertainty and hand the conversation to a human, by email, WhatsApp or your helpdesk, instead of guessing." },
      { q: "Is AI compliant with GDPR?", a: "AI can be used in a GDPR-compliant way with the right design: data minimisation, appropriate providers and data processing agreements, transparency towards users and retention rules. We help you design solutions with these principles in mind." },
      { q: "Which AI models do you use?", a: "We are model-agnostic. We select the model, commercial or open-source, that offers the best balance between quality, speed, cost and data requirements for your use case." },
      { q: "How do we measure whether the AI works?", a: "Before launch we define metrics such as answer accuracy, resolution rate and time saved, and we evaluate the solution against real scenarios." },
    ],
    ctaTitle: "Turn AI from buzzword into competitive advantage.",
    ctaText: "Share your idea or challenge: we'll assess what AI can realistically do for you.",
    related: ["business-automation", "web-development"],
  },
  "digital-growth-seo": {
    slug: "digital-growth-seo",
    index: "04",
    name: "Digital Growth & SEO",
    short:
      "Technical SEO, performance and conversion optimisation that make your website visible, fast and effective.",
    metaTitle: "Technical SEO Services & Conversion Optimisation",
    metaDescription:
      "SEO services and digital growth: technical SEO, website performance optimisation, conversion rate optimisation, digital strategy and website audits.",
    h1: "Digital growth built on visibility, speed and conversion",
    lead:
      "We improve how your website is found, how fast it performs and how effectively it converts visitors, with technical expertise and decisions based on data.",
    intro: [
      "A beautiful website without visitors, or with visitors who leave, does not grow a business. Sustainable digital growth comes from three things working together: being found by the right people, offering a fast and smooth experience, and guiding visitors clearly towards action.",
      "We combine technical SEO, performance engineering and conversion optimisation in a single, structured approach. We audit what you have, prioritise the improvements with the highest impact and implement them, measuring the results along the way.",
    ],
    offerings: [
      { title: "Technical SEO", text: "Crawling, indexing, site architecture, canonical tags, sitemaps and structured data done right." },
      { title: "International SEO", text: "Multilingual and multi-country structures with hreflang, localised keywords and translated metadata." },
      { title: "Google optimisation", text: "On-page optimisation, Search Console monitoring and rich results to improve visibility on Google." },
      { title: "Digital strategy", text: "A clear roadmap connecting your business goals with channels, content and measurable KPIs." },
      { title: "Performance optimisation", text: "Core Web Vitals (LCP, INP, CLS), image and code optimisation for faster loading." },
      { title: "Conversion optimisation", text: "Analysis of user journeys, calls to action and forms to increase enquiries and sales." },
      { title: "Analytics", text: "GA4, Tag Manager and Consent Mode v2 configured to measure what matters, in a privacy-compliant way." },
      { title: "Digital marketing", text: "Content, campaigns and landing pages aligned with SEO to attract and convert qualified visitors." },
      { title: "On-page SEO", text: "Titles, descriptions, headings, internal links and structured data optimised page by page." },
      { title: "Content optimisation", text: "Existing and new content improved for search intent, clarity and conversion, without keyword stuffing." },
    ],
    benefits: [
      { title: "Sustainable traffic", text: "Organic visibility that keeps working over time, without paying for every click." },
      { title: "Better user experience", text: "Faster, clearer pages that visitors and search engines both prefer." },
      { title: "More from the same traffic", text: "Conversion improvements increase results from the visitors you already have." },
      { title: "Decisions based on data", text: "Analytics and Search Console data guide every recommendation." },
    ],
    process: [
      { title: "Audit", text: "Technical, content and performance analysis of your website and competitors." },
      { title: "Strategy", text: "Keyword map, priorities and a roadmap with clear goals." },
      { title: "Implementation", text: "Technical fixes, content optimisation and conversion improvements." },
      { title: "Measurement", text: "Tracking rankings, traffic, Core Web Vitals and conversions." },
      { title: "Iteration", text: "Continuous improvement based on what the data shows." },
    ],
    stack: ["Google Search Console", "Google Analytics 4", "Google Tag Manager", "Lighthouse", "PageSpeed Insights", "Schema.org", "Screaming Frog", "Ahrefs", "Semrush", "Hotjar"],
    faqs: [
      { q: "How long does SEO take to show results?", a: "SEO is a medium-term investment. Technical fixes can have an effect within weeks, while competitive rankings usually require months of consistent work. Anyone promising guaranteed first positions in days should be treated with caution." },
      { q: "Can you guarantee first place on Google?", a: "No one can honestly guarantee rankings, because search engines decide them. What we guarantee is a professional, transparent methodology based on best practices and regular reporting." },
      { q: "Do you optimise websites you didn't build?", a: "Yes. We audit and improve existing websites built on most platforms, including WordPress, Shopify and custom solutions." },
      { q: "What are Core Web Vitals?", a: "They are Google metrics that measure real user experience: loading speed (LCP), responsiveness (INP) and visual stability (CLS). Good scores improve user experience and support SEO." },
    ],
    ctaTitle: "Ready to be found by the clients who are searching for you?",
    ctaText: "Request an analysis of your website and a growth plan.",
    related: ["web-development", "business-automation"],
  },
};

const it: Record<ServiceSlug, ServiceContent> = {
  "web-development": {
    slug: "web-development",
    index: "01",
    name: "Sviluppo Web",
    short:
      "Siti aziendali, landing page, e-commerce e web application progettati per velocità, visibilità sui motori di ricerca e conversioni.",
    metaTitle: "Realizzazione Siti Web Professionali su Misura",
    metaDescription:
      "Realizzazione di siti web professionali: siti aziendali su misura, landing page, e-commerce e web app veloci e ottimizzati per SEO e conversioni.",
    h1: "Siti web che trasformano i visitatori in clienti",
    lead:
      "Progettiamo e sviluppiamo siti web su misura, piattaforme e-commerce e web application veloci, ben posizionati e costruiti attorno a un unico obiettivo: far crescere il tuo business.",
    intro: [
      "Il sito web è spesso il primo contatto tra un potenziale cliente e la tua azienda. Ha pochi secondi per comunicare chi sei, perché sei affidabile e qual è il passo successivo. Un template uguale a mille altri raramente ci riesce.",
      `In ${brand.name} ogni progetto parte dagli obiettivi di business, dal pubblico e dalle azioni che vuoi far compiere ai visitatori. Progettiamo un'esperienza utente chiara e la sviluppiamo con tecnologie moderne e manutenibili: il risultato è un sito veloce, sicuro, accessibile e pronto a crescere con te.`,
    ],
    offerings: [
      { title: "Siti web aziendali", text: "Siti professionali multipagina che presentano azienda, servizi e valori con chiarezza e autorevolezza." },
      { title: "Landing page", text: "Pagine dedicate a una campagna o a un'offerta, con una struttura persuasiva e obiettivi di conversione misurabili." },
      { title: "E-commerce", text: "Negozi online con catalogo intuitivo, checkout fluido, pagamenti sicuri e integrazioni con logistica e gestionali." },
      { title: "Applicazioni web (su richiesta)", text: "Portali, dashboard, sistemi di prenotazione e strumenti interni che digitalizzano il lavoro del team e dei clienti." },
      { title: "Siti web personalizzati", text: "Design e sviluppo su misura per brand che vogliono distinguersi, con interazioni ed esperienze 3D quando portano valore." },
      { title: "Restyling", text: "Rinnovamento di siti datati: nuovo design, struttura e prestazioni migliori, tutelando il posizionamento SEO esistente." },
      { title: "UI/UX Design", text: "Ricerca sugli utenti, architettura delle informazioni, wireframe e interfacce orientate a usabilità e conversione." },
      { title: "Responsive design", text: "Layout progettati mobile-first che si adattano perfettamente a smartphone, tablet, laptop e grandi schermi." },
      { title: "Ottimizzazione delle prestazioni", text: "Miglioramento dei Core Web Vitals, ottimizzazione immagini, caching e refactoring per rendere veloci i siti lenti." },
      { title: "Integrazioni e sviluppo personalizzato", text: "Collegamenti con CRM, sistemi di pagamento, prenotazioni e API, oltre a funzionalità su misura costruite sui tuoi processi." },
    ],
    benefits: [
      { title: "Veloci per progetto", text: "Framework moderni, risorse ottimizzate e rendering lato server per tempi di caricamento eccellenti su ogni dispositivo." },
      { title: "Basi SEO solide", text: "HTML semantico, dati strutturati, URL puliti e SEO tecnica integrata fin dalla prima riga di codice." },
      { title: "Pensati per convertire", text: "Messaggi chiari, call to action strategiche e moduli semplici che trasformano l'interesse in richieste." },
      { title: "Scalabili e manutenibili", text: "Componenti modulari e un'architettura pulita: aggiungere pagine, lingue o funzionalità resta semplice." },
    ],
    process: [
      { title: "Analisi", text: "Studiamo obiettivi, pubblico, concorrenti e requisiti e definiamo insieme il perimetro del progetto." },
      { title: "UX e design", text: "Architettura del sito, wireframe e design visivo coerente con il tuo brand." },
      { title: "Sviluppo", text: "Sviluppo responsive e accessibile, con anteprime regolari per seguire i progressi." },
      { title: "Test e lancio", text: "Test su tutti i dispositivi, controlli di performance e SEO, poi una messa online accurata." },
      { title: "Crescita", text: "Monitoraggio, miglioramenti e nuove funzionalità man mano che il business evolve." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js", "Headless CMS", "Shopify", "WooCommerce", "Node.js", "Vercel"],
    faqs: [
      { q: "Quanto tempo serve per realizzare un sito web?", a: "Dipende dal progetto. Una landing page può essere completata in poche settimane, mentre un sito aziendale multipagina, un e-commerce o una web application richiedono più tempo. Dopo la call iniziale ti forniamo una tempistica chiara e scritta." },
      { q: "Quanto costa un sito web professionale?", a: "Con il calcolatore online ottieni in pochi clic un prezzo stimato, in linea con il mercato. È solo una stima: il prezzo definitivo si fissa direttamente con noi, dopo che abbiamo capito del tutto come dev'essere il tuo sito nel dettaglio (pagine, funzionalità, integrazioni e contenuti)." },
      { q: "Potrò aggiornare i contenuti in autonomia?", a: "Sì. Quando i contenuti cambiano spesso integriamo un sistema di gestione dei contenuti semplice da usare, così il tuo team può modificare testi, immagini e articoli senza scrivere codice." },
      { q: "Il sito sarà ottimizzato per smartphone e motori di ricerca?", a: "Sempre. Ogni sito è responsive e realizzato secondo le best practice di SEO tecnica: struttura semantica, metadati, dati strutturati, sitemap e caricamento veloce." },
      { q: "Lavorate anche con clienti all'estero?", a: `Sì, possiamo lavorare da remoto, in italiano e in inglese, e realizzare siti multilingua per i mercati internazionali.` },
    ],
    ctaTitle: "Pronto per un sito che lavora quanto te?",
    ctaText: "Raccontaci il tuo progetto e ricevi una proposta su misura.",
    related: ["digital-growth-seo", "artificial-intelligence"],
  },
  "business-automation": {
    slug: "business-automation",
    index: "02",
    name: "Automazione Aziendale",
    short:
      "Workflow personalizzati, integrazioni tra software e automazione del CRM per eliminare il lavoro ripetitivo e collegare i tuoi strumenti.",
    metaTitle: "Automazione dei Processi Aziendali e Workflow",
    metaDescription:
      "Automazione aziendale: workflow personalizzati, automazione CRM ed email, integrazioni API e preventivi automatici per risparmiare tempo.",
    h1: "Automazione aziendale che restituisce tempo al tuo team",
    lead:
      "Mappiamo i tuoi processi, eliminiamo le attività manuali ripetitive e colleghiamo i software che già utilizzi, così le informazioni scorrono in automatico e il team si concentra su ciò che conta.",
    intro: [
      "In molte aziende una quantità sorprendente di tempo se ne va nel copiare dati da uno strumento all'altro, inviare sempre le stesse email, sollecitare approvazioni e preparare documenti a mano. Sono attività lente, soggette a errori e raramente il miglior uso di persone qualificate.",
      "L'automazione dei processi aziendali sostituisce questi passaggi manuali con flussi affidabili e monitorati. Partiamo da come il lavoro avviene oggi, individuiamo dove l'automazione crea più valore e progettiamo soluzioni che si adattano ai tuoi strumenti e al tuo team, senza costringerti a cambiare tutto.",
    ],
    offerings: [
      { title: "Automazione dei processi", text: "Analisi e automazione dei processi ripetitivi, dall'inserimento dati alle approvazioni e alla reportistica." },
      { title: "Workflow personalizzati", text: "Flussi multi-step con condizioni, notifiche e passaggi di approvazione umana dove servono." },
      { title: "Integrazioni tra software", text: "Collegamenti tra CRM, ERP, e-commerce, contabilità, fogli di calcolo e strumenti di comunicazione." },
      { title: "CRM automation", text: "Acquisizione automatica dei lead, assegnazione, follow-up, aggiornamento della pipeline e creazione di attività." },
      { title: "Automazione email", text: "Sequenze email personalizzate e attivate da eventi per onboarding, nurturing, promemoria e notifiche." },
      { title: "Gestione automatizzata dei clienti", text: "Onboarding, raccolta documenti, appuntamenti e aggiornamenti di stato senza solleciti manuali." },
      { title: "Automazione dei preventivi", text: "Preventivi e proposte generati automaticamente da moduli, listini e regole di business." },
      { title: "Integrazione API", text: "Integrazioni personalizzate con API REST e GraphQL, webhook e middleware progettati per l'affidabilità." },
      { title: "Automazione delle attività amministrative", text: "Fatture, solleciti, raccolta documenti e report gestiti da workflow invece che manualmente." },
      { title: "Riduzione delle operazioni manuali", text: "Individuiamo i passaggi ripetitivi nei tuoi processi e li eliminiamo, riducendo errori e tempi di risposta." },
    ],
    benefits: [
      { title: "Meno lavoro manuale", text: "Le attività ripetitive si svolgono da sole, liberando ore ogni settimana per attività a maggior valore." },
      { title: "Meno errori", text: "I dati passano tra i sistemi in modo coerente, senza errori di copia e incolla." },
      { title: "Risposte più rapide", text: "Lead e clienti ricevono risposte e follow-up immediati e uniformi." },
      { title: "Controllo totale", text: "Ogni automazione è documentata e monitorata, con avvisi quando qualcosa richiede attenzione." },
    ],
    process: [
      { title: "Mappatura", text: "Documentiamo con il tuo team flussi di lavoro, strumenti e criticità attuali." },
      { title: "Analisi delle opportunità", text: "Diamo priorità alle automazioni in base a impatto e impegno e definiamo i criteri di successo." },
      { title: "Progettazione", text: "Progettiamo workflow, flussi di dati e integrazioni, inclusa la gestione degli errori." },
      { title: "Implementazione", text: "Sviluppiamo, testiamo con scenari reali e rilasciamo per gradi." },
      { title: "Monitoraggio", text: "Monitoriamo, documentiamo e perfezioniamo le automazioni nel tempo." },
    ],
    stack: ["Make", "Zapier", "n8n", "API REST", "Webhook", "HubSpot", "Pipedrive", "Google Workspace", "Microsoft 365", "Airtable", "Node.js", "PostgreSQL"],
    faqs: [
      { q: "Quali processi si possono automatizzare?", a: "Ogni processo ripetitivo e basato su regole è un buon candidato: gestione dei lead, inserimento dati, preventivi, flussi di fatturazione, follow-up via email, reportistica, onboarding e sincronizzazione tra strumenti. Nella prima call ti aiutiamo a individuare i più utili." },
      { q: "Devo cambiare i software che uso?", a: "Di solito no. Preferiamo integrare gli strumenti che già usi tramite le loro API o piattaforme di automazione. Se uno strumento è davvero un collo di bottiglia te lo diremo e proporremo alternative." },
      { q: "Cosa succede se un'automazione si blocca?", a: "Progettiamo le automazioni con gestione degli errori, log e notifiche, così i problemi vengono rilevati e risolti rapidamente invece di passare inosservati." },
      { q: "I miei dati sono al sicuro?", a: "Applichiamo il principio del privilegio minimo, usiamo autenticazione sicura per ogni integrazione ed evitiamo di conservare dati non necessari. Le credenziali non vengono mai esposte nel codice lato client." },
    ],
    ctaTitle: "Troviamo le ore che il tuo team perde ogni settimana.",
    ctaText: "Descrivici il tuo processo attuale: ti mostreremo cosa si può automatizzare.",
    related: ["artificial-intelligence", "web-development"],
  },
  "artificial-intelligence": {
    slug: "artificial-intelligence",
    index: "03",
    name: "Intelligenza Artificiale",
    short:
      "Chatbot AI, assistenti virtuali e sistemi di intelligenza artificiale su misura che integrano i modelli linguistici nel tuo business.",
    metaTitle: "Intelligenza Artificiale per Aziende e Chatbot AI",
    metaDescription:
      "Intelligenza artificiale per aziende: sviluppo di chatbot AI, assistenti virtuali, integrazione di modelli linguistici e customer support AI.",
    h1: "Intelligenza artificiale applicata ai problemi reali del business",
    lead:
      "Progettiamo e integriamo chatbot AI, assistenti virtuali e automazioni intelligenti basati su modelli linguistici moderni, collegati ai tuoi dati e governati da regole chiare.",
    intro: [
      "L'intelligenza artificiale è passata dalla sperimentazione a strumento concreto. I modelli linguistici possono rispondere alle domande dei clienti, riassumere documenti, classificare richieste, estrarre dati e supportare il tuo team, se implementati con cura.",
      "Il nostro approccio è pragmatico: partiamo da un caso d'uso concreto e da un obiettivo misurabile, scegliamo i modelli più adatti, li colleghiamo alle tue conoscenze e ai tuoi sistemi e aggiungiamo regole, supervisione umana e monitoraggio. Il risultato è un'AI che aiuta il business invece di creare nuovi rischi.",
    ],
    offerings: [
      { title: "Chatbot AI", text: "Assistenti conversazionali per sito web e canali di messaggistica, addestrati sui tuoi contenuti e collegati ai tuoi sistemi." },
      { title: "Assistenti virtuali", text: "Assistenti interni che aiutano il team a trovare informazioni, redigere documenti e completare attività più velocemente." },
      { title: "AI integration", text: "Integrazione di funzionalità AI in software, siti web, CRM e workflow esistenti tramite API sicure." },
      { title: "Automazione intelligente", text: "Automazioni capaci di comprendere input non strutturati: email, documenti, moduli e richieste." },
      { title: "Sistemi AI personalizzati", text: "Soluzioni su misura come analisi documentale, classificazione, estrazione dati e ricerca nella knowledge base (RAG)." },
      { title: "Integrazione di modelli linguistici", text: "Selezione, progettazione dei prompt, valutazione e integrazione degli LLM con controllo di costi e qualità." },
      { title: "AI customer support", text: "Supporto di primo livello che risponde alle domande frequenti 24/7 e passa i casi complessi al tuo team." },
      { title: "Analisi intelligente dei dati", text: "AI che analizza dati aziendali, documenti e feedback per far emergere tendenze, anomalie e indicazioni concrete." },
    ],
    benefits: [
      { title: "Sempre disponibile", text: "Gli assistenti AI rispondono subito, a qualsiasi ora e in più lingue." },
      { title: "Basata sui tuoi dati", text: "Le risposte si fondano sui tuoi contenuti verificati, riducendo risposte generiche o inventate." },
      { title: "Supervisione umana", text: "Percorsi di escalation e passaggi di revisione chiari mantengono le persone al controllo delle decisioni importanti." },
      { title: "Attenzione alla privacy", text: "Progettiamo flussi di dati che riducono al minimo i dati personali e rispettano il GDPR." },
    ],
    process: [
      { title: "Caso d'uso", text: "Individuiamo dove l'AI crea valore e definiamo obiettivi misurabili." },
      { title: "Dati e conoscenza", text: "Organizziamo i contenuti e le fonti di dati su cui l'AI si baserà." },
      { title: "Prototipo", text: "Realizziamo un prototipo funzionante e lo testiamo con domande e scenari reali." },
      { title: "Integrazione", text: "Colleghiamo la soluzione a sito, strumenti e processi, con le dovute regole di sicurezza." },
      { title: "Valutazione", text: "Monitoriamo qualità, costi e feedback e miglioriamo in modo continuo." },
    ],
    stack: ["Claude", "OpenAI", "LLM open-source", "RAG", "Database vettoriali", "LangChain", "Node.js", "Python", "Next.js", "WhatsApp Business API"],
    faqs: [
      { q: "Un chatbot AI può rispondere a domande specifiche sulla mia azienda?", a: "Sì. Grazie alle tecniche di retrieval (RAG), il chatbot consulta i tuoi contenuti verificati, come documentazione, FAQ e schede prodotto, prima di rispondere: le risposte sono quindi specifiche per la tua azienda." },
      { q: "Cosa succede se l'AI non conosce la risposta?", a: "Configuriamo l'assistente per ammettere l'incertezza e passare la conversazione a una persona, via email, WhatsApp o helpdesk, invece di tirare a indovinare." },
      { q: "L'intelligenza artificiale è compatibile con il GDPR?", a: "L'AI può essere usata nel rispetto del GDPR con la giusta progettazione: minimizzazione dei dati, fornitori adeguati e accordi di trattamento, trasparenza verso gli utenti e regole di conservazione. Ti aiutiamo a progettare soluzioni secondo questi principi." },
      { q: "Quali modelli di AI utilizzate?", a: "Non siamo legati a un singolo fornitore. Scegliamo il modello, commerciale o open-source, con il miglior equilibrio tra qualità, velocità, costi e requisiti sui dati per il tuo caso d'uso." },
      { q: "Come misuriamo se l'AI funziona?", a: "Prima del lancio definiamo metriche come accuratezza delle risposte, tasso di risoluzione e tempo risparmiato, e valutiamo la soluzione su scenari reali." },
    ],
    ctaTitle: "Trasforma l'AI da parola di moda a vantaggio competitivo.",
    ctaText: "Raccontaci la tua idea o la tua sfida: valuteremo cosa l'AI può fare concretamente per te.",
    related: ["business-automation", "web-development"],
  },
  "digital-growth-seo": {
    slug: "digital-growth-seo",
    index: "04",
    name: "Digital Growth & SEO",
    short:
      "SEO tecnica, ottimizzazione delle prestazioni e delle conversioni per rendere il tuo sito visibile, veloce ed efficace.",
    metaTitle: "Servizi di SEO Tecnica e Ottimizzazione Conversioni",
    metaDescription:
      "Servizi SEO e digital growth: SEO tecnica, ottimizzazione delle prestazioni, conversion rate optimization, strategia digitale e audit dei siti.",
    h1: "Crescita digitale basata su visibilità, velocità e conversioni",
    lead:
      "Miglioriamo il modo in cui il tuo sito viene trovato, la velocità con cui funziona e l'efficacia con cui converte i visitatori, con competenza tecnica e decisioni basate sui dati.",
    intro: [
      "Un bel sito senza visitatori, o con visitatori che se ne vanno, non fa crescere un'azienda. La crescita digitale sostenibile nasce da tre elementi che lavorano insieme: farsi trovare dalle persone giuste, offrire un'esperienza veloce e fluida e guidare chiaramente i visitatori verso l'azione.",
      "Uniamo SEO tecnica, ottimizzazione delle prestazioni e conversion optimization in un unico approccio strutturato. Analizziamo ciò che hai, diamo priorità agli interventi con maggiore impatto e li implementiamo, misurando i risultati lungo il percorso.",
    ],
    offerings: [
      { title: "SEO tecnica", text: "Scansione, indicizzazione, architettura del sito, canonical, sitemap e dati strutturati impostati correttamente." },
      { title: "SEO internazionale", text: "Strutture multilingua e multi-paese con hreflang, parole chiave localizzate e metadati tradotti." },
      { title: "Ottimizzazione Google", text: "Ottimizzazione on-page, monitoraggio con Search Console e risultati arricchiti per aumentare la visibilità su Google." },
      { title: "Digital strategy", text: "Una roadmap chiara che collega obiettivi di business, canali, contenuti e KPI misurabili." },
      { title: "Performance optimization", text: "Core Web Vitals (LCP, INP, CLS), ottimizzazione di immagini e codice per caricamenti più rapidi." },
      { title: "Conversion optimization", text: "Analisi dei percorsi utente, delle call to action e dei moduli per aumentare richieste e vendite." },
      { title: "Analytics", text: "GA4, Tag Manager e Consent Mode v2 configurati per misurare ciò che conta, nel rispetto della privacy." },
      { title: "Digital marketing", text: "Contenuti, campagne e landing page allineati alla SEO per attrarre e convertire visitatori qualificati." },
      { title: "SEO on-page", text: "Title, description, intestazioni, link interni e dati strutturati ottimizzati pagina per pagina." },
      { title: "Ottimizzazione dei contenuti", text: "Contenuti esistenti e nuovi migliorati per intento di ricerca, chiarezza e conversione, senza ripetizioni forzate di parole chiave." },
    ],
    benefits: [
      { title: "Traffico sostenibile", text: "Visibilità organica che continua a lavorare nel tempo, senza pagare ogni clic." },
      { title: "Esperienza migliore", text: "Pagine più veloci e chiare, preferite sia dai visitatori sia dai motori di ricerca." },
      { title: "Più risultati dallo stesso traffico", text: "Migliorare le conversioni aumenta i risultati ottenuti dai visitatori che hai già." },
      { title: "Decisioni basate sui dati", text: "I dati di Analytics e Search Console guidano ogni raccomandazione." },
    ],
    process: [
      { title: "Audit", text: "Analisi tecnica, dei contenuti e delle prestazioni del tuo sito e dei concorrenti." },
      { title: "Strategia", text: "Mappa delle keyword, priorità e una roadmap con obiettivi chiari." },
      { title: "Implementazione", text: "Interventi tecnici, ottimizzazione dei contenuti e miglioramento delle conversioni." },
      { title: "Misurazione", text: "Monitoraggio di posizionamenti, traffico, Core Web Vitals e conversioni." },
      { title: "Iterazione", text: "Miglioramento continuo basato su ciò che mostrano i dati." },
    ],
    stack: ["Google Search Console", "Google Analytics 4", "Google Tag Manager", "Lighthouse", "PageSpeed Insights", "Schema.org", "Screaming Frog", "Ahrefs", "Semrush", "Hotjar"],
    faqs: [
      { q: "In quanto tempo la SEO dà risultati?", a: "La SEO è un investimento di medio periodo. Gli interventi tecnici possono avere effetto in poche settimane, mentre i posizionamenti competitivi richiedono di solito mesi di lavoro costante. Diffida di chi promette prime posizioni garantite in pochi giorni." },
      { q: "Potete garantire il primo posto su Google?", a: "Nessuno può garantire onestamente un posizionamento, perché lo decidono i motori di ricerca. Ciò che garantiamo è una metodologia professionale e trasparente, basata sulle best practice e su report regolari." },
      { q: "Ottimizzate anche siti che non avete realizzato voi?", a: "Sì. Analizziamo e miglioriamo siti esistenti realizzati con la maggior parte delle piattaforme, tra cui WordPress, Shopify e soluzioni personalizzate." },
      { q: "Cosa sono i Core Web Vitals?", a: "Sono metriche di Google che misurano l'esperienza reale degli utenti: velocità di caricamento (LCP), reattività (INP) e stabilità visiva (CLS). Buoni valori migliorano l'esperienza e supportano la SEO." },
    ],
    ctaTitle: "Pronto a farti trovare dai clienti che ti stanno cercando?",
    ctaText: "Richiedi un'analisi del tuo sito e un piano di crescita.",
    related: ["web-development", "business-automation"],
  },
};

export const services: Record<Locale, Record<ServiceSlug, ServiceContent>> = { en, it };
