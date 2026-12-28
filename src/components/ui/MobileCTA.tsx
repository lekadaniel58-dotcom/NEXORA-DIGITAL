"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "@/components/ui/Icons";

/**
 * Phones only: once the opening marble run has scrolled away, keep the next step in the
 * thumb zone. It steps aside while reading down and returns on the way up, and hides when the final call to action (#final-cta) is on screen.
 * Leaves room on the right for the assistant launcher.
 */
export function MobileCTA({ href, label }: { href: string; label: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".run");
    const end = document.getElementById("final-cta");
    let pastHero = false;
    let atEnd = false;
    let up = false;
    let y = scrollY;
    const update = () => setShow(pastHero && !atEnd && up);
    const onScroll = () => {
      if (Math.abs(scrollY - y) < 12) return;
      up = scrollY < y;
      y = scrollY;
      update();
    };
    addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
        if (e.target === end) atEnd = e.isIntersecting;
      }
      update();
    });
    if (hero) io.observe(hero);
    if (end) io.observe(end);
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pr-[5.5rem] transition-all duration-300 md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
      aria-hidden={!show}
    >
      <Link href={href} tabIndex={show ? 0 : -1} className="btn btn-primary w-full">
        {label} <ArrowRight className="arrow" />
      </Link>
    </div>
  );
}
