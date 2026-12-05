import type { StepSummary } from "@/src/features/chat-lesson/components/LevelMap";
import { FINAL_TEST_NODE_ID, LESSON_STEPS, LEVEL_1 } from "@/src/features/chat-lesson/content/level1";
import { LEVEL_2, LEVEL_2_LESSON_STEPS } from "@/src/features/chat-lesson/content/level2";
import { LEVEL_3, LEVEL_3_LESSON_STEPS } from "@/src/features/chat-lesson/content/level3";
import { LEVEL_4, LEVEL_4_LESSON_STEPS } from "@/src/features/chat-lesson/content/level4";
import { LEVEL_5, LEVEL_5_LESSON_STEPS } from "@/src/features/chat-lesson/content/level5";
import { LEVEL_6, LEVEL_6_LESSON_STEPS } from "@/src/features/chat-lesson/content/level6";
import { LEVEL_7, LEVEL_7_LESSON_STEPS } from "@/src/features/chat-lesson/content/level7";
import { LEVEL_8, LEVEL_8_LESSON_STEPS } from "@/src/features/chat-lesson/content/level8";
import { LEVEL_9, LEVEL_9_LESSON_STEPS } from "@/src/features/chat-lesson/content/level9";
import type { ChatLessonLevel, ChatLessonStep, LevelNode } from "@/src/features/chat-lesson/types";
import { LEVEL_2_FINAL_TEST } from "@/src/features/final-test/content/level2FinalTest";
import { LEVEL_3_FINAL_TEST } from "@/src/features/final-test/content/level3FinalTest";
import { LEVEL_4_FINAL_TEST } from "@/src/features/final-test/content/level4FinalTest";
import { LEVEL_5_FINAL_TEST } from "@/src/features/final-test/content/level5FinalTest";
import { LEVEL_6_FINAL_TEST } from "@/src/features/final-test/content/level6FinalTest";
import { LEVEL_7_FINAL_TEST } from "@/src/features/final-test/content/level7FinalTest";
import { LEVEL_8_FINAL_TEST } from "@/src/features/final-test/content/level8FinalTest";
import { LEVEL_9_FINAL_TEST } from "@/src/features/final-test/content/level9FinalTest";
import { MISSION_1_FINAL_TEST } from "@/src/features/final-test/content/mission1FinalTest";
import type { FinalTest } from "@/src/features/final-test/types";
import { ALL_PLAYGROUNDS } from "@/src/features/playground/content";
import { scoredItemCount } from "@/src/features/playground/lib/session";

export type HrefFor = (stepId: string) => string;

function summariesForLessons(
  lessons: Readonly<Record<string, ChatLessonStep>>,
  hrefFor: HrefFor,
): Record<string, StepSummary> {
  return Object.fromEntries(
    Object.values(lessons).map((step) => [
      step.id,
      {
        href: hrefFor(step.id),
        stepLabel: step.stepLabel,
        parts: step.chunks.length,
        questions: step.chunks.reduce((sum, chunk) => sum + chunk.questions.length, 0),
      },
    ]),
  );
}

export function builtInSummaries(hrefFor: HrefFor): Record<string, StepSummary> {
  return summariesForLessons(LESSON_STEPS, hrefFor);
}

/**
 * Each playground sits right after the lesson step it practises and must be passed before the next
 * topic opens; the Final Test closes the level.
 */
export function withPlaygrounds(
  level: ChatLessonLevel,
  summaries: Record<string, StepSummary>,
  hrefFor: HrefFor,
  finalTest: FinalTest = MISSION_1_FINAL_TEST,
): { level: ChatLessonLevel; summaries: Record<string, StepSummary> } {
  const playgrounds = ALL_PLAYGROUNDS.filter((p) => p.id.startsWith(`${level.id}-playground-`));
  const playgroundIds = new Set(playgrounds.map((p) => p.id));
  const nodes = level.nodes.flatMap((raw) => {
    const node: LevelNode =
      raw.id === FINAL_TEST_NODE_ID
        ? { ...raw, stepId: finalTest.id, requiresAll: true }
        : raw.stepId && playgroundIds.has(raw.stepId)
          ? { ...raw, icon: "playground" }
          : raw;
    const attached = playgrounds.filter((p) => node.stepId && p.afterStepId === node.stepId);
    return [
      node,
      ...attached.map((p) => ({
        id: p.id,
        icon: "playground" as const,
        stepId: p.id,
        title: p.title,
      })),
    ];
  });
  const extra = Object.fromEntries(
    playgrounds.map((p) => [
      p.id,
      {
        href: hrefFor(p.id),
        stepLabel: "Playground",
        parts: p.rounds.length,
        questions: scoredItemCount(p),
        kind: "playground" as const,
        passMark: p.passMark,
      },
    ]),
  );
  const finalTestSummary: StepSummary = {
    href: hrefFor(finalTest.id),
    stepLabel: "Final Test",
    parts: finalTest.sections.length,
    questions: finalTest.questionsPerAttempt ?? finalTest.questions.length,
    kind: "test",
    passMark: finalTest.passMark,
  };
  return {
    level: { ...level, nodes },
    summaries: { ...summaries, ...extra, [finalTest.id]: finalTestSummary },
  };
}

/** The level as bundled with the app (no database), with links built by `hrefFor`. */
export function builtInLevel(hrefFor: HrefFor) {
  return withPlaygrounds(LEVEL_1, builtInSummaries(hrefFor), hrefFor, MISSION_1_FINAL_TEST);
}

export function builtInLevel2(hrefFor: HrefFor) {
  return withPlaygrounds(
    LEVEL_2,
    summariesForLessons(LEVEL_2_LESSON_STEPS, hrefFor),
    hrefFor,
    LEVEL_2_FINAL_TEST,
  );
}

export function builtInLevel3(hrefFor: HrefFor) {
  return withPlaygrounds(
    LEVEL_3,
    summariesForLessons(LEVEL_3_LESSON_STEPS, hrefFor),
    hrefFor,
    LEVEL_3_FINAL_TEST,
  );
}

export function builtInLevel4(hrefFor: HrefFor) {
  return withPlaygrounds(
    LEVEL_4,
    summariesForLessons(LEVEL_4_LESSON_STEPS, hrefFor),
    hrefFor,
    LEVEL_4_FINAL_TEST,
  );
}

export function builtInLevel5(hrefFor: HrefFor) {
  return withPlaygrounds(
    LEVEL_5,
    summariesForLessons(LEVEL_5_LESSON_STEPS, hrefFor),
    hrefFor,
    LEVEL_5_FINAL_TEST,
  );
}

export function builtInLevel6(hrefFor: HrefFor) {
  return withPlaygrounds(
    LEVEL_6,
    summariesForLessons(LEVEL_6_LESSON_STEPS, hrefFor),
    hrefFor,
    LEVEL_6_FINAL_TEST,
  );
}

export function builtInLevel7(hrefFor: HrefFor) {
  return withPlaygrounds(
    LEVEL_7,
    summariesForLessons(LEVEL_7_LESSON_STEPS, hrefFor),
    hrefFor,
    LEVEL_7_FINAL_TEST,
  );
}

export function builtInLevel8(hrefFor: HrefFor) {
  return withPlaygrounds(
    LEVEL_8,
    summariesForLessons(LEVEL_8_LESSON_STEPS, hrefFor),
    hrefFor,
    LEVEL_8_FINAL_TEST,
  );
}

export function builtInLevel9(hrefFor: HrefFor) {
  return withPlaygrounds(
    LEVEL_9,
    summariesForLessons(LEVEL_9_LESSON_STEPS, hrefFor),
    hrefFor,
    LEVEL_9_FINAL_TEST,
  );
}
