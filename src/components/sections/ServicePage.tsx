import Link from "next/link";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { PageHero } from "./PageHero";
import { SectionHeading } from "./SectionHeading";
import { Picture } from "@/components/ui/Picture";
import { serviceExtras } from "@/content/services-extra";
import { ProcessSteps } from "./ProcessSteps";
import { FAQ } from "./FAQ";
import { CTASection } from "./CTASection";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRight, Check, WhatsApp } from "@/components/ui/Icons";
import { services } from "@/content/services";
import { ui } from "@/content/ui";
import { buildMetadata, serviceSchema } from "@/lib/seo";
import { onStage, pageStage } from "@/config/stages";
import { whatsappLink } from "@/lib/site";
import type { Locale } from "@/lib/i18n";
import type { ServiceSlug } from "@/lib/routes";

const wrap = "mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10";

const L = {
  en: { offer: "Our solutions", benefits: "Benefits for your business", process: "Our process", stack: "Technologies & tools", related: "Related services", overview: "Overview" },
  it: { offer: "Le nostre soluzioni", benefits: "I vantaggi per il tuo business", process: "Il nostro processo", stack: "Tecnologie e strumenti", related: "Servizi correlati", overview: "Panoramica" },
};

export function serviceMetadata(locale: Locale, slug: ServiceSlug): Metadata {
  const s = services[locale][slug];
  return buildMetadata({ locale, path: `/${slug}`, title: s.metaTitle, description: s.metaDescription });
}

export function ServicePage({ locale, slug }: { locale: Locale; slug: ServiceSlug }) {
  const s = services[locale][slug];
  const t = ui[locale];
  const l = L[locale];
  const x = serviceExtras[locale][slug];
  const { stage } = pageStage[`/${slug}`];
  return (
    <>
      <JsonLd data={serviceSchema({ name: s.name, description: s.metaDescription, path: `/${slug}`, locale, offers: s.offerings.map((o) => o.title) })} />
      <PageHero
        eyebrow={`${s.index} — ${s.name}`}
        title={s.h1}
        lead={s.lead}
        locale={locale}
        crumbs={[{ name: t.breadcrumbHome, path: "" }, { name: s.name, path: `/${slug}` }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={`/${locale}/contact`} className="btn btn-primary">
            {t.cta[x.cta]} <ArrowRight className="arrow" />
          </Link>
          <a href={whatsappLink(locale)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <WhatsApp className="text-whatsapp" /> {t.cta.whatsappShort}
          </a>
        </div>
        <p className="mt-5 text-sm">
          <Link href={`/${locale}/quote-calculator`} className="text-link underline-offset-4 hover:text-white hover:underline">{t.cta.calculator} →</Link>
          {slug === "web-development" && (
            <>
              <span className="mx-3 text-white/20">|</span>
              <Link href={`/${locale}/project-questionnaire`} className="text-link underline-offset-4 hover:text-white hover:underline">{t.cta.questionnaire} →</Link>
            </>
          )}
          {slug === "digital-growth-seo" && (
            <>
              <span className="mx-3 text-white/20">|</span>
              <Link href={`/${locale}/seo-audit`} className="text-link underline-offset-4 hover:text-white hover:underline">{t.cta.seoAudit} →</Link>
            </>
          )}
        </p>
      </PageHero>

      {/* Overview */}
      <section className={`${wrap} py-16 sm:py-32`} aria-label={l.overview}>
        <p className="max-w-[22ch] font-display text-[1.7rem] leading-[1.08] sm:max-w-none sm:text-[clamp(2rem,3.3vw,3.6rem)]">{s.intro[0]}</p>
        {s.intro.slice(1).map((para) => <p key={para} className="mt-8 max-w-3xl text-lg leading-relaxed text-steel lg:ml-auto lg:mt-14 lg:text-xl lg:leading-relaxed">{para}</p>)}
      </section>

      {/* Evidence first: what it looks like */}
      <section className="pb-16 sm:pb-32" aria-labelledby="gallery-title">
        <div className={wrap}><SectionHeading title={x.galleryTitle} id="gallery-title" /></div>
        <div className="reel mt-8 sm:mt-14" tabIndex={0} role="region" aria-labelledby="gallery-title">
          {x.gallery.map((g) => (
            <figure key={g.src}>
              <Picture src={g.src} alt={g.alt} sizes="(min-width: 1120px) 940px, 84vw" imgClassName="aspect-[16/10] h-auto w-full rounded-2xl object-cover object-top" />
              <figcaption className="mt-4 font-display text-xl sm:text-3xl">{g.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Problems solved */}
      <section className="panel-dark py-16 sm:py-32" aria-labelledby="problems-title">
        <div className={wrap}>
          <SectionHeading title={x.problemsTitle} id="problems-title" />
          <ul className="mt-10 grid gap-x-16 gap-y-10 sm:mt-20 sm:grid-cols-2 sm:gap-y-16">
            {x.problems.map((pr) => (
              <li key={pr.title}>
                <h3 className="font-display text-[1.6rem] leading-[1.05] sm:text-[clamp(1.7rem,2.6vw,2.9rem)]">{pr.title}</h3>
                <p className="mt-4 max-w-xl leading-relaxed text-steel lg:text-lg lg:leading-relaxed">{pr.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Offerings */}
      <section className="py-16 sm:py-32" aria-labelledby="offer-title">
        <div className={wrap} style={{ "--row": stage.bg, "--row-fg": stage.fg } as CSSProperties}>
          <SectionHeading title={l.offer} id="offer-title" />
          <ul className="mt-10 border-b-2 border-white sm:mt-20">
            {s.offerings.map((o) => (
              <li key={o.title} className="row">
                <h3 className="font-display text-[1.45rem] leading-[1.05] sm:text-[clamp(1.6rem,2.4vw,2.6rem)]">{o.title}</h3>
                <p className="leading-relaxed text-steel lg:text-lg lg:leading-relaxed">{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Practical examples and everything included, in the service's colour */}
      <section className="stage py-16 sm:py-32" style={onStage(stage)} aria-labelledby="examples-title">
        <div className={wrap}>
          <SectionHeading title={x.examplesTitle} id="examples-title" />
          <ul className="mt-10 grid gap-10 sm:mt-20 lg:grid-cols-3 lg:gap-14">
            {x.examples.map((e) => (
              <li key={e.title}>
                <h3 className="font-display text-2xl leading-[1.08] lg:text-3xl">{e.title}</h3>
                <p className="mt-4 leading-relaxed lg:text-lg lg:leading-relaxed">{e.text}</p>
              </li>
            ))}
          </ul>
          <h2 id="features-title" className="mt-20 font-display text-3xl leading-none sm:mt-32 sm:text-5xl">{x.featuresTitle}</h2>
          <ul className="mt-8 grid gap-x-16 sm:mt-12 sm:grid-cols-2">
            {x.features.map((f) => <li key={f} className="flex items-start gap-3 border-t border-line py-4 lg:text-lg"><Check className="mt-1.5 h-4 w-4 shrink-0" />{f}</li>)}
          </ul>
          <Link href={`/${locale}/contact`} className="btn btn-primary mt-10 max-sm:w-full">{t.cta[x.cta]} <ArrowRight className="arrow" /></Link>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 sm:py-32" aria-labelledby="process-title">
        <div className={wrap}>
          <SectionHeading title={l.process} id="process-title" />
          <ProcessSteps steps={s.process} />
        </div>
      </section>

      {/* Benefits and tools */}
      <section className={`${wrap} grid gap-10 pb-8 lg:grid-cols-[1fr_1.3fr] lg:gap-16`} aria-labelledby="benefits-title">
        <div className="lg:sticky lg:top-28 lg:self-start"><SectionHeading title={l.benefits} id="benefits-title" /></div>
        <div>
          <ul>
            {s.benefits.map((b) => (
              <li key={b.title} className="border-t-2 border-white py-6 sm:py-8">
                <h3 className="font-display text-xl sm:text-3xl">{b.title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-steel lg:text-lg lg:leading-relaxed">{b.text}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-6 font-semibold">{l.stack}</h3>
          <p className="mt-2 max-w-xl leading-relaxed text-steel">{s.stack.join(", ")}.</p>
        </div>
      </section>

      <FAQ title={t.faqTitle} faqs={s.faqs} eyebrow={s.name} />

      {/* Related services (internal linking) */}
      <section aria-labelledby="related-title">
        <h2 id="related-title" className={`${wrap} big pb-10 pt-4 sm:pb-16`}>{l.related}</h2>
        <div className="paths !h-auto">
          {s.related.map((r) => (
            <Link key={r} href={`/${locale}/${r}`} className="path stage !min-h-[46svh]" style={onStage(pageStage[`/${r}`].stage)}>
              <h3 className="font-display text-[2.2rem] leading-none sm:text-[clamp(2.2rem,4vw,4.4rem)]">{services[locale][r].name}</h3>
              <span className="mt-auto flex items-end justify-between gap-6 pt-16 leading-relaxed"><span className="max-w-md">{services[locale][r].short}</span><ArrowRight className="h-8 w-8 shrink-0" /></span>
            </Link>
          ))}
        </div>
      </section>

      <CTASection title={s.ctaTitle} text={s.ctaText} locale={locale} primary={t.cta[x.cta]} whatsapp={t.cta.whatsapp} />
    </>
  );
}
