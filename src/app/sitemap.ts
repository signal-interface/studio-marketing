import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { GUIDES } from "@/content/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    ...GUIDES.map(({ href }) => ({
      url: `${SITE.url}${href}`, changeFrequency: "monthly" as const, priority: 0.7,
    })),
    { url: `${SITE.url}/privacy`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 },
    { url: `${SITE.url}/terms`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 },
  ];
}
