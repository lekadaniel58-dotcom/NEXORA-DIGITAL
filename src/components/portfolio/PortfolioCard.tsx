import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { DeviceMockup } from "./DeviceMockup";
import { categoryLabels, type PortfolioItem } from "@/content/portfolio";
import type { Locale } from "@/lib/i18n";
import { ArrowRight, Check } from "@/components/ui/Icons";

export function PortfolioCard({
  item,
  locale,
  labels,
  detailed = false,
  headingLevel = 3,
}: {
  item: PortfolioItem;
  locale: Locale;
  labels: { concept: string; technologies: string; challenge: string; solution: string; viewLive: string };
  detailed?: boolean;
  headingLevel?: 2 | 3;
}) {
  const title = item.title[locale];
  const H = headingLevel === 2 ? "h2" : "h3";
  const Sub = headingLevel === 2 ? "h3" : "h4";
  return (
    <SpotlightCard tilt className="group glass h-full rounded-3xl p-5 sm:p-7">
      <article className="flex h-full flex-col">
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-steel">
            {categoryLabels[locale][item.category]}
          </span>
          {item.concept && (
            <span className="rounded-full border border-[#8757ff]/40 bg-[#8757ff]/15 px-3 py-1 text-xs font-semibold text-[#cdbfff]">
              {labels.concept}
            </span>
          )}
        </div>
        <DeviceMockup item={item} title={title} />
        <H className="mt-7 font-display text-2xl font-semibold">{title}</H>
        <p className="mt-2 text-steel">{item.tagline[locale]}</p>
        {detailed && (
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <Sub className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b7c4ff]">{labels.challenge}</Sub>
              <p className="mt-2 text-sm leading-relaxed text-steel">{item.goal[locale]}</p>
            </div>
            <div>
              <Sub className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b7c4ff]">{labels.solution}</Sub>
              <ul className="mt-2 space-y-1.5">
                {item.approach[locale].map((a) => (
                  <li key={a} className="flex gap-2 text-sm text-steel">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8757ff]" /> {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
        <div className="mt-auto pt-6">
          <p className="sr-only">{labels.technologies}</p>
          <ul className="flex flex-wrap gap-1.5" aria-label={labels.technologies}>
            {item.tech.map((t) => (
              <li key={t} className="rounded-md bg-white/[0.05] px-2 py-1 font-mono text-[11px] text-white/70">{t}</li>
            ))}
          </ul>
          {item.liveUrl && (
            <a href={item.liveUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#b9c8ff]">
              {labels.viewLive} <ArrowRight />
            </a>
          )}
        </div>
      </article>
    </SpotlightCard>
  );
}
