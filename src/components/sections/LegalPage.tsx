import { PageHero } from "./PageHero";
import type { LegalDoc } from "@/content/legal";
import type { Locale } from "@/lib/i18n";

export function LegalPage({ doc, locale, crumbs, updatedLabel }: { doc: LegalDoc; locale: Locale; crumbs: { name: string; path: string }[]; updatedLabel: string }) {
  return (
    <>
      <PageHero eyebrow={`${updatedLabel}: ${doc.updated}`} title={doc.title} lead={doc.intro} locale={locale} crumbs={crumbs} />
      <section className="pb-24 pt-6 sm:pt-12">
        <div className="prose-nx mx-auto max-w-3xl px-4 sm:px-6">
          {doc.sections.map((s) => (
            <div key={s.h}>
              <h2>{s.h}</h2>
              {s.ul && <ul>{s.ul.map((x) => <li key={x}>{x}</li>)}</ul>}
              {s.p?.map((x) => <p key={x}>{x}</p>)}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
