import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";
import { matchTrapId } from "@/src/features/habit/lib/banglaTraps";
import { addDhakaDays, daysBetweenKeys, dhakaDateKey, dhakaWeekKey } from "@/src/features/habit/lib/dhakaDate";
import { ERROR_TYPE_LABEL, inferErrorType } from "@/src/features/habit/lib/inferErrorType";
import { advanceStage, nextDueAt } from "@/src/features/habit/lib/spacing";
import type {
  HabitErrorType,
  HabitMistake,
  HabitSessionFix,
  HabitSkillChip,
  HabitStore,
  HabitStreak,
} from "@/src/features/habit/types";

const STORAGE_KEY = "gamlish.habit.v1";
const MAX_MISTAKES = 200;

const EMPTY_STREAK: HabitStreak = {
  current: 0,
  longest: 0,
  lastMissionDate: null,
  freezesLeft: 1,
  freezeWeekKey: null,
};

function emptyStore(): HabitStore {
  return {
    version: 1,
    mistakes: [],
    streak: { ...EMPTY_STREAK },
    trapBadges: [],
    sessionFixes: [],
    lastSyncedAt: null,
  };
}

function canUse(): boolean {
  return typeof window !== "undefined" && RELEASE_V2_UI_ENABLED;
}

function readRaw(): HabitStore {
  if (!canUse()) return emptyStore();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStore();
    const parsed = JSON.parse(raw) as HabitStore;
    if (parsed?.version !== 1 || !Array.isArray(parsed.mistakes)) return emptyStore();
    return {
      ...emptyStore(),
      ...parsed,
      streak: { ...EMPTY_STREAK, ...parsed.streak },
      trapBadges: parsed.trapBadges ?? [],
      sessionFixes: parsed.sessionFixes ?? [],
    };
  } catch {
    return emptyStore();
  }
}

function writeRaw(store: HabitStore): void {
  if (!canUse()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    /* quota */
  }
  notify();
}

type Listener = () => void;
const listeners = new Set<Listener>();

function notify(): void {
  listeners.forEach((fn) => fn());
}

export function subscribeHabitStore(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getHabitStore(): HabitStore {
  return readRaw();
}

function refillFreeze(streak: HabitStreak, now = new Date()): HabitStreak {
  const week = dhakaWeekKey(now);
  if (streak.freezeWeekKey === week) return streak;
  return { ...streak, freezesLeft: 1, freezeWeekKey: week };
}

export function recordHabitMistake(input: {
  level: number;
  topic: string;
  promptEn: string;
  promptBn?: string;
  wrongAnswer: string;
  correctAnswer: string;
  whyEn?: string;
  whyBn?: string;
  errorType?: HabitErrorType;
  itemKey?: string;
}): HabitMistake | null {
  if (!canUse()) return null;
  const store = readRaw();
  const errorType =
    input.errorType ??
    inferErrorType({
      topic: input.topic,
      promptEn: input.promptEn,
      wrongAnswer: input.wrongAnswer,
      correctAnswer: input.correctAnswer,
      level: input.level,
    });
  const trapId = matchTrapId(input.wrongAnswer) ?? matchTrapId(input.correctAnswer);
  const id =
    input.itemKey?.trim() ||
    `${input.level}:${input.topic}:${input.correctAnswer}`.toLowerCase().slice(0, 120);
  const now = Date.now();
  const existing = store.mistakes.find((m) => m.id === id && !m.retired);
  let mistake: HabitMistake;
  if (existing) {
    mistake = {
      ...existing,
      wrongAnswer: input.wrongAnswer,
      timesWrong: existing.timesWrong + 1,
      correctStreak: 0,
      stage: 0,
      dueAt: nextDueAt(0, now),
      retired: false,
      whyEn: input.whyEn || existing.whyEn,
      whyBn: input.whyBn || existing.whyBn,
      trapId: trapId ?? existing.trapId,
    };
    store.mistakes = store.mistakes.map((m) => (m.id === id ? mistake : m));
  } else {
    mistake = {
      id,
      level: input.level,
      topic: input.topic,
      errorType,
      promptEn: input.promptEn,
      promptBn: input.promptBn ?? "",
      wrongAnswer: input.wrongAnswer,
      correctAnswer: input.correctAnswer,
      whyEn: input.whyEn ?? "",
      whyBn: input.whyBn ?? "",
      createdAt: now,
      dueAt: nextDueAt(0, now),
      stage: 0,
      correctStreak: 0,
      retired: false,
      timesWrong: 1,
      trapId,
    };
    store.mistakes = [mistake, ...store.mistakes].slice(0, MAX_MISTAKES);
  }

  const fixes = [...store.sessionFixes];
  const hit = fixes.find((f) => f.errorType === errorType);
  if (hit) hit.count += 1;
  else fixes.push({ errorType, count: 1 });
  store.sessionFixes = fixes;

  writeRaw(store);
  return mistake;
}

export function markMistakeCorrect(mistakeId: string): void {
  if (!canUse()) return;
  const store = readRaw();
  store.mistakes = store.mistakes.map((m) => {
    if (m.id !== mistakeId || m.retired) return m;
    const streak = m.correctStreak + 1;
    if (streak >= 3) {
      return { ...m, correctStreak: streak, retired: true, dueAt: Date.now() + 365 * 86400000 };
    }
    const stage = advanceStage(m.stage);
    return {
      ...m,
      correctStreak: streak,
      stage,
      dueAt: nextDueAt(stage),
    };
  });

  const fixed = store.mistakes.find((m) => m.id === mistakeId);
  if (fixed?.trapId && streakEarnedForTrap(store, fixed.trapId)) {
    if (!store.trapBadges.some((b) => b.id === fixed.trapId)) {
      store.trapBadges = [...store.trapBadges, { id: fixed.trapId, earnedAt: Date.now() }];
    }
  }
  writeRaw(store);
}

function streakEarnedForTrap(store: HabitStore, trapId: string): boolean {
  const related = store.mistakes.filter((m) => m.trapId === trapId);
  if (related.length === 0) return false;
  return related.every((m) => m.retired || m.correctStreak >= 2);
}

export function dueMistakes(limit = 10, now = Date.now()): HabitMistake[] {
  const store = readRaw();
  return store.mistakes
    .filter((m) => !m.retired && m.dueAt <= now)
    .sort((a, b) => a.dueAt - b.dueAt)
    .slice(0, limit);
}

export function recentMistakes(limit = 20): HabitMistake[] {
  const store = readRaw();
  return [...store.mistakes]
    .filter((m) => !m.retired)
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, limit);
}

export function computeSkillChips(store = readRaw()): HabitSkillChip[] {
  const active = store.mistakes.filter((m) => !m.retired);
  const types = Object.keys(ERROR_TYPE_LABEL) as HabitErrorType[];
  const chips: HabitSkillChip[] = [];
  for (const type of types) {
    const rows = active.filter((m) => m.errorType === type);
    const retired = store.mistakes.filter((m) => m.errorType === type && m.retired).length;
    const total = rows.length + retired;
    if (total === 0) continue;
    const openWeight = rows.reduce((sum, m) => sum + m.timesWrong, 0);
    const strength = Math.max(
      5,
      Math.min(95, Math.round(100 - openWeight * 12 + retired * 18)),
    );
    const status: HabitSkillChip["status"] =
      strength >= 75 ? "strong" : strength >= 45 ? "building" : "weak";
    const label = ERROR_TYPE_LABEL[type];
    chips.push({
      id: type,
      labelEn: label.en,
      labelBn: label.bn,
      strength,
      status,
    });
  }
  return chips.sort((a, b) => a.strength - b.strength);
}

export function peekSessionFixes(): HabitSessionFix[] {
  return readRaw().sessionFixes;
}

export function consumeSessionFixes(): HabitSessionFix[] {
  const store = readRaw();
  const fixes = store.sessionFixes;
  store.sessionFixes = [];
  writeRaw(store);
  return fixes;
}

export function completeDailyMission(): HabitStreak {
  const store = readRaw();
  const today = dhakaDateKey();
  let streak = refillFreeze(store.streak);
  if (streak.lastMissionDate === today) {
    store.streak = streak;
    writeRaw(store);
    return streak;
  }

  if (!streak.lastMissionDate) {
    streak = { ...streak, current: 1, longest: Math.max(1, streak.longest), lastMissionDate: today };
  } else {
    const gap = daysBetweenKeys(streak.lastMissionDate, today);
    if (gap === 1) {
      const current = streak.current + 1;
      streak = {
        ...streak,
        current,
        longest: Math.max(streak.longest, current),
        lastMissionDate: today,
      };
    } else if (gap === 2 && streak.freezesLeft > 0) {
      const current = streak.current + 1;
      streak = {
        ...streak,
        current,
        longest: Math.max(streak.longest, current),
        lastMissionDate: today,
        freezesLeft: streak.freezesLeft - 1,
      };
    } else {
      streak = { ...streak, current: 1, lastMissionDate: today };
    }
  }
  store.streak = streak;
  writeRaw(store);
  return streak;
}

export function getStreak(): HabitStreak {
  const store = readRaw();
  const streak = refillFreeze(store.streak);
  if (streak !== store.streak) {
    store.streak = streak;
    writeRaw(store);
  }
  return streak;
}

export function missionCompletedToday(): boolean {
  return getStreak().lastMissionDate === dhakaDateKey();
}

export function habitSnapshotForSync(): {
  dateKey: string;
  streak: HabitStreak;
  skillChips: HabitSkillChip[];
  trapBadgeIds: string[];
  mistakeCounts: Record<string, number>;
  openMistakes: number;
} {
  const store = readRaw();
  const chips = computeSkillChips(store);
  const mistakeCounts: Record<string, number> = {};
  for (const m of store.mistakes) {
    if (m.retired) continue;
    mistakeCounts[m.errorType] = (mistakeCounts[m.errorType] ?? 0) + 1;
  }
  return {
    dateKey: dhakaDateKey(),
    streak: store.streak,
    skillChips: chips,
    trapBadgeIds: store.trapBadges.map((b) => b.id),
    mistakeCounts,
    openMistakes: store.mistakes.filter((m) => !m.retired).length,
  };
}

export function markHabitSynced(): void {
  const store = readRaw();
  store.lastSyncedAt = Date.now();
  writeRaw(store);
}

/** Test helper · not for production UI. */
export function __resetHabitStoreForTests(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  notify();
}

export { addDhakaDays, dhakaDateKey };
