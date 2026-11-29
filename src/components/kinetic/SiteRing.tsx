"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight } from "@/components/ui/Icons";

export type RingItem = {
  slug: string;
  title: string;
  kind: string;
  tagline: string;
  live: boolean;
  badge: string;
  /** Live client site, or the navigable concept demo. */
  href?: string;
  similarHref: string;
  image: React.ReactNode;
};

type Filter = "all" | "live" | "concept";

/**
 * Every project on a 3D cylinder. Drag (with a little momentum), use the arrows or the
 * keyboard; the site in front is described below the ring with its link.
 * With reduced motion the ring turns instantly instead of gliding.
 */
export function SiteRing({
  items,
  labels,
}: {
  items: RingItem[];
  labels: { all: string; live: string; concepts: string; prev: string; next: string; hint: string; openLive: string; openDemo: string; similar: string };
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const list = useMemo(() => items.filter((it) => filter === "all" || (filter === "live" ? it.live : !it.live)), [items, filter]);
  const n = list.length;
  const step = 360 / n;

  const ring = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const angle = useRef(0);
  const target = useRef(0);
  const running = useRef(false);
  const dragging = useRef(false);
  const [front, setFront] = useState(0);
  const [cardW, setCardW] = useState(300);

  const calm = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  const render = useCallback(() => {
    ring.current?.style.setProperty("--angle", `${angle.current}deg`);
    const idx = ((Math.round(-angle.current / step) % n) + n) % n;
    setFront(idx);
  }, [n, step]);

  const kick = useCallback(() => {
    if (calm()) {
      angle.current = target.current;
      render();
      return;
    }
    if (running.current) return;
    running.current = true;
    const loop = () => {
      angle.current += (target.current - angle.current) * 0.1;
      if (Math.abs(target.current - angle.current) < 0.05) angle.current = target.current;
      render();
      if (angle.current !== target.current || dragging.current) requestAnimationFrame(loop);
      else running.current = false;
    };
    requestAnimationFrame(loop);
  }, [render]);

  const goTo = useCallback(
    (i: number) => {
      const wanted = -i * step;
      const diff = ((((wanted - target.current) % 360) + 540) % 360) - 180;
      target.current += diff;
      kick();
    },
    [step, kick],
  );

  // Card size follows the screen; the radius leaves a small gap between cards.
  useEffect(() => {
    const size = () => {
      const w = viewport.current?.clientWidth ?? 1200;
      setCardW(w < 640 ? 230 : w < 1024 ? 280 : 330);
    };
    size();
    addEventListener("resize", size);
    return () => removeEventListener("resize", size);
  }, []);
  const radius = Math.round((cardW / 2 + 18) / Math.tan(Math.PI / Math.max(n, 3)));

  // New filter: start again from the first site, arriving with a spin.
  useEffect(() => {
    angle.current = calm() ? 0 : 120;
    target.current = 0;
    kick();
  }, [filter, kick]);

  /* Dragging with momentum; a click without drag still reaches the card. */
  const drag = useRef({ startX: 0, lastX: 0, moved: 0, speed: 0, was: false });
  const onDown = (e: React.PointerEvent) => {
    dragging.current = true;
    drag.current = { startX: e.clientX, lastX: e.clientX, moved: 0, speed: 0, was: false };
    kick();
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const d = drag.current;
    const dx = e.clientX - d.lastX;
    d.lastX = e.clientX;
    d.moved = Math.max(d.moved, Math.abs(e.clientX - d.startX));
    if (d.moved >= 6 && !viewport.current?.hasPointerCapture(e.pointerId)) viewport.current?.setPointerCapture(e.pointerId);
    d.speed = dx;
    target.current += dx * 0.22;
  };
  const onUp = () => {
    if (!dragging.current) return;
    dragging.current = false;
    target.current += drag.current.speed * 3;
    target.current = Math.round(target.current / step) * step;
    drag.current.was = drag.current.moved >= 6;
    kick();
  };

  const cur = list[front] ?? list[0];

  return (
    <div className="ring-block">
      <div className="mx-auto flex max-w-7xl flex-wrap gap-2 px-4 sm:px-6 lg:px-8" role="group">
        {(["all", "live", "concept"] as Filter[]).map((f) => (
          <button key={f} type="button" className="ring-filter" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f === "all" ? labels.all : f === "live" ? labels.live : labels.concepts}
          </button>
        ))}
      </div>

      <div
        ref={viewport}
        className="ring-view"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            goTo(front - 1);
          }
          if (e.key === "ArrowRight") {
            e.preventDefault();
            goTo(front + 1);
          }
        }}
      >
        <div ref={ring} className="ring3d" style={{ "--cw": `${cardW}px`, "--r": `${radius}px` } as React.CSSProperties}>
          {list.map((it, i) => (
            <button
              key={it.slug}
              type="button"
              className={`ring-card${i === front ? " front" : ""}`}
              style={{ "--a": `${i * step}deg` } as React.CSSProperties}
              aria-label={`${it.title} — ${it.kind}`}
              aria-current={i === front ? "true" : undefined}
              onClick={() => {
                if (drag.current.was) {
                  drag.current.was = false;
                  return;
                }
                goTo(i);
              }}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && goTo(i)}
            >
              <span className="ring-bar" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="ring-shot">{it.image}</span>
              <span className={`ring-badge${it.live ? " live" : ""}`}>{it.badge}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-6 flex max-w-3xl items-center justify-center gap-4 px-4">
        <button type="button" className="ring-arrow" aria-label={labels.prev} onClick={() => goTo(front - 1)}>
          ←
        </button>
        <div className="min-w-0 flex-1 text-center" aria-live="polite">
          {cur && (
            <>
              <p className="text-sm font-semibold text-link">{cur.kind}</p>
              <p className="mt-1 font-display text-xl font-semibold sm:text-2xl">{cur.title}</p>
            </>
          )}
        </div>
        <button type="button" className="ring-arrow" aria-label={labels.next} onClick={() => goTo(front + 1)}>
          →
        </button>
      </div>

      {cur && (
        <div className="mx-auto mt-4 max-w-2xl px-4 text-center">
          <p className="leading-relaxed text-steel">{cur.tagline}</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            {cur.href && (
              <a href={cur.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                {cur.live ? labels.openLive : labels.openDemo} <ArrowRight className="arrow" />
              </a>
            )}
            <Link href={cur.similarHref} className="btn btn-ghost">
              {labels.similar}
            </Link>
          </div>
          <p className="mt-6 text-xs text-steel">{labels.hint}</p>
        </div>
      )}
    </div>
  );
}
