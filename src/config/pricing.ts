/**
 * Quote calculator pricing — ESTIMATED ranges in EUR, VAT excluded.
 * Calibrated on the Italian market for a founder-led studio / experienced freelancer
 * (not a large agency), so the figures stay realistic and never inflated.
 * The calculator always presents the result as an estimated price: the final price is
 * agreed directly with the client once the project is understood in detail.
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
    landing: { price: [600, 1500], weeks: [1, 2], service: "website", page: "/web-development" },
    corporate: { price: [1000, 2500], weeks: [2, 4], service: "website", page: "/web-development" },
    ecommerce: { price: [2000, 5000], weeks: [4, 8], service: "ecommerce", page: "/web-development" },
    webapp: { price: [3500, 10000], weeks: [6, 12], service: "website", page: "/web-development" },
    automation: { price: [800, 3000], weeks: [1, 4], service: "automation", page: "/business-automation" },
    ai: { price: [1500, 4500], weeks: [2, 5], service: "ai", page: "/artificial-intelligence" },
    seo: { price: [500, 1500], weeks: [2, 6], service: "seo", page: "/digital-growth-seo" },
  } as Record<ProjectType, { price: [number, number]; weeks: [number, number]; service: string; page: string }>,
  /** Add-on ranges per feature. */
  features: {
    multilingual: { price: [300, 800], weeks: 0.5 },
    cms: { price: [250, 600], weeks: 0.5 },
    blog: { price: [200, 500], weeks: 0.5 },
    payments: { price: [400, 900], weeks: 0.5 },
    booking: { price: [400, 1000], weeks: 1 },
    crm: { price: [400, 1000], weeks: 1 },
    api: { price: [600, 2000], weeks: 1.5 },
    chatbot: { price: [800, 2000], weeks: 1.5 },
    seoSetup: { price: [200, 500], weeks: 0.5 },
    analytics: { price: [150, 350], weeks: 0.25 },
  } as Record<FeatureKey, { price: [number, number]; weeks: number }>,
  complexity: { basic: 0.85, standard: 1, advanced: 1.3 } as Record<Complexity, number>,
} as const;

export interface Estimate {
  min: number;
  max: number;
  weeksMin: number;
  weeksMax: number;
  budgetBand: string; // matches BUDGET_OPTIONS in lib/validation
}

const round = (n: number) => Math.round(n / 100) * 100;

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
  min = Math.max(400, round(min * k));
  max = Math.max(min + 300, round(max * k));
  const weeksMin = Math.max(1, Math.round((t.weeks[0] + weeks * 0.5) * k));
  const weeksMax = Math.max(weeksMin + 1, Math.round((t.weeks[1] + weeks) * k));
  const mid = (min + max) / 2;
  const budgetBand =
    mid < 1000 ? "lt-1000" : mid < 2500 ? "1000-2500" : mid < 5000 ? "2500-5000" : mid < 10000 ? "5000-10000" : "gt-10000";
  return { min, max, weeksMin, weeksMax, budgetBand };
}
