"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { ArrowRight, Chevron, Close, Menu, WhatsApp } from "@/components/ui/Icons";
import { LanguageSwitcher } from "./LanguageSwitcher";
import type { Locale } from "@/lib/i18n";
import type { UIDict } from "@/content/ui";
import { serviceSlugs } from "@/lib/routes";

export function Header({ locale, t, whatsappHref }: { locale: Locale; t: UIDict; whatsappHref: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [away, setAway] = useState(false);
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const pathname = usePathname();
  const svcRef = useRef<HTMLDivElement>(null);

  const serviceLabels: Record<string, string> = {
    "web-development": t.nav.webDevelopment,
    "business-automation": t.nav.businessAutomation,
    "artificial-intelligence": t.nav.artificialIntelligence,
    "digital-growth-seo": t.nav.digitalGrowth,
  };
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      // The bar keeps the colour of the page's opening until the opening has gone past it.
      const hero = document.querySelector<HTMLElement>(".hero");
      const y = window.scrollY;
      setScrolled(y > (hero ? hero.offsetHeight - 72 : 12));
      // Reading down it gets out of the way of the full-screen colours; any move up brings it back.
      if (Math.abs(y - last) > 6) {
        setAway(y > last && y > 160);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
    setSvcOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setSvcOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!svcOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (svcRef.current && !svcRef.current.contains(e.target as Node)) setSvcOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, [svcOpen]);

  const links = [
    { href: `/${locale}/architecture-3d`, label: t.nav.architects },
    { href: `/${locale}/portfolio`, label: t.nav.portfolio },
    { href: `/${locale}#prices`, label: t.nav.prices },
    { href: `/${locale}/about`, label: t.nav.about },
  ];
  const more = [
    { href: `/${locale}/blog`, label: t.nav.blog },
    { href: `/${locale}/contact`, label: t.nav.contact },
  ];
  const isActive = (href: string) => pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "glass-strong border-x-0 border-t-0" : "border-b border-transparent"
      } ${away && !open ? "-translate-y-full focus-within:translate-y-0" : ""}`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <Link href={`/${locale}`} className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label={t.nav.mainNav} className="hidden items-center gap-1 lg:flex">
          <div
            ref={svcRef}
            className="relative"
            onMouseEnter={() => setSvcOpen(true)}
            onMouseLeave={() => setSvcOpen(false)}
          >
            <button
              type="button"
              aria-expanded={svcOpen}
              aria-controls="services-menu"
              onClick={() => setSvcOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm text-white/80 transition-colors hover:text-white"
            >
              {t.nav.companies}
              <Chevron className={`transition-transform duration-300 ${svcOpen ? "rotate-180" : ""}`} />
            </button>
            <div
              id="services-menu"
              className={`absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3 transition-all duration-300 ${
                svcOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
              }`}
            >
              <ul className="glass-strong grid grid-cols-2 gap-1 rounded-2xl p-2 ">
                {serviceSlugs.map((slug) => (
                  <li key={slug}>
                    <Link
                      href={`/${locale}/${slug}`}
                      className="group block rounded-xl p-4 transition-colors hover:bg-white/[0.06]"
                    >
                      <span className="flex items-center justify-between text-sm font-semibold text-white">
                        {serviceLabels[slug]}
                        <ArrowRight className="h-4 w-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-steel">
                        {slug === "digital-growth-seo" && `${t.cta.onRequest}. `}{t.serviceBlurbs[slug as keyof typeof t.serviceBlurbs]}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm transition-colors hover:text-white ${
                isActive(l.href) ? "text-white" : "text-white/80"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LanguageSwitcher locale={locale} label={t.nav.language} />
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.cta.whatsapp}
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-whatsapp/40 sm:flex bg-whatsapp/10 text-whatsapp transition-colors hover:bg-whatsapp hover:text-ink xl:w-auto xl:gap-2 xl:px-4"
          >
            <WhatsApp className="h-[18px] w-[18px]" />
            <span className="hidden text-sm font-semibold xl:inline">{t.cta.whatsappShort}</span>
          </a>
          <Link href={`/${locale}/contact`} className="btn btn-primary hidden !min-h-0 !px-5 !py-2.5 !text-sm md:inline-flex">
            {t.cta.talk}
          </Link>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-ink/[0.97] px-4 pb-10 pt-4 backdrop-blur-xl transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label={t.nav.mainNav} className="mx-auto max-w-lg">
          <p className="eyebrow mb-3 mt-2">{t.nav.companies}</p>
          <ul className="grid gap-2">
            {serviceSlugs.map((slug) => (
              <li key={slug}>
                <Link href={`/${locale}/${slug}`} className="glass block rounded-2xl px-4 py-3.5">
                  <span className="block font-semibold">{serviceLabels[slug]}</span>
                  <span className="mt-0.5 block text-sm text-steel">{slug === "digital-growth-seo" && `${t.cta.onRequest}. `}{t.serviceBlurbs[slug as keyof typeof t.serviceBlurbs]}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 grid gap-1">
            {[...links, ...more].map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-white/[0.07] py-4 font-display text-2xl">
                  {l.label}
                  <ArrowRight className="text-steel" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <Link href={`/${locale}/contact`} className="btn btn-primary w-full">
              {t.cta.start} <ArrowRight className="arrow" />
            </Link>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa w-full">
              <WhatsApp /> {t.cta.whatsapp}
            </a>
            <div className="mt-4 flex justify-center">
              <LanguageSwitcher locale={locale} label={t.nav.language} />
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
