import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { CTASection } from "@/components/sections/CTASection";
import { ContactForm } from "@/components/contact/ContactForm";
import { ArchvizGallery } from "@/components/archviz/ArchvizGallery";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRight } from "@/components/ui/Icons";
import { archviz, archvizGallery } from "@/content/archviz";
import { ui } from "@/content/ui";
import { asLocale } from "@/lib/i18n";
import { buildMetadata, serviceSchema } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";

const PATH = "/architecture-3d";

export async function generateMetadata({ params }: PageProps<"/[locale]/architecture-3d">): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const a = archviz[locale];
  return buildMetadata({ locale, path: PATH, title: a.metaTitle, description: a.metaDescription });
}

export default async function ArchitecturePage({ params }: PageProps<"/[locale]/architecture-3d">) {
  const locale = asLocale((await params).locale);
  const a = archviz[locale];
  const t = ui[locale];
  return (
    <>
      <JsonLd data={serviceSchema({ name: a.name, description: a.metaDescription, path: PATH, locale, offers: a.services.map((s) => s.title) })} />
      <PageHero
        title={a.h1}
        lead={a.lead}
        locale={locale}
        crumbs={[{ name: t.breadcrumbHome, path: "" }, { name: a.name, path: PATH }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href="#quote" className="btn btn-primary">
            {a.ctaQuote} <ArrowRight className="arrow" />
          </a>
          <a href="#quote" className="btn btn-ghost">{a.ctaFiles}</a>
        </div>
        <p className="mt-5 text-sm text-steel">{a.formats}</p>
      </PageHero>

      {/* Services */}
      <section className="py-14 sm:py-28" aria-labelledby="arch-services-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={a.servicesTitle} text={a.servicesText} id="arch-services-title" />
          <div className="swipe swipe-2 mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
            {a.services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.06}>
                <SpotlightCard className="glass h-full rounded-3xl p-5 sm:p-6">
                  <span className="font-mono text-xs text-link-soft">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel">{s.text}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="pb-14 sm:pb-28" aria-labelledby="arch-gallery-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={a.galleryTitle} text={a.galleryText} id="arch-gallery-title" />
          <ArchvizGallery locale={locale} />
        </div>
      </section>

      {/* Workflow */}
      <section className="border-y border-white/[0.07] bg-ink-2/40 py-14 sm:py-28" aria-labelledby="arch-process-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={a.processTitle} id="arch-process-title" />
          <ProcessSteps steps={a.process} />
        </div>
      </section>

      {/* Quote form */}
      <section id="quote" className="scroll-mt-24 py-14 sm:py-28" aria-label={a.formTitle}>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <ContactForm
              t={t.form}
              locale={locale}
              whatsappHref={whatsappLink(locale)}
              defaultService="archviz"
              title={a.formTitle}
              subtitle={a.formSubtitle}
              descriptionPlaceholder={a.formPlaceholder}
            />
          </Reveal>
        </div>
      </section>

      <CTASection title={a.ctaTitle} text={a.ctaText} locale={locale} primary={a.ctaQuote} whatsapp={t.cta.whatsapp} />
    </>
  );
}

