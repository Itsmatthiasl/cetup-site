import type { MetadataRoute } from "next";
import { partners } from "@/config/partners";
import { site } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: "2026-12-12", changeFrequency: "monthly", priority: 1 },
    {
      url: `${site.url}/partners`,
      lastModified: partners.asOf,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
