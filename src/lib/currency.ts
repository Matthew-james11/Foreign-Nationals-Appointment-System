import type { Locale } from "@/lib/constants";
import { foreignGuestServiceFeeRate } from "@/lib/constants";

const verifiedOn = "2026-05-07";

const currencyConfig = {
  en: {
    currency: "USD",
    rateFromUsd: 1,
    locale: "en-US",
    symbolLabel: "US Dollar",
    zeroDecimal: false,
  },
  ja: {
    currency: "JPY",
    rateFromUsd: 156.35,
    locale: "ja-JP",
    symbolLabel: "Japanese Yen",
    zeroDecimal: true,
  },
  ko: {
    currency: "KRW",
    rateFromUsd: 1449.98,
    locale: "ko-KR",
    symbolLabel: "Korean Won",
    zeroDecimal: true,
  },
  "zh-cn": {
    currency: "CNY",
    rateFromUsd: 6.8057,
    locale: "zh-CN",
    symbolLabel: "Chinese Yuan",
    zeroDecimal: false,
  },
  "zh-tw": {
    currency: "HKD",
    rateFromUsd: 7.8342,
    locale: "zh-HK",
    symbolLabel: "Hong Kong Dollar",
    zeroDecimal: false,
  },
} satisfies Record<
  Locale,
  {
    currency: string;
    rateFromUsd: number;
    locale: string;
    symbolLabel: string;
    zeroDecimal: boolean;
  }
>;

export function getCurrencyConfig(locale: Locale) {
  return currencyConfig[locale];
}

export function convertUsdToLocaleAmount(locale: Locale, usdAmount: number) {
  const config = currencyConfig[locale];
  const converted = usdAmount * config.rateFromUsd;
  return config.zeroDecimal ? Math.round(converted) : Number(converted.toFixed(2));
}

export function formatCurrencyForLocale(locale: Locale, usdAmount: number) {
  const config = currencyConfig[locale];
  const amount = convertUsdToLocaleAmount(locale, usdAmount);
  return formatCurrencyAmountForLocale(locale, amount, config.currency);
}

export function formatCurrencyAmountForLocale(locale: Locale, amount: number, currency: string) {
  const config = currencyConfig[locale];
  const zeroDecimal = currency === "JPY" || currency === "KRW";
  return new Intl.NumberFormat(config.locale, {
    style: "currency",
    currency,
    maximumFractionDigits: zeroDecimal ? 0 : 2,
  }).format(amount);
}

export function getMenuPriceWithServiceFee(basePriceUsd: number) {
  return Number((basePriceUsd * (1 + foreignGuestServiceFeeRate)).toFixed(2));
}

export function formatMenuPriceForLocale(locale: Locale, basePriceUsd: number) {
  return formatCurrencyForLocale(locale, getMenuPriceWithServiceFee(basePriceUsd));
}

export function getServiceFeeNote(locale: Locale) {
  const config = currencyConfig[locale];
  const percent = Math.round(foreignGuestServiceFeeRate * 100);
  return `${config.currency} menu prices include a ${percent}% foreign guest service fee.`;
}

export function toSmallestCurrencyUnit(locale: Locale, displayAmount: number) {
  const config = currencyConfig[locale];
  return config.zeroDecimal ? Math.round(displayAmount) : Math.round(displayAmount * 100);
}

export function getExchangeRateNote(locale: Locale) {
  const config = currencyConfig[locale];
  return `${config.currency} prices use exchange rates verified on ${verifiedOn}.`;
}
