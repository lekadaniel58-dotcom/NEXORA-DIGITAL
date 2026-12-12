import Link from "next/link";
import { BrandLogo } from "@/components/ui/Logo";
import { WhatsApp, Mail, ArrowRight } from "@/components/ui/Icons";
import { site, whatsappLink } from "@/lib/site";
import { socialLinks } from "@/config/brand";
import type { Locale } from "@/lib/i18n";
import type { UIDict } from "@/content/ui";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";

export function Footer({ locale, t }: { locale: Locale; t: UIDict }) {
  const year = new Date().getFullYear();
  const services = [
    { href: "/web-development", label: t.nav.webDevelopment },
    { href: "/business-automation", label: t.nav.businessAutomation },
    { href: "/artificial-intelligence", label: t.nav.artificialIntelligence },
    { href: "/digital-growth-seo", label: t.nav.digitalGrowth },
    { href: "/architecture-3d", label: t.nav.architecture3d },
  ];
  const company = [
    { href: "/portfolio", label: t.nav.portfolio },
    { href: "/about", label: t.nav.about },
    { href: "/blog", label: t.nav.blog },
    { href: "/contact", label: t.nav.contact },
    { href: "/quote-calculator", label: t.cta.calculator },
    { href: "/seo-audit", label: t.cta.seoAudit },
    { href: "/project-questionnaire", label: t.cta.questionnaire },
  ];
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-ink-2/60">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[900px] -translate-x-1/2 rounded-full bg-electric/[0.05] blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href={`/${locale}`} className="block w-fit" aria-label={`${site.name} — Home`}>
              <BrandLogo />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-steel">{t.footer.description}</p>
            <p className="mt-4 text-sm font-medium text-gradient-static">{t.footer.tagline}</p>
            {socialLinks().length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Social">
                {socialLinks().map(([name, url]) => (
                  <li key={name}>
                    <a href={url} target="_blank" rel="noopener noreferrer me" className="rounded-full border border-white/15 px-3 py-1.5 text-xs capitalize text-steel transition-colors hover:border-white/40 hover:text-white">
                      {name === "x" ? "X" : name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={whatsappLink(locale)} target="_blank" rel="noopener noreferrer" className="btn btn-wa !min-h-0 !px-4 !py-2.5 !text-sm">
                <WhatsApp className="h-4 w-4" /> {site.whatsappDisplay}
              </a>
              {site.publicEmail && (
                <a href={`mailto:${site.publicEmail}`} className="btn btn-ghost !min-h-0 !px-4 !py-2.5 !text-sm">
                  <Mail className="h-4 w-4" /> {site.publicEmail}
                </a>
              )}
            </div>
          </div>
          <FooterCol title={t.footer.services} items={services} locale={locale} />
          <FooterCol title={t.footer.company} items={company} locale={locale} />
          <div>
            <h2 className="text-sm font-semibold text-white/90">{t.footer.legal}</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li><Link className="-my-2.5 inline-block py-2.5 text-steel transition-colors hover:text-white" href={`/${locale}/privacy-policy`}>{t.footer.privacy}</Link></li>
              <li><Link className="-my-2.5 inline-block py-2.5 text-steel transition-colors hover:text-white" href={`/${locale}/cookie-policy`}>{t.footer.cookies}</Link></li>
              <li><CookieSettingsButton label={t.footer.cookieSettings} /></li>
            </ul>
            <Link href={`/${locale}/contact`} className="group mt-5 inline-flex items-center gap-2 py-3 text-sm font-semibold text-white">
              {t.footer.contactUs} <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.07] pt-6 text-xs text-steel sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legal.entity || site.name}. {t.footer.rights} {t.footer.founded}
            {site.legal.vat ? ` · VAT ${site.legal.vat}` : ""}
          </p>
          {site.legal.address && <p>{site.legal.address}</p>}
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items, locale }: { title: string; items: { href: string; label: string }[]; locale: Locale }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-white/90">{title}</h2>
      <ul className="mt-4 space-y-3 text-sm">
        {items.map((i) => (
          <li key={i.href}>
            <Link className="-my-2.5 inline-block py-2.5 text-steel transition-colors hover:text-white" href={`/${locale}${i.href}`}>
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
