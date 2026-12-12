/** Every indexable route (locale-less). Used by sitemap, navigation and tests. */
export const staticRoutes = [
  { path: "", priority: 1.0, changeFrequency: "weekly" },
  { path: "/web-development", priority: 0.9, changeFrequency: "monthly" },
  { path: "/business-automation", priority: 0.9, changeFrequency: "monthly" },
  { path: "/artificial-intelligence", priority: 0.9, changeFrequency: "monthly" },
  { path: "/digital-growth-seo", priority: 0.9, changeFrequency: "monthly" },
  { path: "/architecture-3d", priority: 0.9, changeFrequency: "monthly" },
  { path: "/portfolio", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/quote-calculator", priority: 0.7, changeFrequency: "monthly" },
  { path: "/seo-audit", priority: 0.7, changeFrequency: "monthly" },
  { path: "/project-questionnaire", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/cookie-policy", priority: 0.2, changeFrequency: "yearly" },
] as const;

export type ServiceSlug = "web-development" | "business-automation" | "artificial-intelligence" | "digital-growth-seo";
export const serviceSlugs: ServiceSlug[] = [
  "web-development",
  "business-automation",
  "artificial-intelligence",
  "digital-growth-seo",
];
