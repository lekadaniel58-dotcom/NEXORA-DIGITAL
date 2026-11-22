import type { Metadata } from "next";
import { ServicePage, serviceMetadata } from "@/components/sections/ServicePage";
import { asLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[locale]/digital-growth-seo">): Promise<Metadata> {
  return serviceMetadata(asLocale((await params).locale), "digital-growth-seo");
}

export default async function Page({ params }: PageProps<"/[locale]/digital-growth-seo">) {
  return <ServicePage locale={asLocale((await params).locale)} slug="digital-growth-seo" />;
}
