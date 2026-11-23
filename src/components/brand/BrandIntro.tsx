"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { brand, asset } from "@/config/brand";

const PLAYED_KEY = "lv_intro_played";

type Phase = "idle" | "playing" | "static";

/**
 * Hero brand moment: plays the official 8-second logo animation once per browser session,
 * then cross-fades to the official static logo. No controls, no loop, muted (required for autoplay).
 * - prefers-reduced-motion / Save-Data / autoplay blocked / already played → static logo only.
 * - Starts after the page has loaded, so it never competes with the hero text (LCP).
 * Children = the server-rendered static logo (<BrandLogo/>), also the no-JS fallback.
 */
export function BrandIntro({ children, posterAlt }: { children: React.ReactNode; posterAlt: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const poster = asset(brand.intro.poster);
  // First visible frame of the hero: fetch it with high priority (LCP on small screens).
  preload(`${poster}-sm.avif`, { as: "image", type: "image/avif", imageSrcSet: `${poster}-sm.avif 800w, ${poster}.avif 1600w`, imageSizes: "(min-width: 1024px) 54vw, 100vw", fetchPriority: "high" });
  const [phase, setPhase] = useState<Phase>("idle");
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    let played = false;
    try {
      played = sessionStorage.getItem(PLAYED_KEY) === "1";
    } catch {
      /* storage blocked */
    }
    if (reduce || saveData || played) {
      setPhase("static");
      return;
    }
    let cancelled = false;
    const start = () => {
      const v = videoRef.current;
      if (cancelled || !v) return;
      const big = window.innerWidth * (window.devicePixelRatio || 1) > 1600;
      const set = brand.intro.sources[big ? "1080" : "720"];
      const webm = v.canPlayType('video/webm; codecs="vp9"');
      v.src = asset(webm ? set.webm : set.mp4);
      v.muted = true;
      v.play()
        .then(() => {
          try {
            sessionStorage.setItem(PLAYED_KEY, "1");
          } catch {
            /* ignore */
          }
          setPhase("playing");
        })
        .catch(() => setPhase("static")); // autoplay refused (e.g. low-power mode)
    };
    const schedule = () => setTimeout(start, 250);
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
    };
  }, []);

  // Cross-fade to the static logo for the last moments of the clip.
  const onTime = () => {
    const v = videoRef.current;
    if (v && v.duration && v.currentTime >= v.duration - 0.6 && !ended) setEnded(true);
  };

  const showStatic = phase === "static" || ended;

  return (
    <div className="relative aspect-[16/9] w-full">
      {/* poster: first frame of the animation, shown until playback starts */}
      {phase !== "static" && (
        // eslint-disable-next-line @next/next/no-img-element
        <picture aria-hidden="true">
          <source type="image/avif" srcSet={`${poster}-sm.avif 800w, ${poster}.avif 1600w`} sizes="(min-width: 1024px) 54vw, 100vw" />
          <img
            src={`${poster}-sm.webp`}
            srcSet={`${poster}-sm.webp 800w, ${poster}.webp 1600w`}
            sizes="(min-width: 1024px) 54vw, 100vw"
            alt=""
            fetchPriority="high"
            width={1600}
            height={900}
            decoding="async"
            className={`soft-edges absolute inset-0 h-full w-full object-cover mix-blend-lighten [--fx:16%] [--fy:9%] transition-opacity duration-500 ${phase === "playing" ? "opacity-0" : "opacity-100"}`}
          />
        </picture>
      )}
      {phase !== "static" && (
        <video
          ref={videoRef}
          muted
          playsInline
          preload="none"
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
          tabIndex={-1}
          onTimeUpdate={onTime}
          onEnded={() => setEnded(true)}
          className={`soft-edges absolute inset-0 h-full w-full object-cover mix-blend-lighten [--fx:16%] [--fy:9%] transition-opacity duration-[900ms] ${
            phase === "playing" && !ended ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
      <div
        role="img"
        aria-label={posterAlt}
        className={`absolute inset-0 transition-opacity duration-[900ms] ${showStatic ? "opacity-100" : "opacity-0"}`}
        style={{ opacity: showStatic ? 1 : 0 }}
      >
        {children}
      </div>
    </div>
  );
}
