import Link from "next/link";
import type { Post } from "@/content/blog";
import { blogCategoryLabels } from "@/content/blog";
import type { Locale } from "@/lib/i18n";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ArrowRight } from "@/components/ui/Icons";
import { Picture } from "@/components/ui/Picture";

export function formatDate(date: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(date));
}

export function PostCard({ post, locale, readLabel, minLabel, headingLevel = 3, priority = false }: { post: Post; locale: Locale; readLabel: string; minLabel: string; headingLevel?: 2 | 3; priority?: boolean }) {
  const c = post.content[locale];
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <SpotlightCard className="group glass h-full rounded-3xl">
      <article className="flex h-full flex-col p-6 sm:p-7">
        <div className="relative mb-6 overflow-hidden rounded-2xl border border-white/[0.07]">
          <Picture src={post.cover} alt={c.coverAlt} priority={priority} sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw" imgClassName="aspect-[16/9] h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
          <span className="absolute bottom-3 left-3 rounded-full bg-ink/75 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            {blogCategoryLabels[locale][post.category]}
          </span>
        </div>
        <p className="text-xs text-steel">
          <time dateTime={post.published}>{formatDate(post.published, locale)}</time> · {post.readingTime[locale]} {minLabel}
        </p>
        <H className="mt-3 font-display text-xl font-semibold leading-snug">
          <Link href={`/${locale}/blog/${post.slug}`} className="after:absolute after:inset-0">
            {c.title}
          </Link>
        </H>
        <p className="mt-3 text-sm leading-relaxed text-steel">{c.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[#b9c8ff]" aria-hidden="true">
          {readLabel} <ArrowRight className="h-4 w-4" />
        </span>
      </article>
    </SpotlightCard>
  );
}
