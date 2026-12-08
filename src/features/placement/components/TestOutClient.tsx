"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { TestRunner } from "@/src/features/final-test/components/TestRunner";
import { useLessonLanguage } from "@/src/features/chat-lesson/hooks/useLessonLanguage";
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

export function TestOutClient({ level }: { level: SourceLevelNumber }) {
  const lang = useLessonLanguage();
  const face = LANG_FACE[lang];
  const bn = lang === "bn";
  const { isAuthenticated } = useAuth();
  const test = useMemo(() => buildTestOut(level), [level]);
  const [screen, setScreen] = useState<Screen>("intro");
  const [attempt, setAttempt] = useState<FinalTestAttempt | null>(null);
  const [score, setScore] = useState<{ score: number; max: number; passed: boolean } | null>(null);

  if (!RELEASE_V2_UI_ENABLED) {
    return (
      <main className={cn(GAME_PAGE, "px-4 py-16")}>
        <div className={cn(GAME_CARD, "mx-auto max-w-md p-6 text-center")}>
          <h1 className={cn(face, "text-2xl font-black text-slate-900")}>Test-out is opening soon</h1>
          <Link href="/player" className={cn(GAME_SECONDARY_BTN, "mt-6")}>
            Back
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

  const playHref = level === 1 ? "/player/mission-1" : levelBaseHref(`level-${level}`);

  return (
    <main className={cn(GAME_PAGE, "px-4 py-8")}>
      <div className="mx-auto max-w-2xl">
        {screen === "intro" ? (
          <section className={cn(GAME_CARD, "space-y-4 p-5 sm:p-6")}>
            <p className={cn(face, GAME_EYEBROW)}>
              {bn ? "লেভেল শুরুর আগে" : "Before you start the level"}
            </p>
            <h1 className={cn(face, "text-2xl font-black text-slate-900")}>
              {bn ? `Level ${level} · জানলে স্কিপ করুন` : `Level ${level} · skip if you already know it`}
            </h1>
            <p className={cn(face, "text-sm font-semibold leading-relaxed text-slate-600")}>
              {bn
                ? "এটা পরীক্ষা নয়, শুধু চেক। 10টি প্রশ্ন · পাস 8/10। পাস করলে এই লেভেল স্কিপ করতে পারবেন, পরে চাইলে আবার খেলতেও পারবেন। এখনো না জানলে একদম ঠিক আছে · নোট ও গেম দিয়ে শান্তভাবে শিখুন।"
                : "This is a friendly check, not a punishment. 10 questions · pass 8/10. Pass to skip this level (you can replay later). Not ready yet? That is completely fine · learn calmly with the notes and games."}
            </p>
            <ul className="space-y-2 rounded-2xl border-2 border-b-4 border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
              <li className={face}>{bn ? "· ভুল হলে চিন্তা নেই" : "· Mistakes are okay"}</li>
              <li className={face}>
                {bn ? "· লক্ষ্য: সত্যি বোঝা, শুধু পাস নয়" : "· Goal: real understanding, not only passing"}
              </li>
              <li className={face}>{bn ? "· সম্মানজনক, শান্ত টোন" : "· Respectful, calm tone"}</li>
            </ul>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={start} className={GAME_PRIMARY_BTN}>
                {bn ? "টেস্ট শুরু" : "Start test-out"}
              </button>
              <Link href={playHref} className={GAME_SECONDARY_BTN}>
                {bn ? "টেস্ট ছাড়া লেভেল খেলুন" : "Skip test · play the level"}
              </Link>
            </div>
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
          <section className={cn(GAME_CARD, "space-y-4 p-5 sm:p-6")}>
            <h1 className={cn(face, "text-2xl font-black text-slate-900")}>
              {score.passed
                ? bn
                  ? `দারুণ · Level ${level} স্কিপ আনলক`
                  : `Well done · Level ${level} skip unlocked`
                : bn
                  ? "এখনো না · একসাথে শিখি"
                  : "Not yet · let's learn it together"}
            </h1>
            <p className={cn(face, "text-sm font-semibold text-slate-600")}>
              {bn
                ? `স্কোর: ${score.score}/${score.max} (দরকার 8/10)`
                : `Score: ${score.score}/${score.max} (need 8/10)`}
            </p>
            <p className={cn(face, "text-sm font-semibold leading-relaxed text-slate-600")}>
              {score.passed
                ? bn
                  ? "আপনি এই লেভেলের মূল ধারণা দেখাতে পেরেছেন। চাইলে পরে রিপ্লে করতে পারবেন।"
                  : "You showed the core ideas of this level. You can still replay it later if you want."
                : bn
                  ? "এটা ব্যর্থতা নয়। নোট পড়ুন, গেম খেলুন, তারপর আবার চেষ্টা করতে পারবেন। শেখাই আসল জয়।"
                  : "This is not failure. Read the notes, play the games, then try again. Learning is the real win."}
            </p>
            <Link href={score.passed ? "/player" : playHref} className={GAME_PRIMARY_BTN}>
              {score.passed
                ? bn
                  ? "লেভেল ম্যাপে ফিরে যান"
                  : "Back to map"
                : bn
                  ? "লেভেল দিয়ে শিখতে যান"
                  : "Learn this level"}
            </Link>
          </section>
        ) : null}
      </div>
    </main>
  );
}
