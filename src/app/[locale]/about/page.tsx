import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Picture } from "@/components/ui/Picture";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRight } from "@/components/ui/Icons";
import { asLocale, lp } from "@/lib/i18n";
import { absoluteUrl, buildMetadata, orgId } from "@/lib/seo";
import { site } from "@/lib/site";
import { BrandLogo, LogoMark } from "@/components/ui/Logo";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { pages } from "@/content/pages";
import { ui } from "@/content/ui";
import { serviceSlugs } from "@/lib/routes";
import { services } from "@/content/services";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const p = pages[locale].about;
  return buildMetadata({ locale, path: "/about", title: p.metaTitle, description: p.metaDescription });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const locale = asLocale((await params).locale);
  const p = pages[locale].about;
  const t = ui[locale];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: absoluteUrl(lp(locale, "/about")),
          mainEntity: { "@id": orgId() },
        }}
      />
      <PageHero
        eyebrow={p.eyebrow}
        title={p.h1}
        lead={p.lead}
        locale={locale}
        crumbs={[{ name: t.breadcrumbHome, path: "" }, { name: t.nav.about, path: "/about" }]}
      />

      {/* Studio */}
      <section className="py-12 sm:py-24" aria-labelledby="founder-title">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <Reveal className="relative mx-auto w-full max-w-[460px]">
            <div className="panel-dark relative overflow-hidden rounded-[2.2rem] p-1.5">
              <div className="flex aspect-square w-full flex-col items-center justify-center rounded-[1.8rem] bg-ink max-sm:aspect-[16/11] sm:aspect-[4/5]">
                <BrandLogo className="items-center scale-125 sm:scale-150" alt={site.name} />
              </div>
            </div>
            <div className="glass-strong absolute -bottom-6 left-6 right-6 flex items-center gap-3 rounded-2xl px-5 py-4">
              <LogoMark size={30} />
              <div>
                <p className="font-display text-lg font-semibold leading-tight">{site.name}</p>
                <p className="text-sm text-link">{p.founderRole}</p>
              </div>
            </div>
          </Reveal>
          <div className="pt-6 lg:pt-0">
            <Reveal>
              <h2 id="founder-title" className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">{site.name}</h2>
              <p className="mt-2 text-lg text-gradient-static">{p.founderRole}</p>
            </Reveal>
            {p.founderText.map((para, i) => (
              <Reveal key={i} delay={0.06 * (i + 1)}>
                <p className="mt-6 text-lg leading-relaxed text-steel">{para}</p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <h3 className="mt-10 font-display text-xl font-semibold">{p.approachTitle}</h3>
              {p.approach.map((para, i) => (
                <p key={i} className="mt-3 leading-relaxed text-steel">{para}</p>
              ))}
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href={`/${locale}/contact`} className="btn btn-primary">{t.cta.contactTeam} <ArrowRight className="arrow" /></Link>
                <Link href={`/${locale}/portfolio`} className="btn btn-ghost">{t.cta.exploreWork}</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="relative overflow-hidden border-y border-white/[0.07] py-14 sm:py-32" aria-labelledby="philosophy-title">
        <div aria-hidden="true" className="absolute inset-0 " />
        <Reveal className="relative mx-auto max-w-5xl px-4 sm:px-6 sm:text-center">
          <p id="philosophy-title" className="eyebrow sm:justify-center">{p.philosophyEyebrow}</p>
          <blockquote className="mt-5 sm:mt-8 font-display text-2xl font-medium leading-snug tracking-tight sm:text-4xl">
            <span className="text-gradient-static">“</span>
            {p.philosophy}
            <span className="text-gradient-static">”</span>
          </blockquote>
          <p className="mt-5 text-steel sm:mt-8">— {site.name}</p>
        </Reveal>
      </section>

      {/* Mission / Vision */}
      <section className="py-14 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <Reveal className="overflow-hidden rounded-[2rem] border border-white/10">
            <Picture src="/images/about/vision" alt={p.visualAlts.vision} sizes="(min-width: 1024px) 620px, 100vw" imgClassName="aspect-[16/11] h-auto w-full object-cover" />
          </Reveal>
          <div className="grid gap-4 sm:gap-6">
            {[{ t: p.missionTitle, x: p.mission }, { t: p.visionTitle, x: p.vision }].map((b, i) => (
              <Reveal key={b.t} delay={i * 0.1}>
                <SpotlightCard className="glass h-full rounded-3xl p-5 sm:p-10">
                  <h2 className="font-display text-2xl font-semibold">{b.t}</h2>
                  <p className="mt-3 leading-relaxed text-steel sm:mt-4 sm:text-lg">{b.x}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Project method */}
      <section className="border-y border-white/[0.07] bg-ink-2/40 py-14 sm:py-28" aria-labelledby="method-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={p.methodEyebrow} title={p.methodTitle} id="method-title" />
          <ProcessSteps steps={p.method} />
        </div>
      </section>

      {/* Values */}
      <section className="py-14 sm:py-28" aria-labelledby="values-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-10 lg:grid-cols-2">
            <SectionHeading title={p.valuesTitle} id="values-title" />
            <Reveal className="overflow-hidden rounded-[2rem] border border-white/10">
              <Picture src="/images/about/innovation" alt={p.visualAlts.innovation} sizes="(min-width: 1024px) 600px, 100vw" imgClassName="aspect-[16/8] h-auto w-full object-cover" />
            </Reveal>
          </div>
          <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {p.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="h-full border-t border-white/15 pt-4 sm:pt-6">
                  <h3 className="text-lg font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 grid sm:mt-16 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {serviceSlugs.map((slug) => (
              <Link key={slug} href={`/${locale}/${slug}`} className="group glass flex items-center justify-between rounded-2xl px-5 py-4 text-sm font-semibold transition-colors hover:border-electric/50">
                {services[locale][slug].name}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection title={p.inviteTitle} text={p.inviteText} locale={locale} primary={t.cta.start} whatsapp={t.cta.whatsapp} />
    </>
  );
}
