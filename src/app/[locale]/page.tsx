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
import { ArrowRight, Check, WhatsApp } from "@/components/ui/Icons";
import { Words, wordCount } from "@/components/motion/Words";
import { AuroraCanvas } from "@/components/premium/AuroraCanvas";
import { FluidHeading } from "@/components/premium/FluidHeading";
import { Preloader, preloaderScript } from "@/components/premium/Preloader";
import { WorkRail } from "@/components/premium/WorkRail";
import { ParticleScene } from "@/components/premium/ParticleScene";
import { asLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { serviceSlugs } from "@/lib/routes";
import { brand, asset, whatsappLink } from "@/config/brand";
import { pages } from "@/content/pages";
import { services } from "@/content/services";
import { ui } from "@/content/ui";
import { portfolio } from "@/content/portfolio";
import { homeProposal } from "@/content/home-proposal";
import { archviz, archvizGallery } from "@/content/archviz";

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

  return (
    <>
      {/* Opening: wordmark and a 00→100 counter, once per visit (decided before first paint). */}
      <script dangerouslySetInnerHTML={{ __html: preloaderScript }} />
      <Preloader word={k.preloader} />

      {/* 1 · HERO: living type over a hand-written aurora shader. */}
      <section className="hero-premium relative isolate overflow-hidden pb-16 pt-28 sm:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-24" aria-labelledby="hero-title">
        <AuroraCanvas />
        <div aria-hidden="true" className="hero-fade" />
        <div data-fx="lift" className="fx-lift relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16 lg:px-8">
          <div>
            <div className="fade-up mb-8 flex items-center gap-3">
              <LogoMark size={56} />
              <p className="text-sm leading-snug">
                <span className="block font-semibold">{brand.name}</span>
                <span className="text-steel">{h.founder.line}</span>
              </p>
            </div>
            <FluidHeading id="hero-title" lines={[p.h1a, p.h1b]} accentLine={1} className="text-[2.6rem] sm:text-6xl lg:text-[4.3rem] xl:text-[4.8rem]" />
            <p className="fade-up fade-up-3 mt-8 max-w-xl text-lg leading-relaxed text-steel sm:text-xl">{p.subtitle}</p>
            <div className="fade-up fade-up-3 mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href={`/${locale}/contact`} className="btn btn-primary">
                {t.cta.start} <ArrowRight className="arrow" />
              </Link>
              <Link href="#work" className="btn btn-ghost">
                {t.cta.exploreWork}
              </Link>
            </div>
            {/* Phones only: the header WhatsApp button is hidden there, and WhatsApp is a normal business channel in Italy. */}
            <a href={whatsappLink(locale)} target="_blank" rel="noopener noreferrer" className="fade-up fade-up-4 mt-3 -mb-3 inline-flex items-center gap-2 py-3 text-sm font-semibold text-white/85 hover:text-white lg:hidden">
              <WhatsApp className="h-4 w-4 text-[#25d366]" /> {h.whatsappLine}
            </a>
            <ul className="fade-up fade-up-4 mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-steel">
              {p.trust.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-violet" /> {item}
                </li>
              ))}
            </ul>
          </div>
          {/* A living orb of light: the brand's 3D object, it leans towards the pointer. */}
          <ParticleScene shape="orb" tone="brand" className="scene-box mx-auto -my-6 max-w-[340px] sm:max-w-[420px] lg:max-w-[540px]" />
        </div>
        <a href="#work" className="scroll-cue fade-up fade-up-4 absolute bottom-8 left-1/2 hidden -translate-x-1/2 py-3 lg:inline-flex">
          <i /> {k.scroll}
        </a>
      </section>

      {/* Two paths: the studio is two people, one for businesses and one for architects. */}
      <section className="relative mx-auto grid max-w-7xl gap-5 px-4 pb-8 sm:px-6 md:grid-cols-2 lg:px-8" aria-label={brand.name}>
        {[
          { href: `/${locale}/web-development`, img: portfolio.find((it) => it.slug === "digi-house")!.images.cover, ...k.web },
          { href: `/${locale}/architecture-3d`, img: archvizGallery[0].src, eyebrow: av.homeEyebrow, title: av.homeTitle, text: av.homeText, link: av.homeLink },
        ].map((x) => (
          <Reveal key={x.href}>
            <Link href={x.href} className="group glass flex h-full flex-col overflow-hidden rounded-3xl transition-colors hover:border-electric/50">
              <span className="block overflow-hidden">
                <Picture src={x.img} alt="" sizes="(min-width: 768px) 50vw, 100vw" imgClassName="aspect-[16/9] h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              </span>
              <span className="flex flex-1 flex-col p-6 sm:p-8">
                <span className="text-xs font-semibold text-link-soft">{x.eyebrow}</span>
                <span className="mt-2 block font-display text-2xl font-semibold tracking-tight sm:text-3xl">{x.title}</span>
                <span className="mt-2 block leading-relaxed text-steel">{x.text}</span>
                <span className="mt-6 flex items-center gap-2 text-sm font-semibold text-link-light">
                  {x.link} <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </section>

      {/* Manifesto: pinned full screen, its words light up one by one as you scroll. */}
      <section data-fx="pin" className="fx-pin relative">
        <div className="pin-stage">
          <div aria-hidden="true" className="pin-glow" />
          <p style={{ "--n": wordCount(k.manifesto) } as React.CSSProperties} className="ink pin-text relative mx-auto max-w-6xl px-4 text-center font-display text-[2.1rem] font-semibold leading-[1.1] tracking-tight text-white sm:px-6 sm:text-5xl lg:px-8 lg:text-[4.4rem]">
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
      <section id="demos" className="scroll-mt-20 border-t border-white/[0.07] py-24 sm:py-28" aria-labelledby="demos-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow={h.demos.eyebrow} title={h.demos.title} text={h.demos.text} id="demos-title" />
            <Link href={`/${locale}/portfolio`} className="btn btn-ghost shrink-0 self-start lg:self-auto">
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
        </div>
      </section>

      {/* 3 · PROBLEMS & SOLUTIONS: the problem comes before the services that solve it. */}
      {/* Light panel: grows from an inset card to full bleed, the page turns from night to day. */}
      <section data-fx="expand" className="fx-expand panel-light py-24 sm:py-32" aria-labelledby="problems-title">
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

      {/* 4 · SERVICES: a compact index; the problems above already route to them. */}
      <section id="services" className="scroll-mt-24 border-t border-white/[0.07] py-24 sm:py-28" aria-labelledby="services-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={h.services.eyebrow} title={h.services.title} text={h.services.text} id="services-title" />
          <ul className="mt-8 flex flex-wrap items-center gap-2" aria-label={p.industries.eyebrow}>
            <li className="mr-1 text-sm font-semibold text-steel">{h.services.forLabel}</li>
            {/* The last entry is a company size, not an industry. */}
            {p.industries.items.slice(0, -1).map((ind) => (
              <li key={ind.title} className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-white/80">{ind.title}</li>
            ))}
          </ul>
          <ul className="mt-12 grid border-t border-white/[0.1] md:grid-cols-2 md:gap-x-12">
            {serviceSlugs.map((slug) => {
              const s = svc[slug];
              return (
                <li key={slug} className="border-b border-white/[0.07]">
                  <Link href={`/${locale}/${slug}`} className="group flex h-full items-start justify-between gap-6 py-7">
                    <div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-link-light">{s.name}</h3>
                      <p className="mt-2 leading-relaxed text-steel">{s.short}</p>
                    </div>
                    <ArrowRight className="mt-2 h-5 w-5 shrink-0 text-link-light transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 6 · PROCESS */}
      <section className="border-y border-white/[0.07] bg-ink-2/40 py-24 sm:py-28" aria-labelledby="process-title">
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
      <section className="border-t border-white/[0.07] py-24 sm:py-28" aria-labelledby="about-title">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <blockquote data-fx="ink" style={{ "--n": wordCount(h.about.quote) } as React.CSSProperties} className="ink font-display text-[1.9rem] font-medium leading-[1.2] text-white sm:text-[2.6rem] lg:text-[3.1rem]">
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
