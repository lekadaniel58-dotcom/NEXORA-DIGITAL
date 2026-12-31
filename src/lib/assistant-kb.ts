/**
 * Knowledge base for the website assistant, generated from the site's own content
 * (services, FAQs, tools). Used client-side (local matching) and server-side (LLM grounding).
 */
import type { Locale } from "@/lib/i18n";
import { services } from "@/content/services";
import { homeProposal } from "@/content/home-proposal";
import { pages } from "@/content/pages";
import { serviceSlugs } from "@/lib/routes";
import { brand } from "@/config/brand";

export interface KBAction {
  label: string;
  href: string; // locale-relative path ("/contact") or absolute URL
}
export interface KBEntry {
  id: string;
  keywords: string[];
  question?: string;
  answer: string;
  actions: KBAction[];
}

const STOP = new Set(
  "a an the and or of to for in on with is are be can you your we our i my me do does how what which who when where why it this that di il lo la i gli le un una e o per in con su da del della dei delle che come cosa quale quali chi quando dove perche è sono si mi ti ci vi voi noi io tu il mio la mia".split(" "),
);
export const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
const tokens = (s: string) => normalize(s).split(" ").filter((w) => w.length > 2 && !STOP.has(w));

const KW: Record<string, { en: string[]; it: string[] }> = {
  "web-development": { en: ["website", "site", "web", "ecommerce", "e-commerce", "shop", "store", "landing", "web app", "application", "redesign", "design", "responsive"], it: ["sito", "siti", "web", "ecommerce", "e-commerce", "negozio", "landing", "applicazione", "restyling", "design", "responsive"] },
  "business-automation": { en: ["automation", "automate", "workflow", "crm", "integration", "integrate", "process", "email automation", "quote", "invoice", "manual"], it: ["automazione", "automatizzare", "automatizza", "workflow", "crm", "integrazione", "integrare", "processi", "preventivi", "fatture", "manuale"] },
  "artificial-intelligence": { en: ["ai", "artificial intelligence", "chatbot", "assistant", "llm", "gpt", "claude", "machine learning", "rag"], it: ["ai", "ia", "intelligenza artificiale", "chatbot", "assistente", "llm", "rag"] },
  "digital-growth-seo": { en: ["seo", "google", "ranking", "visibility", "traffic", "analytics", "conversion", "marketing", "core web vitals", "speed"], it: ["seo", "google", "posizionamento", "visibilita", "traffico", "analytics", "conversioni", "marketing", "velocita"] },
};

export function buildKB(locale: Locale): KBEntry[] {
  const it = locale === "it";
  const svc = services[locale];
  const home = pages[locale].home;
  const main = homeProposal[locale].prices.items.map((i) => i.title).join(", ");
  const entries: KBEntry[] = [];

  entries.push({
    id: "services",
    keywords: it ? ["servizi", "offrite", "fate", "occupate"] : ["services", "offer", "do you do", "what do you"],
    answer: it
      ? `${brand.name} ha tre servizi principali: ${main}. Su richiesta anche applicazioni web su misura e SEO. Dimmi cosa ti serve e ti indico la pagina giusta.`
      : `${brand.name} has three main services: ${main}. Custom web applications and SEO are available on request. Tell me what you need and I'll point you to the right page.`,
    actions: serviceSlugs.map((s) => ({ label: svc[s].name, href: `/${s}` })),
  });
  for (const s of serviceSlugs) {
    entries.push({
      id: `svc-${s}`,
      keywords: KW[s][locale],
      answer: `${svc[s].name}: ${svc[s].short} ${it ? "Tra le soluzioni" : "Solutions include"}: ${svc[s].offerings.slice(0, 5).map((o) => o.title.toLowerCase()).join(", ")}.`,
      actions: [{ label: it ? `Scopri ${svc[s].name}` : `Explore ${svc[s].name}`, href: `/${s}` }, { label: it ? "Fissiamo il prezzo insieme" : "Set the price together", href: "/contact" }],
    });
    for (const f of svc[s].faqs) entries.push({ id: `faq-${s}-${f.q.slice(0, 20)}`, keywords: [], question: f.q, answer: f.a, actions: [{ label: svc[s].name, href: `/${s}` }] });
  }
  for (const f of home.faqs) entries.push({ id: `faq-home-${f.q.slice(0, 20)}`, keywords: [], question: f.q, answer: f.a, actions: [{ label: it ? "Contattaci" : "Contact us", href: "/contact" }] });

  entries.push(
    {
      id: "price",
      keywords: it ? ["costo", "costa", "prezzo", "prezzi", "budget", "preventivo", "quanto"] : ["cost", "price", "pricing", "budget", "quote", "how much", "estimate"],
      answer: it
        ? "Con il calcolatore online ottieni in pochi clic un prezzo stimato, in linea con il mercato. È solo una stima: il prezzo definitivo si fissa direttamente con noi, dopo che abbiamo capito nel dettaglio come dev'essere il tuo sito."
        : "With the online calculator you get an estimated price in a few clicks, in line with market rates. It is only an estimate: the final price is set directly with us, once we have understood in detail how your site needs to be.",
      actions: [{ label: it ? "Apri il calcolatore" : "Open the calculator", href: "/quote-calculator" }, { label: it ? "Fissiamo il prezzo insieme" : "Set the price together", href: "/contact" }],
    },
    {
      id: "start",
      keywords: it ? ["iniziare", "inizia", "iniziamo", "partire", "contattare", "contatto", "progetto"] : ["start", "begin", "get started", "contact", "project", "hire"],
      answer: it
        ? "Per iniziare compila il modulo con una breve descrizione del progetto, oppure scrivici su WhatsApp. Fissiamo una breve call e poi ricevi una proposta scritta con perimetro, tempi e investimento."
        : "To get started, fill in the form with a short description of your project, or message us on WhatsApp. We'll schedule a short call and then send a written proposal with scope, timeline and investment.",
      actions: [{ label: it ? "Modulo di contatto" : "Contact form", href: "/contact" }, { label: "WhatsApp", href: "whatsapp" }],
    },
    {
      id: "demos",
      keywords: it ? ["portfolio", "demo", "esempi", "lavori", "progetti"] : ["portfolio", "demo", "examples", "work", "projects", "case"],
      answer: it
        ? "Nel portfolio trovi sei progetti dimostrativi navigabili (sito aziendale, e-commerce, dashboard, landing page, automazione e chatbot AI). Sono concept con dati fittizi, non lavori per clienti."
        : "The portfolio contains six navigable demonstration projects (corporate site, e-commerce, dashboard, landing page, automation and AI chatbot). They are concepts with fictional data, not client work.",
      actions: [{ label: "Portfolio", href: "/portfolio" }],
    },
    {
      id: "audit",
      keywords: it ? ["audit", "analisi", "controllo", "verifica sito"] : ["audit", "analysis", "check my site", "review my website"],
      answer: it
        ? "Puoi richiedere un audit SEO preliminare gratuito: inserisci l'indirizzo del sito e il tuo obiettivo, lo analizziamo e ti rispondiamo via email."
        : "You can request a free preliminary SEO audit: enter your website address and goal, we'll review it and reply by email.",
      actions: [{ label: it ? "Richiedi l'audit" : "Request the audit", href: "/seo-audit" }],
    },
    {
      id: "founder",
      keywords: it ? ["fondatore", "founder", "chi siete", "chi sei", "team"] : ["founder", "who are you", "about", "team"],
      answer: it
        ? `${brand.name} è uno studio digitale: chi ti risponde è chi segue personalmente il tuo progetto, dalla prima call al lancio.`
        : `${brand.name} is a digital studio: the people you talk to are the ones who personally follow your project, from the first call to launch.`,
      actions: [{ label: it ? "Chi siamo" : "About us", href: "/about" }],
    },
    {
      id: "languages",
      keywords: it ? ["lingue", "inglese", "estero", "internazionale", "italiano"] : ["language", "languages", "english", "italian", "international", "abroad", "country"],
      answer: it
        ? "Possiamo lavorare da remoto in Italia e all'estero, in italiano e in inglese, e realizzare siti multilingua per i mercati internazionali."
        : "We can work remotely in Italy and abroad, in English and Italian, and build multilingual websites for international markets.",
      actions: [{ label: it ? "Contattaci" : "Contact us", href: "/contact" }],
    },
    {
      id: "privacy",
      keywords: it ? ["privacy", "dati", "gdpr", "cookie"] : ["privacy", "data", "gdpr", "cookie"],
      answer: it
        ? "Trattiamo i dati solo per rispondere alle richieste e progettiamo le soluzioni nel rispetto del GDPR. I dettagli sono nella Privacy Policy e nella Cookie Policy."
        : "We process data only to reply to requests and design solutions in line with the GDPR. Details are in the Privacy Policy and Cookie Policy.",
      actions: [{ label: "Privacy Policy", href: "/privacy-policy" }, { label: "Cookie Policy", href: "/cookie-policy" }],
    },
  );
  return entries;
}

export function matchKB(query: string, kb: KBEntry[]): KBEntry | null {
  const q = ` ${normalize(query)} `;
  const qt = new Set(tokens(query));
  let best: KBEntry | null = null;
  let bestScore = 0;
  for (const e of kb) {
    let score = 0;
    for (const k of e.keywords) {
      const kn = normalize(k);
      if (q.includes(` ${kn} `) || (kn.length > 4 && q.includes(kn))) score += kn.includes(" ") ? 3 : 2;
    }
    if (e.question) {
      const et = tokens(e.question);
      const overlap = et.filter((w) => qt.has(w)).length;
      if (overlap) score += overlap * 1.5 + (overlap / Math.max(et.length, 1)) * 2;
    }
    if (score > bestScore) {
      bestScore = score;
      best = e;
    }
  }
  return bestScore >= 2 ? best : null;
}

/** Plain-text summary of the site used to ground the optional server-side LLM. */
export function kbAsText(locale: Locale): string {
  return buildKB(locale)
    .map((e) => (e.question ? `Q: ${e.question}\nA: ${e.answer}` : `- ${e.answer} (links: ${e.actions.map((a) => a.href).join(", ")})`))
    .join("\n\n");
}
