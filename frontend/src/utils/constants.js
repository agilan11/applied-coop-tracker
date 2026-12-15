// Must match APPLICATION_STATUSES in backend/config/constants.js.
export const APPLICATION_STATUSES = [
  "Applied",
  "Interviewing",
  "Offer",
  "Rejected",
];

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

export function formatDate(value) {
  // Two kinds of value reach this function and they need opposite handling.
  // A date-only string like "2026-10-03" (dateApplied) is parsed as UTC
  // midnight, so it is formatted in UTC to stop the day sliding backwards.
  // A full timestamp like "2026-10-03T01:30:00.000Z" (createdAt) is a moment
  // in time, so it is formatted in the reader's own timezone: pinning it to
  // UTC would show the next day for anyone west of UTC.
  const dateOnly = typeof value === "string" && DATE_ONLY.test(value);
  return new Date(value).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: dateOnly ? "UTC" : undefined,
  });
}
