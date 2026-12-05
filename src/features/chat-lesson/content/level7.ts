import type { ChatLessonLevel, ChatLessonStep } from "@/src/features/chat-lesson/types";
// Relative `.ts` imports so the Node export script can load the level directly.
import { LEVEL_7_FINAL_TEST } from "../../final-test/content/level7FinalTest.ts";
import { FINAL_TEST_NODE_ID } from "./level1.ts";
import { FUTURE_PERF_STEP } from "./level7/futurePerfStep.ts";
import { LEVEL7_INTRO_STEP } from "./level7/introStep.ts";
import { PAST_PERF_STEP } from "./level7/pastPerfStep.ts";
import { PRESENT_PERF_STEP } from "./level7/presentPerfStep.ts";
import { VS_PAST_STEP } from "./level7/vsPastStep.ts";

export { PERFECT_KIT_PLAYGROUND_ID } from "../../playground/content/perfectKitPlayground.ts";

/** Every authored step, drafts included (used for the database export). */
export const ALL_LEVEL_7_STEPS: readonly ChatLessonStep[] = [
  LEVEL7_INTRO_STEP,
  PRESENT_PERF_STEP,
  PAST_PERF_STEP,
  FUTURE_PERF_STEP,
  VS_PAST_STEP,
];

/** Playable steps only. */
export const LEVEL_7_LESSON_STEPS: Readonly<Record<string, ChatLessonStep>> = Object.fromEntries(
  ALL_LEVEL_7_STEPS.filter((step) => step.status !== "draft").map((step) => [step.id, step]),
);

/**
 * Each lesson is followed on the map by its playground (attached by `afterStepId`), so the level
 * reads as 7 stops: Start Here, 4 topics (lesson + playground), the Perfect Kit and the Final Test.
 *
 * The Perfect Kit is playground-only. Its `afterStepId` is the Perfect vs Past lesson and it is
 * registered after the Perfect vs Past playground, so it attaches right after that playground.
 * It must not also be listed here as an explicit node, or the map would show it twice.
 */
export const LEVEL_7: ChatLessonLevel = {
  id: "level-7",
  label: "Level 7",
  title: { en: "Perfect Engine", bn: "পারফেক্ট ইঞ্জিন" },
  nodes: [
    { id: "welcome", icon: "welcome", stepId: LEVEL7_INTRO_STEP.id, title: LEVEL7_INTRO_STEP.title },
    { id: "present-perf", icon: "subject", stepId: PRESENT_PERF_STEP.id, title: { en: "Present Perfect", bn: "Present Perfect" } },
    { id: "past-perf", icon: "number", stepId: PAST_PERF_STEP.id, title: { en: "Past Perfect", bn: "Past Perfect" } },
    { id: "future-perf", icon: "verb", stepId: FUTURE_PERF_STEP.id, title: { en: "Future Perfect", bn: "Future Perfect" } },
    { id: "vs-past", icon: "formula", stepId: VS_PAST_STEP.id, title: { en: "Perfect · vs Past", bn: "Perfect · vs Past" } },
    {
      id: FINAL_TEST_NODE_ID,
      icon: "test",
      stepId: LEVEL_7_FINAL_TEST.id,
      requiresAll: true,
      title: { en: "Level 7 Final Test", bn: "লেভেল 7 ফাইনাল টেস্ট" },
    },
  ],
};
