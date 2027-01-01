"use client";

import { useState } from "react";
import { PortfolioCard, type PortfolioLabels } from "./PortfolioCard";
import { categoryLabels, portfolio, type PortfolioCategory } from "@/content/portfolio";
import type { Locale } from "@/lib/i18n";

export function PortfolioGrid({
  locale,
  labels,
}: {
  locale: Locale;
  labels: PortfolioLabels & { all: string };
}) {
  const [filter, setFilter] = useState<PortfolioCategory | "all">("all");
  const cats = Array.from(new Set(portfolio.map((p) => p.category)));
  const items = filter === "all" ? portfolio : portfolio.filter((p) => p.category === filter);
  return (
    <>
      <div role="group" aria-label="Filter" className="chips flex flex-wrap gap-2">
        {(["all", ...cats] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              filter === c ? "border-transparent bg-white text-ink" : "border-white/15 text-white/80 hover:border-white/40"
            }`}
          >
            {c === "all" ? labels.all : categoryLabels[locale][c]}
          </button>
        ))}
      </div>
      <div className="-mx-4 mt-7 grid sm:mx-0 sm:mt-10 lg:grid-cols-2 lg:[&>:first-child:nth-last-child(odd)]:col-span-2">
        {items.map((item) => (
          <PortfolioCard key={item.slug} item={item} locale={locale} labels={labels} detailed headingLevel={2} priority={items.indexOf(item) < 2} />
        ))}
      </div>
    </>
  );
}
