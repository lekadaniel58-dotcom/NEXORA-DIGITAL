import Link from "next/link";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Picture, BrowserFrame } from "@/components/ui/Picture";
import { categoryLabels, type PortfolioItem } from "@/content/portfolio";
import type { Locale } from "@/lib/i18n";
import { asset } from "@/config/brand";
import { ArrowRight, Check } from "@/components/ui/Icons";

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
  const H = headingLevel === 2 ? "h2" : "h3";
  const Sub = headingLevel === 2 ? "h3" : "h4";
  const coverAlt =
    locale === "it"
      ? `${title}: mockup del progetto su laptop e smartphone`
      : `${title}: project mockup on a laptop and a smartphone`;
  return (
    <SpotlightCard className="group glass h-full overflow-hidden rounded-3xl">
      <article className="flex h-full flex-col">
        <div className="relative overflow-hidden">
          <Picture
            src={item.images.cover}
            alt={coverAlt}
            sizes="(min-width: 1024px) 600px, 100vw"
            priority={priority}
            imgClassName="aspect-[16/10] h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="rounded-full border border-white/15 bg-ink/75 px-3 py-1 text-xs text-white backdrop-blur">
              {item.kind[locale]}
            </span>
            {item.concept && (
              <span className="rounded-full border border-[#8757ff]/50 bg-[#2a1c5c]/85 px-3 py-1 text-xs font-semibold text-[#ddd3ff] backdrop-blur">
                {labels.concept}
              </span>
            )}
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-7">
          <p className="text-xs uppercase tracking-[0.18em] text-steel">{categoryLabels[locale][item.category]}</p>
          <H className="mt-2 font-display text-2xl font-semibold">{title}</H>
          <p className="mt-2 text-steel">{item.tagline[locale]}</p>
          {detailed && (
            <>
              <div className="mt-6 grid grid-cols-[1fr_auto] items-end gap-3">
                <figure>
                  <BrowserFrame>
                    <Picture src={item.images.desktop} alt={`${title} — ${labels.desktop}`} sizes="(min-width: 1024px) 420px, 75vw" imgClassName="aspect-[16/10] h-auto w-full object-cover object-top" />
                  </BrowserFrame>
                  <figcaption className="mt-2 text-xs text-steel">{labels.desktop}</figcaption>
                </figure>
                <figure className="w-[88px] sm:w-[110px]">
                  <div className="overflow-hidden rounded-[18px] border-2 border-white/20 bg-[#0c1019] p-1">
                    <Picture src={item.images.mobile} alt={`${title} — ${labels.mobile}`} sizes="120px" imgClassName="aspect-[390/844] h-auto w-full rounded-[13px] object-cover object-top" />
                  </div>
                  <figcaption className="mt-2 text-xs text-steel">{labels.mobile}</figcaption>
                </figure>
              </div>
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
            </>
          )}
          <div className="mt-auto pt-6">
            <ul className="flex flex-wrap gap-1.5" aria-label={labels.technologies}>
              {item.tech.map((t) => (
                <li key={t} className="rounded-md bg-white/[0.05] px-2 py-1 font-mono text-[11px] text-white/70">{t}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              {item.demo && (
                <a href={asset(item.demo)} target="_blank" rel="noopener" className="btn btn-primary !min-h-0 !px-5 !py-2.5 !text-sm">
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
    </SpotlightCard>
  );
}
