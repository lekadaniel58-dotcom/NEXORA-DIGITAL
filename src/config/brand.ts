/**
 * LEKAVOX DIGITAL — single source of truth for brand & business data.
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
  name: "LEKAVOX DIGITAL",
  /** Two parts used by the wordmark. */
  wordmark: { primary: "LEKAVOX", secondary: "DIGITAL" },
  shortName: "LEKAVOX",
  founder: "Daniel Leka",
  payoff: "We Build. We Automate. We Innovate.",

  /** Public URL (canonical, sitemap, OG). Set NEXT_PUBLIC_SITE_URL when the own domain is ready. */
  url: resolveSiteUrl(),

  whatsapp: {
    number: "+393883231455",
    display: "+39 388 323 1455",
    message: "Hello LEKAVOX DIGITAL, I'm interested in your digital services. I'd like to discuss a project.",
  },

  /** Optional public email, shown only when set. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",

  logo: { mark: "/logo.svg", favicon: "/icon.svg" },

  /** Social profiles: only non-empty ones are rendered and added to schema.org sameAs. */
  social,

  /** Legal/business data, shown only when set. */
  legal: {
    entity: process.env.NEXT_PUBLIC_LEGAL_ENTITY || "",
    address: process.env.NEXT_PUBLIC_LEGAL_ADDRESS || "",
    vat: process.env.NEXT_PUBLIC_VAT_NUMBER || "",
  },

  colors: { bg: "#07090F", blue: "#386BFF", violet: "#8757FF", white: "#FFFFFF", grey: "#A5A9B5" },
} as const;

export const socialLinks = () =>
  (Object.entries(brand.social) as [keyof typeof social, string][]).filter(([, url]) => url);

export function whatsappLink(message: string = brand.whatsapp.message): string {
  return `https://wa.me/${brand.whatsapp.number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
