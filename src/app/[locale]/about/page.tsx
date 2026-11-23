import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { LogoMark } from "@/components/ui/Logo";
import { Picture } from "@/components/ui/Picture";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRight } from "@/components/ui/Icons";
import { asLocale, lp } from "@/lib/i18n";
import { absoluteUrl, buildMetadata, orgId } from "@/lib/seo";
import { site } from "@/lib/site";
import { pages } from "@/content/pages";
import { ui } from "@/content/ui";
import { serviceSlugs } from "@/lib/routes";
import { services } from "@/content/services";

/** Drop a portrait at /public/images/daniel-leka.webp to show it automatically. */
const FOUNDER_PHOTO = "/images/daniel-leka.webp";
const hasPhoto = existsSync(path.join(process.cwd(), "public", FOUNDER_PHOTO));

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
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <Reveal>
            <SpotlightCard tilt className="glass relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem]">
              {hasPhoto ? (
                <Image src={FOUNDER_PHOTO} alt={`${site.founder} — ${p.founderRole}`} fill sizes="(min-width:1024px) 420px, 90vw" className="object-cover" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(56,107,255,0.5),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(135,87,255,0.45),transparent_55%)]">
                  <div aria-hidden="true" className="bg-grid absolute inset-0" />
                  <div className="relative text-center">
                    <LogoMark size={120} className="mx-auto drop-shadow-[0_0_40px_rgba(135,87,255,0.6)]" />
                    <p className="mt-6 font-display text-6xl font-semibold tracking-tight">DL</p>
                  </div>
                </div>
              )}
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-ink/70 p-4 backdrop-blur-md">
                <p className="font-display text-xl font-semibold">{site.founder}</p>
                <p className="text-sm text-steel">{p.founderRole}</p>
              </div>
            </SpotlightCard>
          </Reveal>
          <div>
            <Reveal>
              <p className="eyebrow">Founder</p>
              <h2 id="founder-title" className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                {site.founder}
              </h2>
              <p className="mt-2 text-lg text-gradient-static">{p.founderRole}</p>
            </Reveal>
            {p.founderText.map((para, i) => (
              <Reveal key={i} delay={0.08 * (i + 1)}>
                <p className="mt-6 text-lg leading-relaxed text-steel">{para}</p>
              </Reveal>
            ))}
            <Reveal delay={0.25}>
              <Link href={`/${locale}/contact`} className="btn btn-primary mt-9">
                {t.cta.start} <ArrowRight className="arrow" />
              </Link>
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

      <CTASection title={pages[locale].home.finalTitle} text={pages[locale].home.finalText} locale={locale} primary={t.cta.start} whatsapp={t.cta.whatsapp} />
    </>
  );
}
