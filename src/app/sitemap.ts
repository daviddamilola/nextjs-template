import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { clientEnv } from "@/lib/env.client";

/**
 * `use cache` lets this prerender despite the `new Date()` below. Without it,
 * Cache Components would regenerate the sitemap on every request.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("days");

  const base = clientEnv.NEXT_PUBLIC_SITE_URL;

  return [
    {
      url: new URL("/", base).toString(),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
