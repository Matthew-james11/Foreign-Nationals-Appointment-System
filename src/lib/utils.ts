export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatTimeRange(time: string) {
  const [hour, minute] = time.split(":");
  const hourNumber = Number(hour);
  if (Number.isNaN(hourNumber)) {
    return time;
  }
  const suffix = hourNumber >= 12 ? "PM" : "AM";
  const displayHour = hourNumber % 12 === 0 ? 12 : hourNumber % 12;
  return `${displayHour}:${minute} ${suffix}`;
}

export function formatReservationDate(date: string, locale: string) {
  const resolved = locale === "zh-cn" ? "zh-CN" : locale === "zh-tw" ? "zh-HK" : locale;
  return new Intl.DateTimeFormat(resolved, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}
