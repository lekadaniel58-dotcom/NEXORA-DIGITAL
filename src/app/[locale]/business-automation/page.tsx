import type { Metadata } from "next";
import { ServicePage, serviceMetadata } from "@/components/sections/ServicePage";
import { asLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[locale]/business-automation">): Promise<Metadata> {
  return serviceMetadata(asLocale((await params).locale), "business-automation");
}

export default async function Page({ params }: PageProps<"/[locale]/business-automation">) {
  return <ServicePage locale={asLocale((await params).locale)} slug="business-automation" />;
}
