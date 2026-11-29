"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type StackItem = {
  slug: string;
  title: string;
  kind: string;
  /** Live client site or concept page. */
  href: string;
  external: boolean;
  badge: string;
  live: boolean;
  image: React.ReactNode;
};

/**
 * A fan of browser windows in 3D: the site in front changes every few seconds,
 * the whole stack leans towards the pointer. It pauses on hover, on focus and
 * with its own button; with reduced motion it stands still.
 */
export function HeroStack({ items, label, pauseLabel, playLabel }: { items: StackItem[]; label: string; pauseLabel: string; playLabel: string }) {
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const n = items.length;

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
      return;
    }
  }, []);

  useEffect(() => {
    if (paused || hover) return;
    const id = setInterval(() => !document.hidden && setFront((f) => (f + 1) % n), 3400);
    return () => clearInterval(id);
  }, [paused, hover, n]);

  // Lean towards the pointer (mouse only).
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    stage.current.style.setProperty("--ry", `${(x * 14).toFixed(2)}deg`);
    stage.current.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
  };
  const onLeave = () => {
    setHover(false);
    stage.current?.style.setProperty("--ry", "0deg");
    stage.current?.style.setProperty("--rx", "0deg");
  };

  return (
    <div className="stack-wrap" onPointerEnter={() => setHover(true)} onPointerLeave={onLeave} onPointerMove={onMove} onFocus={() => setHover(true)} onBlur={() => setHover(false)}>
      <div ref={stage} className="stack" role="group" aria-label={label}>
        {items.map((item, i) => {
          // 0 = in front, 1, 2, … further back
          const depth = (i - front + n) % n;
          const content = (
            <>
              <span className="stack-bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span className="stack-url">{item.title}</span>
              </span>
              <span className="stack-shot">{item.image}</span>
              <span className="stack-meta">
                <span className={`stack-badge${item.live ? " live" : ""}`}>{item.badge}</span>
                <span className="stack-kind">{item.kind}</span>
              </span>
            </>
          );
          const common = {
            className: "stack-card",
            style: { "--d": depth } as React.CSSProperties,
            tabIndex: depth === 0 ? 0 : -1,
            "aria-hidden": depth === 0 ? undefined : true,
          };
          return item.external ? (
            <a key={item.slug} href={item.href} target="_blank" rel="noopener noreferrer" {...common} aria-label={`${item.title} — ${item.kind}`}>
              {content}
            </a>
          ) : (
            <Link key={item.slug} href={item.href} {...common} aria-label={`${item.title} — ${item.kind}`}>
              {content}
            </Link>
          );
        })}
      </div>
      <div className="stack-dots">
        {items.map((item, i) => (
          <button key={item.slug} type="button" className={i === front ? "on" : ""} aria-label={item.title} aria-current={i === front ? "true" : undefined} onClick={() => setFront(i)} />
        ))}
        <button type="button" className="stack-pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? playLabel : pauseLabel}>
          {paused ? "▶" : "❚❚"}
        </button>
      </div>
    </div>
  );
}
