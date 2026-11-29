"use client";

import Link from "next/link";
import { AuroraCanvas } from "@/components/premium/AuroraCanvas";
import { usePathname } from "next/navigation";
import { ui } from "@/content/ui";
import { ArrowRight } from "@/components/ui/Icons";
import { asLocale } from "@/lib/i18n";

/** not-found.tsx receives no params, so the locale is read from the URL. */
export default function NotFound() {
  const pathname = usePathname() || "";
  const locale = asLocale(pathname.split("/")[1] || "en");
  const t = ui[locale].notFound;
  return (
    <section className="hero-premium relative isolate flex min-h-[80vh] items-center justify-center overflow-hidden px-4 pt-24 text-center">
      <AuroraCanvas tone="ai" />
      <div aria-hidden="true" className="hero-fade" />
      <div className="relative">
        <p className="font-display text-[7rem] font-semibold leading-none text-gradient sm:text-[10rem]">404</p>
        <h1 className="mt-4 font-display text-3xl font-semibold">{t.title}</h1>
        <p className="mx-auto mt-3 max-w-md text-steel">{t.text}</p>
        <Link href={`/${locale}`} className="btn btn-primary mt-8">
          {t.back} <ArrowRight className="arrow" />
        </Link>
      </div>
    </section>
  );
}
