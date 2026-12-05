import type { ChatLessonLevel, ChatLessonStep } from "@/src/features/chat-lesson/types";
// Relative `.ts` imports so the Node export script can load the level directly.
import { LEVEL_5_FINAL_TEST } from "../../final-test/content/level5FinalTest.ts";
import { FINAL_TEST_NODE_ID } from "./level1.ts";
import { DO_DOES_STEP } from "./level5/doDoesStep.ts";
import { HE_SHE_S_STEP } from "./level5/heSheSStep.ts";
import { LEVEL5_INTRO_STEP } from "./level5/introStep.ts";
import { PAST_STEP } from "./level5/pastStep.ts";
import { PRESENT_STEP } from "./level5/presentStep.ts";

export { TENSE_KIT_PLAYGROUND_ID } from "../../playground/content/tenseKitPlayground.ts";

/** Every authored step, drafts included (used for the database export). */
export const ALL_LEVEL_5_STEPS: readonly ChatLessonStep[] = [
  LEVEL5_INTRO_STEP,
  PRESENT_STEP,
  HE_SHE_S_STEP,
  DO_DOES_STEP,
  PAST_STEP,
];

/** Playable steps only. */
export const LEVEL_5_LESSON_STEPS: Readonly<Record<string, ChatLessonStep>> = Object.fromEntries(
  ALL_LEVEL_5_STEPS.filter((step) => step.status !== "draft").map((step) => [step.id, step]),
);

/**
 * Each lesson is followed on the map by its playground (attached by `afterStepId`), so the level
 * reads as 7 stops: Start Here, 4 topics (lesson + playground), the Tense Kit and the Final Test.
 *
 * The Tense Kit is playground-only. Its `afterStepId` is the Past lesson and it is registered
 * after the Past playground, so it attaches right after that playground. It must not also be
 * listed here as an explicit node, or the map would show it twice.
 */
export const LEVEL_5: ChatLessonLevel = {
  id: "level-5",
  label: "Level 5",
  title: { en: "Simple Tense Engine", bn: "সিম্পল টেনস ইঞ্জিন" },
  nodes: [
    { id: "welcome", icon: "welcome", stepId: LEVEL5_INTRO_STEP.id, title: LEVEL5_INTRO_STEP.title },
    { id: "present", icon: "subject", stepId: PRESENT_STEP.id, title: { en: "Present Simple", bn: "Present Simple" } },
    { id: "he-she-s", icon: "number", stepId: HE_SHE_S_STEP.id, title: { en: "He · She + s", bn: "He · She + s" } },
    { id: "do-does", icon: "verb", stepId: DO_DOES_STEP.id, title: { en: "Do · Does", bn: "Do · Does" } },
    { id: "past", icon: "formula", stepId: PAST_STEP.id, title: { en: "Past Simple", bn: "Past Simple" } },
    {
      id: FINAL_TEST_NODE_ID,
      icon: "test",
      stepId: LEVEL_5_FINAL_TEST.id,
      requiresAll: true,
      title: { en: "Level 5 Final Test", bn: "লেভেল 5 ফাইনাল টেস্ট" },
    },
  ],
};
