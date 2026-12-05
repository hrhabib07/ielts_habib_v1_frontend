"use client";

import { pick, type LessonLanguage } from "@/src/features/chat-lesson/lib/uiCopy";
import {
  ADVANCED_CURRICULUM,
  ADVANCED_PATH_INTRO,
  ADVANCED_PATH_NOTE,
} from "@/src/features/release/lib/advancedCurriculum";

/** Precise Levels 11-21 list for Advanced founding pre-order checkout. */
export function AdvancedCurriculumPreview({
  lang,
  deliveryByIso,
}: {
  lang: LessonLanguage;
  deliveryByIso?: string | null;
}) {
  const bn = lang === "bn";
  const deliveryLabel = deliveryByIso
    ? new Date(deliveryByIso).toLocaleDateString(bn ? "bn-BD" : "en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Dhaka",
      })
    : bn
      ? "31 মার্চ 2027"
      : "31 March 2027";

  return (
    <section className="rounded-2xl border-2 border-b-4 border-emerald-200 bg-emerald-50/80 p-4">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-emerald-800">
        {bn ? "Advanced · Level 11-21" : "Advanced · Levels 11-21"}
      </p>
      <h3 className="mt-1 text-base font-black text-emerald-950">
        {bn ? "সাবস্ক্রাইব করলে যা শিখবে" : "What you will learn if you take this"}
      </h3>
      <p className="mt-2 text-sm font-semibold text-emerald-950/90">{pick(ADVANCED_PATH_INTRO, lang)}</p>

      <ol className="mt-4 space-y-3">
        {ADVANCED_CURRICULUM.map((level) => (
          <li
            key={level.number}
            className="rounded-2xl border-2 border-b-4 border-emerald-100 bg-white px-3 py-2.5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-emerald-700 px-1.5 py-0.5 text-[11px] font-bold text-white">
                L{level.number}
              </span>
              <span className="text-sm font-semibold text-slate-900">
                {pick(level.title, lang)}
              </span>
              {level.boss ? (
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-900">
                  {bn ? "ফাইনাল বস" : "Final boss"}
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {pick(level.learn, lang)}
            </p>
          </li>
        ))}
      </ol>

      <p className="mt-4 text-xs leading-relaxed text-emerald-900/80">
        {pick(ADVANCED_PATH_NOTE, lang).replace("31 March 2027", deliveryLabel)}
      </p>
    </section>
  );
}
