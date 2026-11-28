import Link from "next/link";
import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Picture } from "@/components/ui/Picture";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";
import { MobileCTA } from "@/components/ui/MobileCTA";
import { DemoShowcase } from "@/components/portfolio/DemoShowcase";
import { OpenAssistantButton } from "@/components/assistant/OpenAssistantButton";
import { ArrowRight, Check } from "@/components/ui/Icons";
import { Words, wordCount } from "@/components/motion/Words";
import { asLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { serviceSlugs } from "@/lib/routes";
import { brand, asset } from "@/config/brand";
import { pages } from "@/content/pages";
import { services } from "@/content/services";
import { serviceExtras } from "@/content/services-extra";
import { ui } from "@/content/ui";
import { portfolio } from "@/content/portfolio";
import { homeProposal } from "@/content/home-proposal";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const p = pages[locale].home;
  return buildMetadata({ locale, path: "", title: p.metaTitle, description: p.metaDescription, absoluteTitle: true });
}

const SERVICE_FOR: Record<string, string> = { web: "website", ecommerce: "ecommerce", automation: "automation", ai: "ai" };
const demoName = (path?: string) => (path ? path.split("/")[2] : "");

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = asLocale((await params).locale);
  const p = pages[locale].home;
  const h = homeProposal[locale];
  const about = pages[locale].about;
  const t = ui[locale];
  const svc = services[locale];
  const extra = serviceExtras[locale];

  return (
    <>
      {/* 1 · HERO: the founder is the product, so the first screen shows the person. */}
      <section className="relative overflow-hidden pb-20 pt-28 sm:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-24" aria-labelledby="hero-title">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(56,107,255,0.1),transparent)]" />
        <div data-fx="lift" className="fx-lift relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:px-8">
          <div>
            {/* On phones the founder leads as a compact line above the headline. */}
            <div className="fade-up mb-8 flex items-center gap-3 lg:hidden">
              <Picture src="/images/about/daniel-leka-square" className="shrink-0" alt="" priority sizes="56px" imgClassName="h-14 w-14 rounded-2xl object-cover" />
              <p className="text-sm leading-snug">
                <span className="block font-semibold">{brand.founder}</span>
                <span className="text-steel">{h.founder.line}</span>
              </p>
            </div>
            <h1 id="hero-title" className="hero-lines font-display text-[2.5rem] font-semibold leading-[1.03] sm:text-6xl lg:text-[3.6rem] xl:text-[4rem]">
              <span className="ln"><span>{p.h1a}</span></span>
              <span className="ln"><span className="text-gradient">{p.h1b}</span></span>
            </h1>
            <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-steel sm:text-xl">{p.subtitle}</p>
            <div className="fade-up fade-up-3 mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href={`/${locale}/contact`} className="btn btn-primary">
                {t.cta.start} <ArrowRight className="arrow" />
              </Link>
              <Link href="#demos" className="btn btn-ghost">
                {t.cta.exploreWork}
              </Link>
            </div>
            <Link href={`/${locale}/quote-calculator`} className="fade-up fade-up-4 group mt-3 -mb-3 inline-flex items-center gap-2.5 py-3 text-sm font-semibold text-white/85 hover:text-white">
              <span className="rounded-full bg-electric/20 px-2.5 py-0.5 text-xs font-semibold text-link-light ring-1 ring-electric/40">{h.estimateBadge}</span>
              {h.estimateLink}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <ul className="fade-up fade-up-4 mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-steel">
              {p.trust.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-violet" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <figure className="rise relative mx-auto hidden w-full max-w-[440px] lg:block">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-ink-2 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
              <div data-fx="zoom" className="fx-zoom">
                <Picture src="/images/about/daniel-leka" alt={about.photoAlt} priority sizes="440px" imgClassName="aspect-[4/5] h-auto w-full object-cover" />
              </div>
            </div>
            <figcaption className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-ink/80 p-5 backdrop-blur">
              <span className="block font-display text-lg font-semibold">{brand.founder}</span>
              <span className="mt-0.5 block text-sm text-steel">{h.founder.role}</span>
              <span className="mt-3 block text-[0.95rem] leading-snug text-white/90">{h.founder.line}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 2 · LIVE DEMOS (show, don't tell) */}
      <section id="demos" className="scroll-mt-20 py-24 sm:py-28" aria-labelledby="demos-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow={h.demos.eyebrow} title={h.demos.title} text={h.demos.text} id="demos-title" />
            <Link href={`/${locale}/portfolio`} className="btn btn-ghost shrink-0 self-start lg:self-auto">
              {t.cta.viewPortfolio} <ArrowRight className="arrow" />
            </Link>
          </div>
          <DemoShowcase
            items={portfolio.map((item) => {
              const title = item.title[locale];
              return {
                slug: item.slug,
                name: demoName(item.demo),
                title,
                tagline: item.tagline[locale],
                kind: item.kind[locale],
                concept: Boolean(item.concept),
                demoHref: item.demo ? asset(item.demo) : undefined,
                similarHref: `/${locale}/contact?service=${SERVICE_FOR[item.category]}&message=${encodeURIComponent(
                  locale === "it" ? `Vorrei un progetto simile a "${title}".` : `I'd like a project similar to "${title}".`,
                )}`,
              };
            })}
            labels={{ open: h.demos.open, wantThis: h.demos.wantThis, playing: h.demos.playing, concept: t.conceptBadge, choose: h.demos.choose, tryHere: h.demos.tryHere, backToPreview: h.demos.backToPreview, liveTitle: h.demos.liveTitle }}
          />
        </div>
      </section>

      {/* 3 · SERVICES (compact) */}
      <section id="services" className="scroll-mt-24 border-t border-white/[0.07] py-24 sm:py-28" aria-labelledby="services-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={h.services.eyebrow} title={h.services.title} text={h.services.text} id="services-title" />
          <ul className="mt-8 flex flex-wrap items-center gap-2" aria-label={p.industries.eyebrow}>
            <li className="mr-1 text-sm font-semibold text-steel">{h.services.forLabel}</li>
            {p.industries.items.map((ind) => (
              <li key={ind.title} className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-white/80">{ind.title}</li>
            ))}
          </ul>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {serviceSlugs.map((slug) => {
              const s = svc[slug];
              const x = extra[slug];
              return (
                <Reveal key={slug}>
                  <SpotlightCard className="group glass h-full overflow-hidden rounded-[1.75rem]">
                    <article className="flex h-full flex-col">
                      <div className="relative overflow-hidden">
                        <Picture src={x.heroImage} alt={x.heroAlt} sizes="(min-width: 768px) 620px, 100vw" imgClassName="aspect-[16/8] h-auto w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]" />
                      </div>
                      <div className="flex flex-1 flex-col p-6 sm:p-7">
                        <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{s.name}</h3>
                        <p className="mt-3 leading-relaxed text-steel">{s.short}</p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {s.offerings.slice(0, 2).map((o) => (
                            <li key={o.title} className="flex items-center gap-1.5 rounded-full bg-electric/10 px-3 py-1 text-xs text-white/85 ring-1 ring-electric/25">
                              <Check className="h-3.5 w-3.5 text-link-soft" /> {o.title}
                            </li>
                          ))}
                        </ul>
                        <Link href={`/${locale}/${slug}`} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-link-light hover:text-white">
                          {t.cta.learnMore}
                          <span className="sr-only">: {s.name}</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </article>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 · PROBLEMS & SOLUTIONS */}
      <section className="border-t border-white/[0.07] py-24 sm:py-28" aria-labelledby="problems-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={p.problems.eyebrow} title={h.problems.title} text={p.problems.text} id="problems-title" />
          <div className="mt-12 hidden grid-cols-[1fr_1fr] gap-8 border-b border-white/[0.1] pb-3 text-sm font-semibold md:grid" aria-hidden="true">
            <span className="text-rose">{p.problems.problemLabel}</span>
            <span className="text-link">{p.problems.solutionLabel}</span>
          </div>
          <ul className="mt-6 md:mt-0">
            {p.problems.items.map((pr) => (
              <li key={pr.problem} data-fx="row" className="fx-row grid gap-3 border-b border-white/[0.07] py-6 md:grid-cols-[1fr_1fr] md:gap-8">
                <p className="text-lg leading-relaxed text-white/90">
                  <span className="mb-1 block text-sm font-semibold text-rose md:hidden">{p.problems.problemLabel}</span>
                  {pr.problem}
                </p>
                <div>
                  <p className="leading-relaxed text-steel">
                    <span className="mb-1 block text-sm font-semibold text-link md:hidden">{p.problems.solutionLabel}</span>
                    {pr.solution}
                  </p>
                  <Link href={`/${locale}/${pr.service}`} className="-mb-3 inline-flex items-center gap-1.5 py-3 text-sm font-semibold text-link hover:text-white">
                    {svc[pr.service as keyof typeof svc].name} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 · FREE TOOLS */}
      <section className="py-24 sm:py-28" aria-labelledby="tools-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={h.tools.eyebrow} title={h.tools.title} text={h.tools.text} id="tools-title" />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {h.tools.items.map((tool, i) => {
              const inner = (
                <>
                  <span className="inline-flex self-start rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-white/85">{tool.badge}</span>
                  <h3 className="mt-5 font-display text-2xl font-semibold">{tool.title}</h3>
                  <p className="mt-2 leading-relaxed text-steel">{tool.text}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-link-light group-hover:text-white">
                    {tool.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </>
              );
              const cls = "group flex h-full w-full flex-col rounded-3xl border border-white/[0.09] bg-white/[0.02] p-7 text-left transition-colors hover:border-violet/60 hover:bg-violet/[0.05]";
              return (
                <Reveal key={tool.title} delay={i * 0.06}>
                  {tool.action === "assistant" ? (
                    <OpenAssistantButton className={cls}>{inner}</OpenAssistantButton>
                  ) : (
                    <Link href={`/${locale}${tool.href}`} className={cls}>
                      {inner}
                    </Link>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6 · PROCESS */}
      <section className="border-y border-white/[0.07] bg-ink-2/40 py-24 sm:py-28" aria-labelledby="process-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={p.processEyebrow} title={h.process.title} id="process-title" />
          <ProcessSteps steps={p.process} />
        </div>
      </section>

      {/* 7 · FOUNDER: a typographic moment; his face is already in the hero. */}
      <section className="border-t border-white/[0.07] py-28 sm:py-36" aria-labelledby="about-title">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <blockquote data-fx="ink" style={{ "--n": wordCount(about.philosophy) } as React.CSSProperties} className="ink font-display text-[1.9rem] font-medium leading-[1.2] text-white sm:text-[2.6rem] lg:text-[3.1rem]">
              <span className="text-accent">“</span><Words text={about.philosophy} /><span className="text-accent">”</span>
            </blockquote>
          </Reveal>
          <Reveal delay={0.08} className="mt-12 grid gap-8 border-t border-white/[0.1] pt-8 md:grid-cols-[auto_1fr] md:items-start md:gap-12">
            <div className="flex items-center gap-4">
              <Picture src="/images/about/daniel-leka-square" className="shrink-0" alt="" sizes="64px" imgClassName="h-16 w-16 rounded-2xl object-cover" />
              <p>
                <span className="block font-display text-lg font-semibold">{brand.founder}</span>
                <span className="text-sm text-steel">{about.founderRole}</span>
              </p>
            </div>
            <div className="max-w-xl">
              <h2 id="about-title" className="font-display text-2xl font-semibold leading-tight">{h.about.title}</h2>
              <p className="mt-3 leading-relaxed text-steel">{h.about.text}</p>
              <Link href={`/${locale}/about`} className="btn btn-ghost mt-6">
                {p.aboutTeaser.cta} <ArrowRight className="arrow" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8 · FAQ */}
      <FAQ title={p.faqTitle} faqs={p.faqs} eyebrow="FAQ" />

      {/* 9 · FINAL CTA */}
      <MobileCTA href={`/${locale}/contact`} label={t.cta.start} />
      <CTASection title={h.final.title} text={h.final.text} locale={locale} primary={t.cta.start} whatsapp={t.cta.whatsapp} />
    </>
  );
}
