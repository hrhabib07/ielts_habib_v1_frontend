import {
  FINAL_TEST_NODE_ID,
  LESSON_STEPS,
  LEVEL_1,
} from "@/src/features/chat-lesson/content/level1";
import { LEVEL_2, LEVEL_2_LESSON_STEPS } from "@/src/features/chat-lesson/content/level2";
import { LEVEL_3, LEVEL_3_LESSON_STEPS } from "@/src/features/chat-lesson/content/level3";
import { LEVEL_4, LEVEL_4_LESSON_STEPS } from "@/src/features/chat-lesson/content/level4";
import { LEVEL_5, LEVEL_5_LESSON_STEPS } from "@/src/features/chat-lesson/content/level5";
import { LEVEL_6, LEVEL_6_LESSON_STEPS } from "@/src/features/chat-lesson/content/level6";
import { LEVEL_7, LEVEL_7_LESSON_STEPS } from "@/src/features/chat-lesson/content/level7";
import { LEVEL_8, LEVEL_8_LESSON_STEPS } from "@/src/features/chat-lesson/content/level8";
import { LEVEL_9, LEVEL_9_LESSON_STEPS } from "@/src/features/chat-lesson/content/level9";
import type { Bilingual, ChatLessonLevel } from "@/src/features/chat-lesson/types";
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
import type { Playground } from "@/src/features/playground/types";

export type NextMissionContent = {
  stepId: string;
  title: Bilingual;
  kind: "lesson" | "playground" | "final_test";
  /** Map stops finished once the learner starts this next content (1-based display uses this). */
  topicsDone: number;
  topicsTotal: number;
};

type LevelPack = {
  level: ChatLessonLevel;
  lessons: Readonly<Record<string, ChatLessonStepLike>>;
  finalTest: FinalTest;
  playgrounds: readonly Playground[];
};

type ChatLessonStepLike = { id: string };

function packForStep(stepId: string): LevelPack {
  if (stepId.startsWith("level-9-")) {
    return {
      level: LEVEL_9,
      lessons: LEVEL_9_LESSON_STEPS,
      finalTest: LEVEL_9_FINAL_TEST,
      playgrounds: ALL_PLAYGROUNDS.filter((game) => game.id.startsWith("level-9-playground-")),
    };
  }
  if (stepId.startsWith("level-8-")) {
    return {
      level: LEVEL_8,
      lessons: LEVEL_8_LESSON_STEPS,
      finalTest: LEVEL_8_FINAL_TEST,
      playgrounds: ALL_PLAYGROUNDS.filter((game) => game.id.startsWith("level-8-playground-")),
    };
  }
  if (stepId.startsWith("level-7-")) {
    return {
      level: LEVEL_7,
      lessons: LEVEL_7_LESSON_STEPS,
      finalTest: LEVEL_7_FINAL_TEST,
      playgrounds: ALL_PLAYGROUNDS.filter((game) => game.id.startsWith("level-7-playground-")),
    };
  }
  if (stepId.startsWith("level-6-")) {
    return {
      level: LEVEL_6,
      lessons: LEVEL_6_LESSON_STEPS,
      finalTest: LEVEL_6_FINAL_TEST,
      playgrounds: ALL_PLAYGROUNDS.filter((game) => game.id.startsWith("level-6-playground-")),
    };
  }
  if (stepId.startsWith("level-5-")) {
    return {
      level: LEVEL_5,
      lessons: LEVEL_5_LESSON_STEPS,
      finalTest: LEVEL_5_FINAL_TEST,
      playgrounds: ALL_PLAYGROUNDS.filter((game) => game.id.startsWith("level-5-playground-")),
    };
  }
  if (stepId.startsWith("level-4-")) {
    return {
      level: LEVEL_4,
      lessons: LEVEL_4_LESSON_STEPS,
      finalTest: LEVEL_4_FINAL_TEST,
      playgrounds: ALL_PLAYGROUNDS.filter((game) => game.id.startsWith("level-4-playground-")),
    };
  }
  if (stepId.startsWith("level-3-")) {
    return {
      level: LEVEL_3,
      lessons: LEVEL_3_LESSON_STEPS,
      finalTest: LEVEL_3_FINAL_TEST,
      playgrounds: ALL_PLAYGROUNDS.filter((game) => game.id.startsWith("level-3-playground-")),
    };
  }
  if (stepId.startsWith("level-2-")) {
    return {
      level: LEVEL_2,
      lessons: LEVEL_2_LESSON_STEPS,
      finalTest: LEVEL_2_FINAL_TEST,
      playgrounds: ALL_PLAYGROUNDS.filter((game) => game.id.startsWith("level-2-playground-")),
    };
  }
  return {
    level: LEVEL_1,
    lessons: LESSON_STEPS,
    finalTest: MISSION_1_FINAL_TEST,
    playgrounds: ALL_PLAYGROUNDS.filter((game) => game.id.startsWith("level-1-playground-")),
  };
}

function playgroundAfterLesson(lessonId: string, playgrounds: readonly Playground[]) {
  return playgrounds.find((game) => game.afterStepId === lessonId) ?? null;
}

function nodeIndexFor(stepId: string, pack: LevelPack): number {
  const { level, finalTest, playgrounds } = pack;
  const direct = level.nodes.findIndex(
    (node) =>
      node.stepId === stepId || (node.id === FINAL_TEST_NODE_ID && stepId === finalTest.id),
  );
  if (direct >= 0) return direct;

  const playground = playgrounds.find((game) => game.id === stepId);
  if (!playground) return -1;

  const asOwnNode = level.nodes.findIndex((node) => node.stepId === stepId);
  if (asOwnNode >= 0) return asOwnNode;

  // Playgrounds attached after a lesson: walk attached order for the same afterStepId.
  const attached = playgrounds.filter((game) => game.afterStepId === playground.afterStepId);
  const attachedIndex = attached.findIndex((game) => game.id === stepId);
  if (attachedIndex > 0) {
    // Treat later attached playgrounds as coming after the lesson node for "next" math.
    const lessonIdx = level.nodes.findIndex((node) => node.stepId === playground.afterStepId);
    if (lessonIdx >= 0) return lessonIdx;
  }

  return level.nodes.findIndex((node) => node.stepId === playground.afterStepId);
}

function fromNode(
  index: number,
  topicsDone: number,
  pack: LevelPack,
): NextMissionContent | null {
  const node = pack.level.nodes[index];
  if (!node) return null;
  const topicsTotal = pack.level.nodes.length;

  if (node.id === FINAL_TEST_NODE_ID) {
    return {
      stepId: pack.finalTest.id,
      title: node.title,
      kind: "final_test",
      topicsDone,
      topicsTotal,
    };
  }
  if (!node.stepId) return null;

  if (pack.playgrounds.some((game) => game.id === node.stepId)) {
    return {
      stepId: node.stepId,
      title: node.title,
      kind: "playground",
      topicsDone,
      topicsTotal,
    };
  }

  return {
    stepId: node.stepId,
    title: node.title,
    kind: "lesson",
    topicsDone,
    topicsTotal,
  };
}

/**
 * What the learner should open next after finishing this lesson or playground.
 * Lessons with a matching playground go there first; otherwise the next map stop.
 * When several playgrounds share one afterStepId (Agreement + Word Kit), finishing one
 * advances to the next attached playground before the following map node.
 */
export function nextAfterContent(stepId: string): NextMissionContent | null {
  const pack = packForStep(stepId);
  const topicsTotal = pack.level.nodes.length;
  const asLesson = pack.lessons[stepId];
  if (asLesson) {
    const playground = playgroundAfterLesson(stepId, pack.playgrounds);
    if (playground) {
      const idx = nodeIndexFor(stepId, pack);
      return {
        stepId: playground.id,
        title: playground.topic ?? playground.title,
        kind: "playground",
        topicsDone: Math.max(0, idx),
        topicsTotal,
      };
    }
  }

  const asPlayground = pack.playgrounds.find((game) => game.id === stepId);
  if (asPlayground) {
    const attached = pack.playgrounds.filter((game) => game.afterStepId === asPlayground.afterStepId);
    const at = attached.findIndex((game) => game.id === stepId);
    const nextAttached = at >= 0 ? attached[at + 1] : undefined;
    if (nextAttached) {
      const idx = nodeIndexFor(stepId, pack);
      return {
        stepId: nextAttached.id,
        title: nextAttached.topic ?? nextAttached.title,
        kind: "playground",
        topicsDone: Math.max(0, idx + 1),
        topicsTotal,
      };
    }
  }

  const idx = nodeIndexFor(stepId, pack);
  if (idx < 0) return null;
  return fromNode(idx + 1, idx + 1, pack);
}
