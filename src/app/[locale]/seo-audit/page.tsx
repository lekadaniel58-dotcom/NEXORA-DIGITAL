import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { SeoAuditForm } from "@/components/tools/SeoAuditForm";
import { Picture, BrowserFrame } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";
import { Check } from "@/components/ui/Icons";
import { asLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";
import { tools } from "@/content/tools";
import { ui } from "@/content/ui";

export async function generateMetadata({ params }: PageProps<"/[locale]/seo-audit">): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const a = tools[locale].audit;
  return buildMetadata({ locale, path: "/seo-audit", title: a.metaTitle, description: a.metaDescription });
}

export default async function SeoAuditPage({ params }: PageProps<"/[locale]/seo-audit">) {
  const locale = asLocale((await params).locale);
  const a = tools[locale].audit;
  const t = ui[locale];
  return (
    <>
      <PageHero
        eyebrow={a.eyebrow}
        title={a.h1}
        lead={a.lead}
        locale={locale}
        crumbs={[{ name: t.breadcrumbHome, path: "" }, { name: t.nav.digitalGrowth, path: "/digital-growth-seo" }, { name: a.eyebrow, path: "/seo-audit" }]}
      />
      <section className="py-12 sm:py-20">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-10">
          <SeoAuditForm t={a.form} f={t.form} locale={locale} whatsappHref={whatsappLink(locale)} />
          <aside className="space-y-5">
            <Reveal>
              <BrowserFrame>
                <Picture src="/images/seo/performance" alt={locale === "it" ? "Esempio di report Core Web Vitals con punteggi LCP, INP e CLS" : "Example Core Web Vitals report with LCP, INP and CLS scores"} sizes="(min-width: 1024px) 460px, 100vw" imgClassName="aspect-[16/10] h-auto w-full object-cover object-top" />
              </BrowserFrame>
            </Reveal>
            <Reveal delay={0.08} className="glass rounded-3xl p-7">
              <h2 className="font-display text-xl font-semibold">{a.what}</h2>
              <ul className="mt-5 space-y-3">
                {a.checks.map((c) => (
                  <li key={c} className="flex gap-3 text-sm text-steel"><Check className="mt-0.5 h-4 w-4 shrink-0 text-violet" /> {c}</li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
