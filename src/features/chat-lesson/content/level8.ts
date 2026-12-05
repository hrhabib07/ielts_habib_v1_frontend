import type { ChatLessonLevel, ChatLessonStep } from "@/src/features/chat-lesson/types";
// Relative `.ts` imports so the Node export script can load the level directly.
import { LEVEL_8_FINAL_TEST } from "../../final-test/content/level8FinalTest.ts";
import { FINAL_TEST_NODE_ID } from "./level1.ts";
import { LEVEL8_INTRO_STEP } from "./level8/introStep.ts";
import { PAST_PC_STEP } from "./level8/pastPcStep.ts";
import { PRESENT_PC_STEP } from "./level8/presentPcStep.ts";
import { SINCE_FOR_STEP } from "./level8/sinceForStep.ts";
import { VS_SIMPLE_STEP } from "./level8/vsSimpleStep.ts";

export { DURATION_KIT_PLAYGROUND_ID } from "../../playground/content/durationKitPlayground.ts";

/** Every authored step, drafts included (used for the database export). */
export const ALL_LEVEL_8_STEPS: readonly ChatLessonStep[] = [
  LEVEL8_INTRO_STEP,
  PRESENT_PC_STEP,
  SINCE_FOR_STEP,
  PAST_PC_STEP,
  VS_SIMPLE_STEP,
];

/** Playable steps only. */
export const LEVEL_8_LESSON_STEPS: Readonly<Record<string, ChatLessonStep>> = Object.fromEntries(
  ALL_LEVEL_8_STEPS.filter((step) => step.status !== "draft").map((step) => [step.id, step]),
);

/**
 * Each lesson is followed on the map by its playground (attached by `afterStepId`), so the level
 * reads as 7 stops: Start Here, 4 topics (lesson + playground), the Duration Kit and the Final Test.
 *
 * The Duration Kit is playground-only. Its `afterStepId` is the Duration vs Perfect lesson and it is
 * registered after the Duration vs Perfect playground, so it attaches right after that playground.
 * It must not also be listed here as an explicit node, or the map would show it twice.
 */
export const LEVEL_8: ChatLessonLevel = {
  id: "level-8",
  label: "Level 8",
  title: { en: "Perfect Continuous Engine", bn: "পারফেক্ট কন্টিনিউয়াস ইঞ্জিন" },
  nodes: [
    { id: "welcome", icon: "welcome", stepId: LEVEL8_INTRO_STEP.id, title: LEVEL8_INTRO_STEP.title },
    { id: "present-pc", icon: "subject", stepId: PRESENT_PC_STEP.id, title: { en: "Present Perfect Cont.", bn: "Present Perfect Cont." } },
    { id: "since-for", icon: "number", stepId: SINCE_FOR_STEP.id, title: { en: "Since · For", bn: "Since · For" } },
    { id: "past-pc", icon: "verb", stepId: PAST_PC_STEP.id, title: { en: "Past Perfect Cont.", bn: "Past Perfect Cont." } },
    { id: "vs-simple", icon: "formula", stepId: VS_SIMPLE_STEP.id, title: { en: "Duration · vs Perfect", bn: "Duration · vs Perfect" } },
    {
      id: FINAL_TEST_NODE_ID,
      icon: "test",
      stepId: LEVEL_8_FINAL_TEST.id,
      requiresAll: true,
      title: { en: "Level 8 Final Test", bn: "লেভেল 8 ফাইনাল টেস্ট" },
    },
  ],
};
