import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { LearnerProgress } from "@/src/features/learner/LearnerContext";
import {
  FINAL_TEST_STEP_ID,
  LEVEL_EIGHT_FINAL_TEST_ID,
  LEVEL_EIGHT_TOPICS,
  LEVEL_FIVE_FINAL_TEST_ID,
  LEVEL_FIVE_TOPICS,
  LEVEL_FOUR_FINAL_TEST_ID,
  LEVEL_FOUR_TOPICS,
  LEVEL_NINE_FINAL_TEST_ID,
  LEVEL_NINE_TOPICS,
  LEVEL_ONE_TOPICS,
  LEVEL_SEVEN_FINAL_TEST_ID,
  LEVEL_SEVEN_TOPICS,
  LEVEL_SIX_FINAL_TEST_ID,
  LEVEL_SIX_TOPICS,
  LEVEL_THREE_FINAL_TEST_ID,
  LEVEL_THREE_TOPICS,
  LEVEL_TWO_FINAL_TEST_ID,
  LEVEL_TWO_TOPICS,
  type LevelTopic,
} from "@/src/features/learner/lib/levels";
import { isBeforeLevel2 } from "@/src/features/learner/lib/offer";
import type { ChatMissionState } from "@/src/lib/api/chatMission";

type EnabledState = Extract<ChatMissionState, { enabled: true }>;

export type ProgressLevelInput = {
  number: number;
  topics: readonly LevelTopic[];
  finalId: string;
  /** When true, treat the level as cleared (test-out / placement skip). */
  skipped?: boolean;
  progress: { done: number; next: LevelTopic | null };
};

const LEVEL_CATALOG: ReadonlyArray<{
  number: number;
  topics: readonly LevelTopic[];
  finalId: string;
}> = [
  { number: 1, topics: LEVEL_ONE_TOPICS, finalId: FINAL_TEST_STEP_ID },
  { number: 2, topics: LEVEL_TWO_TOPICS, finalId: LEVEL_TWO_FINAL_TEST_ID },
  { number: 3, topics: LEVEL_THREE_TOPICS, finalId: LEVEL_THREE_FINAL_TEST_ID },
  { number: 4, topics: LEVEL_FOUR_TOPICS, finalId: LEVEL_FOUR_FINAL_TEST_ID },
  { number: 5, topics: LEVEL_FIVE_TOPICS, finalId: LEVEL_FIVE_FINAL_TEST_ID },
  { number: 6, topics: LEVEL_SIX_TOPICS, finalId: LEVEL_SIX_FINAL_TEST_ID },
  { number: 7, topics: LEVEL_SEVEN_TOPICS, finalId: LEVEL_SEVEN_FINAL_TEST_ID },
  { number: 8, topics: LEVEL_EIGHT_TOPICS, finalId: LEVEL_EIGHT_FINAL_TEST_ID },
  { number: 9, topics: LEVEL_NINE_TOPICS, finalId: LEVEL_NINE_FINAL_TEST_ID },
];

function topicIsComplete(topic: LevelTopic, state: EnabledState, finalId: string): boolean {
  const result = state.results[topic.stepId];
  if (topic.stepId === finalId) return Boolean(result && result.max > 0);
  const games = topic.gameIds ?? [];
  if (games.length > 0) return games.every((gameId) => Boolean(state.results[gameId]));
  return Boolean(result);
}

function topicProgress(topics: readonly LevelTopic[], state: EnabledState, finalId: string) {
  const done = topics.filter((topic) => topicIsComplete(topic, state, finalId)).length;
  const next = topics.find((topic) => !topicIsComplete(topic, state, finalId)) ?? null;
  return { done, next };
}

function officialFor(state: EnabledState, finalId: string) {
  return state.finalTests?.[finalId]?.official ?? (finalId === FINAL_TEST_STEP_ID ? state.finalTest.official : null);
}

/** Guest / pre-API fallback written by TestOutClient on pass. */
export function readLocalTestOutSkipped(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem("gamlish.testout.skipped");
    const list = raw ? (JSON.parse(raw) as unknown) : [];
    if (!Array.isArray(list)) return [];
    return list.filter((n): n is number => typeof n === "number" && n >= 1 && n <= 9);
  } catch {
    return [];
  }
}

/**
 * First open, non-skipped level that still has work · same rule as LevelsHome.
 * Falls back to Level 1 catalog progress when no active input is passed.
 */
export function resolveActiveProgressLevel(
  state: EnabledState,
  skippedLevels: ReadonlySet<number> = new Set(),
  pathLevels?: readonly number[],
): ProgressLevelInput {
  const levels = LEVEL_CATALOG.map((level) => {
    const progress = topicProgress(level.topics, state, level.finalId);
    const skipped = skippedLevels.has(level.number);
    return { ...level, skipped, progress };
  });

  // Unlock chain matches LevelsHome (skipped counts as cleared).
  let prevCleared = true;
  const openLevels = levels
    .map((level) => {
      const open =
        level.number === 1
          ? true
          : level.number === 2
            ? (prevCleared && !isBeforeLevel2()) || skippedLevels.has(2)
            : prevCleared || skippedLevels.has(level.number);
      const cleared = (open && level.progress.next === null) || level.skipped;
      prevCleared = cleared;
      return { ...level, open };
    })
    .filter((level) => level.open);

  const focus =
    pathLevels && pathLevels.length > 0
      ? openLevels.filter((level) => pathLevels.includes(level.number))
      : openLevels;

  const active =
    (focus.length > 0
      ? focus.find((level) => !level.skipped && level.progress.next !== null) ?? focus[focus.length - 1]
      : null) ??
    openLevels[openLevels.length - 1] ??
    levels[0]!;

  return active;
}

/** Profile card progress for the learner's current map level (respects test-out skips). */
export function learnerProgressFromLevel(state: EnabledState, level: ProgressLevelInput): LearnerProgress {
  const next = level.skipped ? null : level.progress.next;
  const stopIndex = next ? level.topics.findIndex((topic) => topic.stepId === next.stepId) : -1;
  const stopTitle: Bilingual | null = next?.title ?? null;
  const lessonTopics = level.topics.filter((topic) => topic.stepId !== level.finalId);
  const gameIds = lessonTopics.flatMap((topic) => topic.gameIds ?? []);
  const official = officialFor(state, level.finalId);

  return {
    level: {
      number: level.number,
      stop:
        stopTitle && stopIndex >= 0
          ? { index: stopIndex + 1, total: level.topics.length, title: stopTitle }
          : null,
    },
    lessonsDone: lessonTopics.filter((topic) => Boolean(state.results[topic.stepId])).length,
    lessonsTotal: lessonTopics.length,
    gamesDone: gameIds.filter((id) => Boolean(state.results[id])).length,
    gamesTotal: gameIds.length,
    finalTestScore: official ? { score: official.score, max: official.max } : null,
    earlyAdopter: state.earlyAdopter,
    legacy: state.legacy ?? { state: state.earlyAdopter ? "pending" : "none", deadline: null },
  };
}

/** Default: active level after applying skippedLevels (and optional personal path). */
export function learnerProgressOf(
  state: EnabledState,
  options?: {
    skippedLevels?: ReadonlySet<number>;
    pathLevels?: readonly number[];
  },
): LearnerProgress {
  const active = resolveActiveProgressLevel(
    state,
    options?.skippedLevels ?? new Set(),
    options?.pathLevels,
  );
  return learnerProgressFromLevel(state, active);
}
