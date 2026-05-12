import type { Metadata } from "next";

import { locales, siteUrl, type Locale } from "@/lib/constants";
import type { LocaleSiteContent } from "@/lib/types";

export function buildMetadata(
  locale: Locale,
  content: LocaleSiteContent,
  key: keyof LocaleSiteContent["seo"],
  path: string
): Metadata {
  const entry = content.seo[key] ?? content.seo.home ?? {
    title: content.settings.metaTitle,
    description: content.settings.metaDescription,
    keywords: [],
  };
  const languageAlternates = Object.fromEntries(
    locales.map((entryLocale) => [entryLocale, `${siteUrl}/${entryLocale}${path}`])
  );

  return {
    title: entry.title,
    description: entry.description,
    keywords: entry.keywords,
    alternates: {
      canonical: `${siteUrl}/${locale}${path}`,
      languages: languageAlternates,
    },
    openGraph: {
      title: entry.title,
      description: entry.description,
      url: `${siteUrl}/${locale}${path}`,
      siteName: content.settings.siteName,
      locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.description,
    },
  };
}
