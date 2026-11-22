import type { MetadataRoute } from "next";
import { staticRoutes } from "@/lib/routes";
import { locales, localeMeta, lp, defaultLocale } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/seo";
import { posts } from "@/content/blog";

function languages(path: string) {
  const out: Record<string, string> = {};
  for (const l of locales) out[localeMeta[l].hreflang] = absoluteUrl(lp(l, path));
  out["x-default"] = absoluteUrl(lp(defaultLocale, path));
  return out;
}

/** Multilingual XML sitemap with hreflang alternates for every URL. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];
  for (const route of staticRoutes) {
    for (const l of locales) {
      entries.push({
        url: absoluteUrl(lp(l, route.path)),
        lastModified: now,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: { languages: languages(route.path) },
      });
    }
  }
  for (const post of posts) {
    const path = `/blog/${post.slug}`;
    for (const l of locales) {
      entries.push({
        url: absoluteUrl(lp(l, path)),
        lastModified: new Date(post.updated),
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: { languages: languages(path) },
      });
    }
  }
  return entries;
}
