import type { MetadataRoute } from "next";

/**
 * Dynamic sitemap for SEO.
 * Base URL: NEXT_PUBLIC_SITE_URL, or Vercel deployment URL, or fallback.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ||
    "https://trainers-locker.vercel.app";

  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1,
    },
  ];
}
