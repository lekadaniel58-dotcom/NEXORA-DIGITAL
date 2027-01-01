"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { onStage, stages } from "@/config/stages";
import { Picture, BrowserFrame } from "@/components/ui/Picture";
import { categoryLabels, type PortfolioItem } from "@/content/portfolio";
import type { Locale } from "@/lib/i18n";
import { asset } from "@/config/brand";
import { ArrowRight, Check, Plus } from "@/components/ui/Icons";

export interface PortfolioLabels {
  concept: string;
  technologies: string;
  challenge: string;
  solution: string;
  viewLive: string;
  liveDemo: string;
  desktop: string;
  mobile: string;
  similarProject: string;
}

const SERVICE_FOR: Record<string, string> = { web: "website", ecommerce: "ecommerce", automation: "automation", ai: "ai" };

export function PortfolioCard({
  item,
  locale,
  labels,
  detailed = false,
  headingLevel = 3,
  priority = false,
}: {
  item: PortfolioItem;
  locale: Locale;
  labels: PortfolioLabels;
  detailed?: boolean;
  headingLevel?: 2 | 3;
  priority?: boolean;
}) {
  const title = item.title[locale];
  // Phones show the summary first; the details open on request. Larger screens always show them.
  const [more, setMore] = useState(false);
  const moreId = useId();
  const H = headingLevel === 2 ? "h2" : "h3";
  const Sub = headingLevel === 2 ? "h3" : "h4";
  const coverAlt =
    locale === "it"
      ? `${title}: mockup del progetto su laptop e smartphone`
      : `${title}: project mockup on a laptop and a smartphone`;
  return (
    <div className="group stage h-full" style={onStage(item.stage ?? stages.black)}>
      <article id={item.slug} className="flex scroll-mt-16 h-full flex-col">
        <div className="relative overflow-hidden">
          <Picture
            src={item.images.cover}
            alt={coverAlt}
            sizes="(min-width: 1024px) 600px, 100vw"
            priority={priority}
            imgClassName="aspect-[16/10] h-auto w-full object-cover lg:max-h-[34rem] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="rounded-full border border-white/15 bg-ink/75 px-3 py-1 text-xs text-white backdrop-blur">
              {item.kind[locale]}
            </span>
            {item.concept && (
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink">
                {labels.concept}
              </span>
            )}
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-10">
          <p className="text-sm text-steel">{categoryLabels[locale][item.category]}</p>
          <H className="mt-2 font-display text-3xl leading-[1.02] sm:text-[2.6rem]">{title.split(" — ")[0]} <span className="block text-xl sm:text-2xl">{title.split(" — ")[1]}</span></H>
          <p className="mt-4 text-lg text-steel">{item.tagline[locale]}</p>
          {detailed && (
            <>
              <button
                type="button"
                aria-expanded={more}
                aria-controls={moreId}
                onClick={() => setMore(!more)}
                className="mt-3 flex w-full items-center justify-between border-y border-white/15 py-3.5 text-left font-semibold sm:hidden"
              >
                <span>{locale === "it" ? "Dettagli del progetto" : "Project details"}<span className="sr-only">: {title}</span></span>
                <Plus className={`transition-transform duration-300 ${more ? "rotate-45" : ""}`} />
              </button>
              <div id={moreId} className={more ? "" : "max-sm:hidden"}>
              <div className="mt-6 grid grid-cols-[1fr_auto] items-end gap-3">
                <figure>
                  <BrowserFrame>
                    <Picture src={item.images.desktop} alt={`${title} — ${labels.desktop}`} sizes="(min-width: 1024px) 420px, 75vw" imgClassName="aspect-[16/10] h-auto w-full object-cover object-top" />
                  </BrowserFrame>
                  <figcaption className="mt-2 text-xs text-steel">{labels.desktop}</figcaption>
                </figure>
                <figure className="w-[88px] sm:w-[110px]">
                  <div className="overflow-hidden rounded-[18px] border-2 border-white/20 bg-ink-2 p-1">
                    <Picture src={item.images.mobile} alt={`${title} — ${labels.mobile}`} sizes="120px" imgClassName="aspect-[390/844] h-auto w-full rounded-[13px] object-cover object-top" />
                  </div>
                  <figcaption className="mt-2 text-xs text-steel">{labels.mobile}</figcaption>
                </figure>
              </div>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <Sub className="text-sm font-semibold text-link">{labels.challenge}</Sub>
                  <p className="mt-2 text-sm leading-relaxed text-steel">{item.goal[locale]}</p>
                </div>
                <div>
                  <Sub className="text-sm font-semibold text-link">{labels.solution}</Sub>
                  <ul className="mt-2 space-y-1.5">
                    {item.approach[locale].map((a) => (
                      <li key={a} className="flex gap-2 text-sm text-steel">
                        <Check className="mt-0.5 h-4 w-4 shrink-0" /> {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              </div>
            </>
          )}
          <div className="mt-auto pt-5 sm:pt-6">
            <ul className={`flex flex-wrap gap-1.5 ${detailed && !more ? "max-sm:hidden" : ""}`} aria-label={labels.technologies}>
              {item.tech.map((t) => (
                <li key={t} className="rounded-md bg-white/[0.05] px-2 py-1 font-mono text-xs text-white/70">{t}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 max-sm:flex-col sm:mt-5">
              {item.demo && (
                <a href={`${asset(item.demo)}?lang=${locale}`} target="_blank" rel="noopener" className="btn btn-primary !min-h-0 !px-5 !py-2.5 !text-sm">
                  {labels.liveDemo}
                  <span className="sr-only">: {title}</span>
                  <ArrowRight className="arrow h-4 w-4" />
                </a>
              )}
              <Link
                href={`/${locale}/contact?service=${SERVICE_FOR[item.category]}&message=${encodeURIComponent(
                  locale === "it" ? `Vorrei un progetto simile a "${title}".` : `I'd like a project similar to "${title}".`,
                )}`}
                className="btn btn-ghost !min-h-0 !px-5 !py-2.5 !text-sm"
              >
                {labels.similarProject}
              </Link>
              {item.liveUrl && (
                <a href={item.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-0 !px-5 !py-2.5 !text-sm">
                  {labels.viewLive} <ArrowRight className="arrow h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
