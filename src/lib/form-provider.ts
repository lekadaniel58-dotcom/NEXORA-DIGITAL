/**
 * Client-side delivery of the quote form through a hosted form backend.
 * Needed on static hosting (GitHub Pages) where there is no server/API route.
 *
 *  NEXT_PUBLIC_FORM_PROVIDER = "web3forms" | "formspree"
 *  NEXT_PUBLIC_FORM_KEY      = Web3Forms access key  |  Formspree form ID (e.g. "xyzabcd")
 *
 * Both values are public by design (the provider only ever delivers to the
 * inbox registered with that key). Spam protection: honeypot + timing + local
 * throttling here, plus the provider's own server-side spam filtering and validation.
 */
import type { LeadInput } from "./validation";
import { brand } from "@/config/brand";

export type FormProvider = "web3forms" | "formspree";

export const formProvider = (process.env.NEXT_PUBLIC_FORM_PROVIDER || "") as FormProvider | "";
export const formKey = process.env.NEXT_PUBLIC_FORM_KEY || "";
export const providerConfigured = Boolean(formProvider && formKey);

export interface ProviderResult {
  ok: boolean;
  error?: "rate_limited" | "delivery_failed" | "not_configured";
}

const THROTTLE_KEY = "lv_form_sends";
/** Max 3 submissions per hour per browser (best-effort; providers rate-limit server-side too). */
function throttled(): boolean {
  try {
    const now = Date.now();
    const list = (JSON.parse(localStorage.getItem(THROTTLE_KEY) || "[]") as number[]).filter((t) => now - t < 3600_000);
    if (list.length >= 3) return true;
    list.push(now);
    localStorage.setItem(THROTTLE_KEY, JSON.stringify(list));
  } catch {
    /* storage unavailable: skip local throttling */
  }
  return false;
}

/** Generic delivery of any form through the configured provider. */
export async function deliverViaProvider(opts: {
  subject: string;
  replyTo: string;
  name: string;
  fields: Record<string, string>;
  honeypot: string;
}): Promise<ProviderResult> {
  if (!providerConfigured) return { ok: false, error: "not_configured" };
  if (opts.honeypot) return { ok: true }; // bot: silently ignore
  if (throttled()) return { ok: false, error: "rate_limited" };
  try {
    let res: Response;
    if (formProvider === "web3forms") {
      res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: formKey,
          subject: opts.subject,
          from_name: `${brand.name} website`,
          name: opts.name,
          email: opts.replyTo, // used as reply-to
          botcheck: false,
          ...opts.fields,
        }),
      });
    } else {
      res = await fetch(`https://formspree.io/f/${encodeURIComponent(formKey)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: opts.subject, _replyto: opts.replyTo, email: opts.replyTo, _gotcha: "", ...opts.fields }),
      });
    }
    if (res.status === 429) return { ok: false, error: "rate_limited" };
    const data = (await res.json().catch(() => ({}))) as { success?: boolean; ok?: boolean };
    return res.ok && (data.success === true || data.ok === true) ? { ok: true } : { ok: false, error: "delivery_failed" };
  } catch {
    return { ok: false, error: "delivery_failed" };
  }
}

export async function sendViaProvider(
  lead: LeadInput,
  labels: { service: string; budget: string; archService?: string; timeline?: string; fileFormat?: string },
  honeypot: string,
): Promise<ProviderResult> {
  return deliverViaProvider({
    subject: `New request: ${labels.service} — ${lead.fullName}${lead.company ? ` (${lead.company})` : ""}`,
    replyTo: lead.email,
    name: lead.fullName,
    honeypot,
    fields: {
      "Full name": lead.fullName,
      Company: lead.company || "—",
      "Business email": lead.email,
      Country: lead.country || "—",
      Phone: lead.phone || "—",
      Service: labels.service,
      "Estimated budget": labels.budget,
      ...(labels.archService && { "3D service": labels.archService, Timeline: labels.timeline || "—", "Source files": labels.fileFormat || "—" }),
      Language: lead.locale.toUpperCase(),
      "Project description": lead.description,
      "Privacy consent": lead.consent ? "Yes" : "No",
    },
  });
}
