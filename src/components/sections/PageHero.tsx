import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { Locale } from "@/lib/i18n";

export function PageHero({
  eyebrow,
  title,
  lead,
  locale,
  crumbs,
  children,
  visual,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  locale: Locale;
  crumbs: { name: string; path: string }[];
  children?: ReactNode;
  visual?: ReactNode;
}) {
  return (
    <section className="noise relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-40">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[920px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(56,107,255,0.28),transparent)] blur-2xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(135,87,255,0.22),transparent)] blur-2xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
        <div>
          <Breadcrumbs items={crumbs} locale={locale} />
          <p className="eyebrow fade-up mt-8">{eyebrow}</p>
          <h1 className="rise mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {lead && <p className="fade-up fade-up-2 mt-6 max-w-2xl text-lg leading-relaxed text-steel">{lead}</p>}
          {children && <div className="fade-up fade-up-3 mt-9">{children}</div>}
        </div>
        {visual && <div className="fade-up fade-up-2 relative hidden lg:block">{visual}</div>}
      </div>
    </section>
  );
}
