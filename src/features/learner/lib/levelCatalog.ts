import { LEVEL_2, LEVEL_2_LESSON_STEPS } from "@/src/features/chat-lesson/content/level2";
import { LEVEL_3, LEVEL_3_LESSON_STEPS } from "@/src/features/chat-lesson/content/level3";
import { LEVEL_4, LEVEL_4_LESSON_STEPS } from "@/src/features/chat-lesson/content/level4";
import { LEVEL_5, LEVEL_5_LESSON_STEPS } from "@/src/features/chat-lesson/content/level5";
import { LEVEL_6, LEVEL_6_LESSON_STEPS } from "@/src/features/chat-lesson/content/level6";
import { LEVEL_7, LEVEL_7_LESSON_STEPS } from "@/src/features/chat-lesson/content/level7";
import { LEVEL_8, LEVEL_8_LESSON_STEPS } from "@/src/features/chat-lesson/content/level8";
import { LEVEL_9, LEVEL_9_LESSON_STEPS } from "@/src/features/chat-lesson/content/level9";
import type { ChatLessonLevel, ChatLessonStep } from "@/src/features/chat-lesson/types";
import {
  builtInLevel2,
  builtInLevel3,
  builtInLevel4,
  builtInLevel5,
  builtInLevel6,
  builtInLevel7,
  builtInLevel8,
  builtInLevel9,
  type HrefFor,
} from "@/src/features/chat-lesson/lib/levelData";
import { LEVEL_2_FINAL_TEST } from "@/src/features/final-test/content/level2FinalTest";
import { LEVEL_3_FINAL_TEST } from "@/src/features/final-test/content/level3FinalTest";
import { LEVEL_4_FINAL_TEST } from "@/src/features/final-test/content/level4FinalTest";
import { LEVEL_5_FINAL_TEST } from "@/src/features/final-test/content/level5FinalTest";
import { LEVEL_6_FINAL_TEST } from "@/src/features/final-test/content/level6FinalTest";
import { LEVEL_7_FINAL_TEST } from "@/src/features/final-test/content/level7FinalTest";
import { LEVEL_8_FINAL_TEST } from "@/src/features/final-test/content/level8FinalTest";
import { LEVEL_9_FINAL_TEST } from "@/src/features/final-test/content/level9FinalTest";
import type { FinalTest } from "@/src/features/final-test/types";
import {
  LEVEL_2_BASE,
  LEVEL_3_BASE,
  LEVEL_4_BASE,
  LEVEL_5_BASE,
  LEVEL_6_BASE,
  LEVEL_7_BASE,
  LEVEL_8_BASE,
  LEVEL_9_BASE,
  level2Href,
  level3Href,
  level4Href,
  level5Href,
  level6Href,
  level7Href,
  level8Href,
  level9Href,
} from "@/src/features/learner/lib/routes";

export type PlayableLevelId =
  | "level-2"
  | "level-3"
  | "level-4"
  | "level-5"
  | "level-6"
  | "level-7"
  | "level-8"
  | "level-9";

export type LevelCatalogEntry = {
  id: PlayableLevelId;
  baseHref: string;
  stepHref: (stepId: string) => string;
  lessons: Readonly<Record<string, ChatLessonStep>>;
  finalTest: FinalTest;
  builtIn: (hrefFor: HrefFor) => ReturnType<typeof builtInLevel2>;
  playgroundPrefix: string;
};

const CATALOG: Record<PlayableLevelId, LevelCatalogEntry> = {
  "level-2": {
    id: "level-2",
    baseHref: LEVEL_2_BASE,
    stepHref: level2Href,
    lessons: LEVEL_2_LESSON_STEPS,
    finalTest: LEVEL_2_FINAL_TEST,
    builtIn: builtInLevel2,
    playgroundPrefix: "level-2-playground-",
  },
  "level-3": {
    id: "level-3",
    baseHref: LEVEL_3_BASE,
    stepHref: level3Href,
    lessons: LEVEL_3_LESSON_STEPS,
    finalTest: LEVEL_3_FINAL_TEST,
    builtIn: builtInLevel3,
    playgroundPrefix: "level-3-playground-",
  },
  "level-4": {
    id: "level-4",
    baseHref: LEVEL_4_BASE,
    stepHref: level4Href,
    lessons: LEVEL_4_LESSON_STEPS,
    finalTest: LEVEL_4_FINAL_TEST,
    builtIn: builtInLevel4,
    playgroundPrefix: "level-4-playground-",
  },
  "level-5": {
    id: "level-5",
    baseHref: LEVEL_5_BASE,
    stepHref: level5Href,
    lessons: LEVEL_5_LESSON_STEPS,
    finalTest: LEVEL_5_FINAL_TEST,
    builtIn: builtInLevel5,
    playgroundPrefix: "level-5-playground-",
  },
  "level-6": {
    id: "level-6",
    baseHref: LEVEL_6_BASE,
    stepHref: level6Href,
    lessons: LEVEL_6_LESSON_STEPS,
    finalTest: LEVEL_6_FINAL_TEST,
    builtIn: builtInLevel6,
    playgroundPrefix: "level-6-playground-",
  },
  "level-7": {
    id: "level-7",
    baseHref: LEVEL_7_BASE,
    stepHref: level7Href,
    lessons: LEVEL_7_LESSON_STEPS,
    finalTest: LEVEL_7_FINAL_TEST,
    builtIn: builtInLevel7,
    playgroundPrefix: "level-7-playground-",
  },
  "level-8": {
    id: "level-8",
    baseHref: LEVEL_8_BASE,
    stepHref: level8Href,
    lessons: LEVEL_8_LESSON_STEPS,
    finalTest: LEVEL_8_FINAL_TEST,
    builtIn: builtInLevel8,
    playgroundPrefix: "level-8-playground-",
  },
  "level-9": {
    id: "level-9",
    baseHref: LEVEL_9_BASE,
    stepHref: level9Href,
    lessons: LEVEL_9_LESSON_STEPS,
    finalTest: LEVEL_9_FINAL_TEST,
    builtIn: builtInLevel9,
    playgroundPrefix: "level-9-playground-",
  },
};

export function isPlayableLevelId(value: string): value is PlayableLevelId {
  return (
    value === "level-2" ||
    value === "level-3" ||
    value === "level-4" ||
    value === "level-5" ||
    value === "level-6" ||
    value === "level-7" ||
    value === "level-8" ||
    value === "level-9"
  );
}

export function levelCatalog(levelId: PlayableLevelId): LevelCatalogEntry {
  return CATALOG[levelId];
}

export function levelDefinition(levelId: PlayableLevelId): ChatLessonLevel {
  if (levelId === "level-9") return LEVEL_9;
  if (levelId === "level-8") return LEVEL_8;
  if (levelId === "level-7") return LEVEL_7;
  if (levelId === "level-6") return LEVEL_6;
  if (levelId === "level-5") return LEVEL_5;
  if (levelId === "level-4") return LEVEL_4;
  if (levelId === "level-3") return LEVEL_3;
  return LEVEL_2;
}
