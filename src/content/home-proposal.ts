import type { Locale } from "@/lib/i18n";
import { brand } from "@/config/brand";

/** Copy for the redesigned homepage (proposal). Hero h1/subtitle/trust live in pages.ts. */
export interface HomeProposalDict {
  whatsappLine: string;
  founder: { role: string; line: string };
  demos: { eyebrow: string; title: string; text: string; wantThis: string; open: string; playing: string; choose: string; tryHere: string; backToPreview: string; liveTitle: string };
  services: { eyebrow: string; title: string; text: string; forLabel: string };
  problems: { title: string };
  process: { title: string; toolsLead: string; calculator: string; or: string; audit: string };
  about: { quote: string; title: string; text: string };
  final: { title: string; text: string };
  /** Kinetic layer: 3D hero, ticker, ring of sites, scroll statement. */
  kinetic: {
    pre: string;
    words: string[];
    post: string;
    srTitle: string;
    lead: string;
    stackLabel: string;
    pause: string;
    play: string;
    liveBadge: string;
    ticker: string[];
    ring: { title: string; text: string; all: string; live: string; concepts: string; prev: string; next: string; hint: string; openLive: string; openDemo: string; similar: string };
    statement: string;
  };
}

export const homeProposal: Record<Locale, HomeProposalDict> = {
  en: {
    whatsappLine: "Or write to me on WhatsApp",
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
    process: { title: "From idea to launch in five steps.", toolsLead: "Want a rough figure first?", calculator: "Try the quote calculator", or: "or", audit: "request a free SEO audit" },
    about: {
      quote: "I'd rather show you a working preview than a slide deck. You see the project grow at every milestone, and you always know who to call: me.",
      title: `You work directly with ${brand.founder}.`,
      text: "No account managers in between: the person you talk to is the one who designs and builds your project.",
    },
    final: { title: "Tell me what you need to fix.", text: "Describe the project in a few lines. I'll read it myself and send you a written proposal with scope, timeline and investment." },
    kinetic: {
      pre: "Websites for",
      words: ["car dealers.", "hardware stores.", "architects.", "online shops.", "startups.", "your business."],
      post: "Written line by line.",
      srTitle: "Websites for every kind of business, written line by line.",
      lead: "I'm Daniel. I design and code every site myself, from the first sketch to the last line: showcases, catalogues, e-commerce, web apps, automations and AI. No templates.",
      stackLabel: "Some of the sites I've built",
      pause: "Pause the carousel",
      play: "Play the carousel",
      liveBadge: "Live",
      ticker: ["Showcase sites", "Online catalogues", "E-commerce", "Landing pages", "Web apps", "Dashboards", "Automations", "AI chatbots"],
      ring: {
        title: "Every business, its own site.",
        text: "Live client sites and navigable concepts, side by side. Drag to spin the ring, then open the one in front.",
        all: "All",
        live: "Live sites",
        concepts: "Concepts",
        prev: "Previous site",
        next: "Next site",
        hint: "Drag or use the arrows · click a site to bring it to the front",
        openLive: "Visit the live site",
        openDemo: "Try the demo",
        similar: "I want one like this",
      },
      statement: "Your site could be the next one.",
    },
  },
  it: {
    whatsappLine: "Oppure scrivimi su WhatsApp",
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
    process: { title: "Dall'idea al lancio, in cinque passi.", toolsLead: "Vuoi prima un'idea dei costi?", calculator: "Prova il calcolatore", or: "oppure", audit: "richiedi un audit SEO gratuito" },
    about: {
      quote: "Preferisco mostrarti un'anteprima funzionante piuttosto che una presentazione. Vedi il progetto crescere a ogni tappa e sai sempre chi chiamare: me.",
      title: `Lavori direttamente con ${brand.founder}.`,
      text: "Nessun intermediario: la persona con cui parli è la stessa che progetta e realizza il tuo progetto.",
    },
    final: { title: "Dimmi cosa vuoi migliorare.", text: "Descrivi il progetto in poche righe. Lo leggo io e ti mando una proposta scritta con perimetro, tempi e investimento." },
    kinetic: {
      pre: "Siti per",
      words: ["concessionarie.", "rivendite edili.", "architetti.", "negozi online.", "startup.", "la tua azienda."],
      post: "Scritti riga per riga.",
      srTitle: "Siti per ogni tipo di attività, scritti riga per riga.",
      lead: "Sono Daniel. Progetto e scrivo io ogni sito, dal primo schizzo all'ultima riga di codice: vetrine, cataloghi, e-commerce, web app, automazioni e AI. Niente template.",
      stackLabel: "Alcuni dei siti che ho realizzato",
      pause: "Metti in pausa il carosello",
      play: "Riprendi il carosello",
      liveBadge: "Online",
      ticker: ["Siti vetrina", "Cataloghi online", "E-commerce", "Landing page", "Web app", "Dashboard", "Automazioni", "Chatbot AI"],
      ring: {
        title: "Ogni attività, il suo sito.",
        text: "Siti di clienti già online e concept navigabili, uno accanto all'altro. Trascina per far girare l'anello, poi apri quello davanti.",
        all: "Tutti",
        live: "Online",
        concepts: "Concept",
        prev: "Sito precedente",
        next: "Sito successivo",
        hint: "Trascina o usa le frecce · clicca un sito per portarlo davanti",
        openLive: "Visita il sito",
        openDemo: "Prova la demo",
        similar: "Voglio un sito così",
      },
      statement: "Il prossimo sito potrebbe essere il tuo.",
    },
  },
};
