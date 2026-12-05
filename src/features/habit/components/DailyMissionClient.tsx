"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { pick } from "@/src/features/chat-lesson/lib/uiCopy";
import { useLessonLanguage } from "@/src/features/chat-lesson/hooks/useLessonLanguage";
import { buildDailyMission } from "@/src/features/habit/lib/buildDailyMission";
import {
  completeDailyMission,
  markMistakeCorrect,
  missionCompletedToday,
  recordHabitMistake,
} from "@/src/features/habit/lib/habitStore";
import { syncHabitDailySummary } from "@/src/features/habit/lib/syncHabit";
import { SessionSummaryCard } from "@/src/features/habit/components/SessionSummaryCard";
import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";
import { cn } from "@/lib/utils";

export function DailyMissionClient({ levelHint = 1 }: { levelHint?: number }) {
  const lang = useLessonLanguage();
  const bn = lang === "bn";
  const mission = useMemo(() => buildDailyMission(levelHint), [levelHint]);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [done, setDone] = useState(missionCompletedToday());
  const [streak, setStreak] = useState<number | null>(null);

  if (!RELEASE_V2_UI_ENABLED) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-sm text-slate-500">Mission is not live yet.</p>
        <Link href="/player" className="mt-4 inline-block underline">
          Back
        </Link>
      </main>
    );
  }

  const item = mission.items[index];
  const finished = done || index >= mission.items.length;

  function next() {
    setFeedback(null);
    setTyped("");
    if (index + 1 >= mission.items.length) {
      const nextStreak = completeDailyMission();
      setStreak(nextStreak.current);
      setDone(true);
      void syncHabitDailySummary();
      return;
    }
    setIndex((n) => n + 1);
  }

  function checkChoice(choice: string) {
    if (!item || item.kind === "typed") return;
    const correct = choice.trim().toLowerCase() === item.answer.trim().toLowerCase();
    if (item.kind === "review") {
      if (correct) markMistakeCorrect(item.mistakeId);
      else {
        recordHabitMistake({
          level: levelHint,
          topic: "daily-mission",
          promptEn: item.prompt.en,
          promptBn: item.prompt.bn,
          wrongAnswer: choice,
          correctAnswer: item.answer,
          whyEn: item.why.en,
          whyBn: item.why.bn,
          itemKey: item.mistakeId,
        });
      }
    }
    setFeedback(
      correct
        ? bn
          ? `সঠিক · ${pick(item.why, lang)}`
          : `Correct · ${pick(item.why, lang)}`
        : bn
          ? `আবার দেখো · ${pick(item.why, lang)}`
          : `Look again · ${pick(item.why, lang)}`,
    );
  }

  return (
    <main className="mx-auto max-w-lg px-4 py-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-orange-700">
        {bn ? "আজকের মিশন" : "Today's mission"}
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-slate-900">
        {finished
          ? bn
            ? "মিশন সম্পন্ন"
            : "Mission complete"
          : bn
            ? `ধাপ ${index + 1} / ${mission.items.length}`
            : `Step ${index + 1} / ${mission.items.length}`}
      </h1>

      {finished ? (
        <div className="mt-6 space-y-4">
          <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-950">
            {bn
              ? `দারুণ · স্ট্রিক ${streak ?? "—"} দিন। কাল আবার এসো।`
              : `Nice · streak ${streak ?? "—"} day(s). Come back tomorrow.`}
          </p>
          <SessionSummaryCard />
          <Link href="/player" className="inline-block text-sm font-semibold underline">
            {bn ? "ম্যাপে ফিরে যাও" : "Back to map"}
          </Link>
        </div>
      ) : item ? (
        <section className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-sm font-semibold text-slate-900">{pick(item.prompt, lang)}</p>

          {item.kind === "typed" ? (
            <>
              <textarea
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                rows={3}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                placeholder={bn ? "তোমার বাক্য…" : "Your sentence…"}
              />
              <button
                type="button"
                disabled={typed.trim().length < 3}
                onClick={() => {
                  setFeedback(
                    bn
                      ? `মডেল: ${item.modelAnswer} · ${pick(item.selfCheck, lang)}`
                      : `Model: ${item.modelAnswer} · ${pick(item.selfCheck, lang)}`,
                  );
                }}
                className="rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white disabled:opacity-50"
              >
                {bn ? "সেলফ-চেক দেখাও" : "Show self-check"}
              </button>
            </>
          ) : (
            <div className="space-y-2">
              {(item.options ?? [item.answer]).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => checkChoice(option)}
                  className="block w-full rounded-xl border border-slate-200 px-3 py-2 text-left text-sm font-medium hover:bg-slate-50"
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {feedback ? (
            <p className={cn("rounded-xl px-3 py-2 text-sm", "bg-sky-50 text-sky-950")}>{feedback}</p>
          ) : null}

          <button
            type="button"
            onClick={next}
            disabled={item.kind === "typed" ? !feedback : !feedback}
            className="w-full rounded-xl bg-orange-600 px-3 py-2.5 text-sm font-bold text-white disabled:opacity-50"
          >
            {index + 1 >= mission.items.length
              ? bn
                ? "মিশন শেষ করো"
                : "Finish mission"
              : bn
                ? "পরের ধাপ"
                : "Next"}
          </button>
        </section>
      ) : null}

      <Link href="/player" className="mt-8 inline-block text-sm underline">
        {bn ? "পরে করব" : "Later"}
      </Link>
    </main>
  );
}
