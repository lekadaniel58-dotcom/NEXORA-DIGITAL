import Link from "next/link";
import { WhatsApp } from "@/components/ui/Icons";
import { pricing, type ProjectType } from "@/config/pricing";
import { tools } from "@/content/tools";
import { whatsappLink } from "@/lib/site";
import type { Locale } from "@/lib/i18n";
import type { HomeProposalDict } from "@/content/home-proposal";

const SHOWN: ProjectType[] = ["landing", "corporate", "ecommerce", "automation", "ai"];

/** Starting ranges, read from the same table as the quote calculator. */
export function PriceList({ locale, copy }: { locale: Locale; copy: HomeProposalDict["prices"] }) {
  const c = tools[locale].calculator;
  const n = (v: number) => v.toLocaleString(locale === "it" ? "it-IT" : "en-GB", { useGrouping: "always" } as Intl.NumberFormatOptions);
  const range = ([a, b]: readonly [number, number]) => (locale === "it" ? `${n(a)} – ${n(b)} €` : `€${n(a)} – ${n(b)}`);
  return (
    <section id="prices" className="scroll-mt-20 py-16 sm:py-28" aria-labelledby="prices-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-[1fr_26rem] lg:items-end">
          <h2 id="prices-title" className="max-w-2xl font-display text-[2.1rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">{copy.title}</h2>
          <p className="leading-relaxed text-steel">{copy.text}</p>
        </div>
        <ul className="mt-8 border-b border-white/20 sm:mt-12">
          {SHOWN.map((type) => {
            const { price, weeks } = pricing.types[type];
            return (
              <li key={type} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-t border-white/20 py-4 sm:py-6 lg:grid-cols-[17rem_1fr_24rem_7rem] lg:py-8">
                <h3 className="font-display text-xl font-bold lg:text-2xl">{c.types[type][0]}</h3>
                <p className="text-steel max-lg:hidden">{c.types[type][1]}</p>
                <p className="font-display text-2xl font-extrabold tracking-tight max-lg:order-last max-lg:col-span-2 lg:text-[2.4rem] lg:leading-none">{range(price)}</p>
                <p className="text-right text-sm text-steel lg:text-base">{weeks.join("–")} {c.weeks}</p>
              </li>
            );
          })}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/${locale}/quote-calculator`} className="btn btn-primary">{copy.calculator}</Link>
          <a href={whatsappLink(locale)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><WhatsApp /> {copy.ask}</a>
        </div>
      </div>
    </section>
  );
}
