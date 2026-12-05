/** Asia/Dhaka calendar helpers for habit streak / mission gates. */

export function dhakaDateKey(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** ISO-like week key: YYYY-Www using BD Thursday rule approximation via local BD date. */
export function dhakaWeekKey(now = new Date()): string {
  const day = dhakaDateKey(now);
  const [y, m, d] = day.split("-").map(Number);
  const utc = Date.UTC(y!, m! - 1, d!);
  const date = new Date(utc);
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

export function addDhakaDays(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const dt = new Date(Date.UTC(y!, m! - 1, d!));
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

export function daysBetweenKeys(a: string, b: string): number {
  const ta = Date.parse(`${a}T00:00:00+06:00`);
  const tb = Date.parse(`${b}T00:00:00+06:00`);
  return Math.round((tb - ta) / 86400000);
}
