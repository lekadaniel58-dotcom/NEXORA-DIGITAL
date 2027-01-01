import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { JsonLd } from "@/components/JsonLd";
import { asLocale, lp } from "@/lib/i18n";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { pages } from "@/content/pages";
import { ui } from "@/content/ui";
import { portfolio } from "@/content/portfolio";

export async function generateMetadata({ params }: PageProps<"/[locale]/portfolio">): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const p = pages[locale].portfolio;
  return buildMetadata({ locale, path: "/portfolio", title: p.metaTitle, description: p.metaDescription });
}

export default async function PortfolioPage({ params }: PageProps<"/[locale]/portfolio">) {
  const locale = asLocale((await params).locale);
  const p = pages[locale].portfolio;
  const t = ui[locale];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: p.metaTitle,
          url: absoluteUrl(lp(locale, "/portfolio")),
          hasPart: portfolio.map((item) => ({
            "@type": "CreativeWork",
            name: item.title[locale],
            description: item.tagline[locale],
            image: absoluteUrl(`${item.images.cover}.webp`),
            ...(item.liveUrl ? { url: item.liveUrl } : {}),
          })),
        }}
      />
      <PageHero
        eyebrow={p.eyebrow}
        title={p.h1}
        lead={p.lead}
        locale={locale}
        crumbs={[{ name: t.breadcrumbHome, path: "" }, { name: t.nav.portfolio, path: "/portfolio" }]}
      />
      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <PortfolioGrid
            locale={locale}
            labels={{ all: p.filterAll, concept: t.conceptBadge, technologies: p.technologies, challenge: p.challenge, solution: p.solution, viewLive: p.viewLive, liveDemo: t.cta.tryDemo, desktop: p.desktop, mobile: p.mobile, similarProject: t.cta.similarProject }}
          />
        </div>
      </section>
      <CTASection title={p.ctaTitle} text={p.ctaText} locale={locale} primary={t.cta.start} whatsapp={t.cta.whatsapp} />
    </>
  );
}
