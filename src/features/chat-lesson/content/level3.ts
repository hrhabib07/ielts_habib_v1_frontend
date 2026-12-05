import type { ChatLessonLevel, ChatLessonStep } from "@/src/features/chat-lesson/types";
// Relative `.ts` imports so the Node export script can load the level directly.
import { LEVEL_3_FINAL_TEST } from "../../final-test/content/level3FinalTest.ts";
import { FINAL_TEST_NODE_ID } from "./level1.ts";
import { A_AN_STEP } from "./level3/aAnStep.ts";
import { DEMONSTRATIVES_STEP } from "./level3/demonstrativesStep.ts";
import { LEVEL3_INTRO_STEP } from "./level3/introStep.ts";
import { POSSESSIVES_STEP } from "./level3/possessivesStep.ts";
import { THE_STEP } from "./level3/theStep.ts";

export { DETERMINER_KIT_PLAYGROUND_ID as DETERMINER_KIT_ID } from "../../playground/content/determinerKitPlayground.ts";

/** Every authored step, drafts included (used for the database export). */
export const ALL_LEVEL_3_STEPS: readonly ChatLessonStep[] = [
  LEVEL3_INTRO_STEP,
  A_AN_STEP,
  THE_STEP,
  DEMONSTRATIVES_STEP,
  POSSESSIVES_STEP,
];

/** Playable steps only. */
export const LEVEL_3_LESSON_STEPS: Readonly<Record<string, ChatLessonStep>> = Object.fromEntries(
  ALL_LEVEL_3_STEPS.filter((step) => step.status !== "draft").map((step) => [step.id, step]),
);

/**
 * Each lesson is followed on the map by its playground (attached by `afterStepId`), so the level
 * reads as 7 stops: Start Here, 4 topics (lesson + playground), the Determiner Kit and the Final Test.
 *
 * The Determiner Kit is playground-only. Its `afterStepId` is the Possessives lesson and it is
 * registered after the Possessives playground, so it attaches right after that playground. It must
 * not also be listed here as an explicit node, or the map would show it twice.
 */
export const LEVEL_3: ChatLessonLevel = {
  id: "level-3",
  label: "Level 3",
  title: { en: "Articles & Determiners", bn: "Article ও Determiner" },
  nodes: [
    { id: "welcome", icon: "welcome", stepId: LEVEL3_INTRO_STEP.id, title: LEVEL3_INTRO_STEP.title },
    { id: "a-an", icon: "subject", stepId: A_AN_STEP.id, title: { en: "A · An", bn: "A · An" } },
    { id: "the", icon: "person", stepId: THE_STEP.id, title: { en: "The", bn: "The" } },
    {
      id: "demonstratives",
      icon: "verb",
      stepId: DEMONSTRATIVES_STEP.id,
      title: { en: "This · That · These · Those", bn: "This · That · These · Those" },
    },
    { id: "possessives", icon: "formula", stepId: POSSESSIVES_STEP.id, title: { en: "My · His · Their", bn: "My · His · Their" } },
    {
      id: FINAL_TEST_NODE_ID,
      icon: "test",
      stepId: LEVEL_3_FINAL_TEST.id,
      requiresAll: true,
      title: { en: "Level 3 Final Test", bn: "লেভেল 3 ফাইনাল টেস্ট" },
    },
  ],
};
