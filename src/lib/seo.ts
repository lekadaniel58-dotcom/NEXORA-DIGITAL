import type { Metadata } from "next";
import { site } from "./site";
import { brand, socialLinks } from "@/config/brand";
import { locales, localeMeta, lp, type Locale, defaultLocale } from "./i18n";

/** Static hosting (GitHub Pages) serves pages as "/path/" — canonical URLs must match exactly. */
const trailingSlash = process.env.NEXT_PUBLIC_TRAILING_SLASH === "true";

export function absoluteUrl(path = ""): string {
  const isPage = !/[.#?]/.test(path.split("/").pop() || "") && !path.includes("#");
  const p = trailingSlash && isPage && !path.endsWith("/") ? `${path}/` : path;
  return `${site.url}${p}`;
}

/** Static social preview image (JPEG 1200×630) per language, in /public/og/. */
export const ogImage = (locale: Locale) => absoluteUrl(`/og/lekavox-${locale}.jpg`);

export function alternatesFor(path: string, locale: Locale): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeMeta[l].hreflang] = absoluteUrl(lp(l, path));
  languages["x-default"] = absoluteUrl(lp(defaultLocale, path));
  return { canonical: absoluteUrl(lp(locale, path)), languages };
}

interface BuildMetaInput {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
  /** Use the title exactly as given (skip the "| brand name" template). */
  absoluteTitle?: boolean;
}

export function buildMetadata(input: BuildMetaInput): Metadata {
  const { locale, path, title, description, type = "website" } = input;
  const url = absoluteUrl(lp(locale, path));
  const fullTitle = input.absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: input.absoluteTitle ? { absolute: title } : title,
    description,
    alternates: alternatesFor(path, locale),
    openGraph: {
      type,
      url,
      title: fullTitle,
      description,
      siteName: site.name,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeMeta[l].ogLocale),
      images: [{ url: ogImage(locale), width: 1200, height: 630, alt: `${site.name} — ${brand.payoff}`, type: "image/jpeg" }],
      ...(type === "article" ? { publishedTime: input.publishedTime, modifiedTime: input.modifiedTime, authors: [site.founder] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage(locale)],
    },
    robots: input.noindex || process.env.NEXT_PUBLIC_NOINDEX === "true" ? { index: false, follow: true } : undefined,
  };
}

/* ---------------- JSON-LD builders ---------------- */

export const orgId = () => absoluteUrl("/#organization");
export const websiteId = () => absoluteUrl("/#website");

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId(),
    name: site.name,
    url: site.url,
    logo: absoluteUrl(brand.logo.jpg),
    image: absoluteUrl(brand.logo.jpg),
    ...(socialLinks().length ? { sameAs: socialLinks().map(([, u]) => u) } : {}),
    slogan: brand.payoff,
    founder: { "@type": "Person", name: site.founder },
    areaServed: "Worldwide",
    knowsAbout: [
      "Web Development",
      "Business Process Automation",
      "Artificial Intelligence",
      "AI Chatbot Development",
      "E-commerce Development",
      "Search Engine Optimization",
      "Digital Transformation",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: site.whatsappNumber,
        availableLanguage: ["English", "Italian"],
        ...(site.publicEmail ? { email: site.publicEmail } : {}),
      },
    ],
  };
}

export function websiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId(),
    url: site.url,
    name: site.name,
    inLanguage: locales.map((l) => localeMeta[l].hreflang),
    publisher: { "@id": orgId() },
    description:
      locale === "it"
        ? "Agenzia digitale internazionale: sviluppo web, automazione aziendale e soluzioni di intelligenza artificiale."
        : "International digital agency: web development, business automation and artificial intelligence solutions.",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[], locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(lp(locale, item.path)),
    })),
  };
}

export function serviceSchema(opts: { name: string; description: string; path: string; locale: Locale; offers: string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(lp(opts.locale, opts.path)),
    provider: { "@id": orgId() },
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: opts.name,
      itemListElement: opts.offers.map((o) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: o } })),
    },
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function articleSchema(opts: {
  title: string;
  description: string;
  path: string;
  locale: Locale;
  published: string;
  modified: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.title,
    description: opts.description,
    inLanguage: localeMeta[opts.locale].hreflang,
    datePublished: opts.published,
    dateModified: opts.modified,
    mainEntityOfPage: absoluteUrl(lp(opts.locale, opts.path)),
    image: opts.image ? absoluteUrl(opts.image) : ogImage(opts.locale),
    author: { "@type": "Person", name: site.founder },
    publisher: { "@id": orgId() },
  };
}
