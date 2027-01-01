import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { BlogList } from "@/components/blog/BlogList";
import { JsonLd } from "@/components/JsonLd";
import { asLocale, lp } from "@/lib/i18n";
import { absoluteUrl, buildMetadata, orgId } from "@/lib/seo";
import { pages } from "@/content/pages";
import { ui } from "@/content/ui";
import { posts } from "@/content/blog";
import { brand } from "@/config/brand";

export async function generateMetadata({ params }: PageProps<"/[locale]/blog">): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const p = pages[locale].blog;
  return buildMetadata({ locale, path: "/blog", title: p.metaTitle, description: p.metaDescription });
}

export default async function BlogPage({ params }: PageProps<"/[locale]/blog">) {
  const locale = asLocale((await params).locale);
  const p = pages[locale].blog;
  const t = ui[locale];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${p.eyebrow} — ${brand.name}`,
          url: absoluteUrl(lp(locale, "/blog")),
          publisher: { "@id": orgId() },
          blogPost: posts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.content[locale].title,
            url: absoluteUrl(lp(locale, `/blog/${post.slug}`)),
            datePublished: post.published,
          })),
        }}
      />
      <PageHero
        eyebrow={p.eyebrow}
        title={p.h1}
        lead={p.lead}
        locale={locale}
        crumbs={[{ name: t.breadcrumbHome, path: "" }, { name: t.nav.blog, path: "/blog" }]}
      />
      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <BlogList
            posts={posts}
            locale={locale}
            labels={{
              all: locale === "it" ? "Tutti" : "All",
              read: t.cta.readArticle,
              min: p.readingTime,
              empty: locale === "it" ? "Nuovi articoli in questa categoria sono in preparazione." : "New articles in this category are in preparation.",
              emptyCta: locale === "it" ? "Scopri il servizio collegato" : "Explore the related service",
            }}
          />
        </div>
      </section>
      <CTASection title={pages[locale].home.finalTitle} text={pages[locale].home.finalText} locale={locale} primary={t.cta.start} whatsapp={t.cta.whatsapp} />
    </>
  );
}
