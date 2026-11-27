import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import type { Locale } from "@/lib/i18n";

export function Breadcrumbs({ items, locale, label = "Breadcrumb" }: { items: { name: string; path: string }[]; locale: Locale; label?: string }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema(items, locale)} />
      <nav aria-label={label} className="text-sm text-steel">
        <ol className="flex flex-wrap items-center gap-2">
          {items.map((item, i) => {
            const last = i === items.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className="text-white/90">{item.name}</span>
                ) : (
                  <>
                    <Link href={`/${locale}${item.path}`} className="-my-3 inline-block py-3 transition-colors hover:text-white">{item.name}</Link>
                    <span aria-hidden="true" className="text-white/25">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
