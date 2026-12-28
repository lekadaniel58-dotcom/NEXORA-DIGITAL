"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { MIN_FILL_TIME_MS } from "@/lib/validation";
import {
  ANSWER_MAX,
  CONTACT_FIELDS,
  Q_CHOICES,
  Q_QUESTIONS,
  Q_SECTIONS,
  normalizeQuestionnaire,
  validateQuestionnaire,
  type ChoiceId,
  type ContactField,
  type QuestionnaireErrors,
} from "@/lib/questionnaire";
import { questionnaireFields, questionnaireSubject } from "@/lib/questionnaire-format";
import { deliverViaProvider, providerConfigured } from "@/lib/form-provider";
import type { QuestionnaireDict } from "@/content/questionnaire";
import type { UIDict } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { ArrowRight, Check } from "@/components/ui/Icons";

const STATIC_HOSTING = process.env.NEXT_PUBLIC_STATIC_PREVIEW === "true";

const CONTACT_INPUT: Record<ContactField, { type: string; autoComplete: string; required?: boolean; inputMode?: "email" | "tel"; max: number }> = {
  name: { type: "text", autoComplete: "name", required: true, max: 100 },
  company: { type: "text", autoComplete: "organization", max: 120 },
  sector: { type: "text", autoComplete: "off", max: 120 },
  city: { type: "text", autoComplete: "address-level2", max: 80 },
  phone: { type: "tel", autoComplete: "tel", inputMode: "tel", max: 30 },
  email: { type: "email", autoComplete: "email", required: true, inputMode: "email", max: 160 },
};

export function QuestionnaireForm({ t, f, locale, whatsappHref }: { t: QuestionnaireDict; f: UIDict["form"]; locale: Locale; whatsappHref: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errors, setErrors] = useState<QuestionnaireErrors>({});
  const [message, setMessage] = useState("");
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (status === "sending") return;
    const fd = new FormData(ev.currentTarget);
    const raw: Record<string, unknown> = { locale, consent: fd.get("consent") === "on" };
    for (const k of CONTACT_FIELDS) raw[k] = fd.get(k);
    raw.answers = Object.fromEntries(Q_QUESTIONS.map((id) => [id, fd.get(`q-${id}`)]));
    raw.choices = Object.fromEntries((Object.keys(Q_CHOICES) as ChoiceId[]).map((id) => [id, fd.getAll(`c-${id}`)]));
    const a = normalizeQuestionnaire(raw);
    const v = validateQuestionnaire(a);
    setErrors(v);
    if (Object.keys(v).length) {
      setStatus("error");
      setMessage(f.errorFix);
      const first = Object.keys(v)[0];
      const name = (CONTACT_FIELDS as readonly string[]).includes(first) || first === "consent" ? first : `q-${first}`;
      formRef.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();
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
      const r = await deliverViaProvider({ subject: questionnaireSubject(a), replyTo: a.email, name: a.name, honeypot, fields: questionnaireFields(a) });
      ok = r.ok;
      err = r.error;
    } else {
      try {
        const res = await fetch("/api/questionnaire", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...a, website: honeypot, startedAt: startedAt.current }),
        });
        const d = (await res.json().catch(() => ({}))) as { ok?: boolean; fields?: QuestionnaireErrors };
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
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setStatus("error");
      setMessage(err === "rate_limited" ? f.errorRate : err === "not_configured" ? f.errorUnavailable : f.errorGeneric);
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="glass rounded-3xl p-8 text-center sm:p-12">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-electric text-[#fff]"><Check className="h-7 w-7" /></span>
        <p className="mt-5 font-display text-2xl font-semibold">{t.success}</p>
        <p className="mx-auto mt-3 max-w-md text-steel">{t.successNext}</p>
      </div>
    );
  }

  const Err = ({ k }: { k: keyof QuestionnaireErrors }) => (errors[k] ? <p id={`qe-${k}`} className="mt-1.5 text-sm text-error">{f.errors[errors[k]!]}</p> : null);
  const invalid = (k: keyof QuestionnaireErrors) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `qe-${k}` : undefined,
  });
  const parts = f.privacy.split("{privacy}");

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative space-y-6">
      <fieldset className="glass rounded-3xl p-5 sm:p-8">
        <legend className="sr-only">{t.contactTitle}</legend>
        <h2 aria-hidden="true" className="font-display text-2xl font-semibold">{t.contactTitle}</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {CONTACT_FIELDS.map((k) => {
            const c = CONTACT_INPUT[k];
            return (
              <div key={k}>
                <label htmlFor={`q-c-${k}`} className="mb-2 block text-sm font-medium">
                  {t.contact[k]} {c.required ? <span aria-hidden="true" className="text-link-soft">*</span> : <span className="text-xs font-normal text-steel">({f.optional})</span>}
                </label>
                <input id={`q-c-${k}`} name={k} className="field" type={c.type} autoComplete={c.autoComplete} inputMode={c.inputMode} maxLength={c.max} aria-required={c.required || undefined} {...invalid(k)} />
                <Err k={k} />
              </div>
            );
          })}
        </div>
      </fieldset>

      {Q_SECTIONS.map((s) => (
        <fieldset key={s.id} className="glass rounded-3xl p-5 sm:p-8">
          <legend className="sr-only">{t.sections[s.id].title}</legend>
          <h2 aria-hidden="true" className="font-display text-2xl font-semibold">{t.sections[s.id].title}</h2>
          {t.sections[s.id].note && <p className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-steel">{t.sections[s.id].note}</p>}
          <div className="mt-6 space-y-6">
            {s.items.map((item) => {
              if (item.kind === "q") {
                const qd = t.questions[item.id];
                return (
                  <div key={item.id}>
                    <label htmlFor={`q-${item.id}`} className="mb-2 block text-sm font-medium">{qd.label}</label>
                    <textarea id={`q-${item.id}`} name={`q-${item.id}`} rows={2} className="field min-h-[3.25rem] resize-y max-sm:field-sizing-content" maxLength={ANSWER_MAX} placeholder={qd.placeholder} {...invalid(item.id)} />
                    <Err k={item.id} />
                  </div>
                );
              }
              const cd = t.choices[item.id];
              const options = cd.options as Record<string, string>;
              return (
                <fieldset key={item.id}>
                  <legend className="mb-3 text-sm font-medium">{cd.label}</legend>
                  <div className="flex flex-wrap gap-2 sm:grid sm:grid-cols-2">
                    {(Q_CHOICES[item.id] as readonly string[]).map((o) => (
                      <label key={o} className="glass flex cursor-pointer items-center gap-2.5 rounded-2xl px-3 py-2.5 sm:gap-3 sm:p-3.5 transition-colors hover:border-white/25 has-[:checked]:!border-electric has-[:checked]:bg-electric/10">
                        <input type="checkbox" name={`c-${item.id}`} value={o} className="h-5 w-5 shrink-0 accent-electric" />
                        <span className="text-sm">{options[o]}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              );
            })}
          </div>
        </fieldset>
      ))}

      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="q-website">Website</label>
        <input id="q-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="glass rounded-3xl p-5 sm:p-8">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-steel">
          <input type="checkbox" name="consent" className="mt-0.5 h-5 w-5 shrink-0 accent-electric" {...invalid("consent")} />
          <span>{parts[0]}<Link href={`/${locale}/privacy-policy`} className="text-link-soft underline underline-offset-2" target="_blank">{f.privacyLink}</Link>{parts[1]}</span>
        </label>
        <Err k="consent" />
        <div role="alert" aria-live="assertive" className="min-h-[1.5rem]">
          {status === "error" && message && (
            <p className="mt-5 rounded-xl border border-error/40 bg-error/10 px-4 py-3 text-sm text-rose">
              {message} {message !== f.errorFix && <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold underline">WhatsApp →</a>}
            </p>
          )}
        </div>
        <button type="submit" disabled={status === "sending"} className="btn btn-primary mt-5 w-full disabled:opacity-70 sm:w-auto">
          {status === "sending" ? f.sending : t.submit} <ArrowRight className="arrow" />
        </button>
      </div>
    </form>
  );
}
