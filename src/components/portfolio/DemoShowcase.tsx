"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { DemoReel } from "@/components/portfolio/DemoReel";
import { ArrowRight, Play } from "@/components/ui/Icons";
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
  labels: { open: string; wantThis: string; playing: string; concept: string; choose: string; tryHere: string; backToPreview: string; liveTitle: string };
}) {
  const [active, setActive] = useState(0);
  // "live": the real demo is loaded into the frame, only after the visitor asks for it.
  const [live, setLive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const cur = items[active];

  const choose = (i: number) => {
    setActive(i);
    setLive(false);
    setLoaded(false);
  };

  useEffect(() => {
    if (live && loaded) frameRef.current?.focus();
  }, [live, loaded]);

  return (
    <div className="mt-8 flex flex-col sm:mt-12">
      <article className="overflow-hidden rounded-[2rem] border border-white/10 bg-ink-2 shadow-[0_30px_60px_-34px_rgba(6,2,0,0.55)]">
        <div className="flex items-center gap-3 border-b border-white/[0.07] px-4 py-3" aria-hidden="true">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </span>
          <span className="truncate rounded-full bg-white/[0.05] px-3 py-1 text-xs text-steel">{cur.title}</span>
        </div>
        <div className="grid lg:grid-cols-[1.6fr_1fr]">
          <div key={cur.name + (live ? "-live" : "")} className="fade-in relative border-b border-white/[0.07] lg:border-b-0 lg:border-r">
            {live && cur.demoHref ? (
              <>
                <iframe
                  ref={frameRef}
                  src={cur.demoHref}
                  title={labels.liveTitle.replace("{title}", cur.title)}
                  onLoad={() => setLoaded(true)}
                  className="block aspect-[16/10] w-full bg-ink"
                />
                {!loaded && (
                  <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-ink-2">
                    <span className="h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-link-soft" />
                  </div>
                )}
              </>
            ) : (
              <>
                <DemoReel name={cur.name} label={`${cur.title}: ${labels.playing}`} />
                {cur.demoHref && (
                  <button
                    type="button"
                    onClick={() => setLive(true)}
                    className="group absolute inset-0 flex items-end justify-start bg-ink/0 p-4 transition-colors hover:bg-ink/40 focus-visible:bg-ink/40 sm:p-5"
                  >
                    <span className="flex items-center gap-2 rounded-full border border-white/20 bg-ink/85 px-5 py-3 text-sm font-semibold backdrop-blur transition-transform group-hover:scale-105">
                      <Play className="h-4 w-4" /> {labels.tryHere}
                      <span className="sr-only">: {cur.title}</span>
                    </span>
                  </button>
                )}
              </>
            )}
          </div>
          <div className="flex flex-col p-5 sm:p-8">
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-white/85">{cur.kind}</span>
              {cur.concept && (
                <span className="rounded-full border border-white/30 bg-ink-3 px-2.5 py-0.5 font-semibold text-white">{labels.concept}</span>
              )}
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold leading-tight sm:text-3xl" aria-live="polite">
              {cur.title}
            </h3>
            <p className="mt-3 leading-relaxed text-steel">{cur.tagline}</p>
            <div className="mt-auto flex flex-col gap-3 pt-6 sm:pt-8 sm:flex-row lg:flex-col xl:flex-row">
              {/* The conversion is the primary action; trying the demo is already offered on the frame itself. */}
              <Link href={cur.similarHref} className="btn btn-primary">
                {labels.wantThis}
                <span className="sr-only">: {cur.title}</span>
              </Link>
              {cur.demoHref && !live && (
                <button type="button" onClick={() => setLive(true)} className="btn btn-ghost max-sm:hidden">
                  <Play className="h-4 w-4" /> {labels.tryHere}
                  <span className="sr-only">: {cur.title}</span>
                </button>
              )}
              {live && (
                <button type="button" onClick={() => { setLive(false); setLoaded(false); }} className="btn btn-ghost">
                  {labels.backToPreview}
                </button>
              )}
            </div>
            {cur.demoHref && (
              <a href={cur.demoHref} target="_blank" rel="noopener" className="-mb-3 mt-3 inline-flex items-center gap-1.5 py-3 text-sm font-semibold text-link hover:text-white">
                {labels.open} <ArrowRight className="h-4 w-4" />
                <span className="sr-only">: {cur.title}</span>
              </a>
            )}
          </div>
        </div>
      </article>

      <ul aria-label={labels.choose} className="-mx-4 mt-4 flex snap-x scroll-pl-4 max-sm:order-first max-sm:mb-4 max-sm:mt-0 gap-3 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <li key={it.slug} className="w-[38%] shrink-0 snap-start sm:w-auto">
              <button
                type="button"
                onClick={() => choose(i)}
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
