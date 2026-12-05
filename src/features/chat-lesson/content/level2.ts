import type { ChatLessonLevel, ChatLessonStep } from "@/src/features/chat-lesson/types";
// Relative `.ts` imports so the Node export script can load the level directly.
import { LEVEL_2_FINAL_TEST } from "../../final-test/content/level2FinalTest.ts";
import { FINAL_TEST_NODE_ID } from "./level1.ts";
import { AGREEMENT_STEP } from "./level2/agreementStep.ts";
import { BE_STEP } from "./level2/beStep.ts";
import { LEVEL2_INTRO_STEP } from "./level2/introStep.ts";
import { NOUNS_STEP } from "./level2/nounsStep.ts";
import { PRONOUNS_STEP } from "./level2/pronounsStep.ts";

export { WORD_KIT_PLAYGROUND_ID } from "../../playground/content/wordKitPlayground.ts";

/** Every authored step, drafts included (used for the database export). */
export const ALL_LEVEL_2_STEPS: readonly ChatLessonStep[] = [
  LEVEL2_INTRO_STEP,
  NOUNS_STEP,
  PRONOUNS_STEP,
  BE_STEP,
  AGREEMENT_STEP,
];

/** Playable steps only. */
export const LEVEL_2_LESSON_STEPS: Readonly<Record<string, ChatLessonStep>> = Object.fromEntries(
  ALL_LEVEL_2_STEPS.filter((step) => step.status !== "draft").map((step) => [step.id, step]),
);

/**
 * Each lesson is followed on the map by its playground (attached by `afterStepId`), so the level
 * reads as 7 stops: Start Here, 4 topics (lesson + playground), Word Kit and the Final Test.
 *
 * Word Kit is playground-only. Its `afterStepId` is the Agreement lesson and it is registered after
 * the Agreement playground, so it attaches right after that playground. It must not also be listed
 * here as an explicit node, or the map would show it twice.
 */
export const LEVEL_2: ChatLessonLevel = {
  id: "level-2",
  label: "Level 2",
  title: { en: "Meet the Words", bn: "শব্দের সাথে পরিচয়" },
  nodes: [
    { id: "welcome", icon: "welcome", stepId: LEVEL2_INTRO_STEP.id, title: LEVEL2_INTRO_STEP.title },
    { id: "nouns", icon: "subject", stepId: NOUNS_STEP.id, title: { en: "Nouns", bn: "নাউন" } },
    { id: "pronouns", icon: "person", stepId: PRONOUNS_STEP.id, title: { en: "Pronouns", bn: "সর্বনাম" } },
    { id: "be-verbs", icon: "verb", stepId: BE_STEP.id, title: { en: "Am · Is · Are", bn: "Am · Is · Are" } },
    { id: "agreement", icon: "formula", stepId: AGREEMENT_STEP.id, title: { en: "Agreement", bn: "অ্যাগ্রিমেন্ট" } },
    {
      id: FINAL_TEST_NODE_ID,
      icon: "test",
      stepId: LEVEL_2_FINAL_TEST.id,
      requiresAll: true,
      title: { en: "Level 2 Final Test", bn: "লেভেল 2 ফাইনাল টেস্ট" },
    },
  ],
};
