/**
 * Project questionnaire ("Questionario per il nuovo sito web"): structure + validation.
 * Shared by the browser and the API route. Dependency-free on purpose (unit-tested with node --test).
 * Labels live in src/content/questionnaire.ts, keyed by the ids below.
 */
import type { FieldError } from "./validation";

export const Q_CHOICES = {
  mainAction: ["call", "whatsapp", "form", "quote", "booking", "buy", "visit"],
  pages: ["home", "about", "services", "products", "gallery", "reviews", "blog", "faq", "contacts"],
  mood: ["elegant", "modern", "dynamic", "reliable", "warm", "technical", "luxury", "minimal"],
  features: ["contactForm", "whatsapp", "booking", "quote", "ecommerce", "clientArea", "newsletter", "social", "googleReviews", "map"],
  aftercare: ["monthly", "onDemand", "selfManaged"],
} as const;

export type ChoiceId = keyof typeof Q_CHOICES;

export const Q_QUESTIONS = [
  "activity", "difference", "whyNow", "success",
  "customer", "area", "languages", "device", "channels",
  "otherPages", "logo", "texts", "photos", "catalogue", "updates",
  "brandColors", "likedSites", "dislikedSite", "competitors",
  "ecommerce", "integrations", "special",
  "domain", "hosting", "emails", "credentials", "currentSite", "analytics", "ads",
  "policies", "companyData",
  "budget", "deadline", "decisionMaker", "notes",
] as const;

export type QuestionId = (typeof Q_QUESTIONS)[number];

export type QItem = { kind: "q"; id: QuestionId } | { kind: "c"; id: ChoiceId };

const q = (id: QuestionId): QItem => ({ kind: "q", id });
const c = (id: ChoiceId): QItem => ({ kind: "c", id });

/** Order of sections and items, as shown in the form and in the notification. */
export const Q_SECTIONS = [
  { id: "business", items: [q("activity"), q("difference"), q("whyNow"), q("success"), c("mainAction")] },
  { id: "audience", items: [q("customer"), q("area"), q("languages"), q("device"), q("channels")] },
  { id: "content", items: [c("pages"), q("otherPages"), q("logo"), q("texts"), q("photos"), q("catalogue"), q("updates")] },
  { id: "style", items: [q("brandColors"), q("likedSites"), q("dislikedSite"), q("competitors"), c("mood")] },
  { id: "features", items: [c("features"), q("ecommerce"), q("integrations"), q("special")] },
  { id: "technical", items: [q("domain"), q("hosting"), q("emails"), q("credentials"), q("currentSite"), q("analytics"), q("ads")] },
  { id: "legal", items: [q("policies"), q("companyData")] },
  { id: "budget", items: [q("budget"), q("deadline"), q("decisionMaker"), c("aftercare"), q("notes")] },
] as const satisfies readonly { id: string; items: readonly QItem[] }[];

export type SectionId = (typeof Q_SECTIONS)[number]["id"];

export const CONTACT_FIELDS = ["name", "company", "sector", "city", "phone", "email"] as const;
export type ContactField = (typeof CONTACT_FIELDS)[number];

export const ANSWER_MAX = 1500;
const CONTACT_MAX: Record<ContactField, number> = { name: 100, company: 120, sector: 120, city: 80, phone: 30, email: 160 };

export interface QuestionnaireInput {
  name: string;
  company: string;
  sector: string;
  city: string;
  phone: string;
  email: string;
  answers: Partial<Record<QuestionId, string>>;
  choices: Partial<Record<ChoiceId, string[]>>;
  consent: boolean;
  locale: "en" | "it";
}

export type QuestionnaireErrors = Partial<Record<ContactField | QuestionId | "consent", FieldError>>;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
const PHONE_RE = /^\+?[0-9\s().-]{6,24}$/;

function clean(value: unknown, multiline = false): string {
  if (typeof value !== "string") return "";
  // eslint-disable-next-line no-control-regex
  const stripped = multiline ? value.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "") : value.replace(/[\u0000-\u001F\u007F]/g, " ");
  return stripped.trim();
}

const obj = (v: unknown): Record<string, unknown> => (v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {});

export function normalizeQuestionnaire(raw: Record<string, unknown>): QuestionnaireInput {
  const rawAnswers = obj(raw.answers);
  const rawChoices = obj(raw.choices);
  const answers: QuestionnaireInput["answers"] = {};
  for (const id of Q_QUESTIONS) {
    const v = clean(rawAnswers[id], true);
    if (v) answers[id] = v;
  }
  const choices: QuestionnaireInput["choices"] = {};
  for (const id of Object.keys(Q_CHOICES) as ChoiceId[]) {
    const allowed = Q_CHOICES[id] as readonly string[];
    const v = rawChoices[id];
    const picked = (Array.isArray(v) ? v : []).filter((x): x is string => typeof x === "string" && allowed.includes(x));
    // Keep the canonical order and drop duplicates.
    const list = allowed.filter((o) => picked.includes(o));
    if (list.length) choices[id] = list;
  }
  return {
    name: clean(raw.name).replace(/\s+/g, " "),
    company: clean(raw.company).replace(/\s+/g, " "),
    sector: clean(raw.sector).replace(/\s+/g, " "),
    city: clean(raw.city).replace(/\s+/g, " "),
    phone: clean(raw.phone),
    email: clean(raw.email).toLowerCase(),
    answers,
    choices,
    consent: raw.consent === true || raw.consent === "true" || raw.consent === "on",
    locale: raw.locale === "it" ? "it" : "en",
  };
}

export function validateQuestionnaire(a: QuestionnaireInput): QuestionnaireErrors {
  const e: QuestionnaireErrors = {};
  if (!a.name || a.name.length < 2) e.name = "required";
  for (const k of ["name", "company", "sector", "city"] as const) if (!e[k] && a[k].length > CONTACT_MAX[k]) e[k] = "tooLong";
  if (!a.email) e.email = "required";
  else if (a.email.length > CONTACT_MAX.email || !EMAIL_RE.test(a.email)) e.email = "email";
  if (a.phone && !PHONE_RE.test(a.phone)) e.phone = "phone";
  for (const id of Q_QUESTIONS) if ((a.answers[id]?.length ?? 0) > ANSWER_MAX) e[id] = "tooLong";
  if (!a.consent) e.consent = "consent";
  return e;
}

/** Heuristic spam signals on top of honeypot / timing / rate limiting. */
export function questionnaireLooksLikeSpam(a: QuestionnaireInput): boolean {
  const text = Object.values(a.answers).join("\n");
  if ((text.match(/https?:\/\//gi) || []).length > 12) return true;
  if (/\[url=|<a\s+href/i.test(text)) return true;
  if (/https?:\/\//i.test(a.name) || /https?:\/\//i.test(a.company)) return true;
  return false;
}
