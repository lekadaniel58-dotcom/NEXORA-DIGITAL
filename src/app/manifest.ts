import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NEXORA DIGITAL",
    short_name: "NEXORA",
    description: "Digital Experiences. Intelligent Automation. Limitless Growth.",
    start_url: "/",
    display: "standalone",
    background_color: "#07090F",
    theme_color: "#07090F",
    icons: [{ src: "/logo.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
