import type { Locale } from "@/lib/i18n";
import { brand } from "@/config/brand";

/** Copy for the redesigned homepage (proposal). Hero h1/subtitle/trust live in pages.ts. */
export interface HomeProposalDict {
  estimateBadge: string;
  estimateLink: string;
  founder: { role: string; line: string };
  demos: { eyebrow: string; title: string; text: string; wantThis: string; open: string; playing: string; choose: string; tryHere: string; backToPreview: string; liveTitle: string };
  services: { eyebrow: string; title: string; text: string; forLabel: string };
  problems: { title: string };
  tools: {
    eyebrow: string;
    title: string;
    text: string;
    items: { badge: string; title: string; text: string; cta: string; href?: string; action?: "assistant" }[];
  };
  process: { title: string };
  about: { title: string; text: string };
  final: { title: string; text: string };
}

export const homeProposal: Record<Locale, HomeProposalDict> = {
  en: {
    estimateBadge: "Free",
    estimateLink: "Estimate your project in 1 minute",
    founder: { role: "Founder. Designs and builds every project.", line: "You talk to me, not to an account manager." },
    demos: {
      choose: "Choose a demo",
      tryHere: "Try it here",
      backToPreview: "Back to the preview",
      liveTitle: "{title}: live concept demo",
      eyebrow: "Live demos",
      title: "We don't just tell you. We show you.",
      text: "Six navigable concept projects: open them, click around, try them. Real client case studies will be published here as projects go live.",
      wantThis: "I want one like this",
      open: "Open in a new tab",
      playing: "Recorded from the live demo",
    },
    services: {
      eyebrow: "What we do",
      title: "Four services. One partner.",
      text: "Website, automation and AI designed to work together — and one person following your project from start to finish.",
      forLabel: "For",
    },
    problems: { title: "Your problem. Our solution." },
    tools: {
      eyebrow: "Free tools",
      title: "Start now, for free.",
      text: "No commitment: get an idea of costs, check your website or ask a question before talking to us.",
      items: [
        { badge: "New", title: "Quote calculator", text: "Choose type, features and complexity: an indicative range and timeline in a few clicks.", cta: "Open the calculator", href: "/quote-calculator" },
        { badge: "Free", title: "SEO audit", text: "Send us your website: we'll review its visibility and tell you where to start.", cta: "Request the audit", href: "/seo-audit" },
        { badge: "New", title: "Virtual assistant", text: "Questions about services, timelines or how we work? Ask the assistant, any time.", cta: "Ask the assistant", action: "assistant" },
      ],
    },
    process: { title: "From idea to launch in five steps." },
    about: {
      title: `You work directly with ${brand.founder}.`,
      text: "No account managers in between: the person you talk to is the one who designs and builds your project.",
    },
    final: { title: "Tell me what you need to fix.", text: "Describe the project in a few lines. I'll read it myself and send you a written proposal with scope, timeline and investment." },
  },
  it: {
    estimateBadge: "Gratis",
    estimateLink: "Stima il costo del progetto in 1 minuto",
    founder: { role: "Fondatore. Progetta e sviluppa ogni progetto.", line: "Parli con me, non con un account manager." },
    demos: {
      choose: "Scegli una demo",
      tryHere: "Provala qui",
      backToPreview: "Torna all'anteprima",
      liveTitle: "{title}: demo dimostrativa dal vivo",
      eyebrow: "Demo dal vivo",
      title: "Non te lo raccontiamo. Te lo mostriamo.",
      text: "Sei progetti dimostrativi navigabili: aprili, cliccali, provali. I casi studio dei clienti saranno pubblicati qui man mano che i progetti andranno online.",
      wantThis: "Voglio un progetto così",
      open: "Apri in una nuova scheda",
      playing: "Registrato dalla demo funzionante",
    },
    services: {
      eyebrow: "Cosa facciamo",
      title: "Quattro servizi. Un solo referente.",
      text: "Sito, automazioni e AI progettati per lavorare insieme, con una sola persona che segue il tuo progetto dall'inizio alla fine.",
      forLabel: "Per",
    },
    problems: { title: "Il tuo problema. La nostra soluzione." },
    tools: {
      eyebrow: "Strumenti gratuiti",
      title: "Inizia subito, gratis.",
      text: "Senza impegno: fatti un'idea dei costi, controlla il tuo sito o fai una domanda prima di parlare con noi.",
      items: [
        { badge: "Nuovo", title: "Calcolatore preventivi", text: "Scegli tipologia, funzionalità e complessità: una fascia di costo e tempi indicativi in pochi clic.", cta: "Apri il calcolatore", href: "/quote-calculator" },
        { badge: "Gratis", title: "Audit SEO", text: "Inviaci il tuo sito: analizziamo la sua visibilità e ti diciamo da dove partire.", cta: "Richiedi l'audit", href: "/seo-audit" },
        { badge: "Nuovo", title: "Assistente virtuale", text: "Domande su servizi, tempi o modo di lavorare? Chiedi all'assistente, a qualsiasi ora.", cta: "Chiedi all'assistente", action: "assistant" },
      ],
    },
    process: { title: "Dall'idea al lancio, in cinque passi." },
    about: {
      title: `Lavori direttamente con ${brand.founder}.`,
      text: "Nessun intermediario: la persona con cui parli è la stessa che progetta e realizza il tuo progetto.",
    },
    final: { title: "Dimmi cosa vuoi migliorare.", text: "Descrivi il progetto in poche righe. Lo leggo io e ti mando una proposta scritta con perimetro, tempi e investimento." },
  },
};
