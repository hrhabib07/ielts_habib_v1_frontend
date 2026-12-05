"use client";

import { useEffect, useState } from "react";
import { pick } from "@/src/features/chat-lesson/lib/uiCopy";
import { useLessonLanguage } from "@/src/features/chat-lesson/hooks/useLessonLanguage";
import { ERROR_TYPE_LABEL } from "@/src/features/habit/lib/inferErrorType";
import { consumeSessionFixes } from "@/src/features/habit/lib/habitStore";
import type { HabitSessionFix } from "@/src/features/habit/types";
import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";

/** Shows once after a play session when the learner fixed/saw mistakes. */
export function SessionSummaryCard() {
  const lang = useLessonLanguage();
  const bn = lang === "bn";
  const [fixes, setFixes] = useState<HabitSessionFix[] | null>(null);

  useEffect(() => {
    if (!RELEASE_V2_UI_ENABLED) return;
    const next = consumeSessionFixes();
    if (next.length) setFixes(next);
  }, []);

  if (!RELEASE_V2_UI_ENABLED || !fixes || fixes.length === 0) return null;

  const total = fixes.reduce((sum, row) => sum + row.count, 0);

  return (
    <section className="mt-4 rounded-2xl border border-violet-200 bg-violet-50 px-4 py-3 text-violet-950">
      <p className="text-xs font-semibold uppercase tracking-wide text-violet-800">
        {bn ? "আজকের অগ্রগতি" : "What you got better at"}
      </p>
      <p className="mt-1 text-sm font-semibold">
        {bn
          ? `এই সেশনে ${total}টি ভুল ধরন মনে রাখা হয়েছে।`
          : `This session logged ${total} mistake${total === 1 ? "" : "s"} to review.`}
      </p>
      <ul className="mt-2 space-y-1 text-xs font-medium text-violet-900/90">
        {fixes.map((row) => (
          <li key={row.errorType}>
            {pick(ERROR_TYPE_LABEL[row.errorType], lang)} · {row.count}
          </li>
        ))}
      </ul>
    </section>
  );
}
