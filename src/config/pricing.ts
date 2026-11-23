/**
 * Quote calculator pricing — INDICATIVE ranges in EUR.
 * ⚠️ Review these values: they are starting defaults, not LEKAVOX DIGITAL's official price list.
 * The calculator always shows the result as an orientative estimate, never as a quote.
 */
export type ProjectType = "landing" | "corporate" | "ecommerce" | "webapp" | "automation" | "ai" | "seo";
export type FeatureKey =
  | "multilingual"
  | "cms"
  | "blog"
  | "payments"
  | "booking"
  | "crm"
  | "api"
  | "chatbot"
  | "seoSetup"
  | "analytics";
export type Complexity = "basic" | "standard" | "advanced";

export const pricing = {
  currency: "EUR",
  /** Base price range and indicative duration (weeks) per project type. */
  types: {
    landing: { price: [1500, 3000], weeks: [2, 3], service: "website", page: "/web-development" },
    corporate: { price: [3000, 7000], weeks: [4, 8], service: "website", page: "/web-development" },
    ecommerce: { price: [6000, 15000], weeks: [6, 12], service: "ecommerce", page: "/web-development" },
    webapp: { price: [10000, 30000], weeks: [8, 16], service: "website", page: "/web-development" },
    automation: { price: [2000, 8000], weeks: [2, 6], service: "automation", page: "/business-automation" },
    ai: { price: [3000, 10000], weeks: [3, 8], service: "ai", page: "/artificial-intelligence" },
    seo: { price: [1000, 3000], weeks: [2, 6], service: "seo", page: "/digital-growth-seo" },
  } as Record<ProjectType, { price: [number, number]; weeks: [number, number]; service: string; page: string }>,
  /** Add-on ranges per feature. */
  features: {
    multilingual: { price: [800, 2000], weeks: 1 },
    cms: { price: [600, 1500], weeks: 0.5 },
    blog: { price: [400, 1000], weeks: 0.5 },
    payments: { price: [800, 2000], weeks: 1 },
    booking: { price: [800, 2500], weeks: 1 },
    crm: { price: [800, 2500], weeks: 1 },
    api: { price: [1500, 5000], weeks: 2 },
    chatbot: { price: [2000, 5000], weeks: 2 },
    seoSetup: { price: [600, 1500], weeks: 0.5 },
    analytics: { price: [300, 800], weeks: 0.5 },
  } as Record<FeatureKey, { price: [number, number]; weeks: number }>,
  complexity: { basic: 0.8, standard: 1, advanced: 1.4 } as Record<Complexity, number>,
} as const;

export interface Estimate {
  min: number;
  max: number;
  weeksMin: number;
  weeksMax: number;
  budgetBand: string; // matches BUDGET_OPTIONS in lib/validation
}

const round = (n: number) => Math.round(n / 500) * 500;

export function estimate(type: ProjectType, features: FeatureKey[], complexity: Complexity): Estimate {
  const t = pricing.types[type];
  const k = pricing.complexity[complexity];
  let min = t.price[0];
  let max = t.price[1];
  let weeks = 0;
  for (const f of features) {
    min += pricing.features[f].price[0];
    max += pricing.features[f].price[1];
    weeks += pricing.features[f].weeks;
  }
  min = Math.max(500, round(min * k));
  max = Math.max(min + 500, round(max * k));
  const weeksMin = Math.max(1, Math.round((t.weeks[0] + weeks * 0.5) * k));
  const weeksMax = Math.max(weeksMin + 1, Math.round((t.weeks[1] + weeks) * k));
  const mid = (min + max) / 2;
  const budgetBand =
    mid < 2500 ? "lt-2500" : mid < 5000 ? "2500-5000" : mid < 10000 ? "5000-10000" : mid < 25000 ? "10000-25000" : "gt-25000";
  return { min, max, weeksMin, weeksMax, budgetBand };
}
