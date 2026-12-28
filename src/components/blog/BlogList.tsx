"use client";

import Link from "next/link";
import { useState } from "react";
import { PostCard } from "./PostCard";
import { BLOG_CATEGORIES, blogCategoryLabels, categoryService, type BlogCategory, type Post } from "@/content/blog/types";
import type { Locale } from "@/lib/i18n";

export function BlogList({ posts, locale, labels }: { posts: Post[]; locale: Locale; labels: { all: string; read: string; min: string; empty: string; emptyCta: string } }) {
  const [cat, setCat] = useState<BlogCategory | "all">("all");
  const count = (c: BlogCategory) => posts.filter((p) => p.category === c).length;
  const list = cat === "all" ? posts : posts.filter((p) => p.category === cat);
  return (
    <>
      <div role="group" aria-label={locale === "it" ? "Categorie" : "Categories"} className="chips flex flex-wrap gap-2">
        {(["all", ...BLOG_CATEGORIES] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${cat === c ? "border-transparent bg-white text-ink" : "border-white/15 text-white/80 hover:border-white/40"}`}
          >
            {c === "all" ? labels.all : blogCategoryLabels[locale][c]}
            <span className={`ml-2 text-xs ${cat === c ? "text-ink/60" : "text-steel"}`}>{c === "all" ? posts.length : count(c)}</span>
          </button>
        ))}
      </div>
      {list.length ? (
        <div className="mt-7 grid gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((post, i) => (
            <div key={post.slug} className="relative">
              <PostCard post={post} locale={locale} readLabel={labels.read} minLabel={labels.min} headingLevel={2} priority={i === 0} />
            </div>
          ))}
        </div>
      ) : (
        <div className="glass mt-10 rounded-3xl p-8 text-center">
          <p className="text-steel">{labels.empty}</p>
          {cat !== "all" && (
            <Link href={`/${locale}${categoryService[cat]}`} className="btn btn-ghost mt-5">{labels.emptyCta}</Link>
          )}
        </div>
      )}
    </>
  );
}
