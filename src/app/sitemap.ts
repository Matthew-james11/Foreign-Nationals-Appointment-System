import type { MetadataRoute } from "next";

import { locales, siteUrl } from "@/lib/constants";

const routes = ["", "/menu", "/reservation", "/occasions", "/nearby", "/directions", "/story"];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${siteUrl}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? "weekly" : "monthly",
      priority: route === "" ? 1 : 0.7,
    }))
  );
}
