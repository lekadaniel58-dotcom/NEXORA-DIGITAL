import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { asLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { getPrivacy } from "@/content/legal";
import { ui } from "@/content/ui";
import { pages } from "@/content/pages";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy-policy">): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const d = getPrivacy(locale);
  return buildMetadata({ locale, path: "/privacy-policy", title: d.metaTitle, description: d.metaDescription });
}

export default async function Page({ params }: PageProps<"/[locale]/privacy-policy">) {
  const locale = asLocale((await params).locale);
  const t = ui[locale];
  return (
    <LegalPage
      doc={getPrivacy(locale)}
      locale={locale}
      updatedLabel={pages[locale].blog.updated}
      crumbs={[{ name: t.breadcrumbHome, path: "" }, { name: t.footer.privacy, path: "/privacy-policy" }]}
    />
  );
}
