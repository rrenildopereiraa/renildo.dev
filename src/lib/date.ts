/** A day such as 2026-12-25 as December 25, 2026. */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** A day such as 2026-12-25 as Dec 2026. */
export function formatMonth(iso: string): string {
  return new Date(iso).toLocaleDateString("en", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
