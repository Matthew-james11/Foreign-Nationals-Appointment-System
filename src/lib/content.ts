import { cache } from "react";
import { unstable_cache } from "next/cache";
import { groq } from "next-sanity";

import type { Locale } from "@/lib/constants";
import { defaultLocale } from "@/lib/constants";
import { siteContent } from "@/data/site-content";
import { sanityFetch } from "@/lib/sanity/client";
import type { LocaleSiteContent } from "@/lib/types";

const siteQuery = groq`*[_type == "siteSettings" && locale == $locale][0]{
  settings,
  hero,
  highlights,
  menuIntro,
  occasionIntro,
  nearbyIntro,
  directionsIntro,
  reviews,
  menuCategories[]->{
    ...,
    items[]->
  },
  occasions[]->,
  nearbySpots[]->,
  routeGuides[]->,
  story{
    intro,
    sections,
    faqs[]->
  },
  seo
}`;

const getCachedSiteContent = unstable_cache(async (locale: Locale): Promise<LocaleSiteContent> => {
  const sanityData = await sanityFetch<LocaleSiteContent>({
    query: siteQuery,
    params: { locale },
  });

  return sanityData ?? siteContent[locale] ?? siteContent[defaultLocale];
}, ["site-content"], { revalidate: 3600 });

export const getSiteContent = cache(getCachedSiteContent);
