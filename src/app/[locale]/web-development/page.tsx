import type { Metadata } from "next";
import { ServicePage, serviceMetadata } from "@/components/sections/ServicePage";
import { asLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[locale]/web-development">): Promise<Metadata> {
  return serviceMetadata(asLocale((await params).locale), "web-development");
}

export default async function Page({ params }: PageProps<"/[locale]/web-development">) {
  return <ServicePage locale={asLocale((await params).locale)} slug="web-development" />;
}
