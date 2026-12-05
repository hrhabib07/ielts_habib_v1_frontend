"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LabStepPlayer } from "@/src/features/chat-lesson/components/LabStepPlayer";
import { LevelMap } from "@/src/features/chat-lesson/components/LevelMap";
import { useLessonLanguage } from "@/src/features/chat-lesson/hooks/useLessonLanguage";
import { useMissionStore } from "@/src/features/chat-lesson/hooks/useMissionStore";
import { FinalTestPlayer } from "@/src/features/final-test/components/FinalTestPlayer";
import {
  FinalTestStoreProvider,
  type FinalTestStore,
} from "@/src/features/final-test/hooks/useFinalTestStore";
import type { FinalTestResult } from "@/src/features/final-test/types";
import { AddressPrompt, NameStep } from "@/src/features/guest/components/GuestScreens";
import { LearnerProfileHost } from "@/src/features/learner/components/LearnerProfileCard";
import {
  MissionShell,
  type MissionShellContext,
} from "@/src/features/learner/components/MissionShell";
import { PhotoPrompt } from "@/src/features/learner/components/PhotoPrompt";
import {
  isPlayableLevelId,
  levelCatalog,
  type PlayableLevelId,
} from "@/src/features/learner/lib/levelCatalog";
import { UNLOCK_HREF } from "@/src/features/learner/lib/routes";
import { LabPlaygroundPlayer } from "@/src/features/playground/components/LabPlaygroundPlayer";
import { PLAYGROUNDS } from "@/src/features/playground/content";
import {
  saveChatMissionFinalTestAnswers,
  startChatMissionFinalTest,
  submitChatMissionFinalTest,
} from "@/src/lib/api/chatMission";
import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";

const PHOTO_PROMPT_DELAY_MS = 2800;
const ADDRESS_PROMPT_DELAY_MS = 1600;
const MAX_PHOTO_PROMPTS = 2;

function Redirect({ href }: { href: string }) {
  const router = useRouter();
  useEffect(() => {
    router.replace(href);
  }, [href, router]);
  return null;
}

function NameGate({ ctx }: { ctx: MissionShellContext }) {
  const lang = useLessonLanguage();
  return (
    <NameStep
      lang={lang}
      suggested={ctx.state.suggestedNameEn}
      onSave={async (nicknameEn) => {
        await ctx.saveProfile({ nicknameEn });
      }}
    />
  );
}

function useLevelFinalTestStore(ctx: MissionShellContext, testId: string): FinalTestStore {
  const raw = ctx.state.finalTests?.[testId];
  const record = {
    official: (raw?.official as FinalTestResult | null) ?? null,
    officialAttemptCount: raw?.officialAttemptCount ?? (raw?.official ? 1 : 0),
    inProgress: raw?.inProgress ?? null,
    practiceBest: raw?.practiceBest ?? null,
    practiceCount: raw?.practiceCount ?? 0,
  };
  const { patchState } = ctx;

  return useMemo(
    () => ({
      record,
      startOfficial: async (attempt) => {
        const started = await startChatMissionFinalTest({
          testId,
          order: attempt.order,
          optionOrder: attempt.optionOrder,
        });
        patchState((current) => {
          const prev = current.finalTests?.[testId];
          return {
            ...current,
            finalTests: {
              ...(current.finalTests ?? {}),
              [testId]: {
                official: prev?.official ?? null,
                officialAttemptCount: prev?.officialAttemptCount ?? (prev?.official ? 1 : 0),
                inProgress: started,
                practiceBest: prev?.practiceBest ?? null,
                practiceCount: prev?.practiceCount ?? 0,
              },
            },
          };
        });
        return started;
      },
      saveOfficialAnswers: (answers) => {
        patchState((current) => {
          const prev = current.finalTests?.[testId];
          if (!prev?.inProgress) return current;
          return {
            ...current,
            finalTests: {
              ...(current.finalTests ?? {}),
              [testId]: { ...prev, inProgress: { ...prev.inProgress, answers } },
            },
          };
        });
        void saveChatMissionFinalTestAnswers(testId, answers).catch(() => undefined);
      },
      submitOfficial: async (result) => {
        const saved = await submitChatMissionFinalTest({
          testId,
          official: true,
          result: {
            score: result.score,
            max: result.max,
            sections: result.sections as Record<string, { score: number; max: number }>,
            answers: result.answers,
            timedOut: result.timedOut,
            order: result.order,
          },
        });
        const attemptResult = (saved.attempt ?? result) as FinalTestResult;
        patchState((current) => ({
          ...current,
          finalTests: {
            ...(current.finalTests ?? {}),
            [testId]: {
              official: saved.official,
              officialAttemptCount: saved.officialAttemptCount,
              inProgress: null,
              practiceBest: saved.practiceBest,
              practiceCount: saved.practiceCount,
            },
          },
          results: saved.official
            ? {
                ...current.results,
                [testId]: {
                  score: saved.official.score,
                  max: saved.official.max,
                  completedAt: saved.official.submittedAt,
                },
              }
            : current.results,
        }));
        return attemptResult;
      },
      recordPractice: (result) => {
        void submitChatMissionFinalTest({
          testId,
          official: false,
          result: {
            score: result.score,
            max: result.max,
            sections: result.sections as Record<string, { score: number; max: number }>,
            answers: result.answers,
            timedOut: result.timedOut,
            order: result.order,
          },
        })
          .then((saved) =>
            patchState((current) => ({
              ...current,
              finalTests: {
                ...(current.finalTests ?? {}),
                [testId]: {
                  official: current.finalTests?.[testId]?.official ?? null,
                  officialAttemptCount:
                    current.finalTests?.[testId]?.officialAttemptCount ??
                    (current.finalTests?.[testId]?.official ? 1 : 0),
                  inProgress: current.finalTests?.[testId]?.inProgress ?? null,
                  practiceBest: saved.practiceBest,
                  practiceCount: saved.practiceCount,
                },
              },
            })),
          )
          .catch(() => undefined);
      },
    }),
    [
      record.official,
      record.officialAttemptCount,
      record.inProgress,
      record.practiceBest,
      record.practiceCount,
      testId,
      patchState,
    ],
  );
}

function MapScreen({ ctx, levelId }: { ctx: MissionShellContext; levelId: PlayableLevelId }) {
  const params = useSearchParams();
  const lang = useLessonLanguage();
  const entry = levelCatalog(levelId);
  const completed = params.get("completed");
  const { level, summaries } = useMemo(() => entry.builtIn(entry.stepHref), [entry]);
  const celebrateStepId = completed && summaries[completed] ? completed : null;
  const [promptOpen, setPromptOpen] = useState(false);
  const [addressOpen, setAddressOpen] = useState(false);

  const learnerData = ctx.state.learner;
  const gamesDone = Object.keys(ctx.state.results).some((id) => id.startsWith(entry.playgroundPrefix));
  const wantsAddress = Boolean(learnerData) && learnerData?.addressAs === null && gamesDone;
  const wantsPhoto =
    !wantsAddress &&
    Boolean(celebrateStepId && PLAYGROUNDS[celebrateStepId]) &&
    Boolean(learnerData) &&
    !learnerData?.photoUrl &&
    (learnerData?.photoPromptCount ?? 0) < MAX_PHOTO_PROMPTS;

  useEffect(() => {
    if (!wantsAddress) return;
    const timer = window.setTimeout(() => setAddressOpen(true), ADDRESS_PROMPT_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [wantsAddress]);

  useEffect(() => {
    if (!wantsPhoto) return;
    const timer = window.setTimeout(() => setPromptOpen(true), PHOTO_PROMPT_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [wantsPhoto]);

  if (!ctx.learner) return <NameGate ctx={ctx} />;

  return (
    <>
      <LevelMap
        level={level}
        summaries={summaries}
        celebrateStepId={celebrateStepId}
        contentSource="built-in"
        backHref="/player"
        testOutHref={RELEASE_V2_UI_ENABLED ? `/player/level/${levelId}/test-out` : undefined}
      />
      <LearnerProfileHost />
      {addressOpen ? (
        <AddressPrompt
          lang={lang}
          name={ctx.learner.nicknameEn}
          onPick={async (addressAs) => {
            await ctx.saveProfile({ addressAs });
            setAddressOpen(false);
          }}
          onSkip={() => setAddressOpen(false)}
        />
      ) : null}
      {promptOpen ? (
        <PhotoPrompt
          learner={ctx.learner}
          lang={lang}
          onUpload={ctx.uploadPhoto}
          onLater={() => {
            setPromptOpen(false);
            void ctx.dismissPhotoPrompt().catch(() => undefined);
          }}
          onClose={() => setPromptOpen(false)}
        />
      ) : null}
    </>
  );
}

function StepScreen({
  ctx,
  levelId,
  stepId,
}: {
  ctx: MissionShellContext;
  levelId: PlayableLevelId;
  stepId: string;
}) {
  const { isPaywalled } = useMissionStore();
  const search = useSearchParams();
  const entry = levelCatalog(levelId);
  const interleaveOn = search.get("interleave") === "1" && Boolean(search.get("round"));
  const interleaveRound = search.get("round");
  const interleaveReturn = search.get("returnStep");
  const replayOn = search.get("replay") === "1";
  const finalTestStore = useLevelFinalTestStore(ctx, entry.finalTest.id);

  if (!ctx.learner) return <NameGate ctx={ctx} />;

  const playground = PLAYGROUNDS[stepId];
  if (playground?.playground.id.startsWith(entry.playgroundPrefix)) {
    const lessonId = playground.playground.afterStepId;
    const pairedLesson = lessonId ? entry.lessons[lessonId] : undefined;
    if (pairedLesson && !ctx.state.results[lessonId] && !interleaveOn && !replayOn) {
      return <Redirect href={entry.stepHref(lessonId)} />;
    }
    if (isPaywalled(stepId)) return <Redirect href={UNLOCK_HREF} />;
    if (interleaveOn && interleaveRound && interleaveReturn) {
      return (
        <LabPlaygroundPlayer
          playgroundId={stepId}
          levelHref={entry.baseHref}
          trackAnswers
          interleave={{
            roundId: interleaveRound,
            returnStepId: interleaveReturn,
            lessonStepId: playground.playground.afterStepId ?? interleaveReturn,
          }}
        />
      );
    }
    return <LabPlaygroundPlayer playgroundId={stepId} levelHref={entry.baseHref} trackAnswers />;
  }

  if (stepId === entry.finalTest.id) {
    if (isPaywalled(stepId)) return <Redirect href={UNLOCK_HREF} />;
    return (
      <FinalTestStoreProvider store={finalTestStore}>
        <FinalTestPlayer
          test={entry.finalTest}
          backHref={entry.baseHref}
          practiceHref={entry.stepHref}
        />
      </FinalTestStoreProvider>
    );
  }

  const step = entry.lessons[stepId];
  if (!step) return <Redirect href={entry.baseHref} />;
  if (isPaywalled(stepId)) return <Redirect href={UNLOCK_HREF} />;
  return <LabStepPlayer step={step} levelHref={entry.baseHref} />;
}

export function LevelMapPage({ levelId }: { levelId: string }) {
  if (!isPlayableLevelId(levelId)) return <Redirect href="/player" />;
  return <MissionShell>{(ctx) => <MapScreen ctx={ctx} levelId={levelId} />}</MissionShell>;
}

export function LevelStepPage({ levelId, stepId }: { levelId: string; stepId: string }) {
  if (!isPlayableLevelId(levelId)) return <Redirect href="/player" />;
  return (
    <MissionShell>{(ctx) => <StepScreen ctx={ctx} levelId={levelId} stepId={stepId} />}</MissionShell>
  );
}

/** @deprecated Prefer LevelMapPage({ levelId: "level-2" }) */
export function Level2MapPage() {
  return <LevelMapPage levelId="level-2" />;
}

/** @deprecated Prefer LevelStepPage */
export function Level2StepPage({ stepId }: { stepId: string }) {
  return <LevelStepPage levelId="level-2" stepId={stepId} />;
}
