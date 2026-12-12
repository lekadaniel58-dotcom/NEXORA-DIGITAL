"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ARCH_SERVICE_OPTIONS, BUDGET_OPTIONS, FILE_FORMAT_OPTIONS, SERVICE_OPTIONS, TIMELINE_OPTIONS, normalizeLead, validateLead, type FieldErrors, type LeadInput } from "@/lib/validation";
import type { UIDict } from "@/content/ui";
import { ui } from "@/content/ui";
import { MIN_FILL_TIME_MS } from "@/lib/validation";
import { LogoMark } from "@/components/ui/Logo";
import { providerConfigured, sendViaProvider } from "@/lib/form-provider";
import type { Locale } from "@/lib/i18n";
import { ArrowRight, Check, WhatsApp } from "@/components/ui/Icons";

const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
/** Static hosting (GitHub Pages) has no API route: requests go through a hosted form provider. */
const STATIC_HOSTING = process.env.NEXT_PUBLIC_STATIC_PREVIEW === "true";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm({
  t,
  locale,
  whatsappHref,
  defaultService,
  title,
  subtitle,
  descriptionPlaceholder,
}: {
  t: UIDict["form"];
  locale: Locale;
  whatsappHref: string;
  defaultService?: string;
  /** Overrides for page-specific variants (e.g. Architecture & 3D). */
  title?: string;
  subtitle?: string;
  descriptionPlaceholder?: string;
}) {
  const initialService = defaultService && (SERVICE_OPTIONS as readonly string[]).includes(defaultService) ? defaultService : "";
  const [service, setService] = useState(initialService);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [firstName, setFirstName] = useState("");
  const [message, setMessage] = useState("");
  const [confirmation, setConfirmation] = useState(false);
  const startedAt = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    // Pre-fill from links (quote calculator, "request a similar project"): ?service=&budget=&message=
    const q = new URLSearchParams(window.location.search);
    const form = formRef.current;
    if (!form) return;
    const set = (name: string, value: string | null, allowed?: readonly string[]) => {
      const el = form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null;
      if (el && value && (!allowed || allowed.includes(value))) el.value = value.slice(0, 1500);
    };
    set("service", q.get("service"), SERVICE_OPTIONS);
    set("budget", q.get("budget"), BUDGET_OPTIONS);
    set("description", q.get("message"));
    setService((form.elements.namedItem("service") as HTMLSelectElement | null)?.value || "");
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries()) as Record<string, unknown>;
    raw.consent = fd.get("consent") === "on";
    raw.locale = locale;
    const lead: LeadInput = normalizeLead(raw);
    const v = validateLead(lead);
    setErrors(v);
    if (Object.keys(v).length) {
      setStatus("error");
      setMessage(t.errorFix);
      const first = Object.keys(v)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    // Minimum fill time (anti-bot). A real person who autofills and submits quickly is not
    // shown an error: we simply wait out the remaining time while showing "sending".
    const remaining = MIN_FILL_TIME_MS - (Date.now() - startedAt.current);
    if (remaining > 0) {
      setStatus("sending");
      setMessage("");
      await new Promise((r) => setTimeout(r, remaining));
    }
    if (providerConfigured || STATIC_HOSTING) {
      setStatus("sending");
      setMessage("");
      const result = await sendViaProvider(
        lead,
        {
          service: ui.en.form.services[lead.service],
          budget: ui.en.form.budgets[lead.budget],
          archService: lead.archService && ui.en.form.archServices[lead.archService],
          timeline: lead.timeline && ui.en.form.timelines[lead.timeline],
          fileFormat: lead.fileFormat && ui.en.form.fileFormats[lead.fileFormat],
        },
        String(fd.get("website") || ""),
      );
      if (result.ok) {
        setFirstName(lead.fullName.trim().split(/\s+/)[0] || "");
        setStatus("success");
        setConfirmation(false);
        formRef.current?.reset();
        setService(initialService);
        requestAnimationFrame(() => statusRef.current?.focus());
      } else {
        setStatus("error");
        setMessage(result.error === "rate_limited" ? t.errorRate : result.error === "not_configured" ? t.errorUnavailable : t.errorGeneric);
      }
      return;
    }
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...lead,
          website: String(fd.get("website") || ""),
          startedAt: startedAt.current,
          turnstileToken: String(fd.get("cf-turnstile-response") || ""),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: FieldErrors; confirmation?: boolean };
      if (res.ok && data.ok) {
        setFirstName(lead.fullName.trim().split(/\s+/)[0] || "");
        setStatus("success");
        setConfirmation(Boolean(data.confirmation));
        formRef.current?.reset();
        setService(initialService);
        requestAnimationFrame(() => statusRef.current?.focus());
        return;
      }
      setStatus("error");
      if (data.fields) setErrors(data.fields);
      setMessage(
        res.status === 429
          ? t.errorRate
          : res.status === 503
            ? t.errorUnavailable
            : data.error === "validation"
              ? t.errorFix
              : t.errorGeneric,
      );
    } catch {
      setStatus("error");
      setMessage(t.errorGeneric);
    }
  };

  if (status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="glass rounded-3xl p-8 text-center outline-none sm:p-12">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-electric to-violet">
          <Check className="h-8 w-8" />
        </span>
        <h2 className="mt-6 font-display text-2xl font-semibold">{firstName ? t.successThanks.replace("{name}", firstName) : t.successTitle}</h2>
        <p className="mx-auto mt-3 max-w-md text-steel">{confirmation ? t.successText : t.successNoEmail}</p>
        <p className="mx-auto mt-6 flex max-w-md items-center justify-center gap-3 text-left text-sm text-white/85">
          <LogoMark size={40} />
          {t.successFounder}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              startedAt.current = Date.now();
              setStatus("idle");
              setErrors({});
            }}
          >
            {t.sendAnother}
          </button>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
            <WhatsApp /> WhatsApp
          </a>
        </div>
      </div>
    );
  }

  const err = (k: keyof LeadInput) => (errors[k] ? t.errors[errors[k]!] : "");
  const fieldProps = (k: keyof LeadInput) => ({
    id: `f-${k}`,
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
    onInput: () => errors[k] && setErrors((prev) => ({ ...prev, [k]: undefined })),
  });
  const Label = ({ k, label, required = true }: { k: keyof LeadInput; label: string; required?: boolean }) => (
    <label htmlFor={`f-${k}`} className="mb-2 block text-sm font-medium text-white/90">
      {label} {required ? <span aria-hidden="true" className="text-link-soft">*</span> : <span className="text-xs font-normal text-steel">({t.optional})</span>}
    </label>
  );
  const Err = ({ k }: { k: keyof LeadInput }) =>
    errors[k] ? (
      <p id={`e-${k}`} className="mt-1.5 text-sm text-[#ff8a9b]">{err(k)}</p>
    ) : null;

  const privacyParts = t.privacy.split("{privacy}");

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="glass rounded-3xl p-6 sm:p-10" aria-describedby="form-status">
      <h2 className="font-display text-2xl font-semibold sm:text-3xl">{title ?? t.title}</h2>
      <p className="mt-2 text-steel">{subtitle ?? t.subtitle}</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <Label k="fullName" label={t.fullName} />
          <input {...fieldProps("fullName")} className="field" type="text" autoComplete="name" required maxLength={100} />
          <Err k="fullName" />
        </div>
        <div>
          <Label k="company" label={t.company} required={false} />
          <input {...fieldProps("company")} className="field" type="text" autoComplete="organization" maxLength={120} />
          <Err k="company" />
        </div>
        <div>
          <Label k="email" label={t.email} />
          <input {...fieldProps("email")} className="field" type="email" autoComplete="email" inputMode="email" required maxLength={160} />
          <Err k="email" />
        </div>
        <div>
          <Label k="country" label={t.country} required={false} />
          <input {...fieldProps("country")} className="field" type="text" autoComplete="country-name" maxLength={80} defaultValue={t.countryDefault || undefined} />
          <Err k="country" />
        </div>
        <div>
          <Label k="phone" label={t.phone} required={false} />
          <input {...fieldProps("phone")} className="field" type="tel" autoComplete="tel" inputMode="tel" maxLength={30} placeholder={t.phonePlaceholder} />
          <Err k="phone" />
        </div>
        <div>
          <Label k="service" label={t.service} />
          <select {...fieldProps("service")} className="field" required defaultValue={initialService} onChange={(e) => setService(e.target.value)}>
            <option value="" disabled>{t.select}</option>
            {SERVICE_OPTIONS.map((s) => (
              <option key={s} value={s}>{t.services[s]}</option>
            ))}
          </select>
          <Err k="service" />
        </div>
        {service === "archviz" && (
          <>
            <div className="sm:col-span-2">
              <Label k="archService" label={t.archService} />
              <select {...fieldProps("archService")} className="field" required defaultValue="">
                <option value="" disabled>{t.select}</option>
                {ARCH_SERVICE_OPTIONS.map((o) => (
                  <option key={o} value={o}>{t.archServices[o]}</option>
                ))}
              </select>
              <Err k="archService" />
            </div>
            <div>
              <Label k="timeline" label={t.timeline} required={false} />
              <select {...fieldProps("timeline")} className="field" defaultValue="">
                <option value="">{t.select}</option>
                {TIMELINE_OPTIONS.map((o) => (
                  <option key={o} value={o}>{t.timelines[o]}</option>
                ))}
              </select>
              <Err k="timeline" />
            </div>
            <div>
              <Label k="fileFormat" label={t.fileFormat} required={false} />
              <select {...fieldProps("fileFormat")} className="field" defaultValue="">
                <option value="">{t.select}</option>
                {FILE_FORMAT_OPTIONS.map((o) => (
                  <option key={o} value={o}>{t.fileFormats[o]}</option>
                ))}
              </select>
              <Err k="fileFormat" />
            </div>
          </>
        )}
        <div className="sm:col-span-2">
          <Label k="budget" label={t.budget} required={false} />
          <select {...fieldProps("budget")} className="field" defaultValue="">
            <option value="">{t.select}</option>
            {BUDGET_OPTIONS.map((b) => (
              <option key={b} value={b}>{t.budgets[b]}</option>
            ))}
          </select>
          <Err k="budget" />
        </div>
        <div className="sm:col-span-2">
          <Label k="description" label={t.description} />
          <textarea {...fieldProps("description")} className="field min-h-[150px] resize-y" required maxLength={4000} placeholder={descriptionPlaceholder ?? t.descriptionPlaceholder} />
          <Err k="description" />
        </div>

        {/* Honeypot — hidden from humans and assistive tech */}
        <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
          <label htmlFor="f-website">Website</label>
          <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-sm text-steel">
            <input
              type="checkbox"
              name="consent"
              id="f-consent"
              className="mt-0.5 h-5 w-5 shrink-0 accent-electric"
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? "e-consent" : undefined}
              onChange={() => errors.consent && setErrors((p) => ({ ...p, consent: undefined }))}
            />
            <span>
              {privacyParts[0]}
              <Link href={`/${locale}/privacy-policy`} className="text-link-soft underline underline-offset-2" target="_blank">
                {t.privacyLink}
              </Link>
              {privacyParts[1]}
            </span>
          </label>
          <Err k="consent" />
        </div>

        {TURNSTILE_KEY && (
          <div className="sm:col-span-2">
            <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
            <div className="cf-turnstile" data-sitekey={TURNSTILE_KEY} data-theme="dark" />
          </div>
        )}
      </div>

      <div id="form-status" role="alert" aria-live="assertive" className="min-h-[1.5rem]">
        {status === "error" && message && (
          <p className="mt-6 rounded-xl border border-error/40 bg-error/10 px-4 py-3 text-sm text-rose">
            {message}{" "}
            {(message === t.errorUnavailable || message === t.errorGeneric) && (
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold underline">WhatsApp →</a>
            )}
          </p>
        )}
      </div>

      <button type="submit" disabled={status === "sending"} className="btn btn-primary mt-6 w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto">
        {status === "sending" ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
            {t.sending}
          </>
        ) : (
          <>
            {t.submit} <ArrowRight className="arrow" />
          </>
        )}
      </button>
    </form>
  );
}
