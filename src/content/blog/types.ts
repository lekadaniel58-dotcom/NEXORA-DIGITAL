import type { Locale } from "@/lib/i18n";
import type { ServiceSlug } from "@/lib/routes";

/** Inline syntax supported in text: **bold** and [label](/internal-path or https://…). Internal paths get the locale prefix automatically. */
export type Block =
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

export interface PostLocaleContent {
  title: string;
  metaTitle: string;
  description: string;
  excerpt: string;
  body: Block[];
}

export interface Post {
  slug: string;
  category: "web" | "automation" | "ai" | "seo" | "ecommerce" | "transformation" | "technology";
  published: string;
  updated: string;
  readingTime: Record<Locale, number>;
  relatedService: ServiceSlug;
  content: Record<Locale, PostLocaleContent>;
}

export const blogCategoryLabels: Record<Locale, Record<Post["category"], string>> = {
  en: { web: "Web Development", automation: "Business Automation", ai: "Artificial Intelligence", seo: "SEO", ecommerce: "E-commerce", transformation: "Digital Transformation", technology: "Technology" },
  it: { web: "Sviluppo Web", automation: "Automazione Aziendale", ai: "Intelligenza Artificiale", seo: "SEO", ecommerce: "E-commerce", transformation: "Trasformazione Digitale", technology: "Tecnologia" },
};
