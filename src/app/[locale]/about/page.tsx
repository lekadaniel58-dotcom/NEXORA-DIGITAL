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
import { site, asset } from "@/lib/site";
import { LogoMark } from "@/components/ui/Logo";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { pages } from "@/content/pages";
import { ui } from "@/content/ui";
import { serviceSlugs } from "@/lib/routes";
import { services } from "@/content/services";

/** Founder portrait (original kept in public/images/about/original/). */
const photo = asset("/images/about/daniel-leka");
const photoSq = asset("/images/about/daniel-leka-square");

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
          mainEntity: {
            "@type": "Person",
            name: site.founder,
            jobTitle: p.founderRole,
            image: absoluteUrl("/images/about/daniel-leka.webp"),
            worksFor: { "@id": orgId() },
          },
        }}
      />
      <PageHero
        eyebrow={p.eyebrow}
        title={p.h1}
        lead={p.lead}
        locale={locale}
        crumbs={[{ name: t.breadcrumbHome, path: "" }, { name: t.nav.about, path: "/about" }]}
      />

      {/* Founder */}
      <section className="py-16 sm:py-24" aria-labelledby="founder-title">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <Reveal className="relative mx-auto w-full max-w-[460px]">
            <div aria-hidden="true" className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[#386bff]/45 via-transparent to-[#8757ff]/45 blur-3xl" />
            <div aria-hidden="true" className="absolute -right-3 -top-3 h-24 w-24 rounded-tr-[2.2rem] border-r-2 border-t-2 border-[#8757ff]/70" />
            <div aria-hidden="true" className="absolute -bottom-3 -left-3 h-24 w-24 rounded-bl-[2.2rem] border-b-2 border-l-2 border-[#386bff]/70" />
            <div className="relative overflow-hidden rounded-[2.2rem] p-1.5 [background:linear-gradient(140deg,rgba(56,107,255,0.7),rgba(255,255,255,0.08)_45%,rgba(135,87,255,0.7))]">
              {/* Art direction: square crop on phones, full 4:5 portrait from 640px */}
              <picture>
                <source media="(min-width: 640px)" type="image/avif" srcSet={`${photo}-sm.avif 800w, ${photo}.avif 1600w`} sizes="460px" />
                <source media="(min-width: 640px)" type="image/webp" srcSet={`${photo}-sm.webp 800w, ${photo}.webp 1600w`} sizes="460px" />
                <source type="image/avif" srcSet={`${photoSq}-sm.avif 600w, ${photoSq}.avif 1200w`} sizes="90vw" />
                <source type="image/webp" srcSet={`${photoSq}-sm.webp 600w, ${photoSq}.webp 1200w`} sizes="90vw" />
                <img
                  src={`${photo}-sm.webp`}
                  width={800}
                  height={994}
                  alt={p.photoAlt}
                  fetchPriority="high"
                  decoding="async"
                  className="block aspect-square h-auto w-full rounded-[1.8rem] object-cover sm:aspect-[4/5]"
                />
              </picture>
            </div>
            <div className="glass-strong absolute -bottom-6 left-6 right-6 flex items-center gap-3 rounded-2xl px-5 py-4">
              <LogoMark size={30} />
              <div>
                <p className="font-display text-lg font-semibold leading-tight">{site.founder}</p>
                <p className="text-sm text-[#b9c8ff]">{p.founderRole} · {site.name}</p>
              </div>
            </div>
          </Reveal>
          <div className="pt-6 lg:pt-0">
            <Reveal>
              <p className="eyebrow">Founder & Director</p>
              <h2 id="founder-title" className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{site.founder}</h2>
              <p className="mt-2 text-lg text-gradient-static">{p.founderRole}, {site.name}</p>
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
      <section className="relative overflow-hidden border-y border-white/[0.07] py-24 sm:py-32" aria-labelledby="philosophy-title">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,107,255,0.18),transparent_65%)]" />
        <Reveal className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
          <p id="philosophy-title" className="eyebrow justify-center">{p.philosophyEyebrow}</p>
          <blockquote className="mt-8 font-display text-2xl font-medium leading-snug tracking-tight sm:text-4xl">
            <span className="text-gradient-static">“</span>
            {p.philosophy}
            <span className="text-gradient-static">”</span>
          </blockquote>
          <p className="mt-8 text-steel">— {site.founder}, {p.founderRole}</p>
        </Reveal>
      </section>

      {/* Mission / Vision */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <Reveal className="overflow-hidden rounded-[2rem] border border-white/10">
            <Picture src="/images/about/vision" alt={p.visualAlts.vision} sizes="(min-width: 1024px) 620px, 100vw" imgClassName="aspect-[16/11] h-auto w-full object-cover" />
          </Reveal>
          <div className="grid gap-6">
            {[{ t: p.missionTitle, x: p.mission }, { t: p.visionTitle, x: p.vision }].map((b, i) => (
              <Reveal key={b.t} delay={i * 0.1}>
                <SpotlightCard className="glass h-full rounded-3xl p-8 sm:p-10">
                  <h2 className="font-display text-2xl font-semibold">{b.t}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-steel">{b.x}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Project method */}
      <section className="border-y border-white/[0.07] bg-ink-2/40 py-20 sm:py-28" aria-labelledby="method-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={p.methodEyebrow} title={p.methodTitle} id="method-title" />
          <ProcessSteps steps={p.method} />
        </div>
      </section>

      {/* Values */}
      <section className="pb-20 sm:pb-28" aria-labelledby="values-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-10 lg:grid-cols-2">
            <SectionHeading title={p.valuesTitle} id="values-title" />
            <Reveal className="overflow-hidden rounded-[2rem] border border-white/10">
              <Picture src="/images/about/innovation" alt={p.visualAlts.innovation} sizes="(min-width: 1024px) 600px, 100vw" imgClassName="aspect-[16/8] h-auto w-full object-cover" />
            </Reveal>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="h-full border-t border-white/15 pt-6">
                  <p className="font-mono text-xs text-[#9db3ff]">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-lg font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {serviceSlugs.map((slug) => (
              <Link key={slug} href={`/${locale}/${slug}`} className="group glass flex items-center justify-between rounded-2xl px-5 py-4 text-sm font-semibold transition-colors hover:border-[#386bff]/50">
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
