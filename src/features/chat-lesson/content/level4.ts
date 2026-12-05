import type { ChatLessonLevel, ChatLessonStep } from "@/src/features/chat-lesson/types";
// Relative `.ts` imports so the Node export script can load the level directly.
import { LEVEL_4_FINAL_TEST } from "../../final-test/content/level4FinalTest.ts";
import { FINAL_TEST_NODE_ID } from "./level1.ts";
import { DIRECTION_STEP } from "./level4/directionStep.ts";
import { LEVEL4_INTRO_STEP } from "./level4/introStep.ts";
import { PAIRS_STEP } from "./level4/pairsStep.ts";
import { PLACE_STEP } from "./level4/placeStep.ts";
import { TIME_STEP } from "./level4/timeStep.ts";

export { PREP_KIT_PLAYGROUND_ID } from "../../playground/content/prepKitPlayground.ts";

/** Every authored step, drafts included (used for the database export). */
export const ALL_LEVEL_4_STEPS: readonly ChatLessonStep[] = [
  LEVEL4_INTRO_STEP,
  PLACE_STEP,
  TIME_STEP,
  DIRECTION_STEP,
  PAIRS_STEP,
];

/** Playable steps only. */
export const LEVEL_4_LESSON_STEPS: Readonly<Record<string, ChatLessonStep>> = Object.fromEntries(
  ALL_LEVEL_4_STEPS.filter((step) => step.status !== "draft").map((step) => [step.id, step]),
);

/**
 * Each lesson is followed on the map by its playground (attached by `afterStepId`), so the level
 * reads as 7 stops: Start Here, 4 topics (lesson + playground), the Prep Kit and the Final Test.
 *
 * The Prep Kit is playground-only. Its `afterStepId` is the Pairs lesson and it is registered
 * after the Pairs playground, so it attaches right after that playground. It must not also be
 * listed here as an explicit node, or the map would show it twice.
 */
export const LEVEL_4: ChatLessonLevel = {
  id: "level-4",
  label: "Level 4",
  title: { en: "Prepositions", bn: "প্রিপোজিশন" },
  nodes: [
    { id: "welcome", icon: "welcome", stepId: LEVEL4_INTRO_STEP.id, title: LEVEL4_INTRO_STEP.title },
    { id: "place", icon: "subject", stepId: PLACE_STEP.id, title: { en: "Place · in on at", bn: "স্থান · in on at" } },
    { id: "time", icon: "number", stepId: TIME_STEP.id, title: { en: "Time · in on at", bn: "সময় · in on at" } },
    { id: "direction", icon: "verb", stepId: DIRECTION_STEP.id, title: { en: "To · From", bn: "To · From" } },
    { id: "pairs", icon: "formula", stepId: PAIRS_STEP.id, title: { en: "By · With · For", bn: "By · With · For" } },
    {
      id: FINAL_TEST_NODE_ID,
      icon: "test",
      stepId: LEVEL_4_FINAL_TEST.id,
      requiresAll: true,
      title: { en: "Level 4 Final Test", bn: "লেভেল 4 ফাইনাল টেস্ট" },
    },
  ],
};
