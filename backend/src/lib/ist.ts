/** Store time. Servers run in UTC, so every date staff type or read must be converted explicitly. */
export const IST = "Asia/Kolkata";

const OFFSET_MS = 330 * 60_000; // +05:30 all year; India has no daylight saving.

/** Reads a datetime-local value ("2026-12-30T10:00") as store time. */
export function parseIstInput(value: string): Date {
  return new Date(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(value) ? `${value}+05:30` : value);
}

/** Formats a date for a datetime-local input, in store time. */
export function toIstInput(d: Date | null | undefined): string {
  return d ? new Date(d.getTime() + OFFSET_MS).toISOString().slice(0, 16) : "";
}

/** Midnight in India for the day containing `now`. */
export function startOfIstDay(now: Date): Date {
  const local = now.getTime() + OFFSET_MS;
  return new Date(local - (local % 86_400_000) - OFFSET_MS);
}

/** Calendar year and month (1-12) in India. */
export function istYearMonth(d: Date): { year: number; month: number } {
  const local = new Date(d.getTime() + OFFSET_MS);
  return { year: local.getUTCFullYear(), month: local.getUTCMonth() + 1 };
}
