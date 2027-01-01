import Link from "next/link";
import { ArrowRight, WhatsApp } from "@/components/ui/Icons";
import { whatsappLink } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

export function CTASection({
  title,
  text,
  locale,
  primary,
  whatsapp,
  children,
}: {
  title: string;
  text: string;
  locale: Locale;
  primary: string;
  whatsapp: string;
  children?: React.ReactNode;
}) {
  return (
    <section id="final-cta" data-fx="marble" className="fx-marble panel-red flex min-h-[92svh] items-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1600px]">
        <h2 className="mx-auto font-display text-[min(2.9rem,11.5vw)] font-extrabold leading-[0.95] sm:text-[clamp(4rem,8.6vw,9rem)]">{title}</h2>
        <p className="mx-auto mt-7 max-w-xl text-lg lg:text-xl text-steel">{text}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href={`/${locale}/contact`} className="btn btn-primary w-full sm:w-auto">
            {primary} <ArrowRight className="arrow" />
          </Link>
          <a href={whatsappLink(locale)} target="_blank" rel="noopener noreferrer" className="btn btn-wa w-full sm:w-auto">
            <WhatsApp /> {whatsapp}
          </a>
        </div>
        {children}
      </div>
    </section>
  );
}
