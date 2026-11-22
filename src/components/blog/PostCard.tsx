import Link from "next/link";
import type { Post } from "@/content/blog";
import { blogCategoryLabels } from "@/content/blog";
import type { Locale } from "@/lib/i18n";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ArrowRight } from "@/components/ui/Icons";

export function formatDate(date: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(date));
}

export function PostCard({ post, locale, readLabel, minLabel, headingLevel = 3 }: { post: Post; locale: Locale; readLabel: string; minLabel: string; headingLevel?: 2 | 3 }) {
  const c = post.content[locale];
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <SpotlightCard className="glass h-full rounded-3xl">
      <article className="flex h-full flex-col p-6 sm:p-7">
        <div className="relative mb-6 aspect-[16/8] overflow-hidden rounded-2xl border border-white/[0.07] bg-[radial-gradient(circle_at_30%_30%,rgba(56,107,255,0.45),transparent_55%),radial-gradient(circle_at_75%_70%,rgba(135,87,255,0.4),transparent_55%)]">
          <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-70" />
          <span className="absolute bottom-3 left-3 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-white backdrop-blur">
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
