/** DCE school operates on Irish local calendar days (Europe/Dublin), not browser or UTC. */
export const SCHOOL_TIME_ZONE = "Europe/Dublin";

/** yyyy-MM-dd in Europe/Dublin — use for all attendance and session API query params. */
export function toSchoolDateString(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: SCHOOL_TIME_ZONE }).format(date);
}

/** @deprecated Prefer toSchoolDateString; kept for existing imports. */
export const toLocalDateString = toSchoolDateString;

export function schoolTodayString(): string {
  return toSchoolDateString(new Date());
}

/** Parse yyyy-MM-dd as a stable instant (UTC noon) when deriving Dublin day strings. */
export function parseSchoolDateString(ymd: string): Date {
  const [year, month, day] = ymd.split("-").map((n) => Number(n));
  return new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
}

/** "Today" for the school week/month UI, independent of staff browser timezone. */
export function schoolToday(): Date {
  return parseSchoolDateString(schoolTodayString());
}