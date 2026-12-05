import type { ChatLessonLevel, ChatLessonStep } from "@/src/features/chat-lesson/types";
// Relative `.ts` imports so the Node export script can load the level directly.
import { LEVEL_6_FINAL_TEST } from "../../final-test/content/level6FinalTest.ts";
import { FINAL_TEST_NODE_ID } from "./level1.ts";
import { FUTURE_CONT_STEP } from "./level6/futureContStep.ts";
import { LEVEL6_INTRO_STEP } from "./level6/introStep.ts";
import { PAST_CONT_STEP } from "./level6/pastContStep.ts";
import { PRESENT_CONT_STEP } from "./level6/presentContStep.ts";
import { STATIVE_STEP } from "./level6/stativeStep.ts";

export { CONTINUOUS_KIT_PLAYGROUND_ID } from "../../playground/content/continuousKitPlayground.ts";

/** Every authored step, drafts included (used for the database export). */
export const ALL_LEVEL_6_STEPS: readonly ChatLessonStep[] = [
  LEVEL6_INTRO_STEP,
  PRESENT_CONT_STEP,
  PAST_CONT_STEP,
  FUTURE_CONT_STEP,
  STATIVE_STEP,
];

/** Playable steps only. */
export const LEVEL_6_LESSON_STEPS: Readonly<Record<string, ChatLessonStep>> = Object.fromEntries(
  ALL_LEVEL_6_STEPS.filter((step) => step.status !== "draft").map((step) => [step.id, step]),
);

/**
 * Each lesson is followed on the map by its playground (attached by `afterStepId`), so the level
 * reads as 7 stops: Start Here, 4 topics (lesson + playground), the Continuous Kit and the Final Test.
 *
 * The Continuous Kit is playground-only. Its `afterStepId` is the Stative lesson and it is registered
 * after the Stative playground, so it attaches right after that playground. It must not also be
 * listed here as an explicit node, or the map would show it twice.
 */
export const LEVEL_6: ChatLessonLevel = {
  id: "level-6",
  label: "Level 6",
  title: { en: "Continuous Engine", bn: "কন্টিনিউয়াস ইঞ্জিন" },
  nodes: [
    { id: "welcome", icon: "welcome", stepId: LEVEL6_INTRO_STEP.id, title: LEVEL6_INTRO_STEP.title },
    { id: "present-cont", icon: "subject", stepId: PRESENT_CONT_STEP.id, title: { en: "Present Continuous", bn: "Present Continuous" } },
    { id: "past-cont", icon: "number", stepId: PAST_CONT_STEP.id, title: { en: "Past Continuous", bn: "Past Continuous" } },
    { id: "future-cont", icon: "verb", stepId: FUTURE_CONT_STEP.id, title: { en: "Future Continuous", bn: "Future Continuous" } },
    { id: "stative", icon: "formula", stepId: STATIVE_STEP.id, title: { en: "Stative · No -ing", bn: "Stative · No -ing" } },
    {
      id: FINAL_TEST_NODE_ID,
      icon: "test",
      stepId: LEVEL_6_FINAL_TEST.id,
      requiresAll: true,
      title: { en: "Level 6 Final Test", bn: "লেভেল 6 ফাইনাল টেস্ট" },
    },
  ],
};
