import Link from "next/link";
import { Picture } from "@/components/ui/Picture";
import type { Locale } from "@/lib/i18n";
import type { PortfolioItem } from "@/content/portfolio";

/** A published site, one per screen. On large screens the next one slides over it (globals.css, .case). */
export function CaseStudy({ item, locale, labels }: { item: PortfolioItem; locale: Locale; labels: { visit: string; read: string } }) {
  const [name] = item.title[locale].split(" — ");
  return (
    <article className="case panel-dark">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:items-center lg:gap-14 lg:px-8">
        <div>
          <p className="text-steel">{item.kind[locale]}</p>
          <h3 className="mt-2 font-display text-[2.6rem] font-extrabold leading-none tracking-tight sm:text-6xl">{name}</h3>
          <p className="mt-5 max-w-lg leading-relaxed text-white/85 lg:text-lg">{item.goal[locale]}</p>
          {item.facts && (
            <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4">
              {item.facts[locale].map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="text-sm text-steel">{label}</dt>
                  <dd className="font-display text-4xl font-extrabold tracking-tight lg:text-5xl">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={item.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              {labels.visit}<span className="sr-only">: {name}</span>
            </a>
            <Link href={`/${locale}/portfolio#${item.slug}`} className="btn btn-ghost">
              {labels.read}<span className="sr-only">: {name}</span>
            </Link>
          </div>
        </div>
        <a href={item.liveUrl} target="_blank" rel="noopener noreferrer" aria-hidden="true" tabIndex={-1} data-cursor={labels.visit} className="case-shots">
          <Picture src={item.images.desktop} alt="" sizes="(min-width: 1024px) 780px, 100vw" imgClassName="aspect-[16/10] h-auto w-full object-cover object-top" />
          <Picture src={item.images.mobile} alt="" sizes="200px" className="case-phone" imgClassName="aspect-[390/844] h-auto w-full object-cover object-top" />
        </a>
      </div>
    </article>
  );
}
