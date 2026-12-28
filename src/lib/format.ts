import { CURRENCY, LOCALE, TIME_ZONE } from "./config";

export function formatPrice(pence: number, currency: string = CURRENCY) {
  return new Intl.NumberFormat(LOCALE, {
    style: "currency",
    currency: currency.toUpperCase(),
    // £60, not £60.00. Prices with pence keep them.
    trailingZeroDisplay: "stripIfInteger",
  }).format(pence / 100);
}

// Fixed locale and time zone so server and client render the same string.
export function formatDropDate(iso: string) {
  return new Intl.DateTimeFormat(LOCALE, {
    day: "numeric",
    month: "short",
    timeZone: TIME_ZONE,
  }).format(new Date(iso));
}

export function formatDropDateTime(iso: string) {
  return new Intl.DateTimeFormat(LOCALE, {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "2-digit",
    timeZone: TIME_ZONE,
    timeZoneName: "short",
  }).format(new Date(iso));
}

export function formatOrderDate(iso: string) {
  return new Intl.DateTimeFormat(LOCALE, { dateStyle: "medium", timeZone: TIME_ZONE }).format(
    new Date(iso),
  );
}

export function getTimeParts(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

/** The dispatch line shown wherever a pre-order can be bought, including on the Stripe checkout page. */
export function formatDispatch(estimate: string | null) {
  return estimate
    ? `Pre-order: estimated dispatch ${estimate}.`
    : "Pre-order: we'll email you the dispatch date as soon as it's confirmed.";
}
