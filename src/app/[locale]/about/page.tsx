import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { Reveal } from "@/components/ui/Reveal";
import { Words, wordCount } from "@/components/motion/Words";
import { onStage, pageStage, stages } from "@/config/stages";
import { Picture } from "@/components/ui/Picture";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRight } from "@/components/ui/Icons";
import { asLocale, lp } from "@/lib/i18n";
import { absoluteUrl, buildMetadata, orgId } from "@/lib/seo";
import { site } from "@/lib/site";
import { brand } from "@/config/brand";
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

      {/* The two partners */}
      <section className="py-16 sm:py-32" aria-labelledby="team-title">
        <div className="mx-auto grid max-w-[1600px] gap-x-16 gap-y-10 px-4 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:px-10">
          <h2 id="team-title" className="big lg:col-span-2 lg:mb-10">{p.teamTitle}</h2>
          <ul className="grid content-start gap-4 sm:grid-cols-2">
            {p.team.map((m, i) => {
              const { name, photo } = brand.team[i];
              return (
                <li key={m.role} style={onStage(i ? stages.concrete : stages.cobalt)} className="stage flex min-h-[26rem] flex-col overflow-hidden">
                  {photo && <Picture src={photo} alt={name} sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw" imgClassName="aspect-[4/5] h-auto w-full object-cover" />}
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h3 className="font-display text-3xl leading-none sm:text-[clamp(1.7rem,2.5vw,2.6rem)]">{name || m.role}</h3>
                    {name && <p className="mt-1 font-semibold">{m.role}</p>}
                    <p className="mt-auto pt-10 leading-relaxed lg:text-lg lg:leading-relaxed">{m.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div>
            {p.founderText.map((para, i) => (
              <Reveal key={i} delay={0.06 * (i + 1)}>
                <p className={`${i ? "mt-6 " : ""}text-lg leading-relaxed text-steel`}>{para}</p>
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
      <section className="stage py-20 sm:py-36" style={onStage(stages.orange)} aria-label={p.philosophyEyebrow}>
        <blockquote data-fx="ink" style={{ "--n": wordCount(p.philosophy) } as React.CSSProperties} className="ink mx-auto max-w-[1600px] px-4 font-display text-[1.9rem] leading-[1.08] sm:px-6 sm:text-[clamp(2.4rem,4.3vw,4.8rem)] sm:leading-[1.03] lg:px-10">
          “<Words text={p.philosophy} />”
        </blockquote>
      </section>

      {/* Mission / Vision */}
      <section className="panel-dark py-16 sm:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
          {[{ t: p.missionTitle, x: p.mission }, { t: p.visionTitle, x: p.vision }].map((b) => (
            <div key={b.t}>
              <h2 className="big !text-[clamp(2.2rem,4.4vw,4.8rem)]">{b.t}</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel lg:text-xl lg:leading-relaxed">{b.x}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Project method */}
      <section className="py-16 sm:py-32" aria-labelledby="method-title">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <SectionHeading eyebrow={p.methodEyebrow} title={p.methodTitle} id="method-title" />
          <ProcessSteps steps={p.method} />
        </div>
      </section>

      {/* Values */}
      <section className="py-14 sm:py-28" aria-labelledby="values-title">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <SectionHeading title={p.valuesTitle} id="values-title" />
          <ul className="mt-10 border-b-2 border-white sm:mt-20">
            {p.values.map((v) => (
              <li key={v.title} className="row">
                <h3 className="font-display text-[1.45rem] leading-[1.05] sm:text-[clamp(1.6rem,2.4vw,2.6rem)]">{v.title}</h3>
                <p className="leading-relaxed text-steel lg:text-lg lg:leading-relaxed">{v.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid sm:mt-16 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {serviceSlugs.map((slug) => (
              <Link key={slug} href={`/${locale}/${slug}`} className="stage group flex items-center justify-between rounded-full px-6 py-4 font-semibold" style={onStage(pageStage[`/${slug}`].stage)}>
                <span>{services[locale][slug].name}{slug === "digital-growth-seo" && <span className="block text-xs font-medium">{t.cta.onRequest}</span>}</span>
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
