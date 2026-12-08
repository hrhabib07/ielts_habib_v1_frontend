"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useMissionStore } from "@/src/features/chat-lesson/hooks/useMissionStore";
import { useLearner } from "@/src/features/learner/LearnerContext";
import { GenderGate } from "@/src/features/learner/components/GenderGate";
import {
  allInterleaveRoundsDone,
  interleaveLinksForStep,
} from "@/src/features/learner/lib/interleave";
import {
  getInterleaveRoundsDone,
  markInterleaveRoundDone,
  takeInterleaveLessonScore,
} from "@/src/features/learner/lib/interleaveProgress";
import { nextAfterContent } from "@/src/features/learner/lib/nextContent";
import { personalizeDeep } from "@/src/features/learner/lib/personalize";
import { GameLoading } from "@/src/features/playground/components/GameLoading";
import { PlaygroundPlayer } from "@/src/features/playground/components/PlaygroundPlayer";
import { usePlaygroundEntry } from "@/src/features/playground/hooks/usePlaygroundEntry";
import { flushAnswers, trackAnswer, type AnswerEvent } from "@/src/features/playground/lib/answerTracker";
import { resumePoint, type ResumePoint } from "@/src/features/playground/lib/session";
import { recordPlayMistake } from "@/src/features/habit/lib/recordFromPlay";
import { syncHabitLevelComplete } from "@/src/features/habit/lib/syncHabit";

/** Play only the first rounds and save the score under its own id (the free taste of a paid game). */
export type PlaygroundTaste = {
  rounds: number;
  resultId: string;
  onContinue: (passed: boolean) => void;
};

/** One note → one round, then return to the lesson (Mission 1 interleave). */
export type PlaygroundInterleave = {
  roundId: string;
  returnStepId: string;
  lessonStepId: string;
};

/**
 * Plays one playground for the current learner and saves a passing score to the mission store.
 * After a pass, Continue opens the next topic instead of dumping to the map.
 * Rounds already finished during note→game interleave are skipped on the full playground.
 */
export function LabPlaygroundPlayer({
  playgroundId,
  levelHref,
  trackAnswers = false,
  taste,
  interleave,
}: {
  playgroundId: string;
  levelHref: string;
  trackAnswers?: boolean;
  taste?: PlaygroundTaste;
  interleave?: PlaygroundInterleave;
}) {
  const router = useRouter();
  const search = useSearchParams();
  const forceReplay = search.get("replay") === "1";
  const loaded = usePlaygroundEntry(playgroundId);
  const entry = loaded?.entry ?? null;
  const { saveResult, partials, results } = useMissionStore();
  const learner = useLearner();
  const tasteRounds = taste?.rounds ?? null;
  const stepHref = useCallback((stepId: string) => `${levelHref}/${stepId}`, [levelHref]);

  const doneInterleaveRounds = useMemo(
    () => (forceReplay || interleave || taste ? [] : getInterleaveRoundsDone(playgroundId)),
    [forceReplay, interleave, taste, playgroundId],
  );

  const playground = useMemo(() => {
    if (!entry) return null;
    let game = entry.playground;
    if (interleave) {
      const round = game.rounds.find((r) => r.id === interleave.roundId);
      game = round ? { ...game, rounds: [round] } : game;
    } else if (tasteRounds) {
      game = { ...game, rounds: game.rounds.slice(0, tasteRounds) };
    } else if (doneInterleaveRounds.length > 0) {
      const remaining = game.rounds.filter((round) => !doneInterleaveRounds.includes(round.id));
      game = { ...game, rounds: remaining };
    }
    return personalizeDeep(game, learner);
  }, [entry, learner, tasteRounds, interleave, doneInterleaveRounds]);

  const allInterleaveAlreadyDone =
    !forceReplay &&
    !interleave &&
    !taste &&
    Boolean(entry) &&
    entry !== null &&
    doneInterleaveRounds.length > 0 &&
    entry.playground.rounds.every((round) => doneInterleaveRounds.includes(round.id));

  // Fresh replay: do not resume a half-finished attempt.
  const partial = forceReplay || taste || interleave ? undefined : partials[playgroundId];
  const [resumeOnOpen, setResumeOnOpen] = useState<{ id: string; point: ResumePoint | null } | null>(null);
  if (playground && playground.rounds.length > 0 && resumeOnOpen?.id !== playgroundId) {
    setResumeOnOpen({ id: playgroundId, point: partial ? resumePoint(playground.rounds, partial) : null });
  }
  const resume = resumeOnOpen?.id === playgroundId ? resumeOnOpen.point : null;
  const resultId = taste?.resultId ?? playgroundId;
  const next = useMemo(
    () => (taste || interleave || forceReplay ? null : nextAfterContent(playgroundId)),
    [taste, interleave, forceReplay, playgroundId],
  );

  /** Note journey already finished every round: credit the playground and move on (no replay). */
  useEffect(() => {
    if (!allInterleaveAlreadyDone || !entry) return;
    if (!results[playgroundId]) {
      const roundCount = entry.playground.rounds.length;
      saveResult(playgroundId, roundCount, roundCount);
    }
    const after = nextAfterContent(playgroundId);
    router.replace(after ? stepHref(after.stepId) : `${levelHref}?completed=${encodeURIComponent(playgroundId)}`);
  }, [allInterleaveAlreadyDone, entry, playgroundId, results, saveResult, router, stepHref, levelHref]);

  const handleComplete = useCallback(
    (score: number, max: number) => {
      if (interleave) {
        markInterleaveRoundDone(playgroundId, interleave.roundId);
        return;
      }
      // Residual playground: credit full topic once remaining rounds pass.
      if (doneInterleaveRounds.length > 0 && entry) {
        const totalRounds = entry.playground.rounds.length;
        saveResult(resultId, totalRounds, totalRounds);
      } else {
        saveResult(resultId, score, max);
      }
      if (trackAnswers) void flushAnswers();
      const levelMatch = /^level-(\d+)/i.exec(playgroundId);
      if (levelMatch && !interleave) {
        void syncHabitLevelComplete(Number(levelMatch[1]));
      }
    },
    [saveResult, resultId, trackAnswers, interleave, playgroundId, doneInterleaveRounds.length, entry],
  );

  const handleAnswerEvent = useCallback(
    (event: AnswerEvent) => {
      if (trackAnswers) trackAnswer(event);
      if (event.outcome === "wrong" || event.outcome === "revealed") {
        const levelMatch = /^level-(\d+)/i.exec(playgroundId);
        recordPlayMistake({
          level: levelMatch ? Number(levelMatch[1]) : 1,
          topic: playgroundId,
          promptEn: `${event.roundId} · ${event.itemId}`,
          wrongAnswer: event.picked ?? event.outcome,
          correctAnswer: event.itemId,
          itemKey: `${playgroundId}:${event.roundId}:${event.itemId}`,
        });
      }
    },
    [trackAnswers, playgroundId],
  );

  const handleContinue = useCallback(
    (passed: boolean) => {
      if (taste?.onContinue) {
        taste.onContinue(passed);
        return;
      }
      if (interleave) {
        if (!passed) {
          router.push(stepHref(interleave.returnStepId));
          return;
        }
        markInterleaveRoundDone(playgroundId, interleave.roundId);
        const done = getInterleaveRoundsDone(playgroundId);
        const lessonId = interleave.lessonStepId;
        const finishedAll = allInterleaveRoundsDone(lessonId, done);
        if (finishedAll) {
          const snap = takeInterleaveLessonScore(lessonId);
          if (snap) saveResult(lessonId, snap.score, snap.max);
          else saveResult(lessonId, 1, 1);
          const roundCount = interleaveLinksForStep(lessonId).length;
          saveResult(playgroundId, roundCount, roundCount);
          const after = nextAfterContent(playgroundId);
          router.push(after ? stepHref(after.stepId) : `${levelHref}?completed=${encodeURIComponent(playgroundId)}`);
          return;
        }
        router.push(stepHref(interleave.returnStepId));
        return;
      }
      if (passed && next) {
        router.push(stepHref(next.stepId));
        return;
      }
      router.push(
        passed ? `${levelHref}?completed=${encodeURIComponent(playgroundId)}` : levelHref,
      );
    },
    [taste, interleave, next, router, levelHref, playgroundId, saveResult, stepHref],
  );

  useEffect(() => {
    if (!trackAnswers) return;
    return () => {
      void flushAnswers();
    };
  }, [trackAnswers]);

  if (!loaded) return <GameLoading />;
  if (!entry || !playground) return null;
  if (allInterleaveAlreadyDone) return <GameLoading />;
  if (playground.rounds.length === 0) return <GameLoading />;

  return (
    <GenderGate>
      <PlaygroundPlayer
        playground={playground}
        audio={entry.audio}
        backHref={interleave ? stepHref(interleave.returnStepId) : levelHref}
        onComplete={handleComplete}
        onAnswerEvent={handleAnswerEvent}
        onContinue={handleContinue}
        autoStart={Boolean(interleave)}
        skipFinishScreen={Boolean(interleave)}
        nextBridge={
          next
            ? {
                title: next.title,
                topicsDone: next.topicsDone,
                topicsTotal: next.topicsTotal,
              }
            : null
        }
        resume={resume}
      />
    </GenderGate>
  );
}
