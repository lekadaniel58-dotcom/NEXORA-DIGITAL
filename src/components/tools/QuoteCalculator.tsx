"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { estimate, pricing, type Complexity, type FeatureKey, type ProjectType } from "@/config/pricing";
import { BUDGET_OPTIONS, type BudgetOption } from "@/lib/validation";
import type { ToolsDict } from "@/content/tools";
import type { UIDict } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { ArrowRight, Check } from "@/components/ui/Icons";

const TYPES = Object.keys(pricing.types) as ProjectType[];
const FEATURES = Object.keys(pricing.features) as FeatureKey[];
const LEVELS: Complexity[] = ["basic", "standard", "advanced"];
const BAND_RANGE: Record<BudgetOption, [number, number]> = {
  "lt-1000": [0, 1000],
  "1000-2500": [1000, 2500],
  "2500-5000": [2500, 5000],
  "5000-10000": [5000, 10000],
  "gt-10000": [10000, Infinity],
  unsure: [0, Infinity],
};

export function QuoteCalculator({ t, f, locale, serviceNames }: { t: ToolsDict["calculator"]; f: UIDict["form"]; locale: Locale; serviceNames: Record<string, string> }) {
  const [type, setType] = useState<ProjectType>("corporate");
  const [features, setFeatures] = useState<FeatureKey[]>(["cms", "seoSetup"]);
  const [level, setLevel] = useState<Complexity>("standard");
  const [budget, setBudget] = useState<BudgetOption>("unsure");
  const est = useMemo(() => estimate(type, features, level), [type, features, level]);
  const fmt = new Intl.NumberFormat(locale === "it" ? "it-IT" : "en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const toggle = (k: FeatureKey) => setFeatures((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));

  let fit = "";
  if (budget !== "unsure") {
    const [lo, hi] = BAND_RANGE[budget];
    fit = hi < est.min ? t.fitLow : lo > est.max ? t.fitHigh : t.fitOk;
  }
  const typeInfo = pricing.types[type];
  const summary = `${t.summaryPrefix}: ${t.types[type][0]} · ${t.complexity[level][0]} · ${features.map((k) => t.features[k]).join(", ") || "—"} · ${fmt.format(est.min)}–${fmt.format(est.max)} · ${est.weeksMin}–${est.weeksMax} ${t.weeks}.`;
  const contactHref = `/${locale}/contact?service=${typeInfo.service}&budget=${budget !== "unsure" ? budget : est.budgetBand}&message=${encodeURIComponent(summary)}`;

  const card = (active: boolean) =>
    `glass flex h-full cursor-pointer flex-col rounded-2xl p-3.5 text-left sm:p-4 transition-colors ${active ? "!border-electric bg-electric/10" : "hover:border-white/25"}`;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
      <div className="min-w-0 space-y-10">
        <fieldset>
          <legend className="font-display text-xl font-semibold">{t.step1}</legend>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-3">
            {TYPES.map((k) => (
              <label key={k} className={`${card(type === k)} max-sm:odd:last:col-span-2`}>
                <input type="radio" name="type" value={k} checked={type === k} onChange={() => setType(k)} className="sr-only" />
                <span className="font-semibold">{t.types[k][0]}</span>
                <span className="mt-1 text-xs leading-relaxed text-steel">{t.types[k][1]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-display text-xl font-semibold">{t.step2}</legend>
          <div className="mt-4 flex flex-wrap gap-2 sm:grid sm:grid-cols-2">
            {FEATURES.map((k) => (
              <label key={k} className={`${card(features.includes(k))} !flex-row items-center gap-2.5 !px-3 !py-2.5 max-sm:!h-auto sm:gap-3 sm:!p-3.5`}>
                <input type="checkbox" checked={features.includes(k)} onChange={() => toggle(k)} className="h-5 w-5 shrink-0 accent-electric" />
                <span className="text-sm">{t.features[k]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-display text-xl font-semibold">{t.step3}</legend>
          <div className="mt-4 grid gap-2 sm:grid-cols-3 sm:gap-3">
            {LEVELS.map((k) => (
              <label key={k} className={card(level === k)}>
                <input type="radio" name="level" value={k} checked={level === k} onChange={() => setLevel(k)} className="sr-only" />
                <span className="font-semibold">{t.complexity[k][0]}</span>
                <span className="mt-1 text-xs leading-relaxed text-steel">{t.complexity[k][1]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="calc-budget" className="block font-display text-xl font-semibold">{t.step4}</label>
          <select id="calc-budget" className="field mt-4 max-w-md" value={budget} onChange={(e) => setBudget(e.target.value as BudgetOption)}>
            {BUDGET_OPTIONS.map((b) => <option key={b} value={b}>{b === "unsure" ? t.budgetNone : f.budgets[b]}</option>)}
          </select>
        </div>
      </div>

      <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start" aria-live="polite">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-2 p-5 sm:bg-transparent sm:p-7">
          <p className="eyebrow">{t.resultTitle}</p>
          <p className="mt-4 font-display whitespace-nowrap text-[clamp(1.35rem,6.7vw,1.65rem)] font-semibold tracking-tight sm:text-5xl">
            {fmt.format(est.min)} <span className="text-steel">–</span> {fmt.format(est.max)}
          </p>
          <p className="mt-2 text-sm font-semibold text-link">{t.priceNote}</p>
          <p className="mt-3 text-steel">{t.timeline}: <b className="text-white">{est.weeksMin}–{est.weeksMax} {t.weeks}</b></p>
          <ul className="mt-5 space-y-2 text-sm text-white/85">
            <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 text-violet" /> {t.types[type][0]} · {t.complexity[level][0]}</li>
            {features.map((k) => <li key={k} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 text-violet" /> {t.features[k]}</li>)}
          </ul>
          {fit && <p className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm">{fit}</p>}
          <p className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-white/85">{t.disclaimer}</p>
          <Link href={contactHref} className="btn btn-primary mt-6 w-full max-sm:!px-4 max-sm:!whitespace-normal">{t.cta} <ArrowRight className="arrow" /></Link>
          <Link href={`/${locale}${typeInfo.page}`} className="mt-4 block text-center text-sm text-link hover:text-white">
            {t.service}: {serviceNames[typeInfo.page.slice(1)]} →
          </Link>
        </div>
      </aside>
    </div>
  );
}
