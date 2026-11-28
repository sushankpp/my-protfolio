const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** Formats an ISO date string (e.g. "2026-11-02") as "Nov 2, 2026". */
export function formatDate(iso: string) {
  return dateFormat.format(new Date(iso));
}
