"use client";

import { useEffect, useRef } from "react";

/**
 * A sentence whose words rise from the depth one by one while the page scrolls.
 * The section is taller than the screen and the sentence stays pinned while it plays.
 * With reduced motion the sentence is simply there.
 */
export function Statement3D({ text, accentFrom }: { text: string; accentFrom: number }) {
  const section = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = section.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el?.classList.add("calm");
      return;
    }
    const spans = [...el.querySelectorAll<HTMLElement>(".st-word")];
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = Math.max(r.height - innerHeight, 1);
      const p = Math.min(1, Math.max(0, -r.top / total));
      spans.forEach((s, i) => {
        const local = Math.min(1, Math.max(0, (p * 1.5 - i * (1 / spans.length)) / 0.45));
        s.style.setProperty("--p", local.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={section} className="st">
      <p className="sr-only">{text}</p>
      <div className="st-sticky">
        <p className="st-text font-display" aria-hidden="true">
          {words.map((w, i) => (
            <span key={i}>
              <span className={`st-word${i >= accentFrom ? " st-accent" : ""}`}>{w}</span>{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
