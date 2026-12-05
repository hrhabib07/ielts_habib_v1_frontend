"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Lock, PartyPopper, Sparkles } from "lucide-react";
import { GuideAvatarPreview } from "@/src/features/chat-lesson/components/ChatPrimitives";
import { useLessonLanguage } from "@/src/features/chat-lesson/hooks/useLessonLanguage";
import { LANG_FACE, pick } from "@/src/features/chat-lesson/lib/uiCopy";
import type { Bilingual } from "@/src/features/chat-lesson/types";
import { LearnerAvatarButton } from "@/src/features/learner/components/LearnerAvatar";
import { LearnerProfileHost } from "@/src/features/learner/components/LearnerProfileCard";
import { LearnerProvider, type LearnerActions } from "@/src/features/learner/LearnerContext";
import { learnerProgressOf } from "@/src/features/learner/lib/learnerProgress";
import { resizePhoto } from "@/src/features/learner/lib/resizePhoto";
import { NextLevelSoon } from "@/src/features/learner/components/NextLevelSoon";
import { HOME_UI } from "@/src/features/learner/lib/copy";
import { toLearner } from "@/src/features/learner/lib/fromApi";
import {
  FINAL_TEST_STEP_ID,
  LEVEL_EIGHT_FINAL_TEST_ID,
  LEVEL_EIGHT_TITLE,
  LEVEL_EIGHT_TOPICS,
  LEVEL_FIVE_FINAL_TEST_ID,
  LEVEL_FIVE_TITLE,
  LEVEL_FIVE_TOPICS,
  LEVEL_FOUR_FINAL_TEST_ID,
  LEVEL_FOUR_TITLE,
  LEVEL_FOUR_TOPICS,
  LEVEL_NINE_FINAL_TEST_ID,
  LEVEL_NINE_TITLE,
  LEVEL_NINE_TOPICS,
  LEVEL_ONE_TITLE,
  LEVEL_ONE_TOPICS,
  LEVEL_SEVEN_FINAL_TEST_ID,
  LEVEL_SEVEN_TITLE,
  LEVEL_SEVEN_TOPICS,
  LEVEL_SIX_FINAL_TEST_ID,
  LEVEL_SIX_TITLE,
  LEVEL_SIX_TOPICS,
  LEVEL_THREE_FINAL_TEST_ID,
  LEVEL_THREE_TITLE,
  LEVEL_THREE_TOPICS,
  LEVEL_TWO_FINAL_TEST_ID,
  LEVEL_TWO_TITLE,
  LEVEL_TWO_TOPICS,
  type LevelTopic,
} from "@/src/features/learner/lib/levels";
import { personalizeText, type Learner } from "@/src/features/learner/lib/personalize";
import { isBeforeLevel2 } from "@/src/features/learner/lib/offer";
import {
  LEVEL_2_BASE,
  LEVEL_3_BASE,
  LEVEL_4_BASE,
  LEVEL_5_BASE,
  LEVEL_6_BASE,
  LEVEL_7_BASE,
  LEVEL_8_BASE,
  LEVEL_9_BASE,
  level2Href,
  level3Href,
  level4Href,
  level5Href,
  level6Href,
  level7Href,
  level8Href,
  level9Href,
  MISSION_BASE,
  missionHref,
} from "@/src/features/learner/lib/routes";
import {
  saveChatMissionProfile,
  uploadChatMissionPhoto,
  type ChatMissionLearner,
  type ChatMissionState,
} from "@/src/lib/api/chatMission";
import { cn } from "@/lib/utils";

type EnabledState = Extract<ChatMissionState, { enabled: true }>;

type HomeLevel = {
  number: number;
  title: Bilingual;
  tag: Bilingual;
  base: string;
  hrefFor: (stepId: string) => string;
  topics: readonly LevelTopic[];
  finalId: string;
  open: boolean;
  progress: { done: number; next: LevelTopic | null };
};

const EN_FACE = LANG_FACE.en;
const RISE = { type: "spring", stiffness: 260, damping: 26 } as const;

function topicIsComplete(topic: LevelTopic, state: EnabledState, finalId: string): boolean {
  const result = state.results[topic.stepId];
  if (topic.stepId === finalId) {
    // Soft unlock: any official Final Test submit opens the next level.
    return Boolean(result && result.max > 0);
  }
  const games = topic.gameIds ?? [];
  if (games.length > 0) {
    // Games prove the lesson (same rule as the mission map).
    return games.every((gameId) => Boolean(state.results[gameId]));
  }
  return Boolean(result);
}

/** Prefer the unfinished game when the note is already done. */
function topicContinueId(topic: LevelTopic, state: EnabledState): string {
  const games = topic.gameIds ?? [];
  if (games.length === 0) return topic.stepId;
  const lessonProven =
    Boolean(state.results[topic.stepId]) || games.some((gameId) => Boolean(state.results[gameId]));
  if (!lessonProven) return topic.stepId;
  return games.find((gameId) => !state.results[gameId]) ?? topic.stepId;
}

function topicProgress(topics: readonly LevelTopic[], state: EnabledState, finalId: string) {
  const done = topics.filter((topic) => topicIsComplete(topic, state, finalId)).length;
  const next = topics.find((topic) => !topicIsComplete(topic, state, finalId)) ?? null;
  return { done, next };
}

function homeLevels(state: EnabledState): HomeLevel[] {
  const level1 = topicProgress(LEVEL_ONE_TOPICS, state, FINAL_TEST_STEP_ID);
  const level1Complete = level1.next === null;
  const level2Open = level1Complete && !isBeforeLevel2();
  const level2 = topicProgress(LEVEL_TWO_TOPICS, state, LEVEL_TWO_FINAL_TEST_ID);
  const level2Complete = level2Open && level2.next === null;
  const level3 = topicProgress(LEVEL_THREE_TOPICS, state, LEVEL_THREE_FINAL_TEST_ID);
  const level3Open = level2Complete;
  const level3Complete = level3Open && level3.next === null;
  const level4 = topicProgress(LEVEL_FOUR_TOPICS, state, LEVEL_FOUR_FINAL_TEST_ID);
  const level4Open = level3Complete;
  const level4Complete = level4Open && level4.next === null;
  const level5 = topicProgress(LEVEL_FIVE_TOPICS, state, LEVEL_FIVE_FINAL_TEST_ID);
  const level5Open = level4Complete;
  const level5Complete = level5Open && level5.next === null;
  const level6 = topicProgress(LEVEL_SIX_TOPICS, state, LEVEL_SIX_FINAL_TEST_ID);
  const level6Open = level5Complete;
  const level6Complete = level6Open && level6.next === null;
  const level7 = topicProgress(LEVEL_SEVEN_TOPICS, state, LEVEL_SEVEN_FINAL_TEST_ID);
  const level7Open = level6Complete;
  const level7Complete = level7Open && level7.next === null;
  const level8 = topicProgress(LEVEL_EIGHT_TOPICS, state, LEVEL_EIGHT_FINAL_TEST_ID);
  const level8Open = level7Complete;
  const level8Complete = level8Open && level8.next === null;
  const level9 = topicProgress(LEVEL_NINE_TOPICS, state, LEVEL_NINE_FINAL_TEST_ID);
  const level9Open = level8Complete;

  return [
    {
      number: 1,
      title: LEVEL_ONE_TITLE,
      tag: HOME_UI.levelOneTag,
      base: MISSION_BASE,
      hrefFor: missionHref,
      topics: LEVEL_ONE_TOPICS,
      finalId: FINAL_TEST_STEP_ID,
      open: true,
      progress: level1,
    },
    {
      number: 2,
      title: LEVEL_TWO_TITLE,
      tag: { en: "Level 2", bn: "লেভেল 2" },
      base: LEVEL_2_BASE,
      hrefFor: level2Href,
      topics: LEVEL_TWO_TOPICS,
      finalId: LEVEL_TWO_FINAL_TEST_ID,
      open: level2Open,
      progress: level2,
    },
    {
      number: 3,
      title: LEVEL_THREE_TITLE,
      tag: { en: "Level 3", bn: "লেভেল 3" },
      base: LEVEL_3_BASE,
      hrefFor: level3Href,
      topics: LEVEL_THREE_TOPICS,
      finalId: LEVEL_THREE_FINAL_TEST_ID,
      open: level3Open,
      progress: level3,
    },
    {
      number: 4,
      title: LEVEL_FOUR_TITLE,
      tag: { en: "Level 4", bn: "লেভেল 4" },
      base: LEVEL_4_BASE,
      hrefFor: level4Href,
      topics: LEVEL_FOUR_TOPICS,
      finalId: LEVEL_FOUR_FINAL_TEST_ID,
      open: level4Open,
      progress: level4,
    },
    {
      number: 5,
      title: LEVEL_FIVE_TITLE,
      tag: { en: "Level 5", bn: "লেভেল 5" },
      base: LEVEL_5_BASE,
      hrefFor: level5Href,
      topics: LEVEL_FIVE_TOPICS,
      finalId: LEVEL_FIVE_FINAL_TEST_ID,
      open: level5Open,
      progress: level5,
    },
    {
      number: 6,
      title: LEVEL_SIX_TITLE,
      tag: { en: "Level 6", bn: "লেভেল 6" },
      base: LEVEL_6_BASE,
      hrefFor: level6Href,
      topics: LEVEL_SIX_TOPICS,
      finalId: LEVEL_SIX_FINAL_TEST_ID,
      open: level6Open,
      progress: level6,
    },
    {
      number: 7,
      title: LEVEL_SEVEN_TITLE,
      tag: { en: "Level 7", bn: "লেভেল 7" },
      base: LEVEL_7_BASE,
      hrefFor: level7Href,
      topics: LEVEL_SEVEN_TOPICS,
      finalId: LEVEL_SEVEN_FINAL_TEST_ID,
      open: level7Open,
      progress: level7,
    },
    {
      number: 8,
      title: LEVEL_EIGHT_TITLE,
      tag: { en: "Level 8", bn: "লেভেল 8" },
      base: LEVEL_8_BASE,
      hrefFor: level8Href,
      topics: LEVEL_EIGHT_TOPICS,
      finalId: LEVEL_EIGHT_FINAL_TEST_ID,
      open: level8Open,
      progress: level8,
    },
    {
      number: 9,
      title: LEVEL_NINE_TITLE,
      tag: { en: "Level 9", bn: "লেভেল 9" },
      base: LEVEL_9_BASE,
      hrefFor: level9Href,
      topics: LEVEL_NINE_TOPICS,
      finalId: LEVEL_NINE_FINAL_TEST_ID,
      open: level9Open,
      progress: level9,
    },
  ];
}

/** Same shape as the home, shown only on the very first visit before anything is cached. */
export function LevelsHomeSkeleton() {
  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-gradient-to-b from-sky-50 via-white to-white" aria-busy>
      <div className="mx-auto w-full max-w-md animate-pulse px-4 pb-16 pt-5">
        <div className="flex items-center gap-3">
          <span className="size-12 rounded-full bg-sky-100" />
          <div className="flex-1 space-y-2">
            <span className="block h-5 w-3/4 rounded-lg bg-slate-200/80" />
            <span className="block h-3.5 w-1/2 rounded-lg bg-slate-100" />
          </div>
        </div>
        <div className="mt-6 h-64 rounded-[1.75rem] bg-sky-200/70" />
      </div>
    </div>
  );
}

/** The /player home. One next step · one button · earlier levels stay open. */
export function LevelsHome({ state }: { state: EnabledState }) {
  const [saved, setSaved] = useState<ChatMissionLearner | null>(null);
  const learnerData = saved ?? state.learner;
  const learner = useMemo(() => toLearner(learnerData), [learnerData]);
  const progress = useMemo(() => learnerProgressOf(state), [state]);
  const actions = useMemo<LearnerActions>(
    () => ({
      saveProfile: async (input) => setSaved(await saveChatMissionProfile(input)),
      uploadPhoto: async (file) => setSaved(await uploadChatMissionPhoto(await resizePhoto(file))),
    }),
    [],
  );

  if (!learner) return <LevelsHomeView state={state} learner={null} />;
  return (
    <LearnerProvider learner={learner} actions={actions} progress={progress}>
      <LevelsHomeView state={state} learner={learner} />
      <LearnerProfileHost />
    </LearnerProvider>
  );
}

function LevelsHomeView({ state, learner }: { state: EnabledState; learner: Learner | null }) {
  const lang = useLessonLanguage();
  const face = LANG_FACE[lang];
  const reduceMotion = useReducedMotion();
  const levels = homeLevels(state);
  const openLevels = levels.filter((level) => level.open);
  const active = openLevels[openLevels.length - 1] ?? levels[0]!;
  const earlier = openLevels.filter((level) => level.number < active.number);
  const { done, next } = active.progress;
  const total = active.topics.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const complete = next === null;
  const started = done > 0;
  const greeting = learner ? personalizeText(HOME_UI.greetKnown, learner) : HOME_UI.greetNew;
  const cta = complete ? HOME_UI.review : started ? HOME_UI.continue : HOME_UI.start;
  const ctaHref = complete ? active.base : next ? active.hrefFor(topicContinueId(next, state)) : active.base;
  const level2Open = levels.some((level) => level.number === 2 && level.open);
  const enter = (delay: number) =>
    reduceMotion
      ? {}
      : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { ...RISE, delay } };

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-gradient-to-b from-sky-50 via-white to-white">
      <div className="mx-auto w-full max-w-md px-4 pb-16 pt-5">
        <motion.header className="flex items-start gap-3" {...enter(0)}>
          {learner ? <LearnerAvatarButton size="md" className="mt-0" /> : <GuideAvatarPreview />}
          <div className="min-w-0 flex-1 pt-0.5">
            <h1 className={cn(face, "text-[1.35rem] font-black leading-snug text-slate-900")}>
              {pick(greeting, lang)}
            </h1>
            <p className={cn(face, "mt-0.5 text-sm font-semibold leading-snug text-slate-500")}>
              {pick(HOME_UI.sub, lang)}
            </p>
          </div>
        </motion.header>

        <motion.section
          className="relative mt-6 overflow-hidden rounded-[1.75rem] border-b-[6px] border-sky-800 bg-sky-600 p-5 text-white shadow-[0_18px_40px_-18px_rgba(2,132,199,0.55)]"
          {...enter(0.06)}
        >
          <div className="relative flex flex-wrap items-center gap-2">
            <span
              className={cn(
                face,
                "rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-black uppercase tracking-wider",
              )}
            >
              {pick(active.tag, lang)}
            </span>
            {!state.hasPaidAccess ? (
              <span
                className={cn(
                  face,
                  "flex items-center gap-1 rounded-full bg-emerald-400 px-2.5 py-1 text-[11px] font-black text-emerald-950",
                )}
              >
                <Sparkles className="size-3" aria-hidden />
                {pick(HOME_UI.freeStart, lang)}
              </span>
            ) : null}
          </div>

          <h2 className={cn(face, "relative mt-3 text-[1.55rem] font-black leading-tight")}>
            {pick(active.title, lang)}
          </h2>
          <p className={cn(face, "relative mt-2 text-sm font-semibold text-sky-100")}>
            {pick(HOME_UI.howItWorks, lang)}
          </p>

          {!complete ? (
            <div className="relative mt-5 rounded-2xl bg-white px-4 py-3.5 text-slate-900">
              <p
                className={cn(
                  face,
                  "text-[11px] font-black uppercase tracking-[0.14em] text-sky-700",
                )}
              >
                {pick(HOME_UI.nextLabel, lang)}
              </p>
              <p className={cn(face, "mt-1 text-xl font-black leading-snug")}>
                {next ? pick(next.title, lang) : pick(active.title, lang)}
              </p>
              <p className={cn(EN_FACE, "mt-1 text-xs font-bold text-slate-500")}>
                {pick(HOME_UI.progress(done, total), lang)} · {pct}%
              </p>
            </div>
          ) : (
            <div className="relative mt-5 flex items-center gap-3 rounded-2xl bg-white/15 px-3.5 py-3">
              <PartyPopper className="size-6 shrink-0 text-amber-200" aria-hidden />
              <p className={cn(face, "text-base font-black")}>{pick(HOME_UI.complete(active.number), lang)}</p>
            </div>
          )}

          <Link
            href={ctaHref}
            className={cn(
              face,
              "relative mt-4 flex h-14 w-full items-center justify-center gap-2 rounded-2xl border-b-4 border-sky-200 bg-white text-lg font-black text-sky-800 transition-transform hover:bg-sky-50 active:translate-y-0.5 active:border-b-2",
            )}
          >
            {pick(cta, lang)}
            <ArrowRight className="size-5" aria-hidden />
          </Link>
        </motion.section>

        {earlier.length > 0 ? (
          <motion.section
            className="mt-6 rounded-[1.75rem] border-b-4 border-slate-200 bg-white p-4 ring-1 ring-slate-200 sm:p-5"
            {...enter(0.09)}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className={cn(face, "text-base font-black text-slate-900")}>
                  {pick(HOME_UI.earlierTitle, lang)}
                </h2>
                <p className={cn(face, "mt-1 text-sm font-semibold text-slate-500")}>
                  {pick(HOME_UI.earlierHint, lang)}
                </p>
              </div>
            </div>
            <ul className="mt-4 space-y-2.5">
              {[...earlier].reverse().map((level) => {
                const levelDone = level.progress.next === null;
                return (
                  <li key={level.number}>
                    <Link
                      href={level.base}
                      className={cn(
                        face,
                        "flex items-center gap-3 rounded-2xl bg-sky-50 px-3.5 py-3 ring-1 ring-sky-100 transition-colors hover:bg-sky-100/80",
                      )}
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white">
                        {levelDone ? (
                          <CheckCircle2 className="size-5" aria-hidden />
                        ) : (
                          <span className="text-sm font-black">{level.number}</span>
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-black text-slate-900">{pick(level.tag, lang)}</span>
                          {levelDone ? (
                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-emerald-800">
                              {pick(HOME_UI.doneChip, lang)}
                            </span>
                          ) : null}
                        </span>
                        <span className="mt-0.5 block truncate text-sm font-semibold text-slate-600">
                          {pick(level.title, lang)}
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1 text-sm font-black text-sky-700">
                        {pick(HOME_UI.openMap, lang)}
                        <ArrowRight className="size-4" aria-hidden />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.section>
        ) : null}

        {state.finalTest.official && !level2Open ? (
          <motion.div className="mt-6" {...enter(0.1)}>
            <NextLevelSoon learner={learner} lang={lang} />
          </motion.div>
        ) : null}

        <motion.p
          className={cn(
            face,
            "mt-8 flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-slate-400",
          )}
          {...enter(0.12)}
        >
          <Lock className="size-3.5 shrink-0" aria-hidden />
          {pick(HOME_UI.upcomingHint, lang)}
        </motion.p>
      </div>
    </div>
  );
}
