import Link from "next/link";
import type { Metadata } from "next";
import { Picture } from "@/components/ui/Picture";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { PriceList } from "@/components/sections/PriceList";
import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";
import { MobileCTA } from "@/components/ui/MobileCTA";
import { CaseStudy } from "@/components/portfolio/CaseStudy";
import { DemoShowcase } from "@/components/portfolio/DemoShowcase";
import { ArrowRight, WhatsApp } from "@/components/ui/Icons";
import { Words, wordCount } from "@/components/motion/Words";
import { Opening } from "@/components/premium/Opening";
import { ServiceStack } from "@/components/sections/ServiceStack";
import { onStage, stages } from "@/config/stages";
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
/** Projects mirrored by the marble in the opening: the published one first, then concepts. */
const SCENES = [
  { name: "Digi House", stage: stages.black },
  { name: "Aurora", stage: stages.concrete },
  { name: "FlowDesk", stage: stages.yellow },
  { name: "Pulse", stage: stages.cobalt },
];
const wrap = "mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10";
const demoName = (path?: string) => (path ? path.split("/")[2] : "");

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = asLocale((await params).locale);
  const p = pages[locale].home;
  const h = homeProposal[locale];
  const t = ui[locale];
  const svc = services[locale];
  const av = archviz[locale];
  const stations = [
    ...serviceSlugs.slice(0, 3).map((slug) => ({ path: `/${slug}`, href: `/${locale}/${slug}`, name: svc[slug].name, text: svc[slug].short })),
    { path: "/architecture-3d", href: `/${locale}/architecture-3d`, name: av.homeTitle, text: av.homeText },
    { path: "/digital-growth-seo", href: `/${locale}/digital-growth-seo`, name: svc["digital-growth-seo"].name, text: svc["digital-growth-seo"].short, note: t.cta.onRequest },
  ];

  return (
    <>
      {/* 1 · OPENING: one glass marble mirrors a project at a time, the screen takes its colours. */}
      <Opening
        lines={[p.h1a, p.h1b]}
        text={h.hero.text}
        alt={h.hero.alt}
        choose={h.hero.choose}
        talk={h.hero.talk}
        work={h.hero.work}
        contactHref={`/${locale}/contact`}
        scenes={SCENES.map(({ name, stage }) => {
          const item = portfolio.find((it) => it.title[locale].startsWith(`${name} — `))!;
          return { name, stage, image: item.images.desktop, note: `${item.kind[locale]}. ${item.concept ? h.hero.concept : h.hero.real}` };
        })}
      />

      {/* 2 · TWO PATHS: businesses and architects need different pages. */}
      <section aria-labelledby="paths-title">
        <h2 id="paths-title" className={`${wrap} big py-16 sm:py-28`}>{h.paths.title}</h2>
        <div className="paths">
          {["#prices", `/${locale}/architecture-3d`].map((href, i) => (
            <Link key={href} href={href} className="path stage" style={onStage(i ? stages.black : stages.red)}>
              {i === 1 && <Picture src="/images/archviz/interior-living" alt="" sizes="(min-width: 768px) 60vw, 100vw" />}
              <span role="heading" aria-level={3} className="font-display text-[2.9rem] font-extrabold leading-[0.95] sm:text-[clamp(2.6rem,5.4vw,6.4rem)]">{h.paths.items[i].title}</span>
              <span className="mt-auto max-w-md pt-24 leading-relaxed lg:text-xl lg:leading-relaxed">{h.paths.items[i].text}</span>
              <span className="btn btn-primary mt-6 self-start">{h.paths.items[i].cta} <ArrowRight className="arrow" /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3 · PUBLISHED WORK, one site per screen; concepts come later and apart. */}
      <section id="work" className="scroll-mt-20" aria-labelledby="work-title">
        <h2 id="work-title" className={`${wrap} big py-16 sm:py-28`}>{h.work.title}</h2>
        {portfolio.filter((it) => !it.concept).map((it) => (
          <CaseStudy key={it.slug} item={it} locale={locale} labels={h.work} />
        ))}
      </section>

      {/* THREE MAIN SERVICES with starting prices; everything else is on request. */}
      <PriceList locale={locale} copy={h.prices} />

      {/* 4 · SERVICES: one full screen and one colour each. */}
      <section id="services" aria-labelledby="services-title">
        <h2 id="services-title" className={`${wrap} big pb-16 pt-8 sm:pb-28`}>{h.stack.title}</h2>
        <ServiceStack items={stations} more={t.cta.learnMore} copy={h.stack} />
      </section>

      {/* 5 · LIVE DEMOS (show, don't tell) */}
      <section id="demos" className="scroll-mt-16" aria-labelledby="demos-title">
        <DemoShowcase
          heading={<h2 id="demos-title" className="big">{h.demos.title}</h2>}
          allHref={`/${locale}/portfolio`}
          items={portfolio.filter((item) => item.demo).map((item) => {
            const title = item.title[locale];
            return {
              slug: item.slug,
              name: demoName(item.demo),
              title,
              tagline: item.tagline[locale],
              kind: item.kind[locale],
              concept: Boolean(item.concept),
              stage: item.stage!,
              demoHref: `${asset(item.demo!)}?lang=${locale}`,
              similarHref: `/${locale}/contact?service=${SERVICE_FOR[item.category]}&message=${encodeURIComponent(
                locale === "it" ? `Vorrei un progetto simile a "${title}".` : `I'd like a project similar to "${title}".`,
              )}`,
            };
          })}
          labels={{ open: h.demos.open, wantThis: h.demos.wantThis, playing: h.demos.playing, concept: t.conceptBadge, choose: h.demos.choose, tryHere: h.demos.tryHere, backToPreview: h.demos.backToPreview, liveTitle: h.demos.liveTitle, all: t.cta.viewPortfolio }}
        />
      </section>

      {/* 6 · PROBLEMS & SOLUTIONS as a chat: the client writes, we answer. */}
      <section className="stage py-16 sm:py-32" style={onStage(stages.powder)} aria-labelledby="problems-title">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16`}>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="problems-title" className="big">{h.problems.title}</h2>
            <p className="mt-6 max-w-md leading-relaxed lg:text-xl lg:leading-relaxed">{p.problems.text}</p>
            <p className="mt-6 max-w-md text-sm leading-relaxed"><strong>{h.services.forLabel}</strong> {p.industries.items.slice(0, -1).map((ind) => ind.title.toLowerCase()).join(", ")}.</p>
          </div>
          <ul className="chat">
            {p.problems.items.map((pr) => (
              <li key={pr.problem} data-fx="row" className="fx-row">
                <p className="msg"><span className="sr-only">{p.problems.problemLabel}: </span>{pr.problem}</p>
                <div className="msg msg-us">
                  <p><span className="sr-only">{p.problems.solutionLabel}: </span>{pr.solution}</p>
                  <Link href={`/${locale}/${pr.service}`} className="-mb-2 inline-flex items-center gap-1.5 py-2.5 text-base font-semibold underline underline-offset-4">
                    {svc[pr.service as keyof typeof svc].name} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7 · PROCESS */}
      <section className="py-16 sm:py-32" aria-labelledby="process-title">
        <div className={wrap}>
          <h2 id="process-title" className="big max-w-[14ch]">{h.process.title}</h2>
          <ProcessSteps steps={p.process} />
        </div>
      </section>

      {/* 8 · STUDIO, in its own words. Names and photos of the partners go here. */}
      <section className="stage py-20 sm:py-36" style={onStage(stages.orange)} aria-labelledby="about-title">
        <div className={wrap}>
          <blockquote data-fx="ink" style={{ "--n": wordCount(h.about.quote) } as React.CSSProperties} className="ink font-display text-[1.9rem] leading-[1.08] sm:text-[clamp(2.6rem,4.9vw,5.4rem)] sm:leading-[1.02]">
            “<Words text={h.about.quote} />”
          </blockquote>
          <div className="mt-14 grid gap-6 lg:mt-24 lg:grid-cols-[1fr_1.2fr] lg:items-end">
            <h2 id="about-title" className="font-display text-3xl leading-tight sm:text-4xl">{h.about.title}</h2>
            <div>
              <p className="max-w-xl leading-relaxed lg:text-xl lg:leading-relaxed">{h.about.text}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={whatsappLink(locale)} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><WhatsApp /> {t.cta.whatsapp}</a>
                <Link href={`/${locale}/about`} className="btn btn-ghost">{p.aboutTeaser.cta}</Link>
              </div>
            </div>
          </div>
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
