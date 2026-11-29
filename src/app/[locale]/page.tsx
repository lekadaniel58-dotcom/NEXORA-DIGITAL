import Link from "next/link";
import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { Picture } from "@/components/ui/Picture";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";
import { MobileCTA } from "@/components/ui/MobileCTA";
import { DemoShowcase } from "@/components/portfolio/DemoShowcase";
import { ArrowRight, Check, WhatsApp } from "@/components/ui/Icons";
import { Words, wordCount } from "@/components/motion/Words";
import { WordCube } from "@/components/kinetic/WordCube";
import { HeroStack } from "@/components/kinetic/HeroStack";
import { Ticker } from "@/components/kinetic/Ticker";
import { SiteRing } from "@/components/kinetic/SiteRing";
import { Statement3D } from "@/components/kinetic/Statement3D";
import { asLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { serviceSlugs } from "@/lib/routes";
import { brand, asset, whatsappLink } from "@/config/brand";
import { pages } from "@/content/pages";
import { services } from "@/content/services";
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
/** Sites shown in the hero stack, in this order: live client work first. */
const STACK = ["sasa-cars", "digi-house", "aurora-architecture-studio", "vela-fashion-store", "pulse-business-dashboard", "orbit-product-landing"];

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = asLocale((await params).locale);
  const p = pages[locale].home;
  const h = homeProposal[locale];
  const about = pages[locale].about;
  const t = ui[locale];
  const svc = services[locale];
  const k = h.kinetic;
  const similar = (title: string, category: string) =>
    `/${locale}/contact?service=${SERVICE_FOR[category]}&message=${encodeURIComponent(
      locale === "it" ? `Vorrei un progetto simile a "${title}".` : `I'd like a project similar to "${title}".`,
    )}`;

  return (
    <>
      {/* 1 · HERO: who builds it, what kinds of sites, and the sites themselves in a 3D stack. */}
      <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-20" aria-labelledby="hero-title">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(56,107,255,0.12),transparent)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 h-[460px] w-[460px] rounded-full bg-[radial-gradient(closest-side,rgba(135,87,255,0.12),transparent)]" />
        <div data-fx="lift" className="fx-lift relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
          <div>
            {/* The founder leads: the person who builds every site. */}
            <div className="fade-up mb-7 flex items-center gap-3">
              <Picture src="/images/about/daniel-leka-square" className="shrink-0" alt="" priority sizes="56px" imgClassName="h-14 w-14 rounded-2xl object-cover" />
              <p className="text-sm leading-snug">
                <span className="block font-semibold">{brand.founder}</span>
                <span className="text-steel">{h.founder.role}</span>
              </p>
            </div>
            <h1 id="hero-title" className="hero-kinetic font-display text-[2.35rem] font-bold leading-[1.02] sm:text-6xl lg:text-[3.5rem] xl:text-[3.9rem]">
              <span className="sr-only">{k.srTitle}</span>
              <span aria-hidden="true" className="flip3d block"><Words text={k.pre} /></span>
              <span aria-hidden="true" className="block"><WordCube words={k.words} /></span>
              <span aria-hidden="true" className="flip3d mt-1 block text-[0.62em] font-semibold text-white/85"><Words text={k.post} /></span>
            </h1>
            <p className="fade-up fade-up-3 mt-7 max-w-xl text-lg leading-relaxed text-steel sm:text-xl">{k.lead}</p>
            <div className="fade-up fade-up-3 mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href={`/${locale}/contact`} className="btn btn-primary">
                {t.cta.start} <ArrowRight className="arrow" />
              </Link>
              <Link href="#sites" className="btn btn-ghost">
                {t.cta.exploreWork}
              </Link>
            </div>
            {/* Phones only: the header WhatsApp button is hidden there, and WhatsApp is a normal business channel in Italy. */}
            <a href={whatsappLink(locale)} target="_blank" rel="noopener noreferrer" className="fade-up fade-up-4 mt-3 -mb-3 inline-flex items-center gap-2 py-3 text-sm font-semibold text-white/85 hover:text-white lg:hidden">
              <WhatsApp className="h-4 w-4 text-[#25d366]" /> {h.whatsappLine}
            </a>
            <ul className="fade-up fade-up-4 mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-steel">
              {p.trust.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-violet" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-stack-in mx-auto w-full max-w-[600px]">
            <HeroStack
              label={k.stackLabel}
              pauseLabel={k.pause}
              playLabel={k.play}
              items={STACK.map((slug) => portfolio.find((it) => it.slug === slug)!).map((it, i) => ({
                slug: it.slug,
                title: it.title[locale],
                kind: it.kind[locale],
                href: it.liveUrl ?? `/${locale}/portfolio`,
                external: Boolean(it.liveUrl),
                live: !it.concept,
                badge: it.concept ? t.conceptBadge : k.liveBadge,
                image: <Picture src={it.images.cover} alt="" priority={i === 0} sizes="(min-width: 1024px) 560px, 92vw" imgClassName="w-full h-auto" />,
              }))}
            />
          </div>
        </div>
      </section>

      {/* Kinetic band: the kinds of sites, in big moving type. */}
      <Ticker words={k.ticker} />

      {/* Every project on a 3D ring: live client sites and concepts, side by side. */}
      <section id="sites" className="scroll-mt-20 pt-20 pb-24 sm:pt-24" aria-labelledby="sites-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={k.ring.title} text={k.ring.text} id="sites-title" />
        </div>
        <div className="mt-10">
          <SiteRing
            labels={k.ring}
            items={portfolio.map((it) => ({
              slug: it.slug,
              title: it.title[locale],
              kind: it.kind[locale],
              tagline: it.tagline[locale],
              live: !it.concept,
              badge: it.concept ? t.conceptBadge : k.liveBadge,
              href: it.liveUrl ?? (it.demo ? asset(it.demo) : undefined),
              similarHref: similar(it.title[locale], it.category),
              image: <Picture src={it.images.cover} alt="" sizes="330px" imgClassName="w-full h-auto" />,
            }))}
          />
        </div>
      </section>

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

      {/* 7 · FOUNDER: a typographic moment in Daniel's own words; his face is already in the hero. */}
      <section className="border-t border-white/[0.07] py-24 sm:py-28" aria-labelledby="about-title">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <blockquote data-fx="ink" style={{ "--n": wordCount(h.about.quote) } as React.CSSProperties} className="ink font-display text-[1.9rem] font-medium leading-[1.2] text-white sm:text-[2.6rem] lg:text-[3.1rem]">
              <span className="text-accent">“</span><Words text={h.about.quote} /><span className="text-accent">”</span>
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

      {/* A sentence that rises from the depth while you scroll, right before the last step. */}
      <Statement3D text={k.statement} accentFrom={locale === "it" ? 4 : 4} />

      {/* 9 · FINAL CTA */}
      <MobileCTA href={`/${locale}/contact`} label={t.cta.start} />
      <CTASection title={h.final.title} text={h.final.text} locale={locale} primary={t.cta.start} whatsapp={t.cta.whatsapp} />
    </>
  );
}
