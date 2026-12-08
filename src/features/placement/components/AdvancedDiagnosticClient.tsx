"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { TestRunner } from "@/src/features/final-test/components/TestRunner";
import { useLessonLanguage } from "@/src/features/chat-lesson/hooks/useLessonLanguage";
import { LANG_FACE } from "@/src/features/chat-lesson/lib/uiCopy";
import { newAttempt, scoreAttempt } from "@/src/features/final-test/lib/scoring";
import type { FinalTestAttempt, FinalTestResult } from "@/src/features/final-test/types";
import {
  ADVANCED_DIAGNOSTIC_PASS_MARK,
  buildAdvancedDiagnostic,
} from "@/src/features/placement/lib/advancedDiagnosticBank";
import {
  qualifiesForAdvancedDiagnostic,
  type PlacementPathResult,
} from "@/src/features/placement/lib/placementResult";
import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";
import { getGoogleOAuthStartUrl } from "@/src/lib/google-oauth";
import { useAuth } from "@/src/hooks/useAuth";
import { FOUNDER_SITE_URL } from "@/src/lib/seo/gamlish-public-facts";
import {
  GAME_CARD,
  GAME_EYEBROW,
  GAME_PAGE,
  GAME_PRIMARY_BTN,
  GAME_SECONDARY_BTN,
} from "@/src/lib/game-chrome";
import { cn } from "@/lib/utils";

type Screen = "intro" | "test" | "result";

type AdvancedOutcome = {
  score: number;
  max: number;
  passed: boolean;
};

const PREORDER_PRICE = "৳590";

export function AdvancedDiagnosticClient() {
  const lang = useLessonLanguage();
  const face = LANG_FACE[lang];
  const { isAuthenticated, isLoading } = useAuth();
  const test = useMemo(() => buildAdvancedDiagnostic(), []);
  const [screen, setScreen] = useState<Screen>("intro");
  const [attempt, setAttempt] = useState<FinalTestAttempt | null>(null);
  const [outcome, setOutcome] = useState<AdvancedOutcome | null>(null);
  const [eligible, setEligible] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("gamlish.placement.result");
      const parsed = raw ? (JSON.parse(raw) as { path?: PlacementPathResult }) : null;
      setEligible(Boolean(parsed?.path && qualifiesForAdvancedDiagnostic(parsed.path)));
    } catch {
      setEligible(false);
    }
  }, []);

  if (!RELEASE_V2_UI_ENABLED) {
    return (
      <main className={cn(GAME_PAGE, "px-4 py-16")}>
        <div className={cn(GAME_CARD, "mx-auto max-w-md p-6 text-center")}>
          <h1 className={cn(face, "text-2xl font-black text-slate-900")}>
            Advanced check is not live yet
          </h1>
          <Link href="/placement" className={cn(GAME_SECONDARY_BTN, "mt-6")}>
            Back to placement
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
    const result: FinalTestResult = scoreAttempt(
      test,
      answers,
      Date.now(),
      timedOut,
      attempt.order,
    );
    const scored: AdvancedOutcome = {
      score: result.score,
      max: result.max,
      passed: result.max > 0 && result.score / result.max >= ADVANCED_DIAGNOSTIC_PASS_MARK,
    };
    setOutcome(scored);
    setScreen("result");
    try {
      window.localStorage.setItem(
        "gamlish.advancedDiagnostic.result",
        JSON.stringify({ at: Date.now(), ...scored }),
      );
    } catch {
      /* ignore */
    }
  }

  if (eligible === false) {
    return (
      <main className={cn(GAME_PAGE, "px-4 py-16")}>
        <div className={cn(GAME_CARD, "mx-auto max-w-md space-y-4 p-6 text-center")}>
          <h1 className={cn(face, "text-2xl font-black text-slate-900")}>
            {lang === "bn" ? "আগে Basic টেস্ট দিন" : "Take the basic test first"}
          </h1>
          <p className={cn(face, "text-sm font-semibold text-slate-600")}>
            {lang === "bn"
              ? "Advanced চেক তখনই খোলে যখন Basic placement-এ ~80% বা তার বেশি শক্ত দেখায়।"
              : "The Advanced check opens when basic placement shows about 80% or more strong."}
          </p>
          <Link href="/placement" className={GAME_PRIMARY_BTN}>
            {lang === "bn" ? "Basic টেস্টে যান" : "Go to basic test"}
          </Link>
        </div>
      </main>
    );
  }

  if (eligible === null) {
    return (
      <main className={cn(GAME_PAGE, "px-4 py-16")}>
        <div className={cn(GAME_CARD, "mx-auto max-w-md p-6 text-center")}>
          <p className={cn(face, "text-sm font-semibold text-slate-500")}>…</p>
        </div>
      </main>
    );
  }

  return (
    <main className={cn(GAME_PAGE, "px-4 py-8")}>
      <div className="mx-auto max-w-2xl">
        {screen === "intro" ? (
          <section className={cn(GAME_CARD, "space-y-4 p-5 sm:p-6")}>
            <p className={cn(face, GAME_EYEBROW)}>
              {lang === "bn" ? "ঐচ্ছিক Advanced চেক" : "Optional Advanced check"}
            </p>
            <h1 className={cn(face, "text-3xl font-black text-slate-900")}>
              {lang === "bn"
                ? "Band 7 স্টাইল বাক্য কতটা ধরে আছে?"
                : "How strong is your Band 7 sentence control?"}
            </h1>
            <p className={cn(face, "text-sm font-semibold leading-relaxed text-slate-600")}>
              {lang === "bn"
                ? "10টি প্রশ্ন · Level 11-21 টপিক থেকে। পাস মার্ক 80%। লগইন লাগবে না।"
                : "10 questions from Levels 11-21 topics. Pass mark 80%. No login needed."}
            </p>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={start} className={GAME_PRIMARY_BTN}>
                {lang === "bn" ? "Advanced টেস্ট শুরু" : "Start Advanced test"}
              </button>
              <Link href="/placement" className={GAME_SECONDARY_BTN}>
                {lang === "bn" ? "পেছনে" : "Back"}
              </Link>
            </div>
          </section>
        ) : null}

        {screen === "test" && attempt ? (
          <TestRunner
            test={test}
            attempt={attempt}
            official={false}
            mode="placement"
            lang={lang}
            onAnswersChange={(answers) => setAttempt({ ...attempt, answers })}
            onSubmit={(answers, timedOut) => finish(answers, timedOut)}
          />
        ) : null}

        {screen === "result" && outcome ? (
          <section className={cn(GAME_CARD, "space-y-5 p-5 sm:p-6")}>
            <p className={cn(face, GAME_EYEBROW)}>
              {outcome.score}/{outcome.max} · {Math.round((outcome.score / Math.max(outcome.max, 1)) * 100)}%
            </p>
            {outcome.passed ? (
              <>
                <h1 className={cn(face, "text-2xl font-black text-slate-900")}>
                  {lang === "bn"
                    ? "এই মুহূর্তে আপনার GAMLISH লাগবে না"
                    : "You may not need GAMLISH right now"}
                </h1>
                <p className={cn(face, "text-sm font-semibold leading-relaxed text-slate-600")}>
                  {lang === "bn"
                    ? "Advanced চেক ভালো গেছে। গ্রামার গেইমের বদলে সরাসরি IELTS প্র্যাকটিস বা ওয়ান-টু-ওয়ান কোচিং বেশি কাজে লাগতে পারে।"
                    : "Your Advanced check looks strong. Direct IELTS practice or one-to-one coaching may help more than a grammar game right now."}
                </p>
                <a
                  href={FOUNDER_SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(GAME_PRIMARY_BTN)}
                >
                  {lang === "bn" ? "IELTS HABIB দেখুন" : "See IELTS HABIB"}
                </a>
              </>
            ) : (
              <>
                <h1 className={cn(face, "text-2xl font-black text-slate-900")}>
                  {lang === "bn"
                    ? "Advanced গেইম আসছে · এখন প্রি-অর্ডার করা যায়"
                    : "Advanced game is coming · you can pre-order now"}
                </h1>
                <p className={cn(face, "text-sm font-semibold leading-relaxed text-slate-600")}>
                  {lang === "bn"
                    ? `Level 11-21 Band 7 বাক্য পথের জন্য founding প্রি-অর্ডার ${PREORDER_PRICE}। 31 March 2027-এর মধ্যে না পেলে পূর্ণ রিফান্ড। ইচ্ছে করলে আগে ফ্রি Level 1-10 শেষ করে Tense Graduation সার্টিফিকেট নিতে পারেন।`
                    : `Founding pre-order for Levels 11-21 (Band 7 sentence path) is ${PREORDER_PRICE}. Full refund if Advanced is late past 31 March 2027. You can still finish free Levels 1-10 for the Tense Graduation certificate.`}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/checkout" className={GAME_PRIMARY_BTN}>
                    {lang === "bn"
                      ? `Advanced প্রি-অর্ডার · ${PREORDER_PRICE}`
                      : `Pre-order Advanced · ${PREORDER_PRICE}`}
                  </Link>
                  {!isLoading && !isAuthenticated ? (
                    <a
                      href={getGoogleOAuthStartUrl({ returnTo: "/checkout" })}
                      className={GAME_SECONDARY_BTN}
                    >
                      {lang === "bn" ? "আগে অ্যাকাউন্ট সেভ" : "Save account first"}
                    </a>
                  ) : (
                    <Link href="/player" className={GAME_SECONDARY_BTN}>
                      {lang === "bn" ? "ফ্রি Level 1-10 খেলুন" : "Play free Levels 1-10"}
                    </Link>
                  )}
                </div>
              </>
            )}
            <Link href="/placement" className={cn(GAME_SECONDARY_BTN, "mt-2")}>
              {lang === "bn" ? "Basic ফলাফলে ফিরুন" : "Back to basic result"}
            </Link>
          </section>
        ) : null}
      </div>
    </main>
  );
}
