import Link from "next/link";
import type { Metadata } from "next";
import { BrandIntro } from "@/components/brand/BrandIntro";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Picture } from "@/components/ui/Picture";
import { LogoMark, BrandLogo } from "@/components/ui/Logo";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";
import { PostCard } from "@/components/blog/PostCard";
import { ArrowRight, Bolt, Check, Code, Layers, Shield, Spark, Target, Chat, Briefcase, Cart, Factory, Building, Rocket, Store } from "@/components/ui/Icons";
import { asLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { serviceSlugs } from "@/lib/routes";
import { brand } from "@/config/brand";
import { pages } from "@/content/pages";
import { services } from "@/content/services";
import { serviceExtras } from "@/content/services-extra";
import { ui } from "@/content/ui";
import { portfolio } from "@/content/portfolio";
import { posts } from "@/content/blog";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const p = pages[locale].home;
  return buildMetadata({ locale, path: "", title: p.metaTitle, description: p.metaDescription, absoluteTitle: true });
}

const whyIcons = [Target, Layers, Bolt, Chat, Shield, Spark];
const valueIcons = [Layers, Bolt, Spark, Target];
const industryIcons = [Briefcase, Cart, Factory, Building, Rocket, Store];
const stack = ["Next.js", "React", "TypeScript", "Node.js", "Three.js", "Tailwind CSS", "PostgreSQL", "Shopify", "n8n", "Make", "LLM APIs", "Vercel"];

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = asLocale((await params).locale);
  const p = pages[locale].home;
  const about = pages[locale].about;
  const t = ui[locale];
  const svc = services[locale];
  const extra = serviceExtras[locale];
  const pf = pages[locale].portfolio;
  const pfLabels = {
    concept: t.conceptBadge,
    technologies: pf.technologies,
    challenge: pf.challenge,
    solution: pf.solution,
    viewLive: pf.viewLive,
    liveDemo: t.cta.liveDemo,
    desktop: pf.desktop,
    mobile: pf.mobile,
    similarProject: t.cta.similarProject,
  };

  return (
    <>
      {/* 1 · HERO */}
      <section className="noise relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-28" aria-labelledby="hero-title">
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(56,107,255,0.22),transparent)] blur-2xl" />
        {/* Official 8 s logo animation → static logo (top on mobile/tablet, right side on desktop) */}
        <div
          className="pointer-events-none absolute left-1/2 top-[84px] w-full max-w-[280px] -translate-x-1/2 sm:max-w-[720px] [--fx:16%] [--fy:9%] lg:left-auto lg:right-[-5%] lg:top-1/2 lg:w-[54%] lg:max-w-[960px] lg:-translate-x-0 lg:-translate-y-1/2"
        >
          <BrandIntro posterAlt={`${brand.name} — ${brand.payoff}`}>
            <div className="flex h-full items-center">
              <BrandLogo alt="" sizes="(min-width: 1024px) 54vw, 100vw" className="w-full" edges="[--fx:16%] [--fy:9%]" />
            </div>
          </BrandIntro>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl pt-[150px] sm:pt-[calc(min(56.25vw,405px)-8px)] lg:pt-0">
            <p className="fade-up flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#b7c4ff]">
              <LogoMark size={22} /> <span className="hidden sm:inline">{brand.name} ·</span> {p.eyebrow}
            </p>
            <h1 id="hero-title" className="rise mt-6 font-display text-[2.7rem] font-semibold uppercase leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
              <span className="block">{p.h1a}</span>
              <span className="text-gradient block">{p.h1b}</span>
            </h1>
            <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-steel sm:text-xl">{p.subtitle}</p>
            <div className="fade-up fade-up-3 mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href={`/${locale}/contact`} className="btn btn-primary uppercase tracking-wider">
                {t.cta.start} <ArrowRight className="arrow" />
              </Link>
              <Link href={`/${locale}/portfolio`} className="btn btn-ghost uppercase tracking-wider">
                {t.cta.exploreWork}
              </Link>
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
        <a href="#intro" className="scroll-indicator absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-steel transition-colors hover:text-white md:flex">
          {t.scroll}
          <span className="relative flex h-10 w-6 justify-center rounded-full border border-white/25 pt-2">
            <span className="block h-2 w-1 rounded-full bg-white" />
          </span>
        </a>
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

      {/* 2 · COMPANY INTRO */}
      <section id="intro" className="scroll-mt-24 py-24 sm:py-32" aria-labelledby="intro-title">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-8">
          <Reveal className="relative">
            <div aria-hidden="true" className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgba(135,87,255,0.25),transparent)] blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
              <Picture src="/images/hero/intro" alt={p.intro.imageAlt} sizes="(min-width: 1024px) 640px, 100vw" imgClassName="aspect-[16/11] h-auto w-full object-cover" />
            </div>
            <div className="glass-strong absolute -bottom-6 right-4 hidden items-center gap-3 rounded-2xl px-5 py-4 sm:flex">
              <LogoMark size={30} />
              <div>
                <p className="text-sm font-semibold">{brand.name}</p>
                <p className="text-xs text-steel">{brand.payoff}</p>
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="eyebrow">{p.intro.eyebrow}</p>
              <h2 id="intro-title" className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{p.intro.title}</h2>
            </Reveal>
            {p.intro.text.map((x, i) => (
              <Reveal key={i} delay={0.06 * (i + 1)}>
                <p className="mt-5 text-lg leading-relaxed text-steel">{x}</p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <Link href={`/${locale}/contact`} className="btn btn-ghost mt-8">
                {t.cta.contactTeam} <ArrowRight className="arrow" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2b · VALUE PROPOSITION */}
      <section className="pb-24 sm:pb-32" aria-labelledby="value-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={p.value.eyebrow} title={p.value.title} id="value-title" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.value.items.map((v, i) => {
              const Icon = valueIcons[i];
              return (
                <Reveal key={v.title} delay={i * 0.06}>
                  <SpotlightCard className="glass h-full rounded-3xl p-7">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#386bff] to-[#8757ff] text-white shadow-[0_10px_30px_-10px_rgba(56,107,255,0.8)]">
                      <Icon />
                    </div>
                    <h3 className="mt-6 text-lg font-semibold">{v.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-steel">{v.text}</p>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3 · SERVICES */}
      <section id="services" className="scroll-mt-24 border-t border-white/[0.07] py-24 sm:py-32" aria-labelledby="services-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={p.servicesEyebrow} title={p.servicesTitle} text={p.servicesText} id="services-title" />
          <div className="mt-16 space-y-6">
            {serviceSlugs.map((slug, i) => {
              const s = svc[slug];
              const x = extra[slug];
              return (
                <Reveal key={slug}>
                  <SpotlightCard className="group glass overflow-hidden rounded-[2rem]">
                    <article className={`grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-2 lg:gap-14 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                      <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10">
                        <Picture src={x.heroImage} alt={x.heroAlt} sizes="(min-width: 1024px) 600px, 100vw" imgClassName="aspect-[16/10] h-auto w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]" />
                        <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 font-mono text-xs text-[#c4d0ff] backdrop-blur">{s.index}</span>
                      </div>
                      <div>
                        <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{s.name}</h3>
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
                        <div className="mt-8 flex flex-wrap gap-3">
                          <Link href={`/${locale}/${slug}`} className="btn btn-ghost">
                            {t.cta.learnMore}
                            <span className="sr-only">: {s.name}</span>
                            <ArrowRight className="arrow" />
                          </Link>
                          <Link href={`/${locale}/contact`} className="btn !px-4 text-sm text-[#b9c8ff] hover:text-white">
                            {t.cta[x.cta]}
                          </Link>
                        </div>
                      </div>
                    </article>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3b · INDUSTRIES */}
      <section className="border-y border-white/[0.07] bg-ink-2/40 py-24 sm:py-32" aria-labelledby="industries-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={p.industries.eyebrow} title={p.industries.title} text={p.industries.text} id="industries-title" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.industries.items.map((ind, i) => {
              const Icon = industryIcons[i];
              return (
                <Reveal key={ind.title} delay={(i % 3) * 0.06}>
                  <div className="group flex h-full gap-5 rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-[#386bff]/50">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#386bff]/12 text-[#9db3ff] ring-1 ring-[#386bff]/30 transition-colors group-hover:bg-[#386bff]/25">
                      <Icon />
                    </span>
                    <div>
                      <h3 className="font-semibold">{ind.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-steel">{ind.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3c · PROBLEMS & SOLUTIONS */}
      <section className="py-24 sm:py-32" aria-labelledby="problems-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={p.problems.eyebrow} title={p.problems.title} text={p.problems.text} id="problems-title" />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {p.problems.items.map((pr, i) => (
              <Reveal key={pr.problem} delay={(i % 2) * 0.06}>
                <div className="grid h-full overflow-hidden rounded-3xl border border-white/[0.08] sm:grid-cols-2">
                  <div className="bg-[#ff6b81]/[0.06] p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ffb3be]">{p.problems.problemLabel}</p>
                    <p className="mt-3 leading-relaxed text-white/90">{pr.problem}</p>
                  </div>
                  <div className="bg-[#386bff]/[0.07] p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b9c8ff]">{p.problems.solutionLabel}</p>
                    <p className="mt-3 leading-relaxed text-white/90">{pr.solution}</p>
                    <Link href={`/${locale}/${pr.service}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#b9c8ff] hover:text-white">
                      {svc[pr.service as keyof typeof svc].name} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4 · COMPETITIVE ADVANTAGES */}
      <section className="relative py-24 sm:py-32" aria-labelledby="why-title">
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.4fr] lg:px-8">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow={p.whyEyebrow} title={p.whyTitle} id="why-title" />
            <Reveal delay={0.1} className="mt-8 overflow-hidden rounded-[2rem] border border-white/10">
              <Picture src="/images/services/advantages" alt={p.advantagesImageAlt} sizes="(min-width: 1024px) 460px, 100vw" imgClassName="aspect-[4/3] h-auto w-full object-cover" />
            </Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {p.why.map((w, i) => {
              const Icon = whyIcons[i % whyIcons.length];
              return (
                <Reveal key={w.title} delay={(i % 2) * 0.08}>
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

      {/* 5 · PROCESS */}
      <section className="border-y border-white/[0.07] bg-ink-2/40 py-24 sm:py-32" aria-labelledby="process-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-10 lg:grid-cols-2">
            <SectionHeading eyebrow={p.processEyebrow} title={p.processTitle} id="process-title" />
            <Reveal className="overflow-hidden rounded-[2rem] border border-white/10">
              <Picture src="/images/services/process" alt={p.processImageAlt} sizes="(min-width: 1024px) 600px, 100vw" imgClassName="aspect-[16/8] h-auto w-full object-cover" />
            </Reveal>
          </div>
          <ProcessSteps steps={p.process} />
          <div className="mt-12">
            <Link href={`/${locale}/contact`} className="btn btn-primary">
              {t.cta.letsBuild} <ArrowRight className="arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6 · PORTFOLIO */}
      <section className="py-24 sm:py-32" aria-labelledby="portfolio-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow={p.portfolioEyebrow} title={p.portfolioTitle} text={p.portfolioText} id="portfolio-title" />
            <Link href={`/${locale}/portfolio`} className="btn btn-ghost shrink-0 self-start lg:self-auto">
              {t.cta.viewPortfolio} <ArrowRight className="arrow" />
            </Link>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {portfolio.map((item, i) => (
              <Reveal key={item.slug} delay={(i % 3) * 0.08}>
                <PortfolioCard item={item} locale={locale} labels={{ ...pfLabels, liveDemo: t.cta.tryDemo }} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7 · TECHNOLOGY */}
      <section className="relative overflow-hidden border-t border-white/[0.07] py-24 sm:py-28" aria-labelledby="stack-title">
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

      {/* 8 · ABOUT */}
      <section className="relative overflow-hidden border-t border-white/[0.07] py-24 sm:py-32" aria-labelledby="about-title">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(135,87,255,0.14),transparent_60%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          <div>
            <Reveal>
              <p className="eyebrow">{p.aboutTeaser.eyebrow}</p>
              <h2 id="about-title" className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{p.aboutTeaser.title}</h2>
            </Reveal>
            <Reveal delay={0.08}>
              <blockquote className="mt-8 border-l-2 border-[#8757ff] pl-6 font-display text-xl leading-relaxed text-white/90 sm:text-2xl">
                “{about.philosophy}”
              </blockquote>
              <p className="mt-5 text-sm text-steel">— {brand.founder}, {about.founderRole}</p>
            </Reveal>
            <Reveal delay={0.14}>
              <Link href={`/${locale}/about`} className="btn btn-ghost mt-9">
                {p.aboutTeaser.cta} <ArrowRight className="arrow" />
              </Link>
            </Reveal>
          </div>
          <Reveal className="relative mx-auto w-full max-w-md lg:order-first">
            <div aria-hidden="true" className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-[#386bff]/40 via-transparent to-[#8757ff]/40 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 p-1.5 [background:linear-gradient(140deg,rgba(56,107,255,0.6),rgba(255,255,255,0.06)_40%,rgba(135,87,255,0.6))]">
              <Picture src="/images/about/daniel-leka" alt={about.photoAlt} sizes="(min-width: 1024px) 440px, 90vw" imgClassName="aspect-[4/5] h-auto w-full rounded-[1.6rem] object-cover" />
            </div>
            <div className="glass-strong absolute -bottom-5 left-6 right-6 rounded-2xl px-5 py-3.5">
              <p className="font-display text-lg font-semibold">{brand.founder}</p>
              <p className="text-sm text-[#b9c8ff]">{about.founderRole}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9 · BLOG */}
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

      {/* 10 · FAQ */}
      <FAQ title={p.faqTitle} faqs={p.faqs} eyebrow="FAQ" />

      {/* 11 · FINAL CTA (12 · footer is in the layout) */}
      <CTASection title={p.finalTitle} text={p.finalText} locale={locale} primary={t.cta.start} whatsapp={t.cta.whatsapp}>
        <div className="mx-auto mt-12 grid max-w-4xl gap-3 text-left sm:grid-cols-3">
          {p.finalOptions.map((o) => (
            <Link key={o.href} href={`/${locale}${o.href}`} className="group rounded-2xl border border-white/12 bg-ink/40 p-5 backdrop-blur transition-colors hover:border-[#8757ff]/60">
              <p className="font-semibold">{o.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-steel">{o.text}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#b9c8ff] group-hover:text-white">{o.cta} <ArrowRight className="h-4 w-4" /></span>
            </Link>
          ))}
        </div>
      </CTASection>
    </>
  );
}
