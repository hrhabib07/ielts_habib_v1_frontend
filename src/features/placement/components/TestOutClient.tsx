"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, RotateCcw, X } from "lucide-react";
import { TestRunner } from "@/src/features/final-test/components/TestRunner";
import {
  LanguageSwitch,
} from "@/src/features/chat-lesson/components/LessonChrome";
import {
  setLessonLanguage,
  useLessonLanguage,
} from "@/src/features/chat-lesson/hooks/useLessonLanguage";
import { LANG_FACE } from "@/src/features/chat-lesson/lib/uiCopy";
import { newAttempt, scoreAttempt } from "@/src/features/final-test/lib/scoring";
import type { FinalTestAttempt } from "@/src/features/final-test/types";
import { buildTestOut } from "@/src/features/placement/lib/testBanks";
import type { SourceLevelNumber } from "@/src/features/final-test/lib/reuseFromLevels";
import { levelBaseHref } from "@/src/features/learner/lib/routes";
import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";
import { useAuth } from "@/src/hooks/useAuth";
import { saveReleaseTestOut } from "@/src/lib/api/release";
import {
  GAME_CARD,
  GAME_EYEBROW,
  GAME_PAGE,
  GAME_PRIMARY_BTN,
  GAME_SECONDARY_BTN,
} from "@/src/lib/game-chrome";
import { cn } from "@/lib/utils";

type Screen = "intro" | "test" | "result";

export function TestOutClient({
  level,
  autoStart = false,
}: {
  level: SourceLevelNumber;
  autoStart?: boolean;
}) {
  const lang = useLessonLanguage();
  const face = LANG_FACE[lang];
  const bn = lang === "bn";
  const { isAuthenticated } = useAuth();
  const test = useMemo(() => buildTestOut(level), [level]);
  const [screen, setScreen] = useState<Screen>(autoStart ? "test" : "intro");
  const [attempt, setAttempt] = useState<FinalTestAttempt | null>(() =>
    autoStart ? newAttempt(test, Date.now(), Date.now() % 1000) : null,
  );
  const [score, setScore] = useState<{ score: number; max: number; passed: boolean } | null>(null);

  const playHref = level === 1 ? "/player/mission-1" : levelBaseHref(`level-${level}`);
  const mapHref = "/player";
  const questionCount = test.questionsPerAttempt ?? test.questions.length;
  const passCount = Math.ceil(test.passMark * questionCount);

  if (!RELEASE_V2_UI_ENABLED) {
    return (
      <main className={cn(GAME_PAGE, "px-4 py-16")}>
        <div className={cn(GAME_CARD, "mx-auto max-w-md p-6 text-center")}>
          <h1 className={cn(face, "text-2xl font-black text-slate-900")}>
            {bn ? "Test-out শীঘ্রই খুলবে" : "Test-out is opening soon"}
          </h1>
          <Link href={mapHref} className={cn(GAME_SECONDARY_BTN, "mt-6")}>
            {bn ? "লেভেল ম্যাপে ফিরে যান" : "Back to levels"}
          </Link>
        </div>
      </main>
    );
  }

  function start() {
    const next = newAttempt(test, Date.now(), Date.now() % 1000);
    setAttempt(next);
    setScreen("test");
  }

  function finish(answers: Record<string, string>, timedOut: boolean) {
    if (!attempt) return;
    const result = scoreAttempt(test, answers, Date.now(), timedOut, attempt.order);
    const passed = result.score / result.max >= test.passMark;
    setScore({ score: result.score, max: result.max, passed });
    setScreen("result");
    if (passed) {
      try {
        const key = "gamlish.testout.skipped";
        const raw = window.localStorage.getItem(key);
        const list = raw ? (JSON.parse(raw) as number[]) : [];
        if (!list.includes(level)) {
          window.localStorage.setItem(key, JSON.stringify([...list, level]));
        }
      } catch {
        /* ignore */
      }
    }
    if (isAuthenticated) {
      void saveReleaseTestOut({
        level,
        score: result.score,
        max: result.max,
        passed,
      }).catch(() => undefined);
    }
  }

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-slate-50 bg-gradient-to-b from-accent/[0.06] via-slate-50 to-slate-50">
      <header className="shrink-0 border-b border-slate-200/80 bg-white">
        <div className="mx-auto flex w-full max-w-2xl items-center gap-3 px-4 py-3">
          <Link
            href={screen === "intro" ? playHref : mapHref}
            aria-label={bn ? "বন্ধ করুন" : "Close"}
            className="flex size-9 shrink-0 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
          >
            <X className="size-5" aria-hidden />
          </Link>
          <div className="min-w-0 flex-1">
            <p className={cn(face, "truncate text-xs font-bold text-slate-500")}>
              {bn ? `Level ${level} · Test-out` : `Level ${level} · Test-out`}
            </p>
            <p className={cn(face, "truncate text-sm font-black text-slate-900")}>
              {bn ? "এই টপিকগুলো আগেই জানেন?" : "Already know these topics?"}
            </p>
          </div>
          <LanguageSwitch lang={lang} onChange={setLessonLanguage} />
        </div>
      </header>

      <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:py-8">
        <div className={cn("mx-auto w-full", screen === "test" ? "max-w-2xl" : "max-w-md")}>
          {screen === "intro" ? (
            <section className={cn(GAME_CARD, "space-y-5 p-5 sm:p-6")}>
              <div>
                <p className={cn(face, GAME_EYEBROW)}>
                  {bn ? "লেভেল শুরুর আগে" : "Before this level"}
                </p>
                <h1 className={cn(face, "mt-2 text-[1.55rem] font-black leading-tight text-slate-900")}>
                  {bn
                    ? `Level ${level}: এই টপিকগুলো আগেই জানেন?`
                    : `Level ${level}: already know these topics?`}
                </h1>
                <p className={cn(face, "mt-2 text-sm font-semibold leading-relaxed text-slate-600")}>
                  {bn
                    ? `${questionCount}টি ছোট প্রশ্ন। ${passCount}টি ঠিক হলে এই লেভেল স্কিপ করতে পারবেন। ব্যর্থ হলে কোনো সমস্যা নেই · শুধু লেভেল খেলুন।`
                    : `${questionCount} short questions. Get ${passCount} right to skip this level. If not, no problem · just play the level.`}
                </p>
              </div>

              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {[
                  { value: String(questionCount), label: bn ? "প্রশ্ন" : "Questions" },
                  { value: `${passCount}+`, label: bn ? "পাসের জন্য" : "To pass" },
                  { value: bn ? "স্কিপ" : "Skip", label: bn ? "পাস হলে" : "If you pass" },
                ].map((chip) => (
                  <li
                    key={chip.label}
                    className="rounded-2xl bg-slate-50 px-3 py-3 text-center ring-1 ring-slate-200"
                  >
                    <p className="text-lg font-black tabular-nums text-slate-900">{chip.value}</p>
                    <p className={cn(face, "mt-1 text-[11px] font-bold text-slate-500")}>
                      {chip.label}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="space-y-3">
                <button type="button" onClick={start} className={cn(GAME_PRIMARY_BTN, face)}>
                  {bn ? "চেক শুরু করুন" : "Start the check"}
                  <ArrowRight className="size-5" aria-hidden />
                </button>
                <Link href={playHref} className={cn(GAME_SECONDARY_BTN, face)}>
                  {bn ? "না, লেভেল দিয়ে শিখব" : "No, learn this level"}
                </Link>
              </div>

              <p className={cn(face, "text-center text-xs font-medium text-slate-500")}>
                {bn
                  ? "পরে চাইলে এই লেভেল আবার খেলতে পারবেন।"
                  : "You can still replay this level later."}
              </p>
            </section>
          ) : null}

          {screen === "test" && attempt ? (
            <TestRunner
              test={test}
              attempt={attempt}
              official
              lang={lang}
              onAnswersChange={(answers) => setAttempt({ ...attempt, answers })}
              onSubmit={(answers, timedOut) => finish(answers, timedOut)}
            />
          ) : null}

          {screen === "result" && score ? (
            <section className="space-y-4">
              <div
                className={cn(
                  GAME_CARD,
                  "overflow-hidden border-b-[6px] p-6 text-center",
                  score.passed
                    ? "border-emerald-600 bg-emerald-50"
                    : "border-amber-500 bg-amber-50",
                )}
              >
                <p
                  className={cn(
                    face,
                    "text-[11px] font-black uppercase tracking-[0.16em]",
                    score.passed ? "text-emerald-700" : "text-amber-700",
                  )}
                >
                  {bn ? `Level ${level} test-out` : `Level ${level} test-out`}
                </p>
                <p
                  className={cn(
                    "mt-2 text-6xl font-black tabular-nums leading-none",
                    score.passed ? "text-emerald-800" : "text-amber-800",
                  )}
                >
                  {score.score}
                  <span className="text-3xl opacity-60">/{score.max}</span>
                </p>
                <p
                  className={cn(
                    face,
                    "mt-2 text-sm font-bold",
                    score.passed ? "text-emerald-700" : "text-amber-700",
                  )}
                >
                  {bn ? `পাস ${passCount}/${questionCount}` : `Pass ${passCount}/${questionCount}`}
                </p>
                <div className="mx-auto mt-4 flex max-w-xs items-center justify-center gap-2 rounded-2xl bg-white px-3 py-2.5 ring-1 ring-black/5">
                  {score.passed ? (
                    <CheckCircle2 className="size-5 shrink-0 text-emerald-600" aria-hidden />
                  ) : (
                    <RotateCcw className="size-5 shrink-0 text-amber-600" aria-hidden />
                  )}
                  <h1 className={cn(face, "text-lg font-black leading-snug text-slate-900")}>
                    {score.passed
                      ? bn
                        ? `Level ${level} স্কিপ আনলক`
                        : `Level ${level} skip unlocked`
                      : bn
                        ? "এই লেভেল এখন খেলুন"
                        : "Play this level for now"}
                  </h1>
                </div>
                <p className={cn(face, "mx-auto mt-3 max-w-sm text-sm font-semibold leading-relaxed text-slate-600")}>
                  {score.passed
                    ? bn
                      ? "আপনি এই লেভেলের মূল ধারণা দেখাতে পেরেছেন। চাইলে পরে আবার খেলতে পারবেন।"
                      : "You showed the core ideas of this level. You can still replay it later."
                    : bn
                      ? "এটা ব্যর্থতা নয়। নোট পড়ুন, গেইম খেলুন, তারপর আবার চেষ্টা করতে পারবেন।"
                      : "This is not a failure. Read the notes, play the games, then try again."}
                </p>
              </div>
              <Link
                href={score.passed ? mapHref : playHref}
                className={cn(GAME_PRIMARY_BTN, face)}
              >
                {score.passed
                  ? bn
                    ? "লেভেল ম্যাপে ফিরে যান"
                    : "Back to the level map"
                  : bn
                    ? "লেভেল দিয়ে শিখতে যান"
                    : "Learn this level"}
                <ArrowRight className="size-5" aria-hidden />
              </Link>
              {score.passed ? (
                <Link href={playHref} className={cn(GAME_SECONDARY_BTN, face)}>
                  {bn ? "তবুও এই লেভেল খেলুন" : "Still play this level"}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={start}
                  className={cn(GAME_SECONDARY_BTN, face)}
                >
                  {bn ? "আবার চেষ্টা করুন" : "Try again"}
                </button>
              )}
            </section>
          ) : null}
        </div>
      </main>
    </div>
  );
}
