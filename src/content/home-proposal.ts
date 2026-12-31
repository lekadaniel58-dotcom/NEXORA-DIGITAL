import type { Locale } from "@/lib/i18n";
import { brand } from "@/config/brand";

/** Copy for the redesigned homepage (proposal). Hero h1/subtitle/trust live in pages.ts. */
export interface HomeProposalDict {
  whatsappLine: string;
  founder: { role: string; line: string };
  demos: { eyebrow: string; title: string; text: string; wantThis: string; open: string; playing: string; choose: string; tryHere: string; backToPreview: string; liveTitle: string };
  services: { eyebrow: string; title: string; text: string; forLabel: string };
  problems: { title: string };
  process: { title: string };
  about: { quote: string; title: string; text: string };
  hero: { alt: string; text: string; talk: string; work: string };
  paths: { title: string; items: { title: string; text: string; cta: string }[] };
  work: { title: string; visit: string; read: string };
  run: { alt: string; title: string };
  /** The three main services with their starting price, then what we take on only on request. */
  prices: { title: string; text: string; from: string; items: { title: string; text: string; includes: string[] }[]; onRequest: string; calculator: string; ask: string };
  final: { title: string; text: string };
}

export const homeProposal: Record<Locale, HomeProposalDict> = {
  en: {
    whatsappLine: "Or write to me on WhatsApp",
    founder: { role: "Digital studio. We design and build every project.", line: "You talk to the people who build it, not to an account manager." },
    demos: {
      choose: "Choose a demo",
      tryHere: "Try it here",
      backToPreview: "Back to the preview",
      liveTitle: "{title}: live concept demo",
      eyebrow: "Live demos",
      title: "We don't just tell you. We show you.",
      text: "Six navigable concept projects: open them, click around, try them.",
      wantThis: "I want one like this",
      open: "Open in a new tab",
      playing: "Recorded from the live demo",
    },
    services: {
      eyebrow: "What we do",
      title: "Four services. One partner.",
      text: "Website, automation and AI designed to work together — and the same people following your project from start to finish.",
      forLabel: "For",
    },
    problems: { title: "Your problem. Our solution." },
    process: { title: "From idea to launch in five steps." },
    about: {
      quote: "We'd rather show you a working preview than a slide deck. You see the project grow at every milestone, and you always know who to call: us.",
      title: "You talk to whoever does the work.",
      text: "There are two of us: one builds websites, automation and AI, the other is a building surveyor who works with architects. You write to us and we answer ourselves.",
    },
    final: { title: "Tell us what you need to fix.", text: "Describe the project in a few lines. We read it ourselves and send you a written proposal with scope, timeline and investment." },
    hero: {
      alt: "The published Digi House website on computer and phone screens, standing on a white shelf next to a red marble",
      text: "What you see is already online. The next site can be yours.",
      talk: "Let's talk about your site",
      work: "See the work",
    },
    paths: {
      title: "What do you need?",
      items: [
        { title: "I run a business", text: "A website that brings in enquiries, less repetitive work, an assistant that answers your customers.", cta: "Websites, automation and AI" },
        { title: "I'm an architect", text: "Renders, surveys and cost plans to present the project to your client and take it to the building site.", cta: "Services for architects" },
      ],
    },
    work: { title: "A real website, already online.", visit: "Visit the site", read: "Read the project" },
    run: { alt: "The word danton in black letters on a white shelf; its full stop is a red marble", title: "What we do, one stop at a time." },
    prices: {
      title: "Three services, prices up front.",
      text: "Indicative prices, VAT excluded. We agree the final one together, in writing, before we start.",
      from: "from",
      items: [
        { title: "Websites", text: "To be found, understood and contacted.", includes: ["Landing pages", "Company websites", "Redesign of old sites"] },
        { title: "Online stores", text: "To sell your products every day, at any hour.", includes: ["Product catalogue", "Payments and shipping", "Shopify or WooCommerce"] },
        { title: "Automation and AI", text: "To take repetitive work off your hands.", includes: ["Automatic emails and quotes", "Tools that talk to each other", "Assistant that answers customers"] },
      ],
      onRequest: "Custom web applications, SEO and growth: we look at the project together first, then tell you whether and how we can do it.",
      calculator: "Estimate your project",
      ask: "Ask on WhatsApp",
    },
  },
  it: {
    whatsappLine: "Oppure scrivimi su WhatsApp",
    founder: { role: "Studio digitale. Progettiamo e sviluppiamo ogni progetto.", line: "Parli con chi sviluppa il tuo progetto, non con un account manager." },
    demos: {
      choose: "Scegli una demo",
      tryHere: "Provala qui",
      backToPreview: "Torna all'anteprima",
      liveTitle: "{title}: demo dimostrativa dal vivo",
      eyebrow: "Demo dal vivo",
      title: "Non te lo raccontiamo. Te lo mostriamo.",
      text: "Sei progetti dimostrativi navigabili: aprili, cliccali, provali.",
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
    process: { title: "Dall'idea al lancio, in cinque passi." },
    about: {
      quote: "Preferiamo mostrarti un'anteprima funzionante piuttosto che una presentazione. Vedi il progetto crescere a ogni tappa e sai sempre chi chiamare: noi.",
      title: "Parli con chi fa il lavoro.",
      text: "Siamo in due: uno fa siti, automazioni e AI, l'altro è geometra e lavora con gli architetti. Ci scrivi e ti rispondiamo noi.",
    },
    final: { title: "Dicci cosa vuoi migliorare.", text: "Descrivi il progetto in poche righe. Lo leggiamo noi e ti mandiamo una proposta scritta con perimetro, tempi e investimento." },
    hero: {
      alt: "Il sito pubblicato di Digi House su schermi di computer e telefono, appoggiati a una mensola bianca accanto a una biglia rossa",
      text: "Quello che vedi è già online. Il prossimo sito può essere il tuo.",
      talk: "Parliamo del tuo sito",
      work: "Vedi i lavori",
    },
    paths: {
      title: "Di cosa hai bisogno?",
      items: [
        { title: "Ho un'azienda", text: "Un sito che porta richieste, meno lavoro ripetitivo, un assistente che risponde ai clienti.", cta: "Siti, automazioni e AI" },
        { title: "Sono un architetto", text: "Render, rilievi e computi per presentare il progetto al cliente e portarlo in cantiere.", cta: "Servizi per architetti" },
      ],
    },
    work: { title: "Un sito vero, già online.", visit: "Visita il sito", read: "Leggi il progetto" },
    run: { alt: "La parola danton in lettere nere su una mensola bianca; il punto finale è una biglia rossa", title: "Cosa facciamo, una tappa alla volta." },
    prices: {
      title: "Tre servizi, prezzi chiari.",
      text: "Prezzi indicativi, IVA esclusa. Quello definitivo lo fissiamo insieme, per iscritto, prima di iniziare.",
      from: "da",
      items: [
        { title: "Siti web", text: "Per farti trovare, capire e contattare.", includes: ["Landing page", "Siti aziendali", "Rifacimento di siti vecchi"] },
        { title: "Negozi online", text: "Per vendere i tuoi prodotti ogni giorno, a ogni ora.", includes: ["Catalogo prodotti", "Pagamenti e spedizioni", "Shopify o WooCommerce"] },
        { title: "Automazioni e AI", text: "Per toglierti il lavoro ripetitivo.", includes: ["Email e preventivi automatici", "Programmi collegati tra loro", "Assistente che risponde ai clienti"] },
      ],
      onRequest: "Applicazioni web su misura, SEO e crescita: prima guardiamo insieme il progetto, poi ti diciamo se e come possiamo farlo.",
      calculator: "Calcola il tuo preventivo",
      ask: "Chiedi su WhatsApp",
    },
  },
};
