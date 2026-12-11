import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "./PageHero";
import { SectionHeading } from "./SectionHeading";
import { Picture, BrowserFrame } from "@/components/ui/Picture";
import { ParticleScene, type ParticleShape } from "@/components/premium/ParticleScene";
import { serviceExtras } from "@/content/services-extra";
import { ProcessSteps } from "./ProcessSteps";
import { FAQ } from "./FAQ";
import { CTASection } from "./CTASection";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRight, Check, WhatsApp } from "@/components/ui/Icons";
import { services } from "@/content/services";
import { ui } from "@/content/ui";
import { buildMetadata, serviceSchema } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";
import { brand } from "@/config/brand";
import type { Locale } from "@/lib/i18n";
import type { ServiceSlug } from "@/lib/routes";

const L = {
  en: { offer: "Our solutions", benefits: "Benefits for your business", process: "Our process", stack: "Technologies & tools", related: "Related services", overview: "Overview" },
  it: { offer: "Le nostre soluzioni", benefits: "I vantaggi per il tuo business", process: "Il nostro processo", stack: "Tecnologie e strumenti", related: "Servizi correlati", overview: "Panoramica" },
};

export function serviceMetadata(locale: Locale, slug: ServiceSlug): Metadata {
  const s = services[locale][slug];
  return buildMetadata({ locale, path: `/${slug}`, title: s.metaTitle, description: s.metaDescription });
}

/** Each service gets its own live 3D object. */
const SCENE: Record<ServiceSlug, ParticleShape> = {
  "web-development": "layers",
  "business-automation": "network",
  "artificial-intelligence": "brain",
  "digital-growth-seo": "wave",
};
const TONE = { "web-development": "web", "business-automation": "automation", "artificial-intelligence": "ai", "digital-growth-seo": "seo" } as const;

export function ServicePage({ locale, slug }: { locale: Locale; slug: ServiceSlug }) {
  const s = services[locale][slug];
  const t = ui[locale];
  const l = L[locale];
  const x = serviceExtras[locale][slug];
  const n = s.offerings.length;
  const cols = n % 4 === 0 ? "lg:grid-cols-4" : n % 3 === 0 ? "lg:grid-cols-3" : n % 5 === 0 ? "xl:grid-cols-5" : "lg:grid-cols-3";
  return (
    <>
      <JsonLd data={serviceSchema({ name: s.name, description: s.metaDescription, path: `/${slug}`, locale, offers: s.offerings.map((o) => o.title) })} />
      <PageHero
        eyebrow={`${s.index} — ${s.name}`}
        title={s.h1}
        lead={s.lead}
        locale={locale}
        crumbs={[{ name: t.breadcrumbHome, path: "" }, { name: s.name, path: `/${slug}` }]}
        visual={
          <ParticleScene shape={SCENE[slug]} tone={TONE[slug]} className="scene-wide">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
              <Picture src={x.heroImage} alt={x.heroAlt} priority sizes="(min-width: 1024px) 560px, 100vw" imgClassName="aspect-[16/11] h-auto w-full object-cover" />
            </div>
          </ParticleScene>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={`/${locale}/contact`} className="btn btn-primary">
            {t.cta[x.cta]} <ArrowRight className="arrow" />
          </Link>
          <a href={whatsappLink(locale)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <WhatsApp className="text-whatsapp" /> {t.cta.whatsappShort}
          </a>
        </div>
        <p className="mt-5 text-sm text-steel">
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
      <section className="pb-8" aria-label={l.overview}>
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* Above/near the fold: rendered immediately (no reveal) so it never delays LCP. */}
          {s.intro.map((para, i) => (
            <p key={i} className={`rise text-lg leading-relaxed ${i === 0 ? "text-white/90" : "text-steel"}`}>{para}</p>
          ))}
        </div>
      </section>

      {/* Problems solved */}
      <section className="pt-20 sm:pt-28" aria-labelledby="problems-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={s.name} title={x.problemsTitle} id="problems-title" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {x.problems.map((pr, i) => (
              <Reveal key={pr.title} delay={(i % 2) * 0.06}>
                <div className="flex h-full gap-5 rounded-3xl border border-error/15 bg-gradient-to-br from-error/[0.06] to-transparent p-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#ff8a9b]/40 font-mono text-sm text-rose">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{pr.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-steel">{pr.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Offerings */}
      <section className="py-20 sm:py-28" aria-labelledby="offer-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={s.name} title={l.offer} id="offer-title" />
          <div className={`mt-12 grid gap-4 sm:grid-cols-2 ${cols}`}>
            {s.offerings.map((o, i) => (
              <Reveal key={o.title} delay={(i % 4) * 0.06}>
                <SpotlightCard className="glass h-full rounded-3xl p-6">
                  <h3 className="text-lg font-semibold">{o.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel">{o.text}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Practical examples */}
      <section className="pb-20 sm:pb-28" aria-labelledby="examples-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={s.name} title={x.examplesTitle} id="examples-title" />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {x.examples.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.06}>
                <SpotlightCard className="glass h-full rounded-3xl p-7">
                  <span className="inline-flex rounded-full border border-electric/40 bg-electric/10 px-3 py-1 text-xs font-semibold text-link">
                    {locale === "it" ? "Esempio" : "Example"} {i + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{e.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel">{e.text}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Illustrated gallery */}
      <section className="pb-20 sm:pb-28" aria-labelledby="gallery-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={s.name} title={x.galleryTitle} id="gallery-title" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {x.gallery.map((g, i) => (
              <Reveal key={g.src} delay={(i % 2) * 0.08}>
                <figure className="group glass h-full overflow-hidden rounded-3xl p-3 sm:p-4">
                  {g.device === "desktop" ? (
                    <BrowserFrame className="transition-transform duration-700 group-hover:-translate-y-1">
                      <Picture src={g.src} alt={g.alt} sizes="(min-width: 768px) 600px, 100vw" imgClassName="aspect-[16/10] h-auto w-full object-cover object-top" />
                    </BrowserFrame>
                  ) : (
                    <div className="overflow-hidden rounded-2xl">
                      <Picture src={g.src} alt={g.alt} sizes="(min-width: 768px) 600px, 100vw" imgClassName="aspect-[16/10] h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    </div>
                  )}
                  <figcaption className="px-2 pb-1 pt-4 font-semibold">{g.title}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="pb-20 sm:pb-28" aria-labelledby="features-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="glass rounded-[2rem] p-7 sm:p-10">
            <h2 id="features-title" className="font-display text-2xl font-semibold sm:text-3xl">{x.featuresTitle}</h2>
            <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {x.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-white/90">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-electric to-violet"><Check className="h-3.5 w-3.5" /></span>
                  {f}
                </li>
              ))}
            </ul>
            <Link href={`/${locale}/contact`} className="btn btn-primary mt-10">
              {t.cta[x.cta]} <ArrowRight className="arrow" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-y border-white/[0.07] bg-ink-2/40 py-20 sm:py-28" aria-labelledby="benefits-title">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.3fr] lg:px-8">
          <SectionHeading eyebrow={brand.name} title={l.benefits} id="benefits-title" />
          <ul className="grid gap-6 sm:grid-cols-2">
            {s.benefits.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 0.06} className="flex gap-4">
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-electric to-violet">
                  <Check className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-semibold">{b.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-steel">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 sm:py-28" aria-labelledby="process-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={s.name} title={l.process} id="process-title" />
          <ProcessSteps steps={s.process} />
        </div>
      </section>

      {/* Stack */}
      <section className="pb-8" aria-labelledby="stack-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="glass rounded-3xl p-7 sm:p-10">
            <h2 id="stack-title" className="font-display text-2xl font-semibold">{l.stack}</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {s.stack.map((x) => (
                <li key={x} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/85">{x}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <FAQ title={t.faqTitle} faqs={s.faqs} eyebrow={s.name} />

      {/* Related services (internal linking) */}
      <section className="pb-4" aria-labelledby="related-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="related-title" className="font-display text-2xl font-semibold">{l.related}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {s.related.map((r) => {
              const rs = services[locale][r];
              return (
                <Link key={r} href={`/${locale}/${r}`} className="group glass flex items-center justify-between gap-6 rounded-3xl p-6 transition-colors hover:border-electric/50">
                  <div>
                    <p className="font-mono text-xs text-link-soft">{rs.index}</p>
                    <h3 className="mt-1 text-xl font-semibold">{rs.name}</h3>
                    <p className="mt-1 text-sm text-steel">{rs.short}</p>
                  </div>
                  <ArrowRight className="shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection title={s.ctaTitle} text={s.ctaText} locale={locale} primary={t.cta[x.cta]} whatsapp={t.cta.whatsapp} />
    </>
  );
}
