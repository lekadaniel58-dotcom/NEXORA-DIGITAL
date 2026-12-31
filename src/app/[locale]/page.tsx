import Link from "next/link";
import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { Picture } from "@/components/ui/Picture";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { PriceList } from "@/components/sections/PriceList";
import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";
import { MobileCTA } from "@/components/ui/MobileCTA";
import { CaseStudy } from "@/components/portfolio/CaseStudy";
import { DemoShowcase } from "@/components/portfolio/DemoShowcase";
import { ArrowRight, WhatsApp } from "@/components/ui/Icons";
import { Words, wordCount } from "@/components/motion/Words";
import { FluidHeading } from "@/components/premium/FluidHeading";
import { MarbleRun } from "@/components/premium/MarbleRun";
import { asLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { serviceSlugs } from "@/lib/routes";
import { asset } from "@/config/brand";
import { whatsappLink } from "@/lib/site";
import { pages } from "@/content/pages";
import { services } from "@/content/services";
import { ui } from "@/content/ui";
import { portfolio } from "@/content/portfolio";
import { homeProposal } from "@/content/home-proposal";
import { tools } from "@/content/tools";
import { archviz } from "@/content/archviz";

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
  const t = ui[locale];
  const svc = services[locale];
  const av = archviz[locale];
  /** Same order as the stations in the rendered run: web, automation, AI, architecture, growth. */
  const [web, automation, ai, growth] = serviceSlugs.map((slug) => ({ href: `/${locale}/${slug}`, name: svc[slug].name, text: svc[slug].short }));
  const stations = [web, automation, ai, { href: `/${locale}/architecture-3d`, name: av.homeTitle, text: av.homeText }, growth];

  return (
    <>
      {/* 1 · OPENING: published sites on the shelf, next to the marble. Rendered by scripts/marble-run/hero.py. */}
      <section className="home-hero" aria-labelledby="hero-title">
        <picture>
          {(["avif", "webp"] as const).map((type) => (
            <source key={type} media="(max-width: 799px), (max-aspect-ratio: 11/10)" type={`image/${type}`} srcSet={asset(`/images/home/hero-phone.${type}`)} />
          ))}
          <source type="image/avif" srcSet={asset("/images/home/hero.avif")} />
          <img src={asset("/images/home/hero.webp")} alt={h.hero.alt} fetchPriority="high" />
        </picture>
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <FluidHeading id="hero-title" lines={[p.h1a, p.h1b]} className="home-h1" />
          <div className="mt-4 gap-10 min-[800px]:mt-6 min-[800px]:flex min-[800px]:items-center">
            <p className="fade-up fade-up-3 max-w-[21rem] leading-relaxed lg:text-lg">{h.hero.text}</p>
            <div className="fade-up fade-up-3 flex shrink-0 gap-3 max-md:hidden">
              <Link href={`/${locale}/contact`} className="btn btn-primary">{h.hero.talk}</Link>
              <Link href="#work" className="btn btn-ghost">{h.hero.work}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2 · TWO PATHS: businesses and architects need different pages. */}
      <section className="py-16 sm:py-24" aria-labelledby="paths-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="paths-title" className="font-display text-[2.1rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">{h.paths.title}</h2>
          <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2 md:gap-6">
            {[{ href: "#prices", image: "/images/run/web" }, { href: `/${locale}/architecture-3d`, image: "/images/archviz/exterior-villa" }].map(({ href, image }, i) => (
              <Link key={href} href={href} className={`path ${i ? "bg-[#fff]" : "panel-dark"}`}>
                <Picture src={image} alt="" sizes="(min-width: 768px) 600px, 100vw" imgClassName="aspect-[16/9] h-auto w-full object-cover" className="block overflow-hidden" />
                <span className="flex flex-1 flex-col items-start p-6 sm:p-9">
                  <span role="heading" aria-level={3} className="font-display text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-4xl">{h.paths.items[i].title}</span>
                  <span className="mt-3 max-w-md leading-relaxed text-steel">{h.paths.items[i].text}</span>
                  <span className="mt-auto pt-6"><span className="btn btn-primary">{h.paths.items[i].cta}</span></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3 · PUBLISHED WORK, one site per screen; concepts come later and apart. */}
      <section id="work" className="scroll-mt-20" aria-labelledby="work-title">
        <h2 id="work-title" className="mx-auto mb-8 max-w-7xl px-4 font-display text-[2.1rem] font-extrabold leading-[1.05] tracking-tight sm:mb-12 sm:px-6 sm:text-6xl lg:px-8">{h.work.title}</h2>
        {portfolio.filter((it) => !it.concept).map((it) => (
          <CaseStudy key={it.slug} item={it} locale={locale} labels={h.work} />
        ))}
      </section>

      {/* THREE MAIN SERVICES with starting prices; everything else is on request. */}
      <PriceList locale={locale} copy={h.prices} />

      {/* 4 · THE MARBLE RUN: the full stop of the wordmark rolls through one station per service. */}
      <MarbleRun alt={h.run.alt}>
        <section id="services" className="run-ch" aria-labelledby="run-title">
          <div className="mx-auto w-full max-w-7xl px-4 pt-[100px] sm:px-6 lg:px-8 lg:pt-[13svh]">
            <h2 id="run-title" className="max-w-4xl font-display text-[2.1rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">{h.run.title}</h2>
          </div>
        </section>
        {stations.map((s, i) => (
          <section key={s.href} className="run-ch" aria-labelledby={`run-${i}`}>
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="run-card panel-dark">
                <h2 id={`run-${i}`} className="font-display">{s.name}</h2>
                {s === growth && <p className="mt-2 text-sm font-semibold text-link">{t.cta.onRequest}</p>}
                <p className="mt-4 leading-relaxed text-steel max-[799px]:hidden">{s.text}</p>
                <Link href={s.href} className="mt-3 inline-flex items-center gap-2 py-3 font-semibold underline decoration-2 underline-offset-8 hover:text-link">
                  {t.cta.learnMore}<span className="sr-only">: {s.name}</span>
                </Link>
              </div>
            </div>
          </section>
        ))}
      </MarbleRun>

      {/* 5 · LIVE DEMOS (show, don't tell) */}
      <section id="demos" className="scroll-mt-20 py-16 sm:border-t sm:border-white/[0.07] sm:py-28" aria-labelledby="demos-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow={h.demos.eyebrow} title={h.demos.title} text={h.demos.text} id="demos-title" />
            <Link href={`/${locale}/portfolio`} className="btn btn-ghost shrink-0 self-start max-sm:hidden lg:self-auto">
              {t.cta.viewPortfolio} <ArrowRight className="arrow" />
            </Link>
          </div>
          <DemoShowcase
            items={portfolio.filter((item) => item.demo).map((item) => {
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
          <Link href={`/${locale}/portfolio`} className="btn btn-ghost mt-6 w-full sm:hidden">
            {t.cta.viewPortfolio} <ArrowRight className="arrow" />
          </Link>
        </div>
      </section>

      {/* 6 · PROBLEMS & SOLUTIONS: the problem comes before the services that solve it. */}
      {/* Light panel: grows from an inset card to full bleed, the page turns from day to night. */}
      <section data-fx="expand" className="fx-expand panel-dark py-16 sm:py-32" aria-labelledby="problems-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={p.problems.eyebrow} title={h.problems.title} text={p.problems.text} id="problems-title" />
          <div className="mt-12 hidden grid-cols-[1fr_1fr] gap-8 border-b border-white/[0.1] pb-3 text-sm font-semibold md:grid" aria-hidden="true">
            <span className="text-rose">{p.problems.problemLabel}</span>
            <span className="text-link">{p.problems.solutionLabel}</span>
          </div>
          <ul className="problem-list mt-8 md:mt-0">
            {p.problems.items.map((pr, i) => (
              <li key={pr.problem} data-fx="row" style={{ "--i": i } as React.CSSProperties} className="fx-row grid gap-3 border-b border-white/[0.07] py-6 md:grid-cols-[1fr_1fr] md:gap-8 md:py-10">
                <p className="font-display text-xl font-semibold leading-snug md:max-w-xl md:text-[1.9rem] md:leading-[1.12]">
                  <span className="mb-1 block text-sm font-semibold text-rose md:hidden">{p.problems.problemLabel}</span>
                  {pr.problem}
                </p>
                <div>
                  <p className="max-w-xl leading-relaxed text-steel md:text-lg">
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
          <ul className="mt-10 flex flex-wrap items-center gap-2" aria-label={p.industries.eyebrow}>
            <li className="mr-1 text-sm font-semibold text-steel">{h.services.forLabel}</li>
            {/* The last entry is a company size, not an industry. */}
            {p.industries.items.slice(0, -1).map((ind) => (
              <li key={ind.title} className="rounded-full border border-white/20 px-3.5 py-1.5 text-sm">{ind.title}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7 · PROCESS */}
      <section className="py-16 sm:py-28" aria-labelledby="process-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={p.processEyebrow} title={h.process.title} id="process-title" />
          <ProcessSteps steps={p.process} />
        </div>
      </section>

      {/* 8 · STUDIO, in its own words. Names and photos of the partners go here. */}
      <section className="py-16 sm:py-28" aria-labelledby="about-title">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <blockquote data-fx="ink" style={{ "--n": wordCount(h.about.quote) } as React.CSSProperties} className="ink font-display text-[1.6rem] font-medium leading-[1.2] text-white sm:text-[2.6rem] lg:text-[3.1rem]">
              <span className="text-accent">“</span><Words text={h.about.quote} /><span className="text-accent">”</span>
            </blockquote>
          </Reveal>
          <Reveal delay={0.08} className="mt-12 border-t border-white/[0.1] pt-8">
            <div className="max-w-xl">
              <h2 id="about-title" className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">{h.about.title}</h2>
              <p className="mt-3 leading-relaxed text-steel">{h.about.text}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={whatsappLink(locale)} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><WhatsApp /> {t.cta.whatsapp}</a>
                <Link href={`/${locale}/about`} className="btn btn-ghost">{p.aboutTeaser.cta}</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9 · FAQ */}
      <FAQ title={p.faqTitle} faqs={p.faqs} eyebrow="FAQ" />

      {/* 10 · FINAL CTA */}
      <MobileCTA href={`/${locale}/contact`} label={t.cta.talk} whatsappHref={whatsappLink(locale)} whatsapp={t.cta.whatsappShort} assistant={tools[locale].assistant.title} />
      <CTASection title={h.final.title} text={h.final.text} locale={locale} primary={t.cta.start} whatsapp={t.cta.whatsapp} />
    </>
  );
}
