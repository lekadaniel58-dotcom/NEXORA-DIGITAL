import type { MetadataRoute } from "next";
import { brand, asset, basePath } from "@/config/brand";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: brand.name,
    short_name: brand.shortName,
    description: brand.payoff,
    start_url: `${basePath}/`,
    display: "standalone",
    background_color: "#07090F",
    theme_color: "#07090F",
    icons: [
      { src: asset(brand.logo.icon192), sizes: "192x192", type: "image/png" },
      { src: asset(brand.logo.icon512), sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
