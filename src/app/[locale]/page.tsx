import Link from "next/link";
import type { Metadata } from "next";
import { BrandIntro } from "@/components/brand/BrandIntro";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Picture } from "@/components/ui/Picture";
import { BrandLogo } from "@/components/ui/Logo";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";
import { DemoReel } from "@/components/portfolio/DemoReel";
import { OpenAssistantButton } from "@/components/assistant/OpenAssistantButton";
import { ArrowRight, Check } from "@/components/ui/Icons";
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
      {/* 1 · HERO */}
      <section className="noise relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-28" aria-labelledby="hero-title">
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(56,107,255,0.22),transparent)] blur-2xl" />
        <div className="pointer-events-none absolute left-1/2 top-[84px] w-full max-w-[240px] -translate-x-1/2 sm:max-w-[720px] [--fx:16%] [--fy:9%] lg:left-auto lg:right-[-5%] lg:top-1/2 lg:w-[52%] lg:max-w-[920px] lg:-translate-x-0 lg:-translate-y-1/2">
          <BrandIntro posterAlt={`${brand.name} — ${brand.payoff}`}>
            <div className="flex h-full items-center">
              <BrandLogo alt="" sizes="(min-width: 1024px) 52vw, 100vw" className="w-full" edges="[--fx:16%] [--fy:9%]" />
            </div>
          </BrandIntro>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl pt-[120px] lg:max-w-[860px] sm:pt-[calc(min(56.25vw,405px)-8px)] lg:pt-0">
            <p className="fade-up text-xs font-semibold uppercase tracking-[0.24em] text-[#b7c4ff]">{p.eyebrow}</p>
            <h1 id="hero-title" className="rise mt-5 font-display text-[2.3rem] font-semibold uppercase leading-[1] tracking-tight sm:text-6xl lg:text-[3.8rem] xl:text-[4.25rem]">
              <span className="block lg:whitespace-nowrap">{p.h1a}</span>
              <span className="text-gradient block">{p.h1b}</span>
            </h1>
            <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-steel sm:text-xl">{p.subtitle}</p>
            <div className="fade-up fade-up-3 mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href={`/${locale}/contact`} className="btn btn-primary uppercase tracking-wider">
                {t.cta.start} <ArrowRight className="arrow" />
              </Link>
              <Link href="#demos" className="btn btn-ghost uppercase tracking-wider">
                {t.cta.exploreWork}
              </Link>
            </div>
            <Link href={`/${locale}/quote-calculator`} className="fade-up fade-up-4 group mt-3 -mb-3 inline-flex items-center gap-2.5 py-3 text-sm font-semibold text-white/85 hover:text-white">
              <span className="rounded-full bg-[#386bff]/20 px-2.5 py-0.5 text-xs uppercase tracking-wider text-[#c4d0ff] ring-1 ring-[#386bff]/40">{h.estimateBadge}</span>
              {h.estimateLink}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <ul className="fade-up fade-up-4 mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-steel">
              {p.trust.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#8757ff]" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* capabilities marquee */}
      <section aria-label={p.servicesEyebrow} className="border-y border-white/[0.07] bg-ink-2/50 py-6">
        <div className="marquee overflow-hidden">
          <ul className="marquee-track flex w-max gap-10 whitespace-nowrap">
            {[...p.capabilities, ...p.capabilities].map((c, i) => (
              <li key={i} aria-hidden={i >= p.capabilities.length} className="flex items-center gap-10 font-display text-lg text-white/60">
                {c} <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#386bff] to-[#8757ff]" />
              </li>
            ))}
          </ul>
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
          <div className="mt-12 relative -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 no-scrollbar md:mx-0 md:grid md:overflow-visible md:px-0 md:pb-0 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {portfolio.map((item, i) => {
              const title = item.title[locale];
              const name = demoName(item.demo);
              return (
                <Reveal key={item.slug} delay={(i % 3) * 0.06} className="w-[86%] shrink-0 snap-start md:w-auto">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.09] bg-white/[0.02] transition-colors hover:border-[#8757ff]/50">
                    <div className="relative overflow-hidden border-b border-white/[0.07] bg-[#0b0e17]">
                      <div className="flex items-center gap-1.5 px-3 py-2" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-white/20" />
                        <span className="h-2 w-2 rounded-full bg-white/20" />
                        <span className="h-2 w-2 rounded-full bg-white/20" />
                      </div>
                      <DemoReel name={name} label={`${title} — ${h.demos.playing}`} />
                      <div className="absolute left-3 top-10 flex flex-wrap gap-2">
                        <span className="rounded-full border border-white/15 bg-ink/80 px-2.5 py-0.5 text-xs text-white backdrop-blur">{item.kind[locale]}</span>
                        {item.concept && (
                          <span className="rounded-full border border-[#8757ff]/50 bg-[#2a1c5c]/85 px-2.5 py-0.5 text-xs font-semibold text-[#ddd3ff] backdrop-blur">{t.conceptBadge}</span>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3 className="font-display text-xl font-semibold">{title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-steel">{item.tagline[locale]}</p>
                      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 text-sm font-semibold">
                        {item.demo && (
                          <a href={asset(item.demo)} target="_blank" rel="noopener" className="-my-3 inline-flex items-center gap-1.5 py-3 text-white hover:text-[#c4d0ff]">
                            {h.demos.open}
                            <span className="sr-only">: {title}</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </a>
                        )}
                        <Link
                          href={`/${locale}/contact?service=${SERVICE_FOR[item.category]}&message=${encodeURIComponent(
                            locale === "it" ? `Vorrei un progetto simile a "${title}".` : `I'd like a project similar to "${title}".`,
                          )}`}
                          className="-my-3 inline-block py-3 text-[#b9c8ff] hover:text-white"
                        >
                          {h.demos.wantThis}
                          <span className="sr-only">: {title}</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3 · SERVICES (compact) */}
      <section id="services" className="scroll-mt-24 border-t border-white/[0.07] py-24 sm:py-28" aria-labelledby="services-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={h.services.eyebrow} title={h.services.title} text={h.services.text} id="services-title" />
          <ul className="mt-8 flex flex-wrap items-center gap-2" aria-label={p.industries.eyebrow}>
            <li className="mr-1 text-xs font-semibold uppercase tracking-[0.18em] text-steel">{h.services.forLabel}</li>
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
                        <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 font-mono text-xs text-[#c4d0ff] backdrop-blur">{s.index}</span>
                      </div>
                      <div className="flex flex-1 flex-col p-6 sm:p-7">
                        <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{s.name}</h3>
                        <p className="mt-3 leading-relaxed text-steel">{s.short}</p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {s.offerings.slice(0, 4).map((o) => (
                            <li key={o.title} className="flex items-center gap-1.5 rounded-full bg-[#386bff]/10 px-3 py-1 text-xs text-white/85 ring-1 ring-[#386bff]/25">
                              <Check className="h-3.5 w-3.5 text-[#9db3ff]" /> {o.title}
                            </li>
                          ))}
                        </ul>
                        <Link href={`/${locale}/${slug}`} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-[#c4d0ff] hover:text-white">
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
      <section className="border-t border-white/[0.07] bg-ink-2/40 py-24 sm:py-28" aria-labelledby="problems-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={p.problems.eyebrow} title={h.problems.title} text={p.problems.text} id="problems-title" />
          <div className="mt-12 relative -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 no-scrollbar md:mx-0 md:grid md:overflow-visible md:px-0 md:pb-0 md:grid-cols-2">
            {p.problems.items.map((pr, i) => (
              <Reveal key={pr.problem} delay={(i % 2) * 0.06} className="w-[86%] shrink-0 snap-start md:w-auto">
                <div className="grid h-full overflow-hidden rounded-3xl border border-white/[0.08] sm:grid-cols-2">
                  <div className="bg-[#ff6b81]/[0.06] p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ffb3be]">{p.problems.problemLabel}</p>
                    <p className="mt-3 leading-relaxed text-white/90">{pr.problem}</p>
                  </div>
                  <div className="bg-[#386bff]/[0.07] p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b9c8ff]">{p.problems.solutionLabel}</p>
                    <p className="mt-3 leading-relaxed text-white/90">{pr.solution}</p>
                    <Link href={`/${locale}/${pr.service}`} className="mt-1 -mb-3 inline-flex items-center gap-1.5 py-3 text-sm font-semibold text-[#b9c8ff] hover:text-white">
                      {svc[pr.service as keyof typeof svc].name} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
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
                  <span className="inline-flex self-start rounded-full bg-gradient-to-r from-[#3364f5] to-[#7b4cf2] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">{tool.badge}</span>
                  <h3 className="mt-5 font-display text-2xl font-semibold">{tool.title}</h3>
                  <p className="mt-2 leading-relaxed text-steel">{tool.text}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-[#c4d0ff] group-hover:text-white">
                    {tool.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </>
              );
              const cls = "group flex h-full w-full flex-col rounded-3xl border border-white/[0.09] bg-white/[0.02] p-7 text-left transition-colors hover:border-[#8757ff]/60 hover:bg-[#8757ff]/[0.05]";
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

      {/* 7 · FOUNDER */}
      <section className="relative overflow-hidden py-24 sm:py-28" aria-labelledby="about-title">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(135,87,255,0.14),transparent_60%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <div>
            <Reveal>
              <p className="eyebrow">{p.aboutTeaser.eyebrow}</p>
              <h2 id="about-title" className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{h.about.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-steel">{h.about.text}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <blockquote className="mt-8 border-l-2 border-[#8757ff] pl-6 font-display text-xl leading-relaxed text-white/90">“{about.philosophy}”</blockquote>
            </Reveal>
            <Reveal delay={0.14}>
              <Link href={`/${locale}/about`} className="btn btn-ghost mt-9">
                {p.aboutTeaser.cta} <ArrowRight className="arrow" />
              </Link>
            </Reveal>
          </div>
          <Reveal className="relative mx-auto w-full max-w-sm lg:order-first">
            <div aria-hidden="true" className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-[#386bff]/40 via-transparent to-[#8757ff]/40 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 p-1.5 [background:linear-gradient(140deg,rgba(56,107,255,0.6),rgba(255,255,255,0.06)_40%,rgba(135,87,255,0.6))]">
              <Picture src="/images/about/daniel-leka" alt={about.photoAlt} sizes="(min-width: 1024px) 400px, 90vw" imgClassName="aspect-[4/5] h-auto w-full rounded-[1.6rem] object-cover" />
            </div>
            <div className="glass-strong absolute -bottom-5 left-6 right-6 rounded-2xl px-5 py-3.5">
              <p className="font-display text-lg font-semibold">{brand.founder}</p>
              <p className="text-sm text-[#b9c8ff]">{about.founderRole}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8 · FAQ */}
      <FAQ title={p.faqTitle} faqs={p.faqs} eyebrow="FAQ" />

      {/* 9 · FINAL CTA */}
      <CTASection title={h.final.title} text={h.final.text} locale={locale} primary={t.cta.start} whatsapp={t.cta.whatsapp} />
    </>
  );
}
