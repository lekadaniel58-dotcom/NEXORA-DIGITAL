import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { asLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { getCookies } from "@/content/legal";
import { ui } from "@/content/ui";
import { pages } from "@/content/pages";

export async function generateMetadata({ params }: PageProps<"/[locale]/cookie-policy">): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const d = getCookies(locale);
  return buildMetadata({ locale, path: "/cookie-policy", title: d.metaTitle, description: d.metaDescription });
}

export default async function Page({ params }: PageProps<"/[locale]/cookie-policy">) {
  const locale = asLocale((await params).locale);
  const t = ui[locale];
  return (
    <LegalPage
      doc={getCookies(locale)}
      locale={locale}
      updatedLabel={pages[locale].blog.updated}
      crumbs={[{ name: t.breadcrumbHome, path: "" }, { name: t.footer.cookies, path: "/cookie-policy" }]}
    />
  );
}
