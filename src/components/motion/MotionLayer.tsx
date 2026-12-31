"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Scroll-driven motion for the whole site, in one place:
 * - `.split` / `[data-fx=row]`: get `.in` when they enter the viewport (CSS does the animation)
 * - `[data-fx=roll]`: the marble rolls along the process line
 * - `[data-fx=tour]`: a published site scrolls inside its frame
 * - `[data-fx=marble]`: the marble grows until it is the red closing section
 * - `[data-fx=drop]`: the marble lands as the full stop of the footer wordmark
 * - `[data-fx=ink]`: quote words light up one by one while you read
 * - `[data-fx=expand]`: a panel grows from an inset card to full bleed as it scrolls in
 * - `.btn-primary`: magnetic pull towards the pointer (mouse only)
 * Everything is driven through CSS variables; with reduced motion nothing moves.
 */
export function MotionLayer() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveal = document.querySelectorAll<HTMLElement>(".split, [data-fx=row], [data-fx=drop]");
    if (calm || !root.classList.contains("fx")) {
      reveal.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    reveal.forEach((el) => io.observe(el));

    const fx = [...document.querySelectorAll<HTMLElement>("[data-fx=roll], [data-fx=tour], [data-fx=marble], [data-fx=ink], [data-fx=expand]")];
    const bar = document.getElementById("lv-progress");
    const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
    let raf = 0;

    const frame = () => {
      raf = 0;
      const vh = innerHeight;
      const max = root.scrollHeight - vh;
      bar?.style.setProperty("--p", max > 0 ? (scrollY / max).toFixed(4) : "0");
      for (const el of fx) {
        const r = el.getBoundingClientRect();
        let p: number;
        switch (el.dataset.fx) {
          case "ink": // words light up between 85% and 35% of the viewport
            p = clamp((vh * 0.85 - r.top) / (vh * 0.5 + r.height * 0.6));
            break;
          case "expand": // full bleed once its top is a fifth of the way down the screen
            p = clamp((vh - r.top) / (vh * 0.8));
            break;
          case "tour": // pinned (taller than the screen): its own travel; otherwise the whole passage through the screen
            p = r.height > vh * 1.5 ? clamp(-r.top / (r.height - vh)) : clamp((vh - r.top) / (vh + r.height));
            break;
          case "marble": // starts once the marble itself is on screen, fills it when the section arrives
            p = clamp((vh * 0.7 - r.top) / (vh * 0.6));
            break;
          default: // roll: a tall line follows the reading height, a flat one crosses while it climbs the screen
            p = r.height > r.width ? clamp((vh * 0.6 - r.top) / r.height) : clamp((vh * 0.85 - r.top) / (vh * 0.55));
        }
        el.style.setProperty("--p", p.toFixed(4));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    frame();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);

    // Magnetic primary buttons, only with a real mouse.
    const fine = matchMedia("(pointer: fine)").matches;
    const btns = fine ? [...document.querySelectorAll<HTMLElement>(".btn-primary")] : [];
    const move = (e: PointerEvent) => {
      const b = e.currentTarget as HTMLElement;
      const r = b.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.22;
      const y = (e.clientY - r.top - r.height / 2) * 0.32;
      b.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    };
    const leave = (e: PointerEvent) => ((e.currentTarget as HTMLElement).style.translate = "");
    btns.forEach((b) => {
      b.addEventListener("pointermove", move);
      b.addEventListener("pointerleave", leave);
    });

    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      btns.forEach((b) => {
        b.removeEventListener("pointermove", move);
        b.removeEventListener("pointerleave", leave);
      });
    };
  }, [pathname]);

  return (
    <div
      id="lv-progress"
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-electric [transform:scaleX(var(--p,0))]"
    />
  );
}

/** Runs before paint: enables the hidden start states only when motion will actually run. */
export const motionScript = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("fx")`;
