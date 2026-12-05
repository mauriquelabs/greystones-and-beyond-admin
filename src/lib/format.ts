const dublinDate = new Intl.DateTimeFormat("en-IE", {
  timeZone: "Europe/Dublin",
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
});

const dublinTime = new Intl.DateTimeFormat("en-IE", {
  timeZone: "Europe/Dublin",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

const dublinDateTimeLocal = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Dublin",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function formatDublinDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  return dublinDate.format(new Date(iso));
}

export function formatDublinTime(iso: string | null | undefined): string {
  if (!iso) return "—";
  return dublinTime.format(new Date(iso));
}

export function formatDublinDateTime(iso: string | null | undefined): string {
  if (!iso) return "—";
  return `${formatDublinDate(iso)} · ${formatDublinTime(iso)}`;
}

export function toDatetimeLocalValue(iso: string | null | undefined): string {
  if (!iso) return "";
  const parts = dublinDateTimeLocal.formatToParts(new Date(iso));
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "00";
  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
}

/** Convert a datetime-local wall time in Europe/Dublin to an aware ISO string. */
export function wallTimeToIso(
  value: string,
  timeZone = "Europe/Dublin",
): string {
  if (!value) {
    throw new Error("Datetime is required");
  }
  const [date, time] = value.split("T");
  if (!date || !time) {
    throw new Error("Datetime must be YYYY-MM-DDTHH:mm");
  }
  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);
  const desiredAsUtc = Date.UTC(year, month - 1, day, hour, minute, 0);

  let guess = desiredAsUtc;
  for (let i = 0; i < 3; i += 1) {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    }).formatToParts(new Date(guess));
    const get = (type: string) =>
      Number(parts.find((part) => part.type === type)?.value ?? "0");
    const asUtc = Date.UTC(
      get("year"),
      get("month") - 1,
      get("day"),
      get("hour"),
      get("minute"),
      get("second"),
    );
    guess += desiredAsUtc - asUtc;
  }

  return new Date(guess).toISOString();
}

export function formatEuro(cents: number, currency = "EUR"): string {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency,
  }).format(cents / 100);
}

export function titleCase(value: string): string {
  return value
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
