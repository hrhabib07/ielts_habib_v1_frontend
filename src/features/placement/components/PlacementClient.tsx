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
              {lang === "bn" ? "লেভেল খুঁজে বের করো" : "Find your English level"}
            </p>
            <h1 className={cn(face, "text-3xl font-black text-slate-900")}>
              {lang === "bn" ? "তোমার English লেভেল খুঁজে বের করো" : "Find your English level"}
            </h1>
            <p className={cn(face, "text-sm font-semibold leading-relaxed text-slate-600")}>
              {lang === "bn"
                ? "প্রায় 20টি প্রশ্ন · প্রতি লেভেলে 2টি। শেষে তোমার পথ দেখাব।"
                : "About 20 short questions · 2 per level. At the end we show your path."}
            </p>
            <button type="button" onClick={start} className={GAME_PRIMARY_BTN}>
              {lang === "bn" ? "শুরু করো" : "Start"}
            </button>
          </section>
        ) : null}

        {screen === "test" && attempt ? (
          <TestRunner
            test={test}
            attempt={attempt}
            official={false}
            lang={lang}
            onAnswersChange={(answers) => setAttempt({ ...attempt, answers })}
            onSubmit={(answers, timedOut) => finish(answers, timedOut)}
          />
        ) : null}

        {screen === "result" && path ? (
          <section className={cn(GAME_CARD, "space-y-5 p-5 sm:p-6")}>
            <h1 className={cn(face, "text-2xl font-black text-slate-900")}>
              {lang === "bn" ? path.summaryBn : path.summaryEn}
            </h1>
            <p className={cn(face, "text-sm font-semibold text-slate-600")}>
              {lang === "bn"
                ? `শক্তিশালী: ${path.skippedCount} লেভেল · অনুশীলন দরকার: ${path.weakLevels.length} লেভেল`
                : `Strong: ${path.skippedCount} levels · Need practice: ${path.weakLevels.length} levels`}
            </p>
            <ul className="space-y-2">
              {path.byLevel.map((row) => (
                <li
                  key={row.level}
                  className="flex items-center justify-between rounded-2xl border-2 border-b-4 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold"
                >
                  <span className={face}>
                    L{row.level} · {row.title}
                  </span>
                  <span
                    className={cn(
                      face,
                      "font-black",
                      row.status === "strong" ? "text-emerald-700" : "text-amber-700",
                    )}
                  >
                    {row.score}/{row.max} · {row.status}
                  </span>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl border-2 border-b-4 border-sky-200 bg-sky-50 p-4 text-sm text-slate-700">
              <p className={cn(face, "font-black text-slate-900")}>
                {lang === "bn" ? "তোমার পথ সেভ করো" : "Save your path"}
              </p>
              <p className={cn(face, "mt-1 font-semibold")}>
                {lang === "bn"
                  ? "অ্যাকাউন্টে সেভ করলে পথ হারাবে না। Founding clock অ্যাকাউন্ট তৈরির সময় শুরু হয়।"
                  : "Save to your account so the path stays with you. Your founding clock starts when you create your account."}
              </p>
              {isLoading ? (
                <p className={cn(face, "mt-3 text-sm font-semibold text-slate-500")}>Checking account…</p>
              ) : isAuthenticated ? (
                <button
                  type="button"
                  disabled={saving || saved}
                  onClick={() => void persistPath(path)}
                  className={cn(GAME_PRIMARY_BTN, "mt-3")}
                >
                  {saved
                    ? lang === "bn"
                      ? "সেভ হয়েছে"
                      : "Saved"
                    : saving
                      ? "…"
                      : lang === "bn"
                        ? "অ্যাকাউন্টে সেভ করো"
                        : "Save to my account"}
                </button>
              ) : (
                <a
                  href={getGoogleOAuthStartUrl({ returnTo: "/placement" })}
                  className={cn(GAME_PRIMARY_BTN, "mt-3")}
                >
                  {lang === "bn" ? "Google দিয়ে সেভ করো" : "Save with Google"}
                </a>
              )}
              {saveError ? (
                <p className={cn(face, "mt-2 text-sm font-bold text-red-700")}>{saveError}</p>
              ) : null}
              {saved ? (
                <Link href="/player" className={cn(GAME_SECONDARY_BTN, "mt-3")}>
                  {lang === "bn" ? "লেভেল ম্যাপে যাও" : "Go to your level map"}
                </Link>
              ) : null}
            </div>
            <Link href="/player" className={cn(GAME_SECONDARY_BTN)}>
              {lang === "bn" ? "লেভেল ম্যাপে যাও" : "Go to level map"}
            </Link>
          </section>
        ) : null}
      </div>
    </main>
  );
}
