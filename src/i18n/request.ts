import {getRequestConfig} from "next-intl/server";

import { defaultLocale, locales } from "@/lib/constants";

export default getRequestConfig(async ({locale, requestLocale}) => {
  const segmentLocale = await requestLocale;
  const candidate = locale ?? segmentLocale;
  const resolvedLocale =
    candidate && locales.includes(candidate as (typeof locales)[number])
      ? candidate
      : defaultLocale;

  return {
    locale: resolvedLocale,
    messages: (await import(`@/messages/${resolvedLocale}.json`)).default,
  };
});
