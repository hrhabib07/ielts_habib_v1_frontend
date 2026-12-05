"use client";

import { useMemo } from "react";
import Link from "next/link";
import { FinalTestPlayer } from "@/src/features/final-test/components/FinalTestPlayer";
import {
  FinalTestStoreProvider,
  type FinalTestStore,
} from "@/src/features/final-test/hooks/useFinalTestStore";
import { LEVEL_10_FINAL_TEST } from "@/src/features/final-test/content/level10FinalTest";
import type { FinalTestResult } from "@/src/features/final-test/types";
import {
  MissionShell,
  type MissionShellContext,
} from "@/src/features/learner/components/MissionShell";
import {
  saveChatMissionFinalTestAnswers,
  startChatMissionFinalTest,
  submitChatMissionFinalTest,
} from "@/src/lib/api/chatMission";
import { graduateReleaseLevel10 } from "@/src/lib/api/release";
import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";
import {
  GAME_CARD,
  GAME_EYEBROW,
  GAME_PAGE,
  GAME_SECONDARY_BTN,
} from "@/src/lib/game-chrome";
import { LANG_FACE } from "@/src/features/chat-lesson/lib/uiCopy";
import { useLessonLanguage } from "@/src/features/chat-lesson/hooks/useLessonLanguage";
import { cn } from "@/lib/utils";

const TEST_ID = LEVEL_10_FINAL_TEST.id;
const BACK = "/player";

function practiceHref(id: string): string {
  if (id.startsWith("level-1-")) return `/player/mission-1/${id}`;
  const match = /^(level-\d+)/.exec(id);
  if (match) return `/player/level/${match[1]}/${id}`;
  return "/player";
}

function useLevel10FinalTestStore(ctx: MissionShellContext): FinalTestStore {
  const raw = ctx.state.finalTests?.[TEST_ID];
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
          testId: TEST_ID,
          order: attempt.order,
          optionOrder: attempt.optionOrder,
        });
        patchState((current) => {
          const prev = current.finalTests?.[TEST_ID];
          return {
            ...current,
            finalTests: {
              ...(current.finalTests ?? {}),
              [TEST_ID]: {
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
          const prev = current.finalTests?.[TEST_ID];
          if (!prev?.inProgress) return current;
          return {
            ...current,
            finalTests: {
              ...(current.finalTests ?? {}),
              [TEST_ID]: { ...prev, inProgress: { ...prev.inProgress, answers } },
            },
          };
        });
        void saveChatMissionFinalTestAnswers(TEST_ID, answers).catch(() => undefined);
      },
      submitOfficial: async (result) => {
        const saved = await submitChatMissionFinalTest({
          testId: TEST_ID,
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
            [TEST_ID]: {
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
                [TEST_ID]: {
                  score: saved.official.score,
                  max: saved.official.max,
                  completedAt: saved.official.submittedAt,
                },
              }
            : current.results,
        }));
        const passed =
          attemptResult.max > 0 && attemptResult.score / attemptResult.max >= LEVEL_10_FINAL_TEST.passMark;
        if (passed) {
          try {
            await graduateReleaseLevel10({
              scorePercent: Math.round((attemptResult.score / Math.max(1, attemptResult.max)) * 100),
            });
            if (typeof window !== "undefined") {
              window.location.assign("/player/graduation");
            }
          } catch {
            if (typeof window !== "undefined") {
              window.location.assign("/player/graduation?issue=1");
            }
          }
        }
        return attemptResult;
      },
      recordPractice: (result) => {
        void submitChatMissionFinalTest({
          testId: TEST_ID,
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
                [TEST_ID]: {
                  official: current.finalTests?.[TEST_ID]?.official ?? null,
                  officialAttemptCount:
                    current.finalTests?.[TEST_ID]?.officialAttemptCount ??
                    (current.finalTests?.[TEST_ID]?.official ? 1 : 0),
                  inProgress: current.finalTests?.[TEST_ID]?.inProgress ?? null,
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
      patchState,
    ],
  );
}

function BossScreen({ ctx }: { ctx: MissionShellContext }) {
  const store = useLevel10FinalTestStore(ctx);
  const lang = useLessonLanguage();
  const face = LANG_FACE[lang];
  return (
    <FinalTestStoreProvider store={store}>
      <div className={cn(GAME_PAGE, "px-4 py-6")}>
        <div className="mx-auto max-w-3xl space-y-4">
          <div className={cn(GAME_CARD, "p-5 sm:p-6")}>
            <p className={cn(face, GAME_EYEBROW, "text-amber-800")}>
              Level 10 · Tense Graduation
            </p>
            <h1 className={cn(face, "mt-2 text-2xl font-black text-slate-900")}>
              You learned 12 tenses. Now prove it.
            </h1>
            <p className={cn(face, "mt-2 text-sm font-semibold text-slate-600")}>
              New mixed questions · about 70% tenses, 30% basics. Pass at 70% (7/10). Weak topic tags send you back to
              the right level. Pass opens your certificate checkout.
            </p>
          </div>
          <FinalTestPlayer test={LEVEL_10_FINAL_TEST} backHref={BACK} practiceHref={practiceHref} />
        </div>
      </div>
    </FinalTestStoreProvider>
  );
}

export function Level10BossClient() {
  if (!RELEASE_V2_UI_ENABLED) {
    return (
      <main className={cn(GAME_PAGE, "px-4 py-16")}>
        <div className={cn(GAME_CARD, "mx-auto max-w-lg p-6 text-center")}>
          <h1 className="text-2xl font-black text-slate-900">Level 10 is not live yet</h1>
          <p className="mt-3 text-sm font-semibold text-slate-600">
            Turn on release tester mode to try Tense Graduation. Until then, keep testing Levels 1-9.
          </p>
          <Link href="/player" className={cn(GAME_SECONDARY_BTN, "mt-6")}>
            Back to levels
          </Link>
        </div>
      </main>
    );
  }

  return <MissionShell>{(ctx) => <BossScreen ctx={ctx} />}</MissionShell>;
}
