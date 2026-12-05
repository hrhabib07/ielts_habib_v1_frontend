/** Spaced return: 1 day → 3 days → 7 days. Retire after 3 correct in a row. */

const DAY_MS = 24 * 60 * 60 * 1000;

export const SPACING_DAYS: readonly [1, 3, 7] = [1, 3, 7];

export function nextDueAt(stage: 0 | 1 | 2 | 3, from = Date.now()): number {
  if (stage >= 3) return from + 7 * DAY_MS;
  const days = SPACING_DAYS[Math.min(stage, 2)] ?? 1;
  return from + days * DAY_MS;
}

export function advanceStage(stage: 0 | 1 | 2 | 3): 0 | 1 | 2 | 3 {
  if (stage >= 3) return 3;
  return (stage + 1) as 0 | 1 | 2 | 3;
}
