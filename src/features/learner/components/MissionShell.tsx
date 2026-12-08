"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MissionStoreProvider, type MissionStore } from "@/src/features/chat-lesson/hooks/useMissionStore";
import type { StepResult } from "@/src/features/chat-lesson/hooks/useLabProgress";
import { useLessonLanguage } from "@/src/features/chat-lesson/hooks/useLessonLanguage";
import { LANG_FACE, pick } from "@/src/features/chat-lesson/lib/uiCopy";
import { MISSION_1_FINAL_TEST } from "@/src/features/final-test/content/mission1FinalTest";
import { FinalTestStoreProvider, type FinalTestStore } from "@/src/features/final-test/hooks/useFinalTestStore";
import type { FinalTestResult } from "@/src/features/final-test/types";
import { LearnerProvider, type LearnerActions, type LearnerProgress } from "@/src/features/learner/LearnerContext";
import { LEARNER_UI } from "@/src/features/learner/lib/copy";
import {
  learnerProgressOf,
  readLocalTestOutSkipped,
} from "@/src/features/learner/lib/learnerProgress";
import { toLearner } from "@/src/features/learner/lib/fromApi";
import { readMissionState, writeMissionState } from "@/src/features/learner/lib/stateCache";
import type { Learner } from "@/src/features/learner/lib/personalize";
import { resizePhoto } from "@/src/features/learner/lib/resizePhoto";
import { getDecodedTokenClient, hydrateAccessTokenFromCookie } from "@/src/lib/auth";
import { SUBJECT_STEP } from "@/src/features/chat-lesson/content/subjectStep";
import { seedLessonAfterChunk } from "@/src/features/chat-lesson/lib/lessonResume";
import {
  clearGuestProgress,
  guestDemoTasteDone,
  guestProgress,
  markDemoSubjectContinue,
} from "@/src/features/guest/guestProgress";
import {
  claimChatMissionGuestResults,
  getChatMissionState,
  saveChatMissionFinalTestAnswers,
  saveChatMissionProfile,
  saveChatMissionResult,
  startChatMissionFinalTest,
  submitChatMissionFinalTest,
  uploadChatMissionPhoto,
  dismissChatMissionPhotoPrompt,
  type ChatMissionPaymentStatus,
  type ChatMissionProfileInput,
  type ChatMissionState,
} from "@/src/lib/api/chatMission";
import { getReleaseState } from "@/src/lib/api/release";
import { PERSON_GAME_ID, PERSON_TASTE_ID } from "@/src/features/learner/lib/offer";
import { UNLOCK_HREF } from "@/src/features/learner/lib/routes";
import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";
import { cn } from "@/lib/utils";

export { MISSION_BASE, missionHref } from "@/src/features/learner/lib/routes";
const ANSWER_SAVE_DELAY_MS = 1500;
/** After signup from the free taste, always open Start Here first (not Subject mid-stream). */
const START_HERE_STEP_ID = "mission-1-step-1-intro";

type EnabledState = Extract<ChatMissionState, { enabled: true }>;

export type MissionShellContext = {
  state: EnabledState;
  learner: Learner | null;
  saveProfile: (input: ChatMissionProfileInput) => Promise<Learner>;
  uploadPhoto: (file: File) => Promise<void>;
  dismissPhotoPrompt: () => Promise<void>;
  paymentSubmitted: (latest: ChatMissionPaymentStatus | null) => void;
  freeClaimed: (freeAccessUntil: number) => void;
  /** Right after sign-up: open this step once (Start Here when coming from the free taste). */
  resumeStepId: string | null;
  clearResume: () => void;
  /** Local optimistic update of the chat-mission state (Level 2 final test, etc.). */
  patchState: (update: (current: EnabledState) => EnabledState) => void;
};

/** Only shown during onboarding, before the learner has told us their name. */
const NOT_YET_KNOWN: Learner = {
  nicknameEn: "",
  nicknameBn: "",
  addressAs: null,
  district: null,
  country: null,
  photoSrc: null,
};

/** Waits for a pause in typing before saving Final Test answers. */
function createDebouncer(ms: number) {
  let timer: number | null = null;
  return {
    run(task: () => void) {
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(task, ms);
    },
    cancel() {
      if (timer !== null) window.clearTimeout(timer);
      timer = null;
    },
  };
}

function Centered({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-gradient-to-b from-sky-50 via-white to-white px-6 text-center">
      <div className="flex w-full max-w-md flex-col items-center">{children}</div>
    </div>
  );
}

/**
 * Logged-in shell for the new Mission 1: checks the rollout switch, loads the learner, and connects
 * progress, the Final Test and the profile to the server.
 */
export function MissionShell({
  children,
  fallback,
}: {
  children: (ctx: MissionShellContext) => ReactNode;
  /** Shown instead of "Coming soon" when the new Mission 1 is not open for this account. */
  fallback?: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const lang = useLessonLanguage();
  const face = LANG_FACE[lang];
  const [state, setState] = useState<ChatMissionState | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [fresh, setFresh] = useState(false);
  const [retry, setRetry] = useState(0);
  const [answerSaver] = useState(() => createDebouncer(ANSWER_SAVE_DELAY_MS));

  useEffect(() => {
    let cancelled = false;
    (async () => {
      let token = getDecodedTokenClient();
      if (!token) {
        await hydrateAccessTokenFromCookie();
        token = getDecodedTokenClient();
      }
      if (!token) {
        router.replace(`/login?next=${encodeURIComponent(pathname)}`);
        return;
      }
      if (cancelled) return;
      setUserId(token.userId);
      const cached = readMissionState(token.userId);
      if (cached) setState((current) => current ?? cached);
      try {
        const data = await getChatMissionState();
        if (!cancelled) {
          setState(data);
          setFailed(false);
          setFresh(true);
        }
      } catch {
        if (!cancelled && !cached) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [pathname, retry, router]);

  useEffect(() => {
    if (userId && state) writeMissionState(userId, state);
  }, [userId, state]);

  const serverLoaded = fresh && state?.enabled === true;
  const [resumeStepId, setResumeStepId] = useState<string | null>(null);
  const guestClaimed = useRef(false);
  useEffect(() => {
    if (!serverLoaded || !state?.enabled || guestClaimed.current) return;
    const progress = guestProgress();
    const demoTaste = guestDemoTasteDone();
    const partials = Object.fromEntries(Object.entries(progress).map(([id, p]) => [id, p.rounds]));
    const hasPartials = Object.keys(partials).length > 0;
    if (!demoTaste && !hasPartials) return;

    guestClaimed.current = true;

    // Demo people: keep Subject lesson open (do not mark the whole lesson done).
    // Park resume after the first Subject note chunk, then send them through Start Here first.
    if (demoTaste) {
      markDemoSubjectContinue();
      seedLessonAfterChunk(SUBJECT_STEP, 0);
    }

    clearGuestProgress();

    const introDone = Boolean(state.results[START_HERE_STEP_ID]);
    if (!introDone) setResumeStepId(START_HERE_STEP_ID);

    if (!hasPartials) return;

    void claimChatMissionGuestResults({ results: {}, partials })
      .then((saved) => {
        setState((current) =>
          current?.enabled ? { ...current, results: saved.results, partials: saved.partials } : current,
        );
      })
      .catch(() => undefined);
  }, [serverLoaded, state]);
  const clearResume = useCallback(() => setResumeStepId(null), []);

  useEffect(() => () => answerSaver.cancel(), [answerSaver]);

  const enabled = state?.enabled ? state : null;

  const patch = useCallback((update: (current: EnabledState) => EnabledState) => {
    setState((current) => (current?.enabled ? update(current) : current));
  }, []);

  const learner = useMemo(
    () => (enabled ? toLearner(enabled.learner) : null),
    [enabled],
  );

  const saveProfile = useCallback(
    async (input: ChatMissionProfileInput): Promise<Learner> => {
      const saved = await saveChatMissionProfile(input);
      patch((current) => ({ ...current, learner: saved }));
      const next = toLearner(saved);
      if (!next) throw new Error("Profile not saved");
      return next;
    },
    [patch],
  );

  const uploadPhoto = useCallback(
    async (file: File) => {
      const dataUrl = await resizePhoto(file);
      const saved = await uploadChatMissionPhoto(dataUrl);
      patch((current) => ({ ...current, learner: saved }));
    },
    [patch],
  );

  const dismissPhotoPrompt = useCallback(async () => {
    const saved = await dismissChatMissionPhotoPrompt();
    patch((current) => ({ ...current, learner: saved }));
  }, [patch]);

  const paymentSubmitted = useCallback(
    (latest: ChatMissionPaymentStatus | null) =>
      patch((current) => ({ ...current, payment: { ...current.payment, latest } })),
    [patch],
  );

  const freeClaimed = useCallback(
    (freeAccessUntil: number) =>
      patch((current) => ({
        ...current,
        hasPaidAccess: true,
        earlyAdopter: true,
        legacy: current.legacy?.state === "permanent" ? current.legacy : { state: "pending", deadline: freeAccessUntil },
        payment: { ...current.payment, latest: null, freeClaimable: false, freeAccessUntil },
      })),
    [patch],
  );

  const missionStore = useMemo<MissionStore | null>(() => {
    if (!enabled) return null;
    const free = new Set(enabled.freeStepIds);
    const results: Record<string, StepResult> = enabled.results;
    return {
      results,
      partials: enabled.partials ?? {},
      unlockAll: false,
      testingTools: false,
      checkoutHref: UNLOCK_HREF,
      paymentPending: enabled.payment.latest?.status === "PENDING",
      isPaywalled: (stepId) => {
        if (enabled.hasPaidAccess || free.has(stepId)) return false;
        // Legacy: Person taste then lock. Skipped when the full Person game is free.
        if (stepId === PERSON_GAME_ID && !free.has(PERSON_GAME_ID)) {
          return Boolean(enabled.results[PERSON_TASTE_ID]);
        }
        return true;
      },
      saveResult: (stepId, score, max) => {
        patch((current) => {
          const { [stepId]: finishedPartial, ...partials } = current.partials ?? {};
          const previous = current.results[stepId];
          if (previous && previous.score >= score) return finishedPartial ? { ...current, partials } : current;
          return {
            ...current,
            partials,
            results: { ...current.results, [stepId]: { score, max, completedAt: Date.now() } },
          };
        });
        void saveChatMissionResult(stepId, score, max)
          .then((saved) => patch((current) => ({ ...current, results: saved })))
          .catch(() => undefined);
      },
    };
  }, [enabled, patch]);

  const finalTestStore = useMemo<FinalTestStore | null>(() => {
    if (!enabled) return null;
    const testId = MISSION_1_FINAL_TEST.id;
    const fromMap = enabled.finalTests?.[testId];
    const source = fromMap ?? enabled.finalTest;
    return {
      record: {
        official: (source.official as FinalTestResult | null) ?? null,
        officialAttemptCount: source.officialAttemptCount ?? (source.official ? 1 : 0),
        inProgress: source.inProgress,
        practiceBest: source.practiceBest,
        practiceCount: source.practiceCount,
      },
      startOfficial: async (attempt) => {
        const started = await startChatMissionFinalTest({
          testId,
          order: attempt.order,
          optionOrder: attempt.optionOrder,
        });
        patch((current) => {
          const prev = current.finalTests?.[testId] ?? current.finalTest;
          const next = {
            ...prev,
            officialAttemptCount: prev.officialAttemptCount ?? (prev.official ? 1 : 0),
            inProgress: started,
          };
          return {
            ...current,
            finalTest: next,
            finalTests: { ...(current.finalTests ?? {}), [testId]: next },
          };
        });
        return started;
      },
      saveOfficialAnswers: (answers) => {
        patch((current) => {
          const prev = current.finalTests?.[testId] ?? current.finalTest;
          if (!prev.inProgress) return current;
          const next = { ...prev, inProgress: { ...prev.inProgress, answers } };
          return {
            ...current,
            finalTest: next,
            finalTests: { ...(current.finalTests ?? {}), [testId]: next },
          };
        });
        answerSaver.run(() => {
          void saveChatMissionFinalTestAnswers(testId, answers).catch(() => undefined);
        });
      },
      submitOfficial: async (result) => {
        answerSaver.cancel();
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
        patch((current) => {
          const next = {
            ...(current.finalTests?.[testId] ?? current.finalTest),
            official: saved.official,
            officialAttemptCount: saved.officialAttemptCount,
            inProgress: null,
            practiceBest: saved.practiceBest,
            practiceCount: saved.practiceCount,
          };
          return {
            ...current,
            finalTest: next,
            finalTests: { ...(current.finalTests ?? {}), [testId]: next },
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
          };
        });
        return (saved.attempt ?? result) as FinalTestResult;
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
            patch((current) => {
              const prev = current.finalTests?.[testId] ?? current.finalTest;
              const next = {
                ...prev,
                practiceBest: saved.practiceBest,
                practiceCount: saved.practiceCount,
              };
              return {
                ...current,
                finalTest: next,
                finalTests: { ...(current.finalTests ?? {}), [testId]: next },
              };
            }),
          )
          .catch(() => undefined);
      },
    };
  }, [enabled, patch, answerSaver]);

  const [skippedLevels, setSkippedLevels] = useState<ReadonlySet<number>>(() => new Set());

  useEffect(() => {
    const local = readLocalTestOutSkipped();
    setSkippedLevels(new Set(local));
    if (!RELEASE_V2_UI_ENABLED) return;
    let cancelled = false;
    void getReleaseState()
      .then((release) => {
        if (cancelled) return;
        setSkippedLevels(new Set([...local, ...release.path.skippedLevels]));
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  const progress = useMemo<LearnerProgress | null>(
    () => (enabled ? learnerProgressOf(enabled, { skippedLevels }) : null),
    [enabled, skippedLevels],
  );

  const actions = useMemo<LearnerActions>(() => ({ uploadPhoto, saveProfile: async (input) => void (await saveProfile(input)) }), [
    uploadPhoto,
    saveProfile,
  ]);

  if (failed) {
    return (
      <Centered>
        <p className={cn(face, "text-sm font-semibold text-rose-600")}>{pick(LEARNER_UI.loadFailed, lang)}</p>
        <button
          type="button"
          onClick={() => setRetry((n) => n + 1)}
          className={cn(face, "mt-4 rounded-full bg-sky-500 px-5 py-2 text-sm font-bold text-white")}
        >
          {pick(LEARNER_UI.retry, lang)}
        </button>
      </Centered>
    );
  }

  if (!state) {
    return (
      <Centered>
        <span className="size-10 animate-spin rounded-full border-4 border-sky-200 border-t-sky-500" aria-hidden />
      </Centered>
    );
  }

  if (!enabled || !missionStore || !finalTestStore) {
    if (fallback && state.enabled === false) return fallback;
    return (
      <Centered>
        <h1 className={cn(face, "text-2xl font-black text-slate-900")}>{pick(LEARNER_UI.notOpenTitle, lang)}</h1>
        <p className={cn(face, "mt-2 text-sm font-semibold text-slate-500")}>{pick(LEARNER_UI.notOpenBody, lang)}</p>
        <Link href="/player" className={cn(face, "mt-5 rounded-full bg-sky-500 px-5 py-2 text-sm font-bold text-white")}>
          {pick(LEARNER_UI.backToGame, lang)}
        </Link>
      </Centered>
    );
  }

  const ctx: MissionShellContext = {
    state: enabled,
    learner,
    saveProfile,
    uploadPhoto,
    dismissPhotoPrompt,
    paymentSubmitted,
    freeClaimed,
    resumeStepId,
    clearResume,
    patchState: patch,
  };

  return (
    <MissionStoreProvider store={missionStore}>
      <FinalTestStoreProvider store={finalTestStore}>
        {/* Same tree before and after onboarding, so saving the profile never remounts the page. */}
        <LearnerProvider learner={learner ?? NOT_YET_KNOWN} actions={learner ? actions : null} progress={progress}>
          {children(ctx)}
        </LearnerProvider>
      </FinalTestStoreProvider>
    </MissionStoreProvider>
  );
}
