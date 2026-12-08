"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Flame, Sparkles } from "lucide-react";
import { pick, LANG_FACE } from "@/src/features/chat-lesson/lib/uiCopy";
import { useLessonLanguage } from "@/src/features/chat-lesson/hooks/useLessonLanguage";
import { BANGLA_TRAPS, trapById } from "@/src/features/habit/lib/banglaTraps";
import { ReminderHourPicker } from "@/src/features/habit/components/ReminderHourPicker";
import {
  computeSkillChips,
  dueMistakes,
  getHabitStore,
  getStreak,
  missionCompletedToday,
  recentMistakes,
  subscribeHabitStore,
} from "@/src/features/habit/lib/habitStore";
import { cn } from "@/lib/utils";

/** Daily mission + streak + skill chips + traps on /player. */
export function HabitHomePanel({ enabled }: { enabled: boolean }) {
  const lang = useLessonLanguage();
  const bn = lang === "bn";
  const face = LANG_FACE[lang];
  const [, setTick] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    return subscribeHabitStore(() => setTick((n) => n + 1));
  }, [enabled]);

  if (!enabled) return null;

  const streak = getStreak();
  const doneToday = missionCompletedToday();
  const chips = computeSkillChips().slice(0, 4);
  const due = dueMistakes(3).length;
  const open = recentMistakes(50).length;
  const badges = getHabitStore().trapBadges;
  const earnedIds = new Set(badges.map((b) => b.id));

  return (
    <section className="mt-4 space-y-3">
      <div className="rounded-[1.5rem] border border-orange-200 bg-gradient-to-br from-orange-50 to-amber-50 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className={cn(face, "text-[11px] font-black uppercase tracking-wider text-orange-800")}>
              {bn ? "আজকের মিশন" : "Today's mission"}
            </p>
            <p className={cn(face, "mt-1 text-base font-black text-orange-950")}>
              {doneToday
                ? bn
                  ? "আজকের মিশন শেষ"
                  : "Today's mission done"
                : bn
                  ? "প্রায় 5 মিনিট · নিজের ভুল + নতুন অনুশীলন"
                  : "About 5 minutes · your mistakes + one new item"}
            </p>
            <p className={cn(face, "mt-1 text-xs font-semibold text-orange-900/80")}>
              {bn
                ? `স্ট্রিক ${streak.current} দিন · ফ্রিজ ${streak.freezesLeft}/1`
                : `Streak ${streak.current} day${streak.current === 1 ? "" : "s"} · freeze ${streak.freezesLeft}/1`}
              {due > 0
                ? bn
                  ? ` · ${due}টি রিভিউ বাকি`
                  : ` · ${due} review due`
                : ""}
            </p>
          </div>
          <span className="flex size-10 items-center justify-center rounded-xl bg-orange-500 text-white">
            <Flame className="size-5" aria-hidden />
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link
            href="/player/mission"
            className={cn(
              face,
              "inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-orange-600 px-3 py-2.5 text-sm font-black text-white",
            )}
          >
            {doneToday ? (bn ? "আবার দেখো" : "Open again") : bn ? "মিশন শুরু" : "Start mission"}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link
            href="/player/review"
            className={cn(
              face,
              "inline-flex items-center justify-center rounded-xl border border-orange-300 bg-white px-3 py-2.5 text-sm font-bold text-orange-950",
            )}
          >
            {bn ? "5 মিনিট রিভিউ" : "5-min review"}
          </Link>
        </div>
      </div>

      {chips.length > 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-3">
          <p className={cn(face, "text-[11px] font-black uppercase tracking-wider text-slate-500")}>
            {bn ? "স্কিল চিপস" : "Skill chips"}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <span
                key={chip.id}
                className={cn(
                  "rounded-full px-2.5 py-1 text-[11px] font-bold",
                  chip.status === "strong" && "bg-emerald-100 text-emerald-900",
                  chip.status === "building" && "bg-sky-100 text-sky-900",
                  chip.status === "weak" && "bg-rose-100 text-rose-900",
                )}
              >
                {lang === "bn" ? chip.labelBn : chip.labelEn}: {chip.strength}%
              </span>
            ))}
          </div>
          {open > 0 ? (
            <p className={cn(face, "mt-2 text-[11px] font-semibold text-slate-500")}>
              {bn ? `${open}টি খোলা ভুল মেমোরিতে` : `${open} open mistakes in memory`}
            </p>
          ) : null}
          <p className={cn(face, "mt-2 text-[11px] font-medium leading-snug text-slate-500")}>
            {bn
              ? "ভুলের বিস্তারিত ইতিহাস এই ফোনে সেভ থাকে। নতুন ফোনে স্ট্রিক ও কাউন্ট আসে, পুরো কার্ড আসে না।"
              : "Mistake history is saved on this phone. A new phone keeps streak and counts, not the full cards."}
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-3">
          <p className={cn(face, "text-[11px] font-medium leading-snug text-slate-500")}>
            {bn
              ? "ভুলের বিস্তারিত ইতিহাস এই ফোনে সেভ থাকে। নতুন ফোনে স্ট্রিক ও কাউন্ট আসে, পুরো কার্ড আসে না।"
              : "Mistake history is saved on this phone. A new phone keeps streak and counts, not the full cards."}
          </p>
        </div>
      )}

      <ReminderHourPicker />

      <div className="rounded-2xl border border-slate-200 bg-white p-3">
        <p className={cn(face, "flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-slate-500")}>
          <Sparkles className="size-3.5" aria-hidden />
          {bn ? "বাংলা ট্র্যাপ ব্যাজ" : "Bangla trap badges"}
        </p>
        <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {BANGLA_TRAPS.slice(0, 10).map((trap) => {
            const earned = earnedIds.has(trap.id);
            return (
              <li
                key={trap.id}
                className={cn(
                  "rounded-xl px-2.5 py-2 text-xs font-semibold",
                  earned ? "bg-emerald-50 text-emerald-950" : "bg-slate-50 text-slate-500",
                )}
              >
                <span className="block">{pick(trap.label, lang)}</span>
                <span className="mt-0.5 block text-[10px] font-medium opacity-80">
                  {earned
                    ? bn
                      ? "জিতেছ"
                      : "Beaten"
                    : pick(trapById(trap.id)?.correctHint ?? { en: "", bn: "" }, lang)}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
