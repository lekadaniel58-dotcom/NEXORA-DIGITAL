import type { Metadata } from "next";
import { ServicePage, serviceMetadata } from "@/components/sections/ServicePage";
import { asLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[locale]/artificial-intelligence">): Promise<Metadata> {
  return serviceMetadata(asLocale((await params).locale), "artificial-intelligence");
}

export default async function Page({ params }: PageProps<"/[locale]/artificial-intelligence">) {
  return <ServicePage locale={asLocale((await params).locale)} slug="artificial-intelligence" />;
}
