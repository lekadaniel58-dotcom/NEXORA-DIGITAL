import Link from "next/link";
import { ArrowRight, WhatsApp } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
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
    <section id="final-cta" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 px-6 py-20 text-center sm:px-12 sm:py-28">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,107,255,0.12),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(135,87,255,0.12),transparent_55%)]" />
        <div className="relative">
          <h2 className="mx-auto max-w-4xl font-display text-[2.4rem] font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-steel">{text}</p>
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
      </Reveal>
    </section>
  );
}
