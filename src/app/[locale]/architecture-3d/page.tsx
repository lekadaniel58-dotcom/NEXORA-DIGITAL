import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { CTASection } from "@/components/sections/CTASection";
import { ContactForm } from "@/components/contact/ContactForm";
import { ArchvizGallery } from "@/components/archviz/ArchvizGallery";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";
import { onStage, stages } from "@/config/stages";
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
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <SectionHeading title={a.servicesTitle} text={a.servicesText} id="arch-services-title" />
          <ul className="mt-10 border-b-2 border-white sm:mt-20" style={{ "--row": stages.concrete.bg, "--row-fg": stages.concrete.fg } as React.CSSProperties}>
            {a.services.map((s) => (
              <li key={s.title} className="row">
                <h3 className="font-display text-[1.45rem] leading-[1.05] sm:text-[clamp(1.6rem,2.4vw,2.6rem)]">{s.title}</h3>
                <p className="leading-relaxed text-steel lg:text-lg lg:leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery */}
      <section className="panel-dark py-14 sm:py-32" aria-labelledby="arch-gallery-title">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <SectionHeading title={a.galleryTitle} text={a.galleryText} id="arch-gallery-title" />
          <ArchvizGallery locale={locale} />
        </div>
      </section>

      {/* Workflow */}
      <section className="py-14 sm:py-32" aria-labelledby="arch-process-title">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <SectionHeading title={a.processTitle} id="arch-process-title" />
          <ProcessSteps steps={a.process} />
        </div>
      </section>

      {/* Quote form */}
      <section id="quote" className="stage scroll-mt-16 py-14 sm:py-32" style={{ ...onStage(stages.concrete), "--glass": "#ffffff" } as React.CSSProperties} aria-label={a.formTitle}>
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

