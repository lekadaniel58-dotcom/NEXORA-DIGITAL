import type { Locale } from "@/lib/i18n";

/**
 * Portfolio entries. To add a REAL client project:
 *  1. add an entry with `concept: false`
 *  2. set `liveUrl` to the published website
 *  3. optionally set `image` (place a .webp/.avif in /public/portfolio/) — otherwise the
 *     built-in device mockup is rendered from `theme`.
 * Concept/demo projects MUST keep `concept: true` so they are labelled as such.
 */
export type PortfolioCategory = "web" | "ecommerce" | "automation" | "ai";

export interface PortfolioItem {
  slug: string;
  concept: boolean;
  category: PortfolioCategory;
  liveUrl?: string;
  image?: string;
  tech: string[];
  theme: { from: string; to: string; accent: string; layout: "corporate" | "shop" | "dashboard" | "chat" };
  title: Record<Locale, string>;
  tagline: Record<Locale, string>;
  goal: Record<Locale, string>;
  approach: Record<Locale, string[]>;
}

export const categoryLabels: Record<Locale, Record<PortfolioCategory, string>> = {
  en: { web: "Web Development", ecommerce: "E-commerce", automation: "Business Automation", ai: "Artificial Intelligence" },
  it: { web: "Sviluppo Web", ecommerce: "E-commerce", automation: "Automazione", ai: "Intelligenza Artificiale" },
};

export const portfolio: PortfolioItem[] = [
  {
    slug: "aurora-architecture-studio",
    concept: true,
    category: "web",
    tech: ["Next.js", "TypeScript", "Three.js", "Headless CMS", "Tailwind CSS"],
    theme: { from: "#1b2a5c", to: "#0b1022", accent: "#386BFF", layout: "corporate" },
    title: { en: "Aurora — Architecture Studio", it: "Aurora — Studio di Architettura" },
    tagline: {
      en: "Immersive corporate website concept for a premium architecture studio.",
      it: "Concept di sito aziendale immersivo per uno studio di architettura di fascia alta.",
    },
    goal: {
      en: "Show how an architecture studio could present its projects with cinematic visuals while keeping pages fast and easy to update.",
      it: "Mostrare come uno studio di architettura potrebbe presentare i propri progetti con immagini cinematografiche mantenendo pagine veloci e facili da aggiornare.",
    },
    approach: {
      en: ["Interactive 3D hero with lightweight fallback", "Project gallery managed from a headless CMS", "Multilingual structure with hreflang", "Contact flow connected to the studio's calendar"],
      it: ["Hero 3D interattiva con fallback leggero", "Galleria progetti gestita da un CMS headless", "Struttura multilingua con hreflang", "Flusso di contatto collegato al calendario dello studio"],
    },
  },
  {
    slug: "vela-fashion-store",
    concept: true,
    category: "ecommerce",
    tech: ["Shopify", "Next.js", "Stripe", "Klaviyo", "GA4"],
    theme: { from: "#3a1f5c", to: "#120a1f", accent: "#8757FF", layout: "shop" },
    title: { en: "Vela — Fashion E-commerce", it: "Vela — E-commerce Moda" },
    tagline: {
      en: "Headless e-commerce concept focused on mobile conversion.",
      it: "Concept di e-commerce headless focalizzato sulle conversioni da mobile.",
    },
    goal: {
      en: "Design a mobile-first shopping experience with a fast product discovery flow and a frictionless checkout.",
      it: "Progettare un'esperienza d'acquisto mobile-first con una ricerca prodotti rapida e un checkout senza attriti.",
    },
    approach: {
      en: ["Headless storefront for sub-second navigation", "Smart filters and visual product cards", "One-page checkout with digital wallets", "Automated abandoned-cart email flow"],
      it: ["Storefront headless per una navigazione istantanea", "Filtri intelligenti e schede prodotto visive", "Checkout in una pagina con wallet digitali", "Flusso email automatico per carrelli abbandonati"],
    },
  },
  {
    slug: "flowdesk-quote-automation",
    concept: true,
    category: "automation",
    tech: ["n8n", "HubSpot", "Google Workspace", "PDF generation", "Webhooks"],
    theme: { from: "#0f2f4f", to: "#07121f", accent: "#38b6ff", layout: "dashboard" },
    title: { en: "FlowDesk — Quote Automation", it: "FlowDesk — Automazione Preventivi" },
    tagline: {
      en: "Automation concept that turns form requests into ready-to-send quotes.",
      it: "Concept di automazione che trasforma le richieste dal sito in preventivi pronti da inviare.",
    },
    goal: {
      en: "Demonstrate how a service company could cut the time between enquiry and quote by automating data collection, pricing and follow-up.",
      it: "Dimostrare come un'azienda di servizi potrebbe ridurre il tempo tra richiesta e preventivo automatizzando raccolta dati, calcolo prezzi e follow-up.",
    },
    approach: {
      en: ["Website form feeding the CRM automatically", "Pricing rules generating a branded PDF quote", "Approval step before sending", "Automatic reminders and pipeline updates"],
      it: ["Modulo del sito collegato automaticamente al CRM", "Regole di prezzo che generano un preventivo PDF personalizzato", "Passaggio di approvazione prima dell'invio", "Promemoria automatici e aggiornamento della pipeline"],
    },
  },
  {
    slug: "atlas-ai-support",
    concept: true,
    category: "ai",
    tech: ["LLM API", "RAG", "Vector database", "Next.js", "WhatsApp Business API"],
    theme: { from: "#28205c", to: "#0a0a1f", accent: "#a98bff", layout: "chat" },
    title: { en: "Atlas — AI Customer Support", it: "Atlas — Customer Support AI" },
    tagline: {
      en: "AI assistant concept answering customer questions from a verified knowledge base.",
      it: "Concept di assistente AI che risponde ai clienti partendo da una knowledge base verificata.",
    },
    goal: {
      en: "Explore how an AI assistant could resolve common support questions around the clock while escalating complex cases to people.",
      it: "Esplorare come un assistente AI potrebbe risolvere 24/7 le domande di supporto più comuni, passando i casi complessi alle persone.",
    },
    approach: {
      en: ["Retrieval-augmented answers with source references", "Multilingual conversations", "Human hand-off via helpdesk or WhatsApp", "Quality evaluation dashboard"],
      it: ["Risposte basate su retrieval con riferimenti alle fonti", "Conversazioni multilingua", "Passaggio a un operatore via helpdesk o WhatsApp", "Dashboard di valutazione della qualità"],
    },
  },
];
