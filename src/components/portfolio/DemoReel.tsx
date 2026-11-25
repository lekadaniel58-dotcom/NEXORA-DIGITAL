"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/config/brand";

/**
 * Silent looping recording of a demo. Nothing is downloaded until the card is near the
 * viewport; it plays only while visible and stays on the poster with reduced motion / Save-Data.
 */
export function DemoReel({ name, label }: { name: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || conn?.saveData) {
      setStill(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload !== "auto") v.preload = "auto";
          v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="aspect-[16/10] h-auto w-full object-cover object-top"
      poster={asset(`/videos/demos/${name}-poster.webp`)}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    >
      {!still && <source src={asset(`/videos/demos/${name}.webm`)} type="video/webm" />}
      {!still && <source src={asset(`/videos/demos/${name}.mp4`)} type="video/mp4" />}
    </video>
  );
}
