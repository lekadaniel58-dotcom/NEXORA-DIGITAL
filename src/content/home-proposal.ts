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
  /** Premium layer: preloader word, scroll cue, selected-work rail. */
  premium: {
    preloader: string;
    scroll: string;
    work: { titleA: string; titleB: string; text: string; cursor: string; visit: string; demo: string; details: string };
    /** Pinned full-screen statement after the hero; its words light up while you scroll. */
    manifesto: string;
    /** First of the two paths under the hero; the architects path reuses the archviz home copy. */
    web: { eyebrow: string; title: string; text: string; link: string };
  };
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
      text: "Six navigable concept projects: open them, click around, try them. Real client case studies will be published here as projects go live.",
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
    process: { title: "From idea to launch in five steps.", toolsLead: "Want a rough figure first?", calculator: "Try the quote calculator", or: "or", audit: "request a free SEO audit" },
    about: {
      quote: "We'd rather show you a working preview than a slide deck. You see the project grow at every milestone, and you always know who to call: us.",
      title: "You work directly with the people who build it.",
      text: "No account managers in between: the people you talk to are the ones who design and build your project.",
    },
    final: { title: "Tell us what you need to fix.", text: "Describe the project in a few lines. We read it ourselves and send you a written proposal with scope, timeline and investment." },
    premium: {
      preloader: "danton.",
      scroll: "Scroll",
      work: {
        titleA: "Selected work.",
        titleB: "Every one a different kind of site.",
        text: "Live client sites and navigable concepts: a car dealer, a building-supplies catalogue, an architecture studio, a fashion shop, a dashboard, a launch page, an automation and an AI assistant.",
        cursor: "Open",
        visit: "Visit the live site",
        demo: "Try the demo",
        details: "See the project",
      },
      manifesto: "One studio, two crafts: websites, automation and AI for businesses, renders, surveys and cost plans for architects.",
      web: { eyebrow: "For businesses", title: "Websites, automation and AI", text: "Fast sites that convert, workflows that run on their own and AI assistants that answer your clients.", link: "Discover web services" },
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
      quote: "Preferiamo mostrarti un'anteprima funzionante piuttosto che una presentazione. Vedi il progetto crescere a ogni tappa e sai sempre chi chiamare: noi.",
      title: "Lavori direttamente con chi realizza il tuo progetto.",
      text: "Nessun intermediario: le persone con cui parli sono le stesse che progettano e realizzano il tuo progetto.",
    },
    final: { title: "Dicci cosa vuoi migliorare.", text: "Descrivi il progetto in poche righe. Lo leggiamo noi e ti mandiamo una proposta scritta con perimetro, tempi e investimento." },
    premium: {
      preloader: "danton.",
      scroll: "Scorri",
      work: {
        titleA: "Lavori selezionati.",
        titleB: "Ognuno è un tipo di sito diverso.",
        text: "Siti di clienti già online e concept navigabili: una concessionaria, il catalogo di una rivendita edile, uno studio di architettura, un negozio di moda, una dashboard, una pagina di lancio, un'automazione e un assistente AI.",
        cursor: "Apri",
        visit: "Visita il sito",
        demo: "Prova la demo",
        details: "Guarda il progetto",
      },
      manifesto: "Uno studio, due mestieri: siti, automazioni e AI per le aziende, render, rilievi e computi per gli architetti.",
      web: { eyebrow: "Per le aziende", title: "Siti web, automazioni e AI", text: "Siti veloci che convertono, flussi di lavoro che vanno da soli e assistenti AI che rispondono ai tuoi clienti.", link: "Scopri i servizi web" },
    },
  },
};
