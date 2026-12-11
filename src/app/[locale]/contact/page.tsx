import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { Picture } from "@/components/ui/Picture";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { ArrowRight, Mail, Shield, WhatsApp } from "@/components/ui/Icons";
import { asLocale, lp } from "@/lib/i18n";
import { absoluteUrl, buildMetadata, orgId } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";
import { pages } from "@/content/pages";
import { ui } from "@/content/ui";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const p = pages[locale].contact;
  return buildMetadata({ locale, path: "/contact", title: p.metaTitle, description: p.metaDescription });
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const locale = asLocale((await params).locale);
  const p = pages[locale].contact;
  const t = ui[locale];
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ContactPage", url: absoluteUrl(lp(locale, "/contact")), about: { "@id": orgId() } }} />
      <PageHero
        eyebrow={p.eyebrow}
        title={p.h1}
        lead={p.lead}
        locale={locale}
        crumbs={[{ name: t.breadcrumbHome, path: "" }, { name: t.nav.contact, path: "/contact" }]}
      />
      <section className="pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:px-8">
          {/* On phones the reassurance comes before the effort: who reads the request. */}
          <div className="lg:hidden">
            <div className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-4 pr-6">
                <Picture src="/images/about/daniel-leka-square" className="shrink-0" alt={p.founderAlt} sizes="72px" imgClassName="h-[72px] w-[72px] rounded-2xl object-cover" />
                <p className="text-sm leading-relaxed text-white/85">{p.founderNote}</p>
              </div>
          </div>
          <Reveal className="relative">
            <ContactForm t={t.form} locale={locale} whatsappHref={whatsappLink(locale)} />
          </Reveal>
          <aside className="space-y-4">
            <Reveal>
              <div className="hidden overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] lg:block">
                <Picture src="/images/about/daniel-leka" alt={p.founderAlt} priority sizes="420px" imgClassName="aspect-[4/3] h-auto w-full object-cover object-[50%_25%]" />
                <p className="p-6 text-sm leading-relaxed text-white/85">{p.founderNote}</p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="relative overflow-hidden rounded-3xl border border-whatsapp/30 bg-whatsapp/[0.07] p-7">
                <WhatsApp className="h-9 w-9 text-whatsapp" />
                <h2 className="mt-4 font-display text-xl font-semibold">{p.whatsappTitle}</h2>
                <p className="mt-2 text-sm leading-relaxed text-steel">{p.whatsappText}</p>
                <a href={whatsappLink(locale)} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-6 w-full">
                  <WhatsApp /> {site.whatsappDisplay}
                </a>
              </div>
            </Reveal>
            {site.publicEmail && (
              <Reveal delay={0.12}>
                <a href={`mailto:${site.publicEmail}`} className="glass flex items-center gap-4 rounded-3xl p-6 transition-colors hover:border-electric/50">
                  <Mail className="h-6 w-6 text-link-soft" />
                  <span>
                    <span className="block text-sm text-steel">{p.emailTitle}</span>
                    <span className="font-semibold">{site.publicEmail}</span>
                  </span>
                </a>
              </Reveal>
            )}
            <Reveal delay={0.14}>
              <div className="glass rounded-3xl p-7">
                <h2 className="font-display text-xl font-semibold">{p.questionnaireTitle}</h2>
                <p className="mt-2 text-sm leading-relaxed text-steel">{p.questionnaireText}</p>
                <Link href={`/${locale}/project-questionnaire`} className="btn btn-ghost mt-5 w-full">
                  {p.questionnaireCta} <ArrowRight className="arrow" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="glass rounded-3xl p-7">
                <h2 className="font-display text-xl font-semibold">{p.nextTitle}</h2>
                <ol className="mt-5 space-y-4">
                  {p.next.map((n, i) => (
                    <li key={n} className="flex gap-4 text-sm text-steel">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-action-start to-action-end text-xs font-semibold text-white">{i + 1}</span>
                      <span className="pt-1">{n}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="flex gap-3 px-2 text-xs leading-relaxed text-steel">
                <Shield className="h-5 w-5 shrink-0 text-link-soft" /> {p.privacyNote}
              </p>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
