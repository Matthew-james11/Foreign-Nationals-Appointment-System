import { NextResponse } from "next/server";

import { defaultLocale, locales, type Locale } from "@/lib/constants";
import { getAvailability } from "@/lib/availability";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");
  const partySize = Number(searchParams.get("partySize") ?? "2");
  const localeParam = searchParams.get("locale") ?? defaultLocale;
  const locale = locales.includes(localeParam as Locale)
    ? (localeParam as Locale)
    : defaultLocale;

  if (!date) {
    return NextResponse.json({ error: "date is required" }, { status: 400 });
  }

  const availability = await getAvailability(date, partySize, locale);
  return NextResponse.json(availability);
}
