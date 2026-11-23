import type { Locale } from "@/lib/i18n";
import type { ServiceSlug } from "@/lib/routes";

/** Inline syntax supported in text: **bold** and [label](/internal-path or https://…). Internal paths get the locale prefix automatically. */
export type Block =
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "img"; src: string; alt: string; caption?: string };

export interface PostLocaleContent {
  title: string;
  coverAlt: string;
  metaTitle: string;
  description: string;
  excerpt: string;
  body: Block[];
}

export const BLOG_CATEGORIES = ["web", "ai", "automation", "seo", "ecommerce", "technology"] as const;
export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export interface Post {
  slug: string;
  category: BlogCategory;
  published: string;
  updated: string;
  readingTime: Record<Locale, number>;
  relatedService: ServiceSlug;
  /** Cover image (path without extension, see scripts/optimize-images.mjs). */
  cover: string;
  content: Record<Locale, PostLocaleContent>;
}

export const blogCategoryLabels: Record<Locale, Record<BlogCategory, string>> = {
  en: { web: "Web Development", ai: "Artificial Intelligence", automation: "Business Automation", seo: "SEO & Digital Marketing", ecommerce: "E-commerce", technology: "Technology & Innovation" },
  it: { web: "Sviluppo Web", ai: "Intelligenza Artificiale", automation: "Automazione Aziendale", seo: "SEO e Digital Marketing", ecommerce: "E-commerce", technology: "Tecnologia e Innovazione" },
};

/** Service page related to each category (used when a category has no articles yet). */
export const categoryService: Record<BlogCategory, string> = {
  web: "/web-development",
  ai: "/artificial-intelligence",
  automation: "/business-automation",
  seo: "/digital-growth-seo",
  ecommerce: "/web-development",
  technology: "/about",
};
