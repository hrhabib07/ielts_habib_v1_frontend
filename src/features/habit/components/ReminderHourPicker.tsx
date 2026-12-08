"use client";

import { useEffect, useState } from "react";
import { useLessonLanguage } from "@/src/features/chat-lesson/hooks/useLessonLanguage";
import { LANG_FACE } from "@/src/features/chat-lesson/lib/uiCopy";
import { getReleaseState, setReleaseReminderPrefs } from "@/src/lib/api/release";
import { cn } from "@/lib/utils";

const HOURS = Array.from({ length: 24 }, (_, h) => h);

function labelHour(hour: number, bn: boolean): string {
  const period = hour < 12 ? (bn ? "সকাল" : "am") : hour < 18 ? (bn ? "বিকেল" : "pm") : bn ? "রাত" : "pm";
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  if (bn) return `${h12}:00 ${period}`;
  return `${h12}:00 ${period}`;
}

/** Learner picks the Asia/Dhaka hour for soft daily reminders. */
export function ReminderHourPicker({ className }: { className?: string }) {
  const lang = useLessonLanguage();
  const bn = lang === "bn";
  const face = LANG_FACE[lang];
  const [hour, setHour] = useState(19);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void getReleaseState()
      .then((state) => {
        if (cancelled) return;
        setHour(typeof state.reminderHourBd === "number" ? state.reminderHourBd : 19);
        setReady(true);
      })
      .catch(() => {
        if (cancelled) return;
        setReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function onChange(next: number) {
    setHour(next);
    setBusy(true);
    setStatus(null);
    try {
      const saved = await setReleaseReminderPrefs(next);
      setHour(saved.reminderHourBd);
      setStatus(
        bn
          ? `রিমাইন্ডার প্রায় ${labelHour(saved.reminderHourBd, true)} (বাংলাদেশ সময়)`
          : `Reminders near ${labelHour(saved.reminderHourBd, false)} Bangladesh time`,
      );
    } catch {
      setStatus(bn ? "সেভ হয়নি · আবার চেষ্টা করো" : "Could not save · try again");
    } finally {
      setBusy(false);
    }
  }

  if (!ready) return null;

  return (
    <div className={cn("rounded-2xl border border-slate-200 bg-white p-3", className)}>
      <p className={cn(face, "text-[11px] font-black uppercase tracking-wider text-slate-500")}>
        {bn ? "রিমাইন্ডার সময়" : "Reminder time"}
      </p>
      <p className={cn(face, "mt-1 text-xs font-semibold text-slate-600")}>
        {bn
          ? "প্রতিদিন এই ঘণ্টায় কাছাকাছি। শুক্রবার ১২-২টায় (জুম্মা) কোনো রিমাইন্ডার নেই।"
          : "Near this hour each day. No reminder Friday 12-2pm Bangladesh time (Jummah)."}
      </p>
      <label className="mt-2 block">
        <span className="sr-only">{bn ? "ঘণ্টা বেছে নাও" : "Choose hour"}</span>
        <select
          value={hour}
          disabled={busy}
          onChange={(e) => void onChange(Number(e.target.value))}
          className={cn(
            face,
            "mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 disabled:opacity-60",
          )}
        >
          {HOURS.map((h) => (
            <option key={h} value={h}>
              {labelHour(h, bn)} · BD
            </option>
          ))}
        </select>
      </label>
      {status ? (
        <p className={cn(face, "mt-2 text-[11px] font-semibold text-slate-500")}>{status}</p>
      ) : null}
    </div>
  );
}
