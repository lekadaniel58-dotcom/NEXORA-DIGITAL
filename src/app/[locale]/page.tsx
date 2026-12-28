import Link from "next/link";
import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { Picture } from "@/components/ui/Picture";
import { LogoMark } from "@/components/ui/Logo";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";
import { MobileCTA } from "@/components/ui/MobileCTA";
import { DemoShowcase } from "@/components/portfolio/DemoShowcase";
import { ArrowRight } from "@/components/ui/Icons";
import { Words, wordCount } from "@/components/motion/Words";
import { FluidHeading } from "@/components/premium/FluidHeading";
import { MarbleRun } from "@/components/premium/MarbleRun";
import { WorkRail } from "@/components/premium/WorkRail";
import { asLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { serviceSlugs } from "@/lib/routes";
import { brand, asset } from "@/config/brand";
import { pages } from "@/content/pages";
import { services } from "@/content/services";
import { ui } from "@/content/ui";
import { portfolio } from "@/content/portfolio";
import { homeProposal } from "@/content/home-proposal";
import { archviz } from "@/content/archviz";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const p = pages[locale].home;
  return buildMetadata({ locale, path: "", title: p.metaTitle, description: p.metaDescription, absoluteTitle: true });
}

const SERVICE_FOR: Record<string, string> = { web: "website", ecommerce: "ecommerce", automation: "automation", ai: "ai" };
const demoName = (path?: string) => (path ? path.split("/")[2] : "");
/** Order of the selected-work rail: live client sites first, then one concept per kind. */
const RAIL = ["sasa-cars", "digi-house", "aurora-architecture-studio", "vela-fashion-store", "pulse-business-dashboard", "orbit-product-landing", "flowdesk-quote-automation", "atlas-ai-support"];

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = asLocale((await params).locale);
  const p = pages[locale].home;
  const h = homeProposal[locale];
  const about = pages[locale].about;
  const t = ui[locale];
  const svc = services[locale];
  const k = h.premium;
  const av = archviz[locale];
  /** Same order as the stations in the rendered run: web, automation, AI, architecture, growth. */
  const [web, automation, ai, growth] = serviceSlugs.map((slug) => ({ href: `/${locale}/${slug}`, name: svc[slug].name, text: svc[slug].short }));
  const stations = [web, automation, ai, { href: `/${locale}/architecture-3d`, name: av.homeTitle, text: av.homeText }, growth];

  return (
    <>
      {/* 1 · THE MARBLE RUN: the full stop of the wordmark rolls through one station per service. */}
      <MarbleRun alt={k.run.alt}>
        <section className="run-ch run-hero" aria-labelledby="hero-title">
          <div className="mx-auto flex h-full w-full max-w-7xl flex-col justify-between px-4 pt-[84px] sm:px-6 lg:justify-start lg:px-8 lg:pt-[13svh]">
            <FluidHeading id="hero-title" lines={[p.h1a, p.h1b]} className="run-h1" />
            <div className="run-lead lg:mt-7 lg:flex lg:items-center lg:gap-10">
              <p className="fade-up fade-up-3 max-w-xl leading-relaxed lg:text-lg">{p.subtitle}</p>
              <div className="fade-up fade-up-3 mt-5 flex gap-3 lg:mt-0 lg:shrink-0">
                <Link href={`/${locale}/contact`} className="btn btn-primary">
                  {t.cta.start} <ArrowRight className="arrow" />
                </Link>
                <Link href="#work" className="btn btn-ghost">
                  {t.cta.exploreWork}
                </Link>
              </div>
            </div>
          </div>
        </section>
        {stations.map((s, i) => (
          <section key={s.href} id={i === 0 ? "services" : undefined} className="run-ch" aria-labelledby={`run-${i}`}>
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="run-card panel-dark">
                <h2 id={`run-${i}`} className="font-display">{s.name}</h2>
                <p className="mt-4 leading-relaxed text-steel">{s.text}</p>
                <Link href={s.href} className="mt-3 inline-flex items-center gap-2 py-3 font-semibold underline decoration-2 underline-offset-8 hover:text-link">
                  {t.cta.learnMore}<span className="sr-only">: {s.name}</span>
                </Link>
              </div>
            </div>
          </section>
        ))}
      </MarbleRun>

      {/* Manifesto: pinned full screen, its words light up one by one as you scroll. */}
      <section data-fx="pin" className="fx-pin panel-dark relative">
        <div className="pin-stage">
          <p style={{ "--n": wordCount(k.manifesto) } as React.CSSProperties} className="ink pin-text relative mx-auto max-w-6xl px-4 font-display text-[2.3rem] font-semibold sm:text-center leading-[1.1] tracking-tight text-white sm:px-6 sm:text-5xl lg:px-8 lg:text-[4.4rem]">
            <Words text={k.manifesto} />
          </p>
        </div>
      </section>

      {/* Selected work: a pinned horizontal rail, every card a different kind of site. */}
      <WorkRail
        title={
          <>
            {k.work.titleA} <span className="text-accent">{k.work.titleB}</span>
          </>
        }
        text={k.work.text}
        cursorLabel={k.work.cursor}
        items={RAIL.map((slug) => portfolio.find((it) => it.slug === slug)!).map((it) => ({
          slug: it.slug,
          title: it.title[locale],
          kind: it.kind[locale],
          tagline: it.tagline[locale],
          live: !it.concept,
          badge: it.concept ? t.conceptBadge : (locale === "it" ? "Online" : "Live"),
          href: it.liveUrl ?? (it.demo ? asset(it.demo) : `/${locale}/portfolio`),
          external: Boolean(it.liveUrl || it.demo),
          cta: it.liveUrl ? k.work.visit : it.demo ? k.work.demo : k.work.details,
          image: <Picture src={it.images.cover} alt="" sizes="(min-width: 900px) 860px, 84vw" imgClassName="w-full h-auto" />,
        }))}
      />

      {/* 2 · LIVE DEMOS (show, don't tell) */}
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

      {/* 3 · PROBLEMS & SOLUTIONS: the problem comes before the services that solve it. */}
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
              <li key={pr.problem} data-fx="row" style={{ "--i": i } as React.CSSProperties} className="fx-row grid gap-3 border-b border-white/[0.07] py-6 md:grid-cols-[1fr_1fr] md:gap-8">
                <p className="text-lg leading-relaxed text-white/90 max-md:font-display max-md:text-xl max-md:font-semibold max-md:leading-snug">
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
          <ul className="mt-10 flex flex-wrap items-center gap-2" aria-label={p.industries.eyebrow}>
            <li className="mr-1 text-sm font-semibold text-steel">{h.services.forLabel}</li>
            {/* The last entry is a company size, not an industry. */}
            {p.industries.items.slice(0, -1).map((ind) => (
              <li key={ind.title} className="rounded-full border border-white/20 px-3.5 py-1.5 text-sm">{ind.title}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6 · PROCESS */}
      <section className="py-16 sm:py-28" aria-labelledby="process-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={p.processEyebrow} title={h.process.title} id="process-title" />
          <ProcessSteps steps={p.process} />
          <p className="mt-12 text-steel">
            {h.process.toolsLead}{" "}
            <Link href={`/${locale}/quote-calculator`} className="font-semibold text-link-light underline underline-offset-4 hover:text-white">{h.process.calculator}</Link>{" "}
            {h.process.or}{" "}
            <Link href={`/${locale}/seo-audit`} className="font-semibold text-link-light underline underline-offset-4 hover:text-white">{h.process.audit}</Link>.
          </p>
        </div>
      </section>

      {/* 7 · STUDIO: a typographic moment in the studio's own words. */}
      <section className="py-16 sm:py-28" aria-labelledby="about-title">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <blockquote data-fx="ink" style={{ "--n": wordCount(h.about.quote) } as React.CSSProperties} className="ink font-display text-[1.6rem] font-medium leading-[1.2] text-white sm:text-[2.6rem] lg:text-[3.1rem]">
              <span className="text-accent">“</span><Words text={h.about.quote} /><span className="text-accent">”</span>
            </blockquote>
          </Reveal>
          <Reveal delay={0.08} className="mt-12 grid gap-8 border-t border-white/[0.1] pt-8 md:grid-cols-[auto_1fr] md:items-start md:gap-12">
            <div className="flex items-center gap-4">
              <LogoMark size={64} />
              <p>
                <span className="block font-display text-lg font-semibold">{brand.name}</span>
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
