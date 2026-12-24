import type { MetadataRoute } from "next";
import { SERVICE_PAGES, servicePath } from "@/data/services";
import { SITE_URL } from "@/lib/seo";

/** CodeCult's own pages go to Google; the sample sites are fictional and marked noindex. */
export default function sitemap(): MetadataRoute.Sitemap {
  const services = new Date("2026-12-14");
  return [
    {
      url: SITE_URL,
      lastModified: services,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${SITE_URL}/opengraph-image.jpg`],
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: services,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}/services/opengraph-image.jpg`],
    },
    ...SERVICE_PAGES.map((s) => ({
      url: `${SITE_URL}${servicePath(s.slug)}`,
      lastModified: services,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      images: [`${SITE_URL}/og/${s.slug}.jpg`],
    })),
  ];
}
