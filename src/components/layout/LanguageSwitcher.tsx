"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeMeta, type Locale } from "@/lib/i18n";
import { Globe } from "@/components/ui/Icons";

export function LanguageSwitcher({ locale, label, compact = false }: { locale: Locale; label: string; compact?: boolean }) {
  const pathname = usePathname() || `/${locale}`;
  const rest = pathname.replace(/^\/(en|it)(?=\/|$)/, "");
  return (
    <nav aria-label={label} className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
      {!compact && <Globe className="ml-1.5 mr-0.5 text-steel" />}
      {locales.map((l) => {
        const active = l === locale;
        return (
          <Link
            key={l}
            href={`/${l}${rest}`}
            hrefLang={localeMeta[l].hreflang}
            lang={localeMeta[l].hreflang}
            aria-current={active ? "true" : undefined}
            title={localeMeta[l].native}
            onClick={() => {
              document.cookie = `NEXT_LOCALE=${l};path=/;max-age=31536000;samesite=lax`;
            }}
            className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wider transition-colors ${
              active ? "bg-white text-ink" : "text-steel hover:text-white"
            }`}
          >
            <span className="sr-only">{localeMeta[l].native} </span>
            <span aria-hidden="true">{l}</span>
          </Link>
        );
      })}
    </nav>
  );
}
