import type { Locale } from "@/lib/constants";

export type LocalizedString = Record<Locale, string>;

export type LinkItem = {
  href: string;
  label: string;
};

export type HeroContent = {
  eyebrow: string;
  headline: string;
  body: string;
  primaryCta: LinkItem;
  secondaryCta: LinkItem;
  ambientLabel: string;
};

export type FeatureCard = {
  title: string;
  description: string;
};

export type MenuItem = {
  slug: string;
  name: string;
  description: string;
  image: string;
  category: string;
  basePriceUsd: number;
  signatureNote: string;
  ingredients: string[];
  allergenNote: string;
  bestFor: string[];
};

export type MenuCategory = {
  slug: string;
  title: string;
  description: string;
  items: MenuItem[];
};

export type OccasionBlock = {
  slug: string;
  title: string;
  description: string;
  highlights: string[];
};

export type NearbySpot = {
  slug: string;
  name: string;
  walkTime: string;
  description: string;
  pairingTip: string;
};

export type RouteStep = {
  title: string;
  detail: string;
};

export type RouteGuide = {
  exit: string;
  duration: string;
  summary: string;
  mapUrl: string;
  steps: RouteStep[];
};

export type ReviewSnippet = {
  platform: string;
  rating: string;
  quote: string;
  reviewer: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type StoryContent = {
  intro: string;
  sections: FeatureCard[];
  faqs: FaqItem[];
};

export type SiteSettings = {
  siteName: string;
  metaTitle: string;
  metaDescription: string;
  ogDescription: string;
  reservationPolicy: string;
};

export type PageSeo = {
  title: string;
  description: string;
  keywords: string[];
};

export type LocaleSiteContent = {
  settings: SiteSettings;
  hero: HeroContent;
  highlights: FeatureCard[];
  menuIntro: FeatureCard;
  occasionIntro: FeatureCard;
  nearbyIntro: FeatureCard;
  directionsIntro: FeatureCard;
  reviews: ReviewSnippet[];
  menuCategories: MenuCategory[];
  occasions: OccasionBlock[];
  nearbySpots: NearbySpot[];
  routeGuides: RouteGuide[];
  story: StoryContent;
  seo: Record<string, PageSeo>;
};

export type AvailabilitySlot = {
  time: string;
  remainingCapacity: number;
  note?: string;
};

export type AvailabilityResponse = {
  date: string;
  locale: Locale;
  partySize: number;
  specialNote?: string;
  slots: AvailabilitySlot[];
};

export type DepositQuote = {
  amount: number;
  currency: string;
  exchangeRateNote: string;
};

export type ReservationPayload = {
  locale: Locale;
  date: string;
  timeSlot: string;
  partySize: number;
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  occasionType: string;
  notes?: string;
};

export type ReservationRecord = ReservationPayload & {
  reservationId: string;
  paymentIntentId?: string | null;
  checkoutUrl?: string;
  depositAmount: number;
  depositCurrency: string;
  depositStatus: "pending" | "paid" | "failed" | "refunded";
  reservationStatus: "draft" | "pending" | "confirmed" | "cancelled";
  createdAt: string;
};
