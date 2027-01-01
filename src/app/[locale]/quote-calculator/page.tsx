import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { QuoteCalculator } from "@/components/tools/QuoteCalculator";
import { asLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { tools } from "@/content/tools";
import { ui } from "@/content/ui";
import { services } from "@/content/services";
import { serviceSlugs } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[locale]/quote-calculator">): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const c = tools[locale].calculator;
  return buildMetadata({ locale, path: "/quote-calculator", title: c.metaTitle, description: c.metaDescription });
}

export default async function QuoteCalculatorPage({ params }: PageProps<"/[locale]/quote-calculator">) {
  const locale = asLocale((await params).locale);
  const c = tools[locale].calculator;
  const t = ui[locale];
  const serviceNames = Object.fromEntries(serviceSlugs.map((s) => [s, services[locale][s].name]));
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.h1} lead={c.lead} locale={locale} crumbs={[{ name: t.breadcrumbHome, path: "" }, { name: c.eyebrow, path: "/quote-calculator" }]} />
      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <QuoteCalculator t={c} f={t.form} locale={locale} serviceNames={serviceNames} />
        </div>
      </section>
    </>
  );
}
