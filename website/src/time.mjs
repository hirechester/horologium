export const cities = Object.freeze([
  {
    name: "London office",
    zone: "Europe/London",
    flag: "🇬🇧",
    place: "London, United Kingdom",
  },
  { name: "Tokyo", zone: "Asia/Tokyo", flag: "🇯🇵", place: "Tokyo, Japan" },
  {
    name: "San Francisco",
    zone: "America/Los_Angeles",
    flag: "🇺🇸",
    place: "California, United States",
  },
]);

export function previewInstant(base, steps) {
  return new Date(new Date(base).getTime() + steps * 30 * 60_000);
}

export function cityTime(instant, timeZone, locale = "en-US") {
  const date = new Date(instant);
  return {
    time: new Intl.DateTimeFormat(locale, {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).format(date),
    date: new Intl.DateTimeFormat(locale, {
      timeZone,
      weekday: "short",
      month: "short",
      day: "numeric",
    }).format(date),
    zone: new Intl.DateTimeFormat(locale, { timeZone, timeZoneName: "short" })
      .formatToParts(date)
      .find((part) => part.type === "timeZoneName").value,
  };
}
