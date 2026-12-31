import Link from "next/link";
import { ArrowRight, Check, WhatsApp } from "@/components/ui/Icons";
import { pricing, type ProjectType } from "@/config/pricing";
import { tools } from "@/content/tools";
import { ui } from "@/content/ui";
import { whatsappLink } from "@/lib/site";
import type { Locale } from "@/lib/i18n";
import type { HomeProposalDict } from "@/content/home-proposal";

/** What each main service covers in the quote calculator's price table; same order as `copy.items`. */
const MAIN: { href: string; types: ProjectType[] }[] = [
  { href: "/web-development", types: ["landing", "corporate"] },
  { href: "/web-development", types: ["ecommerce"] },
  { href: "/business-automation", types: ["automation", "ai"] },
];

/** The three main services with starting prices, read from the same table as the quote calculator. */
export function PriceList({ locale, copy }: { locale: Locale; copy: HomeProposalDict["prices"] }) {
  const c = tools[locale].calculator;
  const t = ui[locale].cta;
  return (
    <section id="prices" className="scroll-mt-20 py-16 sm:py-28" aria-labelledby="prices-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-[1fr_26rem] lg:items-end">
          <h2 id="prices-title" className="max-w-2xl font-display text-[2.1rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">{copy.title}</h2>
          <p className="leading-relaxed text-steel">{copy.text}</p>
        </div>
        <ul className="mt-8 border-b-2 border-white sm:mt-14">
          {MAIN.map(({ href, types }, i) => {
            const item = copy.items[i];
            const rows = types.map((k) => pricing.types[k]);
            const price = Math.min(...rows.map((r) => r.price[0])).toLocaleString(locale === "it" ? "it-IT" : "en-GB", { useGrouping: "always" } as Intl.NumberFormatOptions);
            const weeks = [Math.min(...rows.map((r) => r.weeks[0])), Math.max(...rows.map((r) => r.weeks[1]))].join("–");
            return (
              <li key={item.title} className="grid gap-x-10 gap-y-5 border-t-2 border-white py-8 sm:py-10 md:grid-cols-[1fr_auto] lg:grid-cols-[minmax(0,1fr)_17rem_17rem]">
                <div>
                  <h3 className="font-display text-[2rem] font-extrabold leading-none tracking-tight sm:text-5xl">{item.title}</h3>
                  <p className="mt-4 max-w-md leading-relaxed text-steel lg:text-lg">{item.text}</p>
                  <Link href={`/${locale}${href}`} className="group mt-2 inline-flex items-center gap-2 py-3 font-semibold underline decoration-2 underline-offset-8">
                    {t.learnMore}<span className="sr-only">: {item.title}</span> <ArrowRight className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
                <ul className="space-y-2.5 max-lg:md:col-start-1">
                  {item.includes.map((x) => <li key={x} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0" />{x}</li>)}
                </ul>
                <div className="lg:text-right max-lg:md:col-start-2 max-lg:md:row-start-1 max-lg:md:text-right">
                  <p className="whitespace-nowrap font-display text-[2rem] font-extrabold leading-none tracking-tight sm:text-5xl"><span className="mr-2 text-lg sm:text-xl">{copy.from}</span>{locale === "it" ? `${price} €` : `€${price}`}</p>
                  <p className="mt-3 text-steel">{weeks} {c.weeks}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 max-w-3xl leading-relaxed text-steel"><strong className="text-white">{t.onRequest}.</strong> {copy.onRequest}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/${locale}/quote-calculator`} className="btn btn-primary">{copy.calculator}</Link>
          <a href={whatsappLink(locale)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><WhatsApp /> {copy.ask}</a>
        </div>
      </div>
    </section>
  );
}
