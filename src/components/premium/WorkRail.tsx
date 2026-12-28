"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type RailItem = {
  slug: string;
  title: string;
  kind: string;
  tagline: string;
  live: boolean;
  badge: string;
  href?: string;
  external: boolean;
  cta: string;
  image: React.ReactNode;
};

/**
 * Selected work as one long horizontal rail. On large screens the section pins and the
 * vertical scroll moves the rail sideways; the card in the middle comes fully into focus and
 * its screenshot drifts inside the frame. On phones, with reduced motion or narrow windows
 * it is a plain swipeable row with snap points.
 */
export function WorkRail({ items, title, text, cursorLabel }: { items: RailItem[]; title: React.ReactNode; text: string; cursorLabel: string }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [pinned, setPinned] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const mq = matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    const set = () => setPinned(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    const sec = section.current;
    const tr = track.current;
    if (!sec || !tr) return;
    const cards = [...tr.querySelectorAll<HTMLElement>(".rail-card")];

    // Cards reveal (clip-path wipe) the first time they come into view.
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { root: pinned ? null : tr, threshold: 0.25 },
    );
    cards.forEach((c) => io.observe(c));

    if (!pinned) {
      tr.style.transform = "";
      cards.forEach((c) => c.style.removeProperty("--f"));
      const onScroll = () => {
        const w = cards[0]?.offsetWidth || 1;
        setIndex(Math.min(cards.length - 1, Math.round(tr.scrollLeft / w)));
        if (bar.current) bar.current.style.transform = `scaleX(${((tr.scrollLeft + tr.clientWidth) / tr.scrollWidth).toFixed(4)})`;
      };
      onScroll();
      tr.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        io.disconnect();
        tr.removeEventListener("scroll", onScroll);
      };
    }

    let raf = 0;
    let now = -1; // eased progress: a wheel notch glides instead of jumping
    let last = 0;
    const update = (time = 0) => {
      raf = 0;
      const r = sec.getBoundingClientRect();
      const total = r.height - innerHeight;
      const to = Math.min(1, Math.max(0, -r.top / Math.max(total, 1)));
      const dt = last ? Math.min(time - last, 50) : 16;
      now = now < 0 || Math.abs(to - now) < 0.0002 ? to : now + (to - now) * (1 - Math.exp(-dt / 90));
      const p = now;
      last = now === to ? 0 : time;
      if (now !== to) raf = requestAnimationFrame(update);
      const distance = tr.scrollWidth - innerWidth;
      tr.style.transform = `translate3d(${(-p * distance).toFixed(2)}px,0,0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(4)})`;
      // Focus: 1 for the card in the centre of the screen, less for the others.
      const mid = innerWidth / 2;
      let best = 0;
      let bestD = Infinity;
      cards.forEach((c, i) => {
        const cr = c.getBoundingClientRect();
        const d = (cr.left + cr.width / 2 - mid) / innerWidth;
        if (Math.abs(d) < bestD) {
          bestD = Math.abs(d);
          best = i;
        }
        c.style.setProperty("--f", Math.max(0, 1 - Math.abs(d) * 1.4).toFixed(3));
        c.style.setProperty("--dx", d.toFixed(3));
      });
      setIndex(best);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [pinned]);

  const n = items.length;

  return (
    <section
      ref={section}
      id="work"
      className={`rail scroll-mt-0 ${pinned ? "rail-pinned" : ""}`}
      style={pinned ? ({ height: `calc(${n} * 62vh + 100vh)` } as React.CSSProperties) : undefined}
      aria-labelledby="work-title"
    >
      <div className="rail-sticky">
        <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 id="work-title" className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
              {title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-steel">{text}</p>
          </div>
          <p className="rail-count hidden shrink-0 font-display sm:block" aria-hidden="true">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span className="text-steel"> / {String(n).padStart(2, "0")}</span>
          </p>
        </div>

        <div ref={track} className="rail-track">
          {items.map((it, i) => {
            const inner = (
              <>
                <span className="rail-frame">
                  <span className="rail-bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className={`rail-shot${it.live ? "" : " concept"}`}>{it.image}</span>
                </span>
                <span className="rail-meta">
                  <span className="rail-index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className={`rail-badge${it.live ? " live" : ""}`}>{it.badge}</span>
                      <span className="text-sm text-steel">{it.kind}</span>
                    </span>
                    <span className="mt-1.5 block font-display text-xl font-semibold leading-snug sm:text-2xl">{it.title}</span>
                    <span className="rail-tagline mt-2 block max-w-xl text-[0.95rem] leading-relaxed text-steel">{it.tagline}</span>
                    <span className="rail-cta">
                      {it.cta} <span aria-hidden="true">↗</span>
                    </span>
                  </span>
                </span>
              </>
            );
            return it.href && it.external ? (
              <a key={it.slug} href={it.href} target="_blank" rel="noopener noreferrer" className="rail-card" data-cursor={cursorLabel}>
                {inner}
              </a>
            ) : (
              <Link key={it.slug} href={it.href ?? "#"} className="rail-card" data-cursor={cursorLabel}>
                {inner}
              </Link>
            );
          })}
        </div>

        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8" aria-hidden="true">
          <span className="rail-progress">
            <span ref={bar} />
          </span>
        </div>
      </div>
    </section>
  );
}
