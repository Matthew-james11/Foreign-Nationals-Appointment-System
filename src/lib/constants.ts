import { publicEnv } from "@/lib/public-env";

export const locales = ["en", "zh-cn", "zh-tw", "ko", "ja"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, string> = {
  ko: "KR",
  en: "EN",
  ja: "JP",
  "zh-cn": "CN",
  "zh-tw": "HK",
};

export const siteUrl = publicEnv.NEXT_PUBLIC_SITE_URL;
export const depositAmount = 15;
export const reservationSlotCapacity = 24;
export const foreignGuestServiceFeeRate = 0.1;
export const restaurantAddress = "B1, 19, Wausan-ro 21-gil, Mapo-gu, Seoul";

export const googleMapUrl =
  "https://maps.google.com/?q=Oh!MeaL%20Hongdae%20Seoul";
export const naverMapUrl =
  "https://map.naver.com/p/search/%EC%98%A4%EB%A9%94%EC%95%8C%20%ED%99%8D%EB%8C%80";
