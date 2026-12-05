import type { ChatLessonLevel, ChatLessonStep } from "@/src/features/chat-lesson/types";
// Relative `.ts` imports so the Node export script can load the level directly.
import { LEVEL_9_FINAL_TEST } from "../../final-test/content/level9FinalTest.ts";
import { FINAL_TEST_NODE_ID } from "./level1.ts";
import { ANCHORS_STEP } from "./level9/anchorsStep.ts";
import { ESSAY_MIX_STEP } from "./level9/essayMixStep.ts";
import { LEVEL9_INTRO_STEP } from "./level9/introStep.ts";
import { PRESSURE_STEP } from "./level9/pressureStep.ts";
import { STORY_MIX_STEP } from "./level9/storyMixStep.ts";

export { MIX_KIT_PLAYGROUND_ID } from "../../playground/content/mixKitPlayground.ts";

/** Every authored step, drafts included (used for the database export). */
export const ALL_LEVEL_9_STEPS: readonly ChatLessonStep[] = [
  LEVEL9_INTRO_STEP,
  ANCHORS_STEP,
  STORY_MIX_STEP,
  ESSAY_MIX_STEP,
  PRESSURE_STEP,
];

/** Playable steps only. */
export const LEVEL_9_LESSON_STEPS: Readonly<Record<string, ChatLessonStep>> = Object.fromEntries(
  ALL_LEVEL_9_STEPS.filter((step) => step.status !== "draft").map((step) => [step.id, step]),
);

/**
 * Each lesson is followed on the map by its playground (attached by `afterStepId`), so the level
 * reads as 7 stops: Start Here, 4 topics (lesson + playground), the Mix Kit and the Final Test.
 *
 * The Mix Kit is playground-only. Its `afterStepId` is the Pressure Traps lesson and it is
 * registered after the Pressure playground, so it attaches right after that playground.
 * It must not also be listed here as an explicit node, or the map would show it twice.
 */
export const LEVEL_9: ChatLessonLevel = {
  id: "level-9",
  label: "Level 9",
  title: { en: "Mixed Tense Boss", bn: "মিক্সড টেনস বস" },
  nodes: [
    { id: "welcome", icon: "welcome", stepId: LEVEL9_INTRO_STEP.id, title: LEVEL9_INTRO_STEP.title },
    { id: "anchors", icon: "number", stepId: ANCHORS_STEP.id, title: { en: "Five Anchors", bn: "পাঁচটি অ্যাঙ্কর" } },
    { id: "story-mix", icon: "verb", stepId: STORY_MIX_STEP.id, title: { en: "Story Mix", bn: "Story Mix" } },
    { id: "essay-mix", icon: "formula", stepId: ESSAY_MIX_STEP.id, title: { en: "Essay Mix", bn: "Essay Mix" } },
    { id: "pressure", icon: "order", stepId: PRESSURE_STEP.id, title: { en: "Pressure Traps", bn: "প্রেশার ফাঁদ" } },
    {
      id: FINAL_TEST_NODE_ID,
      icon: "test",
      stepId: LEVEL_9_FINAL_TEST.id,
      requiresAll: true,
      title: { en: "Level 9 Final Test", bn: "লেভেল 9 ফাইনাল টেস্ট" },
    },
  ],
};
