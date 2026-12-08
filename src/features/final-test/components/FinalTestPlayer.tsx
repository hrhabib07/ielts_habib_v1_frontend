"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Award, CheckCircle2, ClipboardCheck, GraduationCap, Info, X, XCircle } from "lucide-react";
import { BN_FACE, EN_FACE } from "@/src/features/chat-lesson/components/ChatPrimitives";
import { LanguageSwitch } from "@/src/features/chat-lesson/components/LessonChrome";
import { setLessonLanguage, useLessonLanguage } from "@/src/features/chat-lesson/hooks/useLessonLanguage";
import { LANG_FACE, pick, type LessonLanguage } from "@/src/features/chat-lesson/lib/uiCopy";
import type { Bilingual } from "@/src/features/chat-lesson/types";
import { TestRunner } from "@/src/features/final-test/components/TestRunner";
import { useFinalTestStore } from "@/src/features/final-test/hooks/useFinalTestStore";
import { FT_UI } from "@/src/features/final-test/lib/copy";
import { useLearner } from "@/src/features/learner/LearnerContext";
import { NextLevelSoon } from "@/src/features/learner/components/NextLevelSoon";
import { addressed, personalizeDeep, personalizeText } from "@/src/features/learner/lib/personalize";
import {
  attemptQuestionCount,
  canStartOfficialAttempt,
  gradeFor,
  hasPassedFinal,
  isAnswerCorrect,
  maxOfficialAttemptsOf,
  newAttempt,
  scoreAttempt,
  arrangedText,
  choiceBn,
  choiceEn,
} from "@/src/features/final-test/lib/scoring";
import { SessionSummaryCard } from "@/src/features/habit/components/SessionSummaryCard";
import { recordPlayMistake } from "@/src/features/habit/lib/recordFromPlay";
import type { FinalTest, FinalTestAttempt, FinalTestQuestion, FinalTestResult } from "@/src/features/final-test/types";
import { playCelebrateSfx, playThinkAgainEvalSfx } from "@/src/lib/player-eval-sfx";
import { cn } from "@/lib/utils";

type Screen =
  | { name: "intro" }
  | { name: "test"; official: boolean; attempt: FinalTestAttempt }
  | { name: "result"; official: boolean; result: FinalTestResult };

type Props = {
  test: FinalTest;
  backHref: string;
  /** Builds the link to a playground or step, for the "Practise" buttons. */
  practiceHref: (id: string) => string;
};

/** FT_UI text with the learner's name filled in. */
function useSay(lang: LessonLanguage) {
  const learner = useLearner();
  return (text: Bilingual, l: LessonLanguage = lang) => pick(personalizeText(text, learner), l);
}

function rulesOf(test: FinalTest) {
  return { passMark: test.passMark, maxAttempts: maxOfficialAttemptsOf(test) };
}

export function FinalTestPlayer({ test, backHref, practiceHref }: Props) {
  const lang = useLessonLanguage();
  const learner = useLearner();
  const say = useSay(lang);
  /** Names lean to Bhaiya/Apu gender; answers stay in sync with options. */
  const liveTest = useMemo(() => personalizeDeep(test, learner), [test, learner]);
  const store = useFinalTestStore(liveTest.id);
  const { record } = store;
  const [screen, setScreen] = useState<Screen>({ name: "intro" });
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const rules = useMemo(() => rulesOf(liveTest), [liveTest]);
  const canOfficial = canStartOfficialAttempt(record, liveTest);
  const passed = hasPassedFinal(record.official, liveTest.passMark);
  const attemptsLeft = Math.max(0, rules.maxAttempts - record.officialAttemptCount);

  const expired = record.inProgress && Date.now() >= record.inProgress.deadline ? record.inProgress : null;
  useEffect(() => {
    if (screen.name !== "intro" || !expired) return;
    void store
      .submitOfficial(scoreAttempt(liveTest, expired.answers, expired.deadline, true, expired.order), rules)
      .catch(() => undefined);
  }, [screen.name, expired, store, liveTest, rules.passMark, rules.maxAttempts]);

  const startOfficial = async () => {
    if (busy || !canOfficial) return;
    setBusy(true);
    setConfirming(false);
    try {
      const attempt = await store.startOfficial(newAttempt(liveTest, Date.now(), record.officialAttemptCount), rules);
      setScreen({ name: "test", official: true, attempt });
    } finally {
      setBusy(false);
    }
  };

  const resumeOfficial = () => {
    if (record.inProgress) setScreen({ name: "test", official: true, attempt: record.inProgress });
  };

  const startPractice = () =>
    setScreen({ name: "test", official: false, attempt: newAttempt(liveTest, Date.now(), 1000 + (Date.now() % 9000)) });

  const finish = async (official: boolean, attempt: FinalTestAttempt, answers: Record<string, string>, timedOut: boolean) => {
    const result = scoreAttempt(liveTest, answers, Date.now(), timedOut, attempt.order);
    let saved = result;
    if (official) {
      saved = await store.submitOfficial(result, rules).catch(() => result);
    } else {
      store.recordPractice(result);
    }
    if (saved.score / saved.max >= liveTest.passMark) void playCelebrateSfx();
    else void playThinkAgainEvalSfx();

    const attemptIds = new Set(saved.order ?? Object.keys(saved.answers));
    const levelMatch = /level-(\d+)/i.exec(liveTest.id);
    for (const question of liveTest.questions) {
      if (!attemptIds.has(question.id)) continue;
      if (isAnswerCorrect(question, saved.answers[question.id] ?? "")) continue;
      const why = question.why;
      recordPlayMistake({
        level: levelMatch ? Number(levelMatch[1]) : question.sourceLevel ?? 1,
        topic: question.section || liveTest.id,
        promptEn: typeof question.prompt === "string" ? question.prompt : question.prompt.en,
        promptBn: typeof question.prompt === "string" ? "" : question.prompt.bn,
        wrongAnswer: saved.answers[question.id] ?? "",
        correctAnswer: question.answer,
        whyEn: typeof why === "string" ? why : why?.en ?? "",
        whyBn: typeof why === "string" ? "" : why?.bn ?? "",
        itemKey: `${liveTest.id}:${question.id}`,
      });
    }

    setScreen({ name: "result", official, result: saved });
  };

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-slate-50 bg-gradient-to-b from-indigo-50 via-slate-50 to-slate-50">
      <header className="shrink-0 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-2xl items-center gap-3 px-4 py-3">
          <Link
            href={backHref}
            aria-label={say(FT_UI.backToMap, lang)}
            className="flex size-9 shrink-0 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
          >
            <X className="size-5" aria-hidden />
          </Link>
          <p className={cn(LANG_FACE[lang], "min-w-0 flex-1 truncate text-base font-black text-slate-900")}>{pick(liveTest.title, lang)}</p>
          <LanguageSwitch lang={lang} onChange={setLessonLanguage} />
        </div>
      </header>

      <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {screen.name === "intro" ? (
          <Intro
            test={liveTest}
            lang={lang}
            official={record.official}
            officialAttemptCount={record.officialAttemptCount}
            canOfficial={canOfficial}
            passed={passed}
            attemptsLeft={attemptsLeft}
            running={Boolean(record.inProgress)}
            practiceBest={record.practiceBest}
            confirming={confirming}
            onAskStart={() => setConfirming(true)}
            onCancelStart={() => setConfirming(false)}
            onStartOfficial={() => void startOfficial()}
            onResume={resumeOfficial}
            onPractice={startPractice}
            onViewResult={() => record.official && setScreen({ name: "result", official: true, result: record.official })}
          />
        ) : null}

        {screen.name === "test" ? (
          <TestRunner
            key={screen.attempt.startedAt}
            test={liveTest}
            attempt={screen.attempt}
            official={screen.official}
            lang={lang}
            onAnswersChange={(answers) => {
              if (screen.official) store.saveOfficialAnswers(answers);
            }}
            onSubmit={(answers, timedOut) => void finish(screen.official, screen.attempt, answers, timedOut)}
          />
        ) : null}

        {screen.name === "result" ? (
          <ResultView
            test={liveTest}
            result={screen.result}
            official={screen.official}
            officialScore={record.official}
            canRetry={canStartOfficialAttempt(record, liveTest)}
            attemptsLeft={Math.max(0, rules.maxAttempts - record.officialAttemptCount)}
            lang={lang}
            backHref={backHref}
            practiceHref={practiceHref}
            onPractice={startPractice}
            onRetryOfficial={() => {
              setConfirming(false);
              setScreen({ name: "intro" });
              setConfirming(true);
            }}
          />
        ) : null}
      </main>
    </div>
  );
}

function Intro({
  test,
  lang,
  official,
  officialAttemptCount,
  canOfficial,
  passed,
  attemptsLeft,
  running,
  practiceBest,
  confirming,
  onAskStart,
  onCancelStart,
  onStartOfficial,
  onResume,
  onPractice,
  onViewResult,
}: {
  test: FinalTest;
  lang: LessonLanguage;
  official: FinalTestResult | null;
  officialAttemptCount: number;
  canOfficial: boolean;
  passed: boolean;
  attemptsLeft: number;
  running: boolean;
  practiceBest: number | null;
  confirming: boolean;
  onAskStart: () => void;
  onCancelStart: () => void;
  onStartOfficial: () => void;
  onResume: () => void;
  onPractice: () => void;
  onViewResult: () => void;
}) {
  const say = useSay(lang);
  const face = LANG_FACE[lang];
  const max = attemptQuestionCount(test);
  const maxAttempts = maxOfficialAttemptsOf(test);
  const facts = FT_UI.facts(max, test.minutes, Math.round(test.passMark * 100), maxAttempts);
  const hasStarted = officialAttemptCount > 0 || Boolean(official);

  return (
    <div className="mx-auto w-full max-w-md space-y-5 px-4 pb-12 pt-8 text-center">
      <motion.span
        className="mx-auto flex size-20 items-center justify-center rounded-3xl border-b-[6px] border-indigo-700 bg-indigo-500 text-white shadow-lg"
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 16 }}
      >
        <ClipboardCheck className="size-10" strokeWidth={2.5} aria-hidden />
      </motion.span>
      <div>
        <h1 className={cn(face, "text-3xl font-black text-slate-900")}>{pick(test.title, lang)}</h1>
        <p className={cn(face, "mt-2 text-sm font-semibold text-slate-600")}>{say(FT_UI.intro, lang)}</p>
      </div>

      {official ? (
        <div className="rounded-3xl bg-white p-4 text-left ring-1 ring-slate-200">
          <p className={cn(face, "text-xs font-black uppercase tracking-wider text-indigo-600")}>{say(FT_UI.officialScore, lang)}</p>
          <p className={cn(EN_FACE, "mt-1 text-3xl font-black text-slate-900")}>
            {official.score} / {official.max}
            <span className="ml-2 text-base font-bold text-slate-500">{Math.round((official.score / official.max) * 100)}%</span>
          </p>
          <p className={cn(face, "mt-1 text-xs font-semibold text-slate-500")}>
            {say(FT_UI.attemptsLeft(attemptsLeft, maxAttempts), lang)}
            {passed ? ` · ${say(FT_UI.passed, lang)}` : ""}
          </p>
          {practiceBest !== null ? (
            <p className={cn(face, "mt-1 text-xs font-semibold text-slate-500")}>{say(FT_UI.practiceBest(practiceBest, max), lang)}</p>
          ) : null}
        </div>
      ) : (
        <ul className="space-y-2 rounded-3xl bg-white p-4 text-left ring-1 ring-slate-200">
          {facts.map((fact) => (
            <li key={fact.en} className={cn(face, "flex items-start gap-2 text-sm font-semibold text-slate-700")}>
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-indigo-500" aria-hidden />
              {pick(fact, lang)}
            </li>
          ))}
        </ul>
      )}

      {canOfficial ? (
        <div className="rounded-2xl bg-amber-50 p-3.5 text-left ring-1 ring-amber-200">
          <p className={cn(face, "flex items-start gap-2 text-sm font-bold text-amber-900")}>
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
            {say(FT_UI.firstCounts, lang)}
          </p>
          <p className={cn(face, "mt-1 pl-6 text-xs font-semibold text-amber-800")}>{say(FT_UI.practiceNote, lang)}</p>
        </div>
      ) : null}

      <div className="space-y-2.5">
        {running ? (
          <BigButton tone="indigo" label={say(FT_UI.resume, lang)} lang={lang} onClick={onResume} />
        ) : confirming && canOfficial ? (
          <div className="rounded-3xl bg-white p-4 text-left shadow-lg ring-2 ring-indigo-200">
            <p className={cn(face, "text-base font-black text-slate-900")}>{say(FT_UI.confirmTitle, lang)}</p>
            <p className={cn(face, "mt-1 text-sm font-semibold text-slate-600")}>{say(FT_UI.confirmBody, lang)}</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <BigButton tone="white" label={say(FT_UI.confirmNo, lang)} lang={lang} onClick={onCancelStart} />
              <BigButton tone="indigo" label={say(FT_UI.confirmYes, lang)} lang={lang} onClick={onStartOfficial} />
            </div>
          </div>
        ) : (
          <>
            {hasStarted && official ? (
              <BigButton tone="white" label={say(FT_UI.viewResult, lang)} lang={lang} onClick={onViewResult} />
            ) : null}
            {canOfficial ? (
              <BigButton
                tone="indigo"
                label={say(hasStarted ? FT_UI.startRetry : FT_UI.startOfficial, lang)}
                lang={lang}
                onClick={onAskStart}
              />
            ) : null}
            {hasStarted || !canOfficial ? (
              <BigButton tone="white" label={say(FT_UI.startPractice, lang)} lang={lang} onClick={onPractice} />
            ) : null}
          </>
        )}
      </div>
      <p className={cn(face, "text-[11px] font-semibold text-slate-400")}>{say(FT_UI.labNote, lang)}</p>
    </div>
  );
}

function BigButton({
  label,
  tone,
  lang,
  onClick,
}: {
  label: string;
  tone: "indigo" | "white";
  lang: LessonLanguage;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        LANG_FACE[lang],
        "flex h-12 w-full items-center justify-center rounded-2xl border-b-4 px-4 text-base font-extrabold transition-all active:translate-y-0.5 active:border-b-2",
        tone === "indigo"
          ? "border-indigo-700 bg-indigo-500 text-white hover:bg-indigo-500/90"
          : "border-slate-200 bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50",
      )}
    >
      {label}
    </button>
  );
}

function shownAnswer(
  question: FinalTestQuestion,
  answer: string | undefined,
  lang: LessonLanguage,
): string | null {
  if (!answer || !answer.trim()) return null;
  if (question.kind === "arrange") return arrangedText(answer);
  if (question.kind === "choice" && lang === "bn") {
    const match = question.options.find((option) => choiceEn(option) === answer);
    const bn = match ? choiceBn(match) : undefined;
    return bn ? `${answer} (${bn})` : answer;
  }
  return answer;
}

function shownCorrect(question: FinalTestQuestion, lang: LessonLanguage): string {
  if (question.kind !== "choice" || lang !== "bn") return question.answer;
  const match = question.options.find((option) => choiceEn(option) === question.answer);
  const bn = match ? choiceBn(match) : undefined;
  return bn ? `${question.answer} (${bn})` : question.answer;
}

function ResultView({
  test,
  result,
  official,
  officialScore,
  canRetry,
  attemptsLeft,
  lang,
  backHref,
  practiceHref,
  onPractice,
  onRetryOfficial,
}: {
  test: FinalTest;
  result: FinalTestResult;
  official: boolean;
  officialScore: FinalTestResult | null;
  canRetry: boolean;
  attemptsLeft: number;
  lang: LessonLanguage;
  backHref: string;
  practiceHref: (id: string) => string;
  onPractice: () => void;
  onRetryOfficial: () => void;
}) {
  const say = useSay(lang);
  const learner = useLearner();
  const face = LANG_FACE[lang];
  const pct = Math.round((result.score / result.max) * 100);
  const passed = result.score / result.max >= test.passMark;
  const grade = gradeFor(result.score, result.max, test.passMark);
  const attemptIds = new Set(result.order ?? Object.keys(result.answers));
  const mistakes = test.questions.filter((q) => attemptIds.has(q.id) && !isAnswerCorrect(q, result.answers[q.id]));
  const softUnlocked = official || Boolean(officialScore);

  return (
    <div className="mx-auto w-full max-w-2xl space-y-5 px-4 pb-12 pt-6">
      <SessionSummaryCard />
      <motion.section
        className={cn(
          "rounded-3xl border-b-[6px] p-5 text-center text-white shadow-lg",
          passed ? "border-emerald-700 bg-emerald-500" : "border-slate-600 bg-slate-500",
        )}
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      >
        <p className={cn(face, "text-xs font-black uppercase tracking-[0.16em] text-white/80")}>
          {pick(official ? FT_UI.thisAttemptScore : FT_UI.practiceScore, lang)}
        </p>
        <p className={cn(EN_FACE, "mt-1 text-5xl font-black")}>
          {result.score} / {result.max}
        </p>
        <p className={cn(face, "mt-1 text-lg font-bold")}>
          {pct}% · {say(FT_UI.grades[grade], lang)}
        </p>
        <p className={cn(face, "mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-sm font-black")}>
          {passed ? <GraduationCap className="size-4" aria-hidden /> : <Award className="size-4" aria-hidden />}
          {say(passed ? FT_UI.graduate : FT_UI.notPassed, lang)}
        </p>
        <p className={cn(face, "mt-2 text-sm font-bold text-white/90")}>
          {pick(
            addressed(passed ? { en: "Congratulations!", bn: "অভিনন্দন!" } : { en: "Keep going!", bn: "এগিয়ে চলুন!" }, learner),
            lang,
          )}
        </p>
        {result.timedOut ? <p className={cn(face, "mt-2 text-xs font-semibold text-white/85")}>{say(FT_UI.timedOut, lang)}</p> : null}
        {!official && officialScore ? (
          <p className={cn(face, "mt-2 text-xs font-semibold text-white/85")}>
            {say(FT_UI.officialScore, lang)}: {officialScore.score} / {officialScore.max}
          </p>
        ) : null}
      </motion.section>

      {!passed ? (
        <p className={cn(face, "text-center text-sm font-semibold text-slate-600")}>
          {canRetry
            ? say(FT_UI.retryNote(attemptsLeft), lang)
            : official
              ? say(FT_UI.exhaustedNote, lang)
              : say(FT_UI.notYetNote, lang)}
        </p>
      ) : null}

      {test.id === "level-1-final-test" && softUnlocked ? (
        <NextLevelSoon learner={learner} lang={lang} nextLevel={2} />
      ) : null}
      {test.id === "level-2-final-test" && softUnlocked ? (
        <NextLevelSoon learner={learner} lang={lang} nextLevel={3} />
      ) : null}
      {test.id === "level-3-final-test" && softUnlocked ? (
        <NextLevelSoon learner={learner} lang={lang} nextLevel={4} />
      ) : null}
      {test.id === "level-4-final-test" && softUnlocked ? (
        <NextLevelSoon learner={learner} lang={lang} nextLevel={5} />
      ) : null}
      {test.id === "level-5-final-test" && softUnlocked ? (
        <NextLevelSoon learner={learner} lang={lang} nextLevel={6} />
      ) : null}
      {test.id === "level-6-final-test" && softUnlocked ? (
        <NextLevelSoon learner={learner} lang={lang} nextLevel={7} />
      ) : null}
      {test.id === "level-7-final-test" && softUnlocked ? (
        <NextLevelSoon learner={learner} lang={lang} nextLevel={8} />
      ) : null}
      {test.id === "level-8-final-test" && softUnlocked ? (
        <NextLevelSoon learner={learner} lang={lang} nextLevel={9} />
      ) : null}
      {test.id === "level-9-final-test" && softUnlocked ? (
        <NextLevelSoon learner={learner} lang={lang} nextLevel={10} />
      ) : null}

      <section className="rounded-3xl bg-white p-4 ring-1 ring-slate-200 sm:p-5">
        <h2 className={cn(face, "text-base font-black text-slate-900")}>{say(FT_UI.byTopic, lang)}</h2>
        <ul className="mt-3 space-y-3">
          {test.sections.map((section) => {
            const s = result.sections[section.key];
            if (!s) return null;
            const ratio = s.max > 0 ? s.score / s.max : 0;
            return (
              <li key={section.key} className="flex items-center gap-3">
                <span className={cn(face, "w-32 shrink-0 text-sm font-bold text-slate-700")}>{pick(section.title, lang)}</span>
                <div className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={cn(
                      "h-full rounded-full",
                      ratio >= 0.8 ? "bg-emerald-500" : ratio >= 0.6 ? "bg-amber-400" : "bg-rose-400",
                      ratio >= 1 ? "w-full" : ratio >= 0.8 ? "w-4/5" : ratio >= 0.6 ? "w-3/5" : ratio >= 0.4 ? "w-2/5" : ratio > 0 ? "w-1/5" : "w-0",
                    )}
                  />
                </div>
                <span className={cn(EN_FACE, "w-10 shrink-0 text-right text-sm font-black text-slate-700")}>
                  {s.score}/{s.max}
                </span>
                {ratio < 1 ? (
                  <Link
                    href={practiceHref(section.practiceId)}
                    className={cn(face, "shrink-0 rounded-full px-2.5 py-1 text-xs font-bold text-violet-700 ring-1 ring-violet-200 hover:bg-violet-50")}
                  >
                    {say(FT_UI.practise, lang)}
                  </Link>
                ) : (
                  <CheckCircle2 className="size-5 shrink-0 text-emerald-500" aria-hidden />
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className={cn(face, "text-base font-black text-slate-900")}>
          {mistakes.length > 0 ? say(FT_UI.reviewTitle(mistakes.length), lang) : say(FT_UI.noMistakes, lang)}
        </h2>
        {mistakes.map((question) => {
          const yours = shownAnswer(question, result.answers[question.id], lang);
          return (
            <article key={question.id} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
              <p className={cn(face, "text-sm font-bold text-slate-900")}>{pick(question.prompt, lang)}</p>
              {question.sentence ? <p className={cn(EN_FACE, "mt-1 text-sm font-semibold text-slate-600")}>{question.sentence}</p> : null}
              {question.sourceBn ? <p className={cn(BN_FACE, "mt-1 text-sm font-semibold text-emerald-800")}>{question.sourceBn}</p> : null}
              <p className={cn(face, "mt-2 flex items-start gap-1.5 text-sm text-rose-700")}>
                <XCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                <span>
                  <span className="font-bold">{say(FT_UI.yourAnswer, lang)}:</span>{" "}
                  <span className={EN_FACE}>{yours ?? say(FT_UI.noAnswer, lang)}</span>
                </span>
              </p>
              <p className={cn(face, "mt-1 flex items-start gap-1.5 text-sm text-emerald-700")}>
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden />
                <span>
                  <span className="font-bold">{say(FT_UI.correctAnswer, lang)}:</span>{" "}
                  <span className={EN_FACE}>{shownCorrect(question, lang)}</span>
                </span>
              </p>
              <p className={cn(face, "mt-1.5 text-sm text-slate-600")}>
                <span className="font-bold">{say(FT_UI.why, lang)}:</span> {pick(question.why, lang)}
              </p>
            </article>
          );
        })}
      </section>

      <div className="grid gap-2.5 sm:grid-cols-2">
        <Link
          href={softUnlocked ? `${backHref}?completed=${encodeURIComponent(test.id)}` : backHref}
          className={cn(face, "flex h-12 items-center justify-center rounded-2xl border-b-4 border-indigo-700 bg-indigo-500 text-base font-extrabold text-white")}
        >
          {say(FT_UI.backToMap, lang)}
        </Link>
        {official && canRetry ? (
          <BigButton tone="white" label={say(FT_UI.startRetry, lang)} lang={lang} onClick={onRetryOfficial} />
        ) : (
          <BigButton tone="white" label={say(FT_UI.startPractice, lang)} lang={lang} onClick={onPractice} />
        )}
      </div>
    </div>
  );
}
