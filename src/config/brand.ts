/**
 * DANTON DIGITAL — single source of truth for brand & business data.
 * Change the name, payoff, contacts or logo HERE: every component, page,
 * metadata tag, JSON-LD block, email and manifest reads from this file.
 *
 * Values that are not known yet (definitive domain, public email, legal data,
 * social profiles) come from environment variables, so nothing is invented.
 */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

/** Sub-path the site is served from (e.g. "/NEXORA-DIGITAL" on GitHub Pages, "" on a custom domain). */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Prefix a public asset path (e.g. "/images/x.webp") with the base path. */
export const asset = (path: string) => `${basePath}${path}`;

const social = {
  linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "",
  instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || "",
  facebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || "",
  x: process.env.NEXT_PUBLIC_SOCIAL_X || "",
  github: process.env.NEXT_PUBLIC_SOCIAL_GITHUB || "",
};

export const brand = {
  /** Full brand name as displayed. */
  name: "DANTON DIGITAL",
  /** Two parts used by the wordmark. */
  wordmark: { primary: "danton", secondary: "digital" },
  shortName: "DANTON",
  payoff: "We Build. We Automate. We Innovate.",

  /** Public URL (canonical, sitemap, OG). Set NEXT_PUBLIC_SITE_URL when the own domain is ready. */
  url: resolveSiteUrl(),

  whatsapp: {
    number: "+393883231455",
    display: "+39 388 323 1455",
    /** Pre-filled WhatsApp message, in the language of the page the visitor is on. */
    messages: {
      en: "Hello DANTON DIGITAL, I'm interested in your digital services. I'd like to discuss a project.",
      it: "Buongiorno DANTON DIGITAL, vorrei informazioni sui vostri servizi digitali e parlarvi di un progetto.",
    },
  },

  /** The two partners, in the order of `about.team` in content/pages.ts. Name and photo appear on the About page only when set.
   *  Photo: path without extension of an image made with scripts/optimize-images.mjs, e.g. "/images/about/name". */
  team: [
    { name: "", photo: "" },
    { name: "", photo: "" },
  ],

  /** Optional public email, shown only when set. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",

  /** Logo raster files (public/brand/) for places that need an image: Open Graph, structured data, app icons.
   *  On the pages themselves the wordmark is live text (components/ui/Logo.tsx). */
  logo: {
    /** JPEG of the wordmark (Open Graph, structured data). */
    jpg: "/brand/danton-logo-1200.jpg",
    /** Small wordmark for the static fallback pages. */
    sm: "/brand/danton-logo-sm.png",
    /** Square app icons (manifest). */
    icon192: "/brand/danton-icon-192.png",
    icon512: "/brand/danton-icon-512.png",
  },

  /** Social profiles: only non-empty ones are rendered and added to schema.org sameAs. */
  social,

  /** Legal/business data, shown only when set. */
  legal: {
    entity: process.env.NEXT_PUBLIC_LEGAL_ENTITY || "",
    address: process.env.NEXT_PUBLIC_LEGAL_ADDRESS || "",
    vat: process.env.NEXT_PUBLIC_VAT_NUMBER || "",
  },

  colors: { black: "#060200", blue: "#B1DEF1", red: "#DF0A21", white: "#FFFFFF" },
} as const;

export const socialLinks = () =>
  (Object.entries(brand.social) as [keyof typeof social, string][]).filter(([, url]) => url);

/** WhatsApp chat link with the pre-filled message in the given site language ("en" or "it"). */
export function whatsappLink(lang: "en" | "it" = "en", message: string = brand.whatsapp.messages[lang]): string {
  return `https://wa.me/${brand.whatsapp.number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
