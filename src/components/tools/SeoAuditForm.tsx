"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AUDIT_GOALS, MIN_FILL_TIME_MS, normalizeAudit, validateAudit, type AuditErrors, type AuditInput } from "@/lib/validation";
import { deliverViaProvider, providerConfigured } from "@/lib/form-provider";
import type { ToolsDict } from "@/content/tools";
import type { UIDict } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { ArrowRight, Check } from "@/components/ui/Icons";

const STATIC_HOSTING = process.env.NEXT_PUBLIC_STATIC_PREVIEW === "true";

export function SeoAuditForm({ t, f, locale, whatsappHref }: { t: ToolsDict["audit"]["form"]; f: UIDict["form"]; locale: Locale; whatsappHref: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errors, setErrors] = useState<AuditErrors>({});
  const [message, setMessage] = useState("");
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const msg = (k: keyof AuditInput) => {
    const e = errors[k];
    if (!e) return "";
    return e === "url" ? t.errors.url : f.errors[e];
  };

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (status === "sending") return;
    const fd = new FormData(ev.currentTarget);
    const raw = Object.fromEntries(fd.entries()) as Record<string, unknown>;
    raw.consent = fd.get("consent") === "on";
    raw.locale = locale;
    const a = normalizeAudit(raw);
    const v = validateAudit(a);
    setErrors(v);
    if (Object.keys(v).length) {
      setStatus("error");
      setMessage(f.errorFix);
      formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(v)[0]}"]`)?.focus();
      return;
    }
    if (Date.now() - startedAt.current < MIN_FILL_TIME_MS) {
      setStatus("error");
      setMessage(f.errorGeneric);
      return;
    }
    setStatus("sending");
    setMessage("");
    const honeypot = String(fd.get("website") || "");
    let ok = false;
    let err: string | undefined;
    if (providerConfigured || STATIC_HOSTING) {
      const r = await deliverViaProvider({
        subject: `SEO audit request: ${a.url} — ${a.name}`,
        replyTo: a.email,
        name: a.name,
        honeypot,
        fields: { Type: "SEO audit request", Website: a.url, Name: a.name, Email: a.email, "Main goal": t.goals[a.goal], Notes: a.notes || "—", Language: a.locale.toUpperCase(), "Privacy consent": "Yes" },
      });
      ok = r.ok;
      err = r.error;
    } else {
      try {
        const res = await fetch("/api/seo-audit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...a, website: honeypot, startedAt: startedAt.current }),
        });
        const d = (await res.json().catch(() => ({}))) as { ok?: boolean; fields?: AuditErrors };
        ok = res.ok && !!d.ok;
        if (d.fields) setErrors(d.fields);
        err = res.status === 429 ? "rate_limited" : res.status === 503 ? "not_configured" : "delivery_failed";
      } catch {
        err = "delivery_failed";
      }
    }
    if (ok) {
      setStatus("success");
      formRef.current?.reset();
    } else {
      setStatus("error");
      setMessage(err === "rate_limited" ? f.errorRate : err === "not_configured" ? f.errorUnavailable : f.errorGeneric);
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="glass rounded-3xl p-8 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#386bff] to-[#8757ff]"><Check className="h-7 w-7" /></span>
        <p className="mt-5 text-lg">{t.success}</p>
      </div>
    );
  }

  const field = (k: keyof AuditInput) => ({
    id: `a-${k}`,
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `ae-${k}` : undefined,
  });
  const Err = ({ k }: { k: keyof AuditInput }) => (errors[k] ? <p id={`ae-${k}`} className="mt-1.5 text-sm text-[#ff8a9b]">{msg(k)}</p> : null);
  const parts = f.privacy.split("{privacy}");

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="glass relative rounded-3xl p-6 sm:p-8">
      <h2 className="font-display text-2xl font-semibold">{t.title}</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="a-url" className="mb-2 block text-sm font-medium">{t.url} <span aria-hidden="true" className="text-[#9db3ff]">*</span></label>
          <input {...field("url")} className="field" type="url" inputMode="url" autoComplete="url" placeholder={t.urlPlaceholder} maxLength={300} />
          <Err k="url" />
        </div>
        <div>
          <label htmlFor="a-name" className="mb-2 block text-sm font-medium">{t.name} <span aria-hidden="true" className="text-[#9db3ff]">*</span></label>
          <input {...field("name")} className="field" type="text" autoComplete="name" maxLength={100} />
          <Err k="name" />
        </div>
        <div>
          <label htmlFor="a-email" className="mb-2 block text-sm font-medium">{t.email} <span aria-hidden="true" className="text-[#9db3ff]">*</span></label>
          <input {...field("email")} className="field" type="email" autoComplete="email" inputMode="email" maxLength={160} />
          <Err k="email" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="a-goal" className="mb-2 block text-sm font-medium">{t.goal} <span aria-hidden="true" className="text-[#9db3ff]">*</span></label>
          <select {...field("goal")} className="field" defaultValue="">
            <option value="" disabled>{f.select}</option>
            {AUDIT_GOALS.map((g) => <option key={g} value={g}>{t.goals[g]}</option>)}
          </select>
          <Err k="goal" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="a-notes" className="mb-2 block text-sm font-medium">{t.notes} <span className="text-xs font-normal text-steel">({f.optional})</span></label>
          <textarea {...field("notes")} className="field min-h-[110px]" maxLength={2000} placeholder={t.notesPlaceholder} />
        </div>
        <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
          <label htmlFor="a-website">Website</label>
          <input id="a-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-sm text-steel">
            <input type="checkbox" name="consent" className="mt-0.5 h-5 w-5 shrink-0 accent-[#386bff]" aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? "ae-consent" : undefined} />
            <span>{parts[0]}<Link href={`/${locale}/privacy-policy`} className="text-[#9db3ff] underline underline-offset-2" target="_blank">{f.privacyLink}</Link>{parts[1]}</span>
          </label>
          <Err k="consent" />
        </div>
      </div>
      <div role="alert" aria-live="assertive" className="min-h-[1.5rem]">
        {status === "error" && message && (
          <p className="mt-5 rounded-xl border border-[#ff6b81]/40 bg-[#ff6b81]/10 px-4 py-3 text-sm text-[#ffb3be]">
            {message} {message !== f.errorFix && <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold underline">WhatsApp →</a>}
          </p>
        )}
      </div>
      <button type="submit" disabled={status === "sending"} className="btn btn-primary mt-5 w-full disabled:opacity-70 sm:w-auto">
        {status === "sending" ? f.sending : t.submit} <ArrowRight className="arrow" />
      </button>
    </form>
  );
}
