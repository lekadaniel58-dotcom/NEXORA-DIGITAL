import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RichText } from "@/components/ui/RichText";
import { JsonLd } from "@/components/JsonLd";
import { PostCard, formatDate } from "@/components/blog/PostCard";
import { CTASection } from "@/components/sections/CTASection";
import { ArrowRight } from "@/components/ui/Icons";
import { Picture } from "@/components/ui/Picture";
import { asLocale, locales } from "@/lib/i18n";
import { articleSchema, buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { pages } from "@/content/pages";
import { ui } from "@/content/ui";
import { services } from "@/content/services";
import { blogCategoryLabels, getPost, posts } from "@/content/blog";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((locale) => posts.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/blog/[slug]">): Promise<Metadata> {
  const { locale: l, slug } = await params;
  const locale = asLocale(l);
  const post = getPost(slug);
  if (!post) return {};
  const c = post.content[locale];
  return buildMetadata({
    locale,
    path: `/blog/${slug}`,
    title: c.metaTitle,
    description: c.description,
    type: "article",
    publishedTime: post.published,
    modifiedTime: post.updated,
    absoluteTitle: true,
  });
}

export default async function PostPage({ params }: PageProps<"/[locale]/blog/[slug]">) {
  const { locale: l, slug } = await params;
  const locale = asLocale(l);
  const post = getPost(slug);
  if (!post) notFound();
  const c = post.content[locale];
  const t = ui[locale];
  const b = pages[locale].blog;
  const toc = c.body.filter((x): x is Extract<typeof x, { type: "h2" }> => x.type === "h2");
  const related = posts.filter((p) => p.slug !== slug).slice(0, 2);
  const svc = services[locale][post.relatedService];

  return (
    <>
      <JsonLd data={articleSchema({ title: c.title, description: c.description, path: `/blog/${slug}`, locale, published: post.published, modified: post.updated, image: `${post.cover}.webp` })} />
      <article>
        <header className="noise relative overflow-hidden pb-12 pt-32 sm:pt-40">
          <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
          <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(56,107,255,0.25),transparent)] blur-2xl" />
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
            <Breadcrumbs
              locale={locale}
              items={[{ name: t.breadcrumbHome, path: "" }, { name: t.nav.blog, path: "/blog" }, { name: c.title, path: `/blog/${slug}` }]}
            />
            <p className="eyebrow mt-8">{blogCategoryLabels[locale][post.category]}</p>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">{c.title}</h1>
            <p className="mt-6 text-lg leading-relaxed text-steel">{c.description}</p>
            <p className="mt-6 text-sm text-steel">
              {b.by} <span className="text-white">{site.founder}</span> · {b.published}{" "}
              <time dateTime={post.published}>{formatDate(post.published, locale)}</time> · {post.readingTime[locale]} {b.readingTime}
            </p>
          </div>
          <div className="relative mx-auto mt-10 max-w-5xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_40px_120px_-40px_rgba(56,107,255,0.55)]">
              <Picture src={post.cover} alt={c.coverAlt} priority sizes="(min-width: 1024px) 1000px, 100vw" imgClassName="aspect-[16/8] h-auto w-full object-cover" />
            </div>
          </div>
        </header>
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-[1fr_260px]">
          <div className="prose-nx max-w-3xl">
            {c.body.map((block, i) => {
              switch (block.type) {
                case "h2":
                  return <h2 key={i} id={block.id} className="scroll-mt-28">{block.text}</h2>;
                case "h3":
                  return <h3 key={i}>{block.text}</h3>;
                case "p":
                  return <p key={i}><RichText text={block.text} locale={locale} /></p>;
                case "ul":
                  return <ul key={i}>{block.items.map((it, j) => <li key={j}><RichText text={it} locale={locale} /></li>)}</ul>;
                case "img":
                  return (
                    <figure key={i} className="my-10">
                      <div className="overflow-hidden rounded-2xl border border-white/10">
                        <Picture src={block.src} alt={block.alt} sizes="(min-width: 1024px) 760px, 100vw" imgClassName="h-auto w-full" />
                      </div>
                      {block.caption && <figcaption className="mt-3 text-sm text-steel">{block.caption}</figcaption>}
                    </figure>
                  );
                case "ol":
                  return <ol key={i}>{block.items.map((it, j) => <li key={j}><RichText text={it} locale={locale} /></li>)}</ol>;
              }
            })}
          </div>
          <div className="lg:col-start-1">
            <div className="max-w-3xl rounded-3xl border border-[#386bff]/30 bg-gradient-to-br from-[#386bff]/12 to-[#8757ff]/10 p-7">
              <p className="eyebrow">{svc.name}</p>
              <p className="mt-3 font-display text-2xl font-semibold">{svc.ctaTitle}</p>
              <p className="mt-2 text-steel">{svc.ctaText}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/${locale}/contact`} className="btn btn-primary">{t.cta.start} <ArrowRight className="arrow" /></Link>
                <Link href={`/${locale}/${post.relatedService}`} className="btn btn-ghost">{t.cta.learnMore}: {svc.name}</Link>
              </div>
            </div>
          </div>
          <aside className="hidden lg:col-start-2 lg:row-start-1 lg:block">
            <div className="sticky top-28 space-y-6">
              <nav aria-label={b.toc} className="glass rounded-2xl p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b7c4ff]">{b.toc}</p>
                <ol className="mt-4 space-y-2.5 text-sm">
                  {toc.map((h) => (
                    <li key={h.id}><a href={`#${h.id}`} className="text-steel transition-colors hover:text-white">{h.text}</a></li>
                  ))}
                </ol>
              </nav>
              <Link href={`/${locale}/${post.relatedService}`} className="group block rounded-2xl border border-[#386bff]/30 bg-[#386bff]/[0.08] p-5">
                <p className="font-mono text-xs text-[#9db3ff]">{svc.index}</p>
                <p className="mt-1 font-semibold">{svc.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-steel">{svc.short}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold">{t.cta.learnMore} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            </div>
          </aside>
        </div>
      </article>
      {related.length > 0 && (
        <section className="border-t border-white/[0.07] py-20" aria-labelledby="related-title">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex items-end justify-between gap-6">
              <h2 id="related-title" className="font-display text-3xl font-semibold">{b.related}</h2>
              <Link href={`/${locale}/blog`} className="text-sm font-semibold text-[#b9c8ff] hover:text-white">{t.cta.backToBlog} →</Link>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {related.map((p) => (
                <div key={p.slug} className="relative">
                  <PostCard post={p} locale={locale} readLabel={t.cta.readArticle} minLabel={b.readingTime} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <CTASection title={svc.ctaTitle} text={svc.ctaText} locale={locale} primary={t.cta.start} whatsapp={t.cta.whatsapp} />
    </>
  );
}
