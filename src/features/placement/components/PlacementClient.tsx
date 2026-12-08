"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { TestRunner } from "@/src/features/final-test/components/TestRunner";
import { useLessonLanguage } from "@/src/features/chat-lesson/hooks/useLessonLanguage";
import { LANG_FACE } from "@/src/features/chat-lesson/lib/uiCopy";
import { newAttempt, scoreAttempt } from "@/src/features/final-test/lib/scoring";
import type { FinalTestAttempt, FinalTestResult } from "@/src/features/final-test/types";
import { buildPlacementScreener } from "@/src/features/placement/lib/testBanks";
import {
  qualifiesForAdvancedDiagnostic,
  scorePlacementResult,
  type PlacementPathResult,
} from "@/src/features/placement/lib/placementResult";
import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";
import { getGoogleOAuthStartUrl } from "@/src/lib/google-oauth";
import { useAuth } from "@/src/hooks/useAuth";
import { saveReleasePlacement } from "@/src/lib/api/release";
import { getApiErrorMessage } from "@/src/lib/api-error";
import {
  GAME_CARD,
  GAME_EYEBROW,
  GAME_PAGE,
  GAME_PRIMARY_BTN,
  GAME_SECONDARY_BTN,
} from "@/src/lib/game-chrome";
import { cn } from "@/lib/utils";

type Screen = "intro" | "test" | "result";

function PlacementResultView({
  path,
  lang,
  face,
  showAllLevels,
  onToggleLevels,
  isLoading,
  isAuthenticated,
  saving,
  saved,
  saveError,
  onSave,
}: {
  path: PlacementPathResult;
  lang: "bn" | "en";
  face: string;
  showAllLevels: boolean;
  onToggleLevels: () => void;
  isLoading: boolean;
  isAuthenticated: boolean;
  saving: boolean;
  saved: boolean;
  saveError: string | null;
  onSave: () => void;
}) {
  const advancedOk = qualifiesForAdvancedDiagnostic(path);
  const weakRows = path.byLevel.filter((row) => row.status === "weak");
  const startLevel = path.weakLevels[0] ?? 10;
  const googleHref = getGoogleOAuthStartUrl({
    returnTo: advancedOk ? "/placement/advanced" : "/player",
  });

  return (
    <section className={cn(GAME_CARD, "space-y-5 p-5 sm:p-6")}>
      <header className="space-y-2 text-center sm:text-left">
        <p className={cn(face, GAME_EYEBROW)}>
          {lang === "bn" ? "আপনার রেজাল্ট" : "Your result"}
        </p>
        <h1 className={cn(face, "text-2xl font-black leading-snug text-slate-900 sm:text-3xl")}>
          {lang === "bn" ? path.summaryBn : path.summaryEn}
        </h1>
        <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
          <span className={cn(face, "rounded-full bg-sky-100 px-3 py-1 text-xs font-black text-sky-900")}>
            {lang === "bn" ? `স্কিপ ${path.skippedCount}` : `Skip ${path.skippedCount}`}
          </span>
          <span className={cn(face, "rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-900")}>
            {lang === "bn"
              ? `প্র্যাকটিস ${path.weakLevels.length}`
              : `Practice ${path.weakLevels.length}`}
          </span>
          <span className={cn(face, "rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-700")}>
            {lang === "bn" ? `শুরু Level ${startLevel}` : `Start Level ${startLevel}`}
          </span>
        </div>
      </header>

      <div className="rounded-2xl border-2 border-b-4 border-amber-200/80 bg-amber-50/80 p-4">
        <p className={cn(face, "text-sm font-black text-slate-900")}>
          {weakRows.length === 0
            ? lang === "bn"
              ? "প্র্যাকটিস লাগবে না · বেসিক ক্লিয়ার"
              : "No weak basics · you are clear"
            : lang === "bn"
              ? "এগুলোতে একটু প্র্যাকটিস লাগবে"
              : "Practice these first"}
        </p>
        {weakRows.length > 0 ? (
          <ul className="mt-3 space-y-2">
            {weakRows.map((row) => (
              <li
                key={row.level}
                className="flex items-center justify-between rounded-xl border border-amber-200 bg-white px-3 py-2 text-sm font-semibold"
              >
                <span className={face}>
                  Level {row.level} · {row.title}
                </span>
                <span className={cn(face, "font-black tabular-nums text-amber-800")}>
                  {row.score}/{row.max}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className={cn(face, "mt-2 text-sm font-semibold text-slate-600")}>
            {lang === "bn"
              ? "Level 1-9 শক্ত। চাইলে Advanced চেক দিতে পারেন।"
              : "Levels 1-9 look strong. You can take the optional Advanced check."}
          </p>
        )}
        <button
          type="button"
          onClick={onToggleLevels}
          className={cn(face, "mt-3 text-xs font-bold text-sky-800 underline-offset-2 hover:underline")}
        >
          {showAllLevels
            ? lang === "bn"
              ? "সব লেভেল লুকান"
              : "Hide all levels"
            : lang === "bn"
              ? "9টি লেভেলের স্কোর দেখুন"
              : "See all 9 level scores"}
        </button>
        {showAllLevels ? (
          <ul className="mt-3 space-y-1.5">
            {path.byLevel.map((row) => (
              <li
                key={row.level}
                className="flex items-center justify-between rounded-lg px-2 py-1.5 text-sm font-semibold text-slate-700"
              >
                <span className={face}>
                  L{row.level} · {row.title}
                </span>
                <span
                  className={cn(
                    face,
                    "font-black tabular-nums",
                    row.status === "strong" ? "text-emerald-700" : "text-amber-700",
                  )}
                >
                  {row.score}/{row.max}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {advancedOk ? (
        <div className="rounded-2xl border-2 border-b-4 border-sky-200 bg-sky-50 p-4">
          <p className={cn(face, "text-sm font-black text-slate-900")}>
            {lang === "bn" ? "ঐচ্ছিক পরবর্তী ধাপ" : "Optional next step"}
          </p>
          <p className={cn(face, "mt-1 text-sm font-semibold leading-relaxed text-slate-600")}>
            {lang === "bn"
              ? "বেসিক ভালো গেছে। চাইলে Advanced চেক দিন (10টি প্রশ্ন)। বাধ্যতামূলক নয়।"
              : "Basics look good. Take an optional Advanced check (10 questions) if you want."}
          </p>
          <Link href="/placement/advanced" className={cn(GAME_PRIMARY_BTN, "mt-4")}>
            {lang === "bn" ? "Advanced চেক শুরু করুন" : "Start Advanced check"}
          </Link>
          <p className={cn(face, "mt-2 text-center text-xs font-semibold text-slate-500")}>
            {lang === "bn"
              ? "পাস → GAMLISH নাও লাগতে পারে · না পাস → Advanced প্রি-অর্ডার ৳590"
              : "Pass → you may not need GAMLISH · Miss → Advanced pre-order ৳590"}
          </p>
        </div>
      ) : null}

      <div className="rounded-2xl border-2 border-b-4 border-slate-200 bg-white p-4">
        <p className={cn(face, "text-sm font-black text-slate-900")}>
          {lang === "bn" ? "পথ সেভ করে ফ্রি লেভেল খেলুন" : "Save your path and play free levels"}
        </p>
        <p className={cn(face, "mt-1 text-sm font-semibold leading-relaxed text-slate-600")}>
          {lang === "bn"
            ? "লগইন শুধু পথ রাখতে। আগ্রহ না থাকলে স্কিপ করতে পারেন।"
            : "Login only keeps this path. Skip it if you are not interested."}
        </p>

        {isLoading ? (
          <p className={cn(face, "mt-3 text-sm font-semibold text-slate-500")}>…</p>
        ) : isAuthenticated ? (
          <div className="mt-4 space-y-2">
            <button
              type="button"
              disabled={saving || saved}
              onClick={onSave}
              className={cn(advancedOk ? GAME_SECONDARY_BTN : GAME_PRIMARY_BTN)}
            >
              {saved
                ? lang === "bn"
                  ? "পথ সেভ হয়েছে"
                  : "Path saved"
                : saving
                  ? "…"
                  : lang === "bn"
                    ? "অ্যাকাউন্টে সেভ করুন"
                    : "Save to my account"}
            </button>
            <Link
              href="/player"
              className={cn(advancedOk || !saved ? GAME_SECONDARY_BTN : GAME_PRIMARY_BTN)}
            >
              {lang === "bn" ? `Level ${startLevel} এ যান` : `Go to Level ${startLevel}`}
            </Link>
          </div>
        ) : (
          <div className="mt-4 space-y-2">
            <a
              href={googleHref}
              className={cn(advancedOk ? GAME_SECONDARY_BTN : GAME_PRIMARY_BTN)}
            >
              {lang === "bn" ? "Google দিয়ে সেভ করে শুরু" : "Save with Google and start"}
            </a>
            <Link href="/register?next=/player" className={GAME_SECONDARY_BTN}>
              {lang === "bn" ? "অ্যাকাউন্ট খুলে খেলুন" : "Create account to play"}
            </Link>
          </div>
        )}
        {saveError ? (
          <p className={cn(face, "mt-2 text-sm font-bold text-red-700")}>{saveError}</p>
        ) : null}
      </div>

      <Link href="/" className={cn(face, "block text-center text-sm font-bold text-slate-500 hover:text-slate-700")}>
        {lang === "bn" ? "হোমে ফিরুন" : "Back home"}
      </Link>
    </section>
  );
}

export function PlacementClient() {
  const lang = useLessonLanguage();
  const face = LANG_FACE[lang];
  const { isAuthenticated, isLoading } = useAuth();
  const test = useMemo(() => buildPlacementScreener(), []);
  const [screen, setScreen] = useState<Screen>("intro");
  const [attempt, setAttempt] = useState<FinalTestAttempt | null>(null);
  const [path, setPath] = useState<PlacementPathResult | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [showAllLevels, setShowAllLevels] = useState(false);

  useEffect(() => {
    if (!RELEASE_V2_UI_ENABLED || isLoading || !isAuthenticated || path) return;
    try {
      const raw = window.localStorage.getItem("gamlish.placement.result");
      const parsed = raw ? (JSON.parse(raw) as { path?: PlacementPathResult }) : null;
      if (!parsed?.path) return;
      setPath(parsed.path);
      setScreen("result");
      void persistPath(parsed.path);
    } catch {
      /* ignore */
    }
    // persistPath is stable enough for this one-shot claim after Google return
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, isLoading, path]);

  if (!RELEASE_V2_UI_ENABLED) {
    return (
      <main className={cn(GAME_PAGE, "px-4 py-16")}>
        <div className={cn(GAME_CARD, "mx-auto max-w-md p-6 text-center")}>
          <h1 className={cn(face, "text-2xl font-black text-slate-900")}>Placement is not live yet</h1>
          <p className={cn(face, "mt-3 text-sm font-semibold text-slate-600")}>
            Turn on the release switch to open this page.
          </p>
          <Link href="/player" className={cn(GAME_SECONDARY_BTN, "mt-6")}>
            Back to levels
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
    const scored = scorePlacementResult(test, result);
    setPath(scored);
    setScreen("result");
    try {
      window.localStorage.setItem(
        "gamlish.placement.result",
        JSON.stringify({ at: Date.now(), path: scored }),
      );
    } catch {
      /* ignore */
    }
  }

  async function persistPath(scored: PlacementPathResult) {
    setSaving(true);
    setSaveError(null);
    try {
      await saveReleasePlacement({
        byLevel: scored.byLevel,
        strongLevels: scored.strongLevels,
        weakLevels: scored.weakLevels,
        pathLevels: scored.pathLevels,
        pathCount: scored.pathCount,
        skippedCount: scored.skippedCount,
        summaryEn: scored.summaryEn,
        summaryBn: scored.summaryBn,
      });
      setSaved(true);
    } catch (err) {
      setSaveError(getApiErrorMessage(err, "Could not save your path"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className={cn(GAME_PAGE, "px-4 py-8")}>
      <div className="mx-auto max-w-2xl">
        {screen === "intro" ? (
          <section className={cn(GAME_CARD, "space-y-4 p-5 sm:p-6")}>
            <p className={cn(face, GAME_EYEBROW)}>
              {lang === "bn" ? "লেভেল খুঁজে বের করুন" : "Find your English level"}
            </p>
            <h1 className={cn(face, "text-3xl font-black text-slate-900")}>
              {lang === "bn" ? "আপনার English লেভেল খুঁজে বের করুন" : "Find your English level"}
            </h1>
            <p className={cn(face, "text-sm font-semibold leading-relaxed text-slate-600")}>
              {lang === "bn"
                ? "প্রায় 20টি প্রশ্ন · প্রতি লেভেলে 2টি। শেষে আপনার পথ দেখাব।"
                : "About 20 short questions · 2 per level. At the end we show your path."}
            </p>
            <button type="button" onClick={start} className={GAME_PRIMARY_BTN}>
              {lang === "bn" ? "শুরু করুন" : "Start"}
            </button>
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

        {screen === "result" && path ? (
          <PlacementResultView
            path={path}
            lang={lang}
            face={face}
            showAllLevels={showAllLevels}
            onToggleLevels={() => setShowAllLevels((v) => !v)}
            isLoading={isLoading}
            isAuthenticated={isAuthenticated}
            saving={saving}
            saved={saved}
            saveError={saveError}
            onSave={() => void persistPath(path)}
          />
        ) : null}
      </div>
    </main>
  );
}
