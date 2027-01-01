"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { DemoReel } from "@/components/portfolio/DemoReel";
import { ArrowRight, Play } from "@/components/ui/Icons";

export type ShowcaseItem = {
  slug: string;
  name: string;
  title: string;
  tagline: string;
  kind: string;
  concept: boolean;
  stage: { bg: string; fg: string };
  demoHref: string;
  similarHref: string;
};

const button = "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-6 font-semibold transition-transform hover:scale-[1.03] active:scale-[0.98]";

/**
 * The demos fill the page one at a time: choosing a name changes the recording and the whole
 * section takes on that demo's own colours ("ink" is the surface, "white" the text on it).
 */
export function DemoShowcase({
  heading,
  items,
  allHref,
  labels,
}: {
  heading: ReactNode;
  items: ShowcaseItem[];
  allHref: string;
  labels: { open: string; wantThis: string; playing: string; concept: string; choose: string; tryHere: string; backToPreview: string; liveTitle: string; all: string };
}) {
  const [active, setActive] = useState(0);
  // "live": the real demo is loaded into the frame, only after the visitor asks for it.
  const [live, setLive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const cur = items[active];

  const show = (i: number, on: boolean) => {
    setActive(i);
    setLive(on);
    setLoaded(false);
  };

  useEffect(() => {
    if (live && loaded) frameRef.current?.focus();
  }, [live, loaded]);

  const colours = { "--color-ink": cur.stage.bg, "--color-white": cur.stage.fg, "--color-steel": cur.stage.fg } as CSSProperties;

  return (
    <div style={colours} className="bg-ink py-16 text-white transition-colors duration-700 sm:py-28">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-end justify-between gap-8">
          {heading}
          <Link href={allHref} className="inline-flex shrink-0 items-center gap-2 py-3 font-semibold underline decoration-2 underline-offset-8 max-sm:hidden">
            {labels.all} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-x-12 sm:mt-14 lg:grid-cols-[auto_1fr] lg:items-center">
          <ul aria-label={labels.choose} className="-mx-4 flex gap-1 overflow-x-auto px-4 no-scrollbar lg:mx-0 lg:block lg:overflow-visible lg:px-0">
            {items.map((it, i) => (
              <li key={it.slug}>
                <button
                  type="button"
                  onClick={() => show(i, false)}
                  aria-pressed={i === active}
                  className={`block whitespace-nowrap px-2 py-2 text-left font-display text-[1.7rem] font-extrabold leading-none tracking-[-0.045em] transition-transform duration-500 lg:px-0 lg:text-[clamp(2.6rem,4.5vw,4.9rem)] ${
                    i === active ? "underline decoration-4 underline-offset-8 lg:translate-x-3" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  {it.title.split(" — ")[0]}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-6 min-w-0 lg:mt-0">
            <div key={cur.name + (live ? "-live" : "")} className="fade-in relative overflow-hidden rounded-[1.25rem] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.45)] sm:rounded-[1.75rem]">
              {live ? (
                <>
                  <iframe
                    ref={frameRef}
                    src={cur.demoHref}
                    title={labels.liveTitle.replace("{title}", cur.title)}
                    onLoad={() => setLoaded(true)}
                    className="block h-[78svh] w-full bg-ink sm:aspect-[16/10] sm:h-auto"
                  />
                  {!loaded && (
                    <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-ink">
                      <span className="h-8 w-8 animate-spin rounded-full border-2 border-white/25 border-t-white" />
                    </div>
                  )}
                </>
              ) : (
                <>
                  <DemoReel name={cur.name} label={`${cur.title}: ${labels.playing}`} />
                  {/* The button below does the same and is the one announced and focusable. */}
                  <button type="button" tabIndex={-1} aria-hidden="true" onClick={() => show(active, true)} className="absolute inset-0 cursor-pointer" />
                </>
              )}
            </div>
            <div className="mt-6 flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
              <div aria-live="polite">
                <p className="max-w-[34rem] text-xl font-semibold leading-snug">{cur.tagline}</p>
                <p className="mt-1">{cur.kind}{cur.concept && `, ${labels.concept.toLowerCase()}`}</p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <button type="button" onClick={() => show(active, !live)} className={`${button} bg-white text-ink`}>
                  {live ? labels.backToPreview : <><Play className="h-4 w-4" /> {labels.tryHere}</>}
                  <span className="sr-only">: {cur.title}</span>
                </button>
                <Link href={cur.similarHref} className={`${button} border-2 border-white`}>
                  {labels.wantThis}
                  <span className="sr-only">: {cur.title}</span>
                </Link>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-8">
              <a href={cur.demoHref} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 py-3 font-semibold underline underline-offset-4">
                {labels.open}
                <span className="sr-only">: {cur.title}</span>
              </a>
              <Link href={allHref} className="inline-flex py-3 font-semibold underline underline-offset-4 sm:hidden">{labels.all}</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
