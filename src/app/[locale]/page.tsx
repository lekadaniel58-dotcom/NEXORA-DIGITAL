import Link from "next/link";
import type { Metadata } from "next";
import { HeroVisual } from "@/components/three/HeroVisual";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ServiceVisual } from "@/components/sections/ServiceVisual";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";
import { PostCard } from "@/components/blog/PostCard";
import { ArrowRight, Bolt, Check, Code, Layers, Shield, Spark, Target, Chat } from "@/components/ui/Icons";
import { asLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { serviceSlugs } from "@/lib/routes";
import { pages } from "@/content/pages";
import { services } from "@/content/services";
import { ui } from "@/content/ui";
import { portfolio } from "@/content/portfolio";
import { posts } from "@/content/blog";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const p = pages[locale].home;
  return buildMetadata({ locale, path: "", title: p.metaTitle, description: p.metaDescription, absoluteTitle: true });
}

const whyIcons = [Target, Layers, Bolt, Chat, Shield, Spark];
const stack = ["Next.js", "React", "TypeScript", "Node.js", "Three.js", "Tailwind CSS", "PostgreSQL", "Shopify", "n8n", "Make", "LLM APIs", "Vercel"];

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = asLocale((await params).locale);
  const p = pages[locale].home;
  const t = ui[locale];
  const svc = services[locale];
  const pf = pages[locale].portfolio;

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="noise relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-28" aria-labelledby="hero-title">
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(56,107,255,0.22),transparent)] blur-2xl" />
        <HeroVisual />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl pt-40 md:pt-0">
            <p className="eyebrow fade-up">{p.eyebrow}</p>
            <h1 id="hero-title" className="rise mt-6 font-display text-[2.7rem] font-semibold uppercase leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
              <span className="block">{p.h1a}</span>
              <span className="text-gradient block">{p.h1b}</span>
            </h1>
            <p className="fade-up fade-up-2 mt-7 max-w-xl text-lg leading-relaxed text-steel sm:text-xl">{p.subtitle}</p>
            <div className="fade-up fade-up-3 mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href={`/${locale}/contact`} className="btn btn-primary">
                {t.cta.start} <ArrowRight className="arrow" />
              </Link>
              <a href="#services" className="btn btn-ghost">
                {t.cta.explore}
              </a>
            </div>
            <ul className="fade-up fade-up-4 mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-steel">
              {p.trust.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#8757ff]" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <a href="#capabilities" className="scroll-indicator absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-steel transition-colors hover:text-white md:flex">
          {t.scroll}
          <span className="relative flex h-10 w-6 justify-center rounded-full border border-white/25 pt-2">
            <span className="block h-2 w-1 rounded-full bg-white" />
          </span>
        </a>
      </section>

      {/* ---------------- CAPABILITIES MARQUEE ---------------- */}
      <section id="capabilities" aria-label={p.servicesEyebrow} className="border-y border-white/[0.07] bg-ink-2/50 py-6">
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

      {/* ---------------- SERVICES ---------------- */}
      <section id="services" className="scroll-mt-24 py-24 sm:py-32" aria-labelledby="services-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={p.servicesEyebrow} title={p.servicesTitle} text={p.servicesText} id="services-title" />
          <div className="mt-16 space-y-6">
            {serviceSlugs.map((slug, i) => {
              const s = svc[slug];
              return (
                <Reveal key={slug}>
                  <SpotlightCard className="glass overflow-hidden rounded-[2rem]">
                    <article className={`grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                      <div className="relative mx-auto w-full max-w-md">
                        <ServiceVisual slug={slug} />
                      </div>
                      <div>
                        <p className="font-mono text-sm text-[#9db3ff]">{s.index} —</p>
                        <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{s.name}</h3>
                        <p className="mt-4 text-lg leading-relaxed text-steel">{s.short}</p>
                        <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                          {s.offerings.slice(0, 6).map((o) => (
                            <li key={o.title} className="flex items-center gap-2.5 text-sm text-white/85">
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#386bff]/15">
                                <Check className="h-3.5 w-3.5 text-[#9db3ff]" />
                              </span>
                              {o.title}
                            </li>
                          ))}
                        </ul>
                        <Link href={`/${locale}/${slug}`} className="btn btn-ghost mt-8">
                          {t.cta.learnMore}
                          <span className="sr-only">: {s.name}</span>
                          <ArrowRight className="arrow" />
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

      {/* ---------------- WHY ---------------- */}
      <section className="relative py-24 sm:py-32" aria-labelledby="why-title">
        <div aria-hidden="true" className="pointer-events-none absolute right-0 top-1/3 h-[500px] w-[500px] rounded-full bg-[radial-gradient(closest-side,rgba(135,87,255,0.16),transparent)] blur-2xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={p.whyEyebrow} title={p.whyTitle} id="why-title" />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.why.map((w, i) => {
              const Icon = whyIcons[i % whyIcons.length];
              return (
                <Reveal key={w.title} delay={(i % 3) * 0.08}>
                  <SpotlightCard className="glass h-full rounded-3xl p-7">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#386bff]/25 to-[#8757ff]/25 text-[#c4d0ff] ring-1 ring-white/10">
                      <Icon />
                    </div>
                    <h3 className="mt-6 text-lg font-semibold">{w.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-steel">{w.text}</p>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- PROCESS ---------------- */}
      <section className="border-y border-white/[0.07] bg-ink-2/40 py-24 sm:py-32" aria-labelledby="process-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={p.processEyebrow} title={p.processTitle} id="process-title" />
          <ProcessSteps steps={p.process} />
        </div>
      </section>

      {/* ---------------- PORTFOLIO ---------------- */}
      <section className="py-24 sm:py-32" aria-labelledby="portfolio-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow={p.portfolioEyebrow} title={p.portfolioTitle} text={p.portfolioText} id="portfolio-title" />
            <Link href={`/${locale}/portfolio`} className="btn btn-ghost shrink-0 self-start lg:self-auto">
              {t.cta.viewPortfolio} <ArrowRight className="arrow" />
            </Link>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {portfolio.slice(0, 2).map((item, i) => (
              <Reveal key={item.slug} delay={i * 0.1}>
                <PortfolioCard
                  item={item}
                  locale={locale}
                  labels={{ concept: t.conceptBadge, technologies: pf.technologies, challenge: pf.challenge, solution: pf.solution, viewLive: pf.viewLive }}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- STACK ---------------- */}
      <section className="relative overflow-hidden py-24 sm:py-28" aria-labelledby="stack-title">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <SectionHeading eyebrow={p.stackEyebrow} title={p.stackTitle} text={p.stackText} id="stack-title" />
          <Reveal>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {stack.map((s) => (
                <li key={s} className="glass flex items-center gap-3 rounded-2xl px-4 py-4 text-sm font-medium text-white/85 transition-colors hover:border-[#386bff]/50">
                  <Code className="h-4 w-4 shrink-0 text-[#8757ff]" />
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------------- BLOG ---------------- */}
      <section className="border-t border-white/[0.07] py-24 sm:py-32" aria-labelledby="blog-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow={p.blogEyebrow} title={p.blogTitle} id="blog-title" />
            <Link href={`/${locale}/blog`} className="btn btn-ghost shrink-0 self-start lg:self-auto">
              {t.cta.allArticles} <ArrowRight className="arrow" />
            </Link>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 3).map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.08} className="relative">
                <PostCard post={post} locale={locale} readLabel={t.cta.readArticle} minLabel={pages[locale].blog.readingTime} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FAQ title={p.faqTitle} faqs={p.faqs} eyebrow="FAQ" />

      <CTASection title={p.finalTitle} text={p.finalText} locale={locale} primary={t.cta.start} whatsapp={t.cta.whatsapp} />
    </>
  );
}
