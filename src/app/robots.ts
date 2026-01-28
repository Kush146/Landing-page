import type { MetadataRoute } from "next";

/**
 * robots.txt for SEO.
 * Allows all crawlers; points to sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ||
    "https://trainers-locker.vercel.app";

  return {
    rules: { userAgent: "*", allow: "/", disallow: [] },
    sitemap: `${base}/sitemap.xml`,
  };
}
