import type { Locale } from "@/lib/i18n";

export type ArchvizCategory = "interior" | "exterior" | "concept";

/** Gallery images. shortcut: path-traced placeholders (scripts/image-studio/archviz_blender.py), replace with real project renders. */
export const archvizGallery: { src: string; category: ArchvizCategory; alt: Record<Locale, string> }[] = [
  { src: "/images/archviz/exterior-villa", category: "exterior", alt: { en: "Exterior render of a two-storey modern villa with a pool", it: "Render esterno di una villa moderna su due livelli con piscina" } },
  { src: "/images/archviz/interior-living", category: "interior", alt: { en: "Interior render of a living room with full-height windows and morning light", it: "Render d'interni di un soggiorno con vetrate a tutta altezza e luce del mattino" } },
  { src: "/images/archviz/concept-massing", category: "concept", alt: { en: "Axonometric massing study of a new building within its urban context", it: "Studio volumetrico in assonometria di un nuovo edificio nel contesto urbano" } },
  { src: "/images/archviz/exterior-residential", category: "exterior", alt: { en: "Exterior render of a six-storey residential building with glazed balconies", it: "Render esterno di un edificio residenziale di sei piani con balconi vetrati" } },
  { src: "/images/archviz/interior-kitchen", category: "interior", alt: { en: "Interior render of an open kitchen with an island and pendant lights", it: "Render d'interni di una cucina aperta con isola e lampade a sospensione" } },
  { src: "/images/archviz/exterior-pavilion", category: "exterior", alt: { en: "Sunset render of a glass pavilion with a thin roof slab and reflecting pool", it: "Render al tramonto di un padiglione vetrato con copertura sottile e specchio d'acqua" } },
  { src: "/images/archviz/concept-section", category: "concept", alt: { en: "3D sectional model showing four floors and the stair", it: "Modello 3D in sezione con quattro piani e la scala" } },
];

const en = {
  metaTitle: "3D Renders & ArchViz for Architects",
  metaDescription:
    "Photorealistic interior and exterior renders, 3D modelling from CAD/BIM, 360° tours, photomontages and competition boards for architects and design studios.",
  name: "Architecture & 3D",
  h1: "Renders that win clients, competitions and approvals",
  lead:
    "Photorealistic visualisation for architects, studios and designers. Send us your DWG, Revit or SketchUp files: you get accurate models, convincing light and images ready for clients, planning boards and competitions.",
  ctaQuote: "Request a quote",
  ctaFiles: "Send your CAD/BIM files",
  formats: "We work from DWG, DXF, Revit, IFC, SketchUp, Rhino, PDF and hand sketches.",
  servicesTitle: "What we do for your studio",
  servicesText: "One partner for every image your project needs, from the first massing study to the final presentation.",
  services: [
    { title: "Photorealistic renders", text: "Interior and exterior images with physically correct materials and light, framed like architectural photography." },
    { title: "3D modelling from CAD, PDF or sketches", text: "Clean, accurate models built from your drawings, ready for rendering or to hand back to your team." },
    { title: "360° virtual tours and animations", text: "Walk-throughs and fly-overs that let clients understand space and sequence before a single wall is built." },
    { title: "Photomontages and site context", text: "Your project placed into real photos of the site, with matched perspective, light and shadows." },
    { title: "Presentations and competitions", text: "Hero images, diagrams and boards that tell the concept clearly, delivered to the competition deadline." },
    { title: "Surveys and as-built drawings", text: "On-site surveys turned into accurate plans, sections and elevations of the existing building, ready to design on." },
    { title: "Bills of quantities and estimates", text: "Priced bills of quantities and specifications, so you know the cost of the project before it goes to tender." },
  ],
  galleryTitle: "Selected visualisations",
  galleryText: "Placeholder images: real project renders are shared on request.",
  filters: { all: "All", interior: "Interiors", exterior: "Exteriors", concept: "3D concept" },
  open: "Open image",
  close: "Close",
  processTitle: "How we work",
  process: [
    { title: "Send the project", text: "Share DWG, Revit or SketchUp files, references and the views you need. We confirm price and timeline." },
    { title: "Draft: volumes and light", text: "A first low-res pass with cameras, massing and lighting, so the direction is agreed early." },
    { title: "Review", text: "You comment on materials, furniture and atmosphere. Two rounds of revisions are included." },
    { title: "High-resolution delivery", text: "Final renders up to 6K, ready for print, web and boards, with the source files if you need them." },
  ],
  formTitle: "Request a 3D quote",
  formSubtitle: "Tell us what you need and which files you have. We reply within one working day with price and timeline.",
  formPlaceholder: "Project type, number of views, references… Add a WeTransfer or Drive link to your files if you have one.",
  ctaTitle: "Have a deadline coming up?",
  ctaText: "Send us the drawings today: we confirm feasibility, price and delivery date within one working day.",
  homeEyebrow: "For architects & design studios",
  homeTitle: "Renders, surveys and cost plans",
  homeText: "Photorealistic renders and 3D models, on-site surveys and bills of quantities, built from your CAD and BIM files.",
  homeLink: "Discover Architecture & 3D",
};

const it: typeof en = {
  metaTitle: "Render 3D e visualizzazione per architetti",
  metaDescription:
    "Render fotorealistici di interni ed esterni, modelli 3D da CAD/BIM, tour 360°, fotoinserimenti e tavole per concorsi, per architetti e studi di progettazione.",
  name: "Architettura & 3D",
  h1: "Render che convincono clienti, giurie e commissioni",
  lead:
    "Visualizzazione fotorealistica per architetti, studi e progettisti. Inviaci i file DWG, Revit o SketchUp: ricevi modelli precisi, una luce credibile e immagini pronte per clienti, pratiche e concorsi.",
  ctaQuote: "Richiedi un preventivo",
  ctaFiles: "Invia i tuoi file CAD/BIM",
  formats: "Lavoriamo da DWG, DXF, Revit, IFC, SketchUp, Rhino, PDF e schizzi a mano.",
  servicesTitle: "Cosa facciamo per il tuo studio",
  servicesText: "Un solo partner per tutte le immagini del progetto, dal primo studio dei volumi alla presentazione finale.",
  services: [
    { title: "Render fotorealistici", text: "Interni ed esterni con materiali e luce fisicamente corretti, inquadrati come una fotografia di architettura." },
    { title: "Modellazione 3D da CAD, PDF o schizzi", text: "Modelli puliti e precisi costruiti dai tuoi disegni, pronti per il render o da restituire al tuo team." },
    { title: "Tour virtuali 360° e animazioni", text: "Percorsi e sorvoli che fanno capire spazi e sequenze al cliente prima di costruire un solo muro." },
    { title: "Fotoinserimenti e ambientazioni", text: "Il progetto inserito nelle foto reali del sito, con prospettiva, luce e ombre coerenti." },
    { title: "Presentazioni e concorsi", text: "Immagini chiave, schemi e tavole che raccontano il concept con chiarezza, consegnati entro la scadenza del bando." },
    { title: "Rilievi e restituzioni", text: "Rilievi sul posto restituiti in piante, sezioni e prospetti dello stato di fatto, precisi e pronti per progettare." },
    { title: "Computi metrici e preventivi", text: "Computi metrici estimativi e capitolati, per conoscere il costo dell'opera prima di andare in gara o in cantiere." },
  ],
  galleryTitle: "Visualizzazioni selezionate",
  galleryText: "Immagini segnaposto: i render dei progetti reali sono disponibili su richiesta.",
  filters: { all: "Tutti", interior: "Interni", exterior: "Esterni", concept: "Concept 3D" },
  open: "Apri immagine",
  close: "Chiudi",
  processTitle: "Come lavoriamo",
  process: [
    { title: "Invio del progetto", text: "Condividi file DWG, Revit o SketchUp, riferimenti e viste richieste. Ti confermiamo prezzo e tempi." },
    { title: "Bozza: volumi e luce", text: "Un primo passaggio a bassa risoluzione con camere, volumi e illuminazione, per concordare subito la direzione." },
    { title: "Revisione", text: "Commenti materiali, arredi e atmosfera. Sono incluse due revisioni." },
    { title: "Consegna in alta risoluzione", text: "Render finali fino a 6K, pronti per stampa, web e tavole, con i file sorgente se ti servono." },
  ],
  formTitle: "Richiedi un preventivo 3D",
  formSubtitle: "Dicci cosa ti serve e quali file hai. Ti rispondiamo entro un giorno lavorativo con prezzo e tempi.",
  formPlaceholder: "Tipo di progetto, numero di viste, riferimenti… Aggiungi un link WeTransfer o Drive ai file, se ce l'hai.",
  ctaTitle: "Hai una scadenza in arrivo?",
  ctaText: "Inviaci i disegni oggi: ti confermiamo fattibilità, prezzo e data di consegna entro un giorno lavorativo.",
  homeEyebrow: "Per architetti e studi di progettazione",
  homeTitle: "Render, rilievi e computi",
  homeText: "Render fotorealistici e modelli 3D, rilievi dello stato di fatto e computi metrici, dai tuoi file CAD e BIM.",
  homeLink: "Scopri Architettura & 3D",
};

export const archviz: Record<Locale, typeof en> = { en, it };
