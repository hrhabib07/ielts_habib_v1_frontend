"use client";

import { useCallback, useMemo } from "react";
import { ChatLessonPlayer } from "@/src/features/chat-lesson/components/ChatLessonPlayer";
import { useMissionStore } from "@/src/features/chat-lesson/hooks/useMissionStore";
import type { StepAudio } from "@/src/features/chat-lesson/hooks/useLessonSpeech";
import type { ChatLessonState } from "@/src/features/chat-lesson/lib/chatLessonReducer";
import { seedLessonAfterChunk } from "@/src/features/chat-lesson/lib/lessonResume";
import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { useLearner } from "@/src/features/learner/LearnerContext";
import { GenderGate } from "@/src/features/learner/components/GenderGate";
import {
  allInterleaveRoundsDone,
  interleaveAfterChunk,
  interleaveLinksForStep,
  interleavePlayHref,
} from "@/src/features/learner/lib/interleave";
import {
  getInterleaveRoundsDone,
  isInterleaveRoundDone,
  saveInterleaveLessonScore,
} from "@/src/features/learner/lib/interleaveProgress";
import { nextAfterContent } from "@/src/features/learner/lib/nextContent";
import { personalizeDeep } from "@/src/features/learner/lib/personalize";
import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";

/** Plays one lesson for the current learner and saves the score to the mission store. */
export function LabStepPlayer({
  step,
  audio,
  levelHref,
}: {
  step: ChatLessonStep;
  audio?: StepAudio;
  levelHref: string;
}) {
  const { saveResult, results } = useMissionStore();
  const learner = useLearner();
  const personal = useMemo(() => personalizeDeep(step, learner), [step, learner]);
  const stepHref = useCallback((stepId: string) => `${levelHref}/${stepId}`, [levelHref]);

  const skippedPlaygroundId = useMemo(() => {
    const playgroundNext = nextAfterContent(step.id);
    if (
      playgroundNext?.kind === "playground" &&
      allInterleaveRoundsDone(step.id, getInterleaveRoundsDone(playgroundNext.stepId))
    ) {
      return playgroundNext.stepId;
    }
    return null;
  }, [step.id]);

  const nextPlayHref = useMemo(() => {
    // Note→game already covered every round: credit the playground and open the next stop.
    if (skippedPlaygroundId) {
      const afterPlay = nextAfterContent(skippedPlaygroundId);
      return afterPlay ? stepHref(afterPlay.stepId) : levelHref;
    }
    const next = nextAfterContent(step.id);
    return next ? stepHref(next.stepId) : null;
  }, [step.id, levelHref, stepHref, skippedPlaygroundId]);

  const handleComplete = useCallback(
    (score: number, max: number) => {
      saveResult(step.id, score, max);
      if (skippedPlaygroundId && !results[skippedPlaygroundId]) {
        const rounds = interleaveLinksForStep(step.id).length;
        saveResult(skippedPlaygroundId, rounds, rounds);
      }
    },
    [saveResult, step.id, skippedPlaygroundId, results],
  );

  const playAfterChunk = useCallback(
    (chunkId: string) => {
      const link = interleaveAfterChunk(step.id, chunkId);
      if (!link) return null;
      if (isInterleaveRoundDone(link.playgroundId, link.roundId)) return null;
      return interleavePlayHref(link, step.id, levelHref);
    },
    [step.id, levelHref],
  );

  const replayAfterChunk = useCallback(
    (chunkId: string) => {
      const link = interleaveAfterChunk(step.id, chunkId);
      if (!link) return null;
      return interleavePlayHref(link, step.id, levelHref);
    },
    [step.id, levelHref],
  );

  const onLeaveChunkForPlay = useCallback(
    (chunkIndex: number, lessonState: ChatLessonState) => {
      const score = Object.values(lessonState.points).reduce<number>((sum, p) => sum + p, 0);
      const max = personal.chunks.flatMap((c) => c.questions).length;
      saveInterleaveLessonScore(step.id, score, max);
      // Park on the next note. Last note → game finishes the topic without reopening the lesson.
      if (chunkIndex + 1 < personal.chunks.length) {
        seedLessonAfterChunk(personal, chunkIndex, lessonState);
      }
    },
    [personal, step.id],
  );

  const skipHref = RELEASE_V2_UI_ENABLED ? `${levelHref}/test-out` : null;

  return (
    <GenderGate>
      <ChatLessonPlayer
        step={personal}
        audio={audio}
        backHref={levelHref}
        nextPlayHref={nextPlayHref}
        playAfterChunk={playAfterChunk}
        replayAfterChunk={replayAfterChunk}
        onLeaveChunkForPlay={onLeaveChunkForPlay}
        onComplete={handleComplete}
        skipHref={skipHref}
      />
    </GenderGate>
  );
}
