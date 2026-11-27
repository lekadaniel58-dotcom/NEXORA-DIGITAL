"use client";

import Link from "next/link";
import { useState } from "react";
import { DemoReel } from "@/components/portfolio/DemoReel";
import { ArrowRight } from "@/components/ui/Icons";
import { asset } from "@/config/brand";

export type ShowcaseItem = {
  slug: string;
  name: string;
  title: string;
  tagline: string;
  kind: string;
  concept: boolean;
  demoHref?: string;
  similarHref: string;
};

/**
 * One demo shown large enough to read, with the others as a selectable strip.
 * The featured frame is the page's proof, so it gets the width; the strip only chooses.
 */
export function DemoShowcase({
  items,
  labels,
}: {
  items: ShowcaseItem[];
  labels: { open: string; wantThis: string; playing: string; concept: string; choose: string };
}) {
  const [active, setActive] = useState(0);
  const cur = items[active];

  return (
    <div className="mt-12">
      <article className="overflow-hidden rounded-[2rem] border border-white/10 bg-ink-2 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-3 border-b border-white/[0.07] px-4 py-3" aria-hidden="true">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </span>
          <span className="truncate rounded-full bg-white/[0.05] px-3 py-1 text-xs text-steel">{cur.title}</span>
        </div>
        <div className="grid lg:grid-cols-[1.6fr_1fr]">
          <div key={cur.name} className="fade-in border-b border-white/[0.07] lg:border-b-0 lg:border-r">
            <DemoReel name={cur.name} label={`${cur.title}: ${labels.playing}`} />
          </div>
          <div className="flex flex-col p-6 sm:p-8">
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-white/85">{cur.kind}</span>
              {cur.concept && (
                <span className="rounded-full border border-violet/50 bg-[#2a1c5c]/85 px-2.5 py-0.5 font-semibold text-[#ddd3ff]">{labels.concept}</span>
              )}
            </div>
            <h3 className="mt-5 font-display text-3xl font-semibold leading-tight" aria-live="polite">
              {cur.title}
            </h3>
            <p className="mt-3 leading-relaxed text-steel">{cur.tagline}</p>
            <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row lg:flex-col xl:flex-row">
              {cur.demoHref && (
                <a href={cur.demoHref} target="_blank" rel="noopener" className="btn btn-primary">
                  {labels.open}
                  <span className="sr-only">: {cur.title}</span>
                  <ArrowRight className="arrow" />
                </a>
              )}
              <Link href={cur.similarHref} className="btn btn-ghost">
                {labels.wantThis}
                <span className="sr-only">: {cur.title}</span>
              </Link>
            </div>
          </div>
        </div>
      </article>

      <ul aria-label={labels.choose} className="-mx-4 mt-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <li key={it.slug} className="w-[44%] shrink-0 snap-start sm:w-auto">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={on}
                className={`group block w-full overflow-hidden rounded-2xl border text-left transition-colors ${
                  on ? "border-link-soft/80 bg-white/[0.05]" : "border-white/[0.09] bg-white/[0.02] hover:border-white/25"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(`/videos/demos/${it.name}-poster.webp`)}
                  alt=""
                  loading="lazy"
                  className={`aspect-[16/10] w-full object-cover object-top transition-opacity ${on ? "opacity-100" : "opacity-60 group-hover:opacity-90"}`}
                />
                <span className="block px-3 py-2.5 text-sm font-semibold leading-snug">{it.title}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
