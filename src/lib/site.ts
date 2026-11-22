/**
 * Central brand & business configuration.
 * Values that are not yet known (legal address, VAT number, public email…)
 * are read from environment variables so nothing is invented in code.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const site = {
  name: "NEXORA DIGITAL",
  shortName: "NEXORA",
  founder: "Daniel Leka",
  url: resolveSiteUrl(),
  whatsappNumber: "+393883231455",
  whatsappDisplay: "+39 388 323 1455",
  whatsappMessage:
    "Hello NEXORA DIGITAL, I'm interested in your digital services. I'd like to discuss a project.",
  /** Optional public contact email (e.g. hello@yourdomain.com). Hidden if not set. */
  publicEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  /** Optional legal data shown in Privacy Policy / footer. Hidden if not set. */
  legal: {
    entity: process.env.NEXT_PUBLIC_LEGAL_ENTITY || "",
    address: process.env.NEXT_PUBLIC_LEGAL_ADDRESS || "",
    vat: process.env.NEXT_PUBLIC_VAT_NUMBER || "",
  },
  colors: {
    bg: "#07090F",
    blue: "#386BFF",
    violet: "#8757FF",
    white: "#FFFFFF",
    grey: "#A5A9B5",
  },
} as const;

export function whatsappLink(message: string = site.whatsappMessage): string {
  return `https://wa.me/${site.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
