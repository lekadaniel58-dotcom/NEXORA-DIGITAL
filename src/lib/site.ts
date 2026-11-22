/**
 * Backwards-compatible facade over src/config/brand.ts (the single source of truth).
 * Prefer importing { brand } from "@/config/brand" in new code.
 */
import { brand, whatsappLink, asset, basePath } from "@/config/brand";

export { whatsappLink, asset, basePath };

export const site = {
  name: brand.name,
  shortName: brand.shortName,
  founder: brand.founder,
  url: brand.url,
  whatsappNumber: brand.whatsapp.number,
  whatsappDisplay: brand.whatsapp.display,
  whatsappMessage: brand.whatsapp.message,
  publicEmail: brand.email,
  legal: brand.legal,
  colors: brand.colors,
} as const;
