"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { TestRunner } from "@/src/features/final-test/components/TestRunner";
import { useLessonLanguage } from "@/src/features/chat-lesson/hooks/useLessonLanguage";
import { newAttempt, scoreAttempt } from "@/src/features/final-test/lib/scoring";
import type { FinalTestAttempt } from "@/src/features/final-test/types";
import { buildTestOut } from "@/src/features/placement/lib/testBanks";
import type { SourceLevelNumber } from "@/src/features/final-test/lib/reuseFromLevels";
import { levelBaseHref } from "@/src/features/learner/lib/routes";
import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";
import { useAuth } from "@/src/hooks/useAuth";
import { saveReleaseTestOut } from "@/src/lib/api/release";

type Screen = "intro" | "test" | "result";

export function TestOutClient({ level }: { level: SourceLevelNumber }) {
  const lang = useLessonLanguage();
  const bn = lang === "bn";
  const { isAuthenticated } = useAuth();
  const test = useMemo(() => buildTestOut(level), [level]);
  const [screen, setScreen] = useState<Screen>("intro");
  const [attempt, setAttempt] = useState<FinalTestAttempt | null>(null);
  const [score, setScore] = useState<{ score: number; max: number; passed: boolean } | null>(null);

  if (!RELEASE_V2_UI_ENABLED) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold">Test-out is opening soon</h1>
        <Link href="/player" className="mt-6 inline-block text-sm underline">
          Back
        </Link>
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
    <main className="mx-auto max-w-2xl px-4 py-8">
      {screen === "intro" ? (
        <section className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            {bn ? "লেভেল শুরুর আগে" : "Before you start the level"}
          </p>
          <h1 className="text-2xl font-semibold text-slate-900">
            {bn ? `Level ${level} · জানলে স্কিপ করো` : `Level ${level} · skip if you already know it`}
          </h1>
          <p className="text-sm leading-relaxed text-slate-600">
            {bn
              ? "এটা পরীক্ষা নয়, শুধু চেক। 10টি প্রশ্ন · পাস 8/10। পাস করলে এই লেভেল স্কিপ করতে পারবে, পরে চাইলে আবার খেলতেও পারবে। এখনো না জানলে একদম ঠিক আছে · নোট ও গেম দিয়ে শান্তভাবে শিখবে।"
              : "This is a friendly check, not a punishment. 10 questions · pass 8/10. Pass to skip this level (you can replay later). Not ready yet? That is completely fine · learn calmly with the notes and games."}
          </p>
          <ul className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
            <li>{bn ? "· ভুল হলে চিন্তা নেই" : "· Mistakes are okay"}</li>
            <li>{bn ? "· লক্ষ্য: সত্যি বোঝা, শুধু পাস নয়" : "· Goal: real understanding, not only passing"}</li>
            <li>{bn ? "· সম্মানজনক, শান্ত টোন" : "· Respectful, calm tone"}</li>
          </ul>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={start}
              className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white"
            >
              {bn ? "টেস্ট শুরু" : "Start test-out"}
            </button>
            <Link
              href={playHref}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800"
            >
              {bn ? "টেস্ট ছাড়া লেভেল খেলো" : "Skip test · play the level"}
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
        <section className="space-y-4">
          <h1 className="text-2xl font-semibold text-slate-900">
            {score.passed
              ? bn
                ? `দারুণ · Level ${level} স্কিপ আনলক`
                : `Well done · Level ${level} skip unlocked`
              : bn
                ? "এখনো না · একসাথে শিখি"
                : "Not yet · let's learn it together"}
          </h1>
          <p className="text-sm text-slate-600">
            {bn
              ? `স্কোর: ${score.score}/${score.max} (দরকার 8/10)`
              : `Score: ${score.score}/${score.max} (need 8/10)`}
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            {score.passed
              ? bn
                ? "তুমি এই লেভেলের মূল ধারণা দেখাতে পেরেছ। চাইলে পরে রিপ্লে করতে পারবে।"
                : "You showed the core ideas of this level. You can still replay it later if you want."
              : bn
                ? "এটা ব্যর্থতা নয়। নোট পড়ো, গেম খেলো, তারপর আবার চেষ্টা করতে পারবে। শেখাই আসল জয়।"
                : "This is not failure. Read the notes, play the games, then try again. Learning is the real win."}
          </p>
          <Link
            href={score.passed ? "/player" : playHref}
            className="inline-block rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
          >
            {score.passed
              ? bn
                ? "লেভেল ম্যাপে ফিরে যাও"
                : "Back to map"
              : bn
                ? "লেভেল দিয়ে শিখতে যাও"
                : "Learn this level"}
          </Link>
        </section>
      ) : null}
    </main>
  );
}
