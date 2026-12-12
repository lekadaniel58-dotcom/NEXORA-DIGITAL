/**
 * Lead form validation — shared by the browser (instant feedback) and the
 * API route (authoritative server-side validation). Dependency-free on purpose.
 */
export const SERVICE_OPTIONS = ["website", "ecommerce", "automation", "ai", "seo", "archviz", "other"] as const;
export const BUDGET_OPTIONS = ["lt-1000", "1000-2500", "2500-5000", "5000-10000", "gt-10000", "unsure"] as const;

/** Extra details asked only when service is "archviz" (Architecture & 3D). */
export const ARCH_SERVICE_OPTIONS = ["render", "modeling", "tour", "photomontage", "competition"] as const;
export const TIMELINE_OPTIONS = ["urgent", "2-weeks", "1-month", "flexible"] as const;
export const FILE_FORMAT_OPTIONS = ["dwg", "revit", "sketchup", "rhino", "pdf", "other"] as const;
export type ArchServiceOption = (typeof ARCH_SERVICE_OPTIONS)[number];
export type TimelineOption = (typeof TIMELINE_OPTIONS)[number];
export type FileFormatOption = (typeof FILE_FORMAT_OPTIONS)[number];

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];
export type BudgetOption = (typeof BUDGET_OPTIONS)[number];

export interface LeadInput {
  fullName: string;
  company: string;
  email: string;
  country: string;
  phone: string;
  service: ServiceOption;
  budget: BudgetOption;
  description: string;
  /** Empty unless service is "archviz". */
  archService: ArchServiceOption | "";
  timeline: TimelineOption | "";
  fileFormat: FileFormatOption | "";
  consent: boolean;
  locale: "en" | "it";
}

export type FieldError = "required" | "email" | "phone" | "tooShort" | "tooLong" | "consent" | "invalid";
export type FieldErrors = Partial<Record<keyof LeadInput, FieldError>>;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
const PHONE_RE = /^\+?[0-9\s().-]{6,24}$/;

const LIMITS = {
  fullName: 100,
  company: 120,
  email: 160,
  country: 80,
  phone: 30,
  description: 4000,
} as const;

/** Collapses control characters & trims. Keeps newlines only for description. */
function clean(value: unknown, multiline = false): string {
  if (typeof value !== "string") return "";
  // eslint-disable-next-line no-control-regex
  const stripped = multiline ? value.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "") : value.replace(/[\u0000-\u001F\u007F]/g, " ");
  return stripped.trim();
}

export function normalizeLead(raw: Record<string, unknown>): LeadInput {
  return {
    fullName: clean(raw.fullName).replace(/\s+/g, " "),
    company: clean(raw.company).replace(/\s+/g, " "),
    email: clean(raw.email).toLowerCase(),
    country: clean(raw.country).replace(/\s+/g, " "),
    phone: clean(raw.phone),
    service: clean(raw.service) as ServiceOption,
    // Budget is optional: no answer is stored as "unsure" (also keeps the DB check constraint happy).
    budget: (clean(raw.budget) || "unsure") as BudgetOption,
    description: clean(raw.description, true),
    archService: (clean(raw.service) === "archviz" ? clean(raw.archService) : "") as LeadInput["archService"],
    timeline: (clean(raw.service) === "archviz" ? clean(raw.timeline) : "") as LeadInput["timeline"],
    fileFormat: (clean(raw.service) === "archviz" ? clean(raw.fileFormat) : "") as LeadInput["fileFormat"],
    consent: raw.consent === true || raw.consent === "true" || raw.consent === "on",
    locale: raw.locale === "it" ? "it" : "en",
  };
}

export function validateLead(lead: LeadInput): FieldErrors {
  const e: FieldErrors = {};
  if (!lead.fullName || lead.fullName.length < 2) e.fullName = "required";
  else if (lead.fullName.length > LIMITS.fullName) e.fullName = "tooLong";

  if (lead.company.length > LIMITS.company) e.company = "tooLong";

  if (!lead.email) e.email = "required";
  else if (lead.email.length > LIMITS.email || !EMAIL_RE.test(lead.email)) e.email = "email";

  if (lead.country.length > LIMITS.country) e.country = "tooLong";

  if (lead.phone && !PHONE_RE.test(lead.phone)) e.phone = "phone";

  if (!lead.service) e.service = "required";
  else if (!SERVICE_OPTIONS.includes(lead.service)) e.service = "invalid";

  if (!BUDGET_OPTIONS.includes(lead.budget)) e.budget = "invalid";

  if (!lead.description) e.description = "required";
  else if (lead.description.length < 20) e.description = "tooShort";
  else if (lead.description.length > LIMITS.description) e.description = "tooLong";

  if (lead.service === "archviz") {
    if (!lead.archService) e.archService = "required";
    else if (!ARCH_SERVICE_OPTIONS.includes(lead.archService)) e.archService = "invalid";
    if (lead.timeline && !TIMELINE_OPTIONS.includes(lead.timeline)) e.timeline = "invalid";
    if (lead.fileFormat && !FILE_FORMAT_OPTIONS.includes(lead.fileFormat)) e.fileFormat = "invalid";
  }

  if (!lead.consent) e.consent = "consent";
  return e;
}

/** Heuristic spam signals on top of honeypot / timing / rate limiting. */
export function looksLikeSpam(lead: LeadInput): boolean {
  const links = (lead.description.match(/https?:\/\//gi) || []).length;
  if (links > 3) return true;
  if (/\[url=|<a\s+href/i.test(lead.description)) return true;
  if (/https?:\/\//i.test(lead.fullName) || /https?:\/\//i.test(lead.company)) return true;
  return false;
}

export const MIN_FILL_TIME_MS = 3000;

/* ---------------- SEO audit request ---------------- */
export const AUDIT_GOALS = ["traffic", "leads", "international", "technical", "launch", "other"] as const;
export type AuditGoal = (typeof AUDIT_GOALS)[number];

export interface AuditInput {
  url: string;
  name: string;
  email: string;
  goal: AuditGoal;
  notes: string;
  consent: boolean;
  locale: "en" | "it";
}
export type AuditErrors = Partial<Record<keyof AuditInput, FieldError | "url">>;

export function normalizeAudit(raw: Record<string, unknown>): AuditInput {
  let url = clean(raw.url);
  if (url && !/^https?:\/\//i.test(url)) url = `https://${url}`;
  return {
    url,
    name: clean(raw.name).replace(/\s+/g, " "),
    email: clean(raw.email).toLowerCase(),
    goal: clean(raw.goal) as AuditGoal,
    notes: clean(raw.notes, true),
    consent: raw.consent === true || raw.consent === "true" || raw.consent === "on",
    locale: raw.locale === "it" ? "it" : "en",
  };
}

export function validateAudit(a: AuditInput): AuditErrors {
  const e: AuditErrors = {};
  if (!a.url) e.url = "required";
  else {
    try {
      const u = new URL(a.url);
      if (!/^https?:$/.test(u.protocol) || !u.hostname.includes(".") || a.url.length > 300) e.url = "url";
    } catch {
      e.url = "url";
    }
  }
  if (!a.name || a.name.length < 2) e.name = "required";
  else if (a.name.length > 100) e.name = "tooLong";
  if (!a.email) e.email = "required";
  else if (a.email.length > 160 || !EMAIL_RE.test(a.email)) e.email = "email";
  if (!a.goal) e.goal = "required";
  else if (!AUDIT_GOALS.includes(a.goal)) e.goal = "invalid";
  if (a.notes.length > 2000) e.notes = "tooLong";
  if (!a.consent) e.consent = "consent";
  return e;
}
