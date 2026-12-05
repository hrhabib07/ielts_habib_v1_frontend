"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { pick } from "@/src/features/chat-lesson/lib/uiCopy";
import { useLessonLanguage } from "@/src/features/chat-lesson/hooks/useLessonLanguage";
import { markMistakeCorrect, recentMistakes } from "@/src/features/habit/lib/habitStore";
import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";

/** Anytime 5-minute pack from last 20 mistakes. */
export function ReviewPackClient() {
  const lang = useLessonLanguage();
  const bn = lang === "bn";
  const pack = useMemo(() => recentMistakes(20).slice(0, 8), []);
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!RELEASE_V2_UI_ENABLED) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-sm text-slate-500">Review pack is not live yet.</p>
      </main>
    );
  }

  if (pack.length === 0) {
    return (
      <main className="mx-auto max-w-lg px-4 py-10">
        <h1 className="text-2xl font-semibold text-slate-900">
          {bn ? "রিভিউ প্যাক" : "Review pack"}
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          {bn
            ? "এখনো খোলা ভুল নেই। একটু খেলে ভুলগুলো এখানে জমা হবে।"
            : "No open mistakes yet. Play a little and wrong answers will land here."}
        </p>
        <Link href="/player" className="mt-6 inline-block underline">
          {bn ? "ম্যাপে ফিরে যাও" : "Back to map"}
        </Link>
      </main>
    );
  }

  const item = pack[index];
  const finished = index >= pack.length;

  return (
    <main className="mx-auto max-w-lg px-4 py-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
        {bn ? "5 মিনিট রিভিউ" : "5-minute review"}
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-slate-900">
        {finished
          ? bn
            ? "রিভিউ শেষ"
            : "Review done"
          : bn
            ? `${index + 1} / ${pack.length}`
            : `${index + 1} / ${pack.length}`}
      </h1>

      {finished || !item ? (
        <Link href="/player" className="mt-6 inline-block text-sm font-semibold underline">
          {bn ? "ম্যাপে ফিরে যাও" : "Back to map"}
        </Link>
      ) : (
        <section className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-sm font-semibold text-slate-900">
            {item.promptEn || (bn ? "এই ভুল ঠিক করো" : "Fix this mistake")}
          </p>
          {item.promptBn ? <p className="text-xs text-slate-500">{item.promptBn}</p> : null}
          <div className="space-y-2">
            {[item.correctAnswer, item.wrongAnswer]
              .filter(Boolean)
              .filter((v, i, arr) => arr.indexOf(v) === i)
              .map((option) => (
                <button
                  key={option}
                  type="button"
                  className="block w-full rounded-xl border border-slate-200 px-3 py-2 text-left text-sm"
                  onClick={() => {
                    const ok = option === item.correctAnswer;
                    if (ok) markMistakeCorrect(item.id);
                    setFeedback(
                      ok
                        ? bn
                          ? `সঠিক · ${item.whyBn || item.whyEn}`
                          : `Correct · ${item.whyEn || item.whyBn}`
                        : bn
                          ? `কেন: ${item.whyBn || item.whyEn}`
                          : `Why: ${item.whyEn || item.whyBn}`,
                    );
                  }}
                >
                  {option}
                </button>
              ))}
          </div>
          {feedback ? <p className="rounded-xl bg-sky-50 px-3 py-2 text-sm text-sky-950">{feedback}</p> : null}
          <button
            type="button"
            disabled={!feedback}
            onClick={() => {
              setFeedback(null);
              setIndex((n) => n + 1);
            }}
            className="w-full rounded-xl bg-sky-700 px-3 py-2.5 text-sm font-bold text-white disabled:opacity-50"
          >
            {bn ? "পরেরটি" : "Next"}
          </button>
        </section>
      )}
    </main>
  );
}
