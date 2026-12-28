import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/seo";
import { Plus } from "@/components/ui/Icons";
import { SectionHeading } from "./SectionHeading";

/** Accessible, zero-JS FAQ (native <details>) + FAQPage structured data. */
export function FAQ({ title, faqs, eyebrow = "FAQ" }: { title: string; faqs: { q: string; a: string }[]; eyebrow?: string }) {
  return (
    <section className="py-16 sm:py-28" aria-labelledby="faq-title">
      <JsonLd data={faqSchema(faqs)} />
      <div className="mx-auto grid max-w-7xl gap-8 lg:gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.4fr] lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} id="faq-title" />
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {faqs.map((f) => (
            <details key={f.q} className="group py-2">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-4 text-left text-lg font-medium transition-colors hover:text-link">
                <h3 className="text-[1.05rem] font-medium sm:text-lg">{f.q}</h3>
                <span className="faq-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 transition-transform duration-300">
                  <Plus />
                </span>
              </summary>
              <p className="pb-5 pr-12 leading-relaxed text-steel">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
