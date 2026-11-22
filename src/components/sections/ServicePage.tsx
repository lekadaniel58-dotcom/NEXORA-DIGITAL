import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "./PageHero";
import { SectionHeading } from "./SectionHeading";
import { ServiceVisual } from "./ServiceVisual";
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
import type { Locale } from "@/lib/i18n";
import type { ServiceSlug } from "@/lib/routes";

const L = {
  en: { offer: "What we offer", benefits: "Why it matters", process: "Our process", stack: "Technologies & tools", related: "Related services", overview: "Overview" },
  it: { offer: "Cosa offriamo", benefits: "Perché conta", process: "Il nostro processo", stack: "Tecnologie e strumenti", related: "Servizi correlati", overview: "Panoramica" },
};

export function serviceMetadata(locale: Locale, slug: ServiceSlug): Metadata {
  const s = services[locale][slug];
  return buildMetadata({ locale, path: `/${slug}`, title: s.metaTitle, description: s.metaDescription });
}

export function ServicePage({ locale, slug }: { locale: Locale; slug: ServiceSlug }) {
  const s = services[locale][slug];
  const t = ui[locale];
  const l = L[locale];
  return (
    <>
      <JsonLd data={serviceSchema({ name: s.name, description: s.metaDescription, path: `/${slug}`, locale, offers: s.offerings.map((o) => o.title) })} />
      <PageHero
        eyebrow={`${s.index} — ${s.name}`}
        title={s.h1}
        lead={s.lead}
        locale={locale}
        crumbs={[{ name: t.breadcrumbHome, path: "" }, { name: s.name, path: `/${slug}` }]}
        visual={<ServiceVisual slug={slug} />}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={`/${locale}/contact`} className="btn btn-primary">
            {t.cta.getQuote} <ArrowRight className="arrow" />
          </Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <WhatsApp className="text-[#25d366]" /> {t.cta.whatsappShort}
          </a>
        </div>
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

      {/* Offerings */}
      <section className="py-20 sm:py-28" aria-labelledby="offer-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={s.name} title={l.offer} id="offer-title" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.offerings.map((o, i) => (
              <Reveal key={o.title} delay={(i % 4) * 0.06}>
                <SpotlightCard className="glass h-full rounded-3xl p-6">
                  <p className="font-mono text-xs text-[#9db3ff]">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-4 text-lg font-semibold">{o.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel">{o.text}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-y border-white/[0.07] bg-ink-2/40 py-20 sm:py-28" aria-labelledby="benefits-title">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.3fr] lg:px-8">
          <SectionHeading eyebrow="NEXORA DIGITAL" title={l.benefits} id="benefits-title" />
          <ul className="grid gap-6 sm:grid-cols-2">
            {s.benefits.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 0.06} className="flex gap-4">
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#386bff] to-[#8757ff]">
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
                <Link key={r} href={`/${locale}/${r}`} className="group glass flex items-center justify-between gap-6 rounded-3xl p-6 transition-colors hover:border-[#386bff]/50">
                  <div>
                    <p className="font-mono text-xs text-[#9db3ff]">{rs.index}</p>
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

      <CTASection title={s.ctaTitle} text={s.ctaText} locale={locale} primary={t.cta.start} whatsapp={t.cta.whatsapp} />
    </>
  );
}
