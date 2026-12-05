import type { Bilingual } from "@/src/features/chat-lesson/types";

export type HabitErrorType =
  | "article"
  | "agreement"
  | "tense"
  | "preposition"
  | "modal"
  | "word_order"
  | "bangla_trap"
  | "other";

export type HabitMistake = {
  id: string;
  level: number;
  topic: string;
  errorType: HabitErrorType;
  promptEn: string;
  promptBn: string;
  wrongAnswer: string;
  correctAnswer: string;
  whyEn: string;
  whyBn: string;
  createdAt: number;
  /** Next time this item is due (ms). */
  dueAt: number;
  /** Spaced stage: 0 = new, 1 = after 1d, 2 = after 3d, 3 = after 7d. */
  stage: 0 | 1 | 2 | 3;
  /** Correct streak in a row for this item. Retire at 3. */
  correctStreak: number;
  retired: boolean;
  timesWrong: number;
  trapId?: string | null;
};

export type HabitStreak = {
  current: number;
  longest: number;
  /** Asia/Dhaka YYYY-MM-DD of last completed mission. */
  lastMissionDate: string | null;
  /** Freezes remaining this calendar week (Mon-Sun BD). */
  freezesLeft: number;
  /** Week key YYYY-WW for freeze refill. */
  freezeWeekKey: string | null;
};

export type HabitSkillChip = {
  id: string;
  labelEn: string;
  labelBn: string;
  /** 0-100 strength estimate. */
  strength: number;
  status: "weak" | "building" | "strong";
};

export type HabitTrapBadge = {
  id: string;
  earnedAt: number;
};

export type HabitSessionFix = {
  errorType: HabitErrorType;
  count: number;
};

export type HabitStore = {
  version: 1;
  mistakes: HabitMistake[];
  streak: HabitStreak;
  trapBadges: HabitTrapBadge[];
  /** Session bag cleared after summary shown. */
  sessionFixes: HabitSessionFix[];
  lastSyncedAt: number | null;
};

export type DailyMissionItem =
  | {
      kind: "review";
      mistakeId: string;
      prompt: Bilingual;
      options?: readonly string[];
      answer: string;
      why: Bilingual;
    }
  | {
      kind: "new";
      id: string;
      prompt: Bilingual;
      options: readonly string[];
      answer: string;
      why: Bilingual;
    }
  | {
      kind: "typed";
      id: string;
      prompt: Bilingual;
      modelAnswer: string;
      selfCheck: Bilingual;
    };

export type DailyMission = {
  dateKey: string;
  items: DailyMissionItem[];
  completed: boolean;
};
