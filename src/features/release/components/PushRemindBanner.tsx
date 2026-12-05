"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLessonLanguage } from "@/src/features/chat-lesson/hooks/useLessonLanguage";
import {
  enableWebPushReminders,
  getPushPermission,
  hasLocalPushOptIn,
  isWebPushSupported,
} from "@/src/lib/push";

const DISMISS_KEY = "gamlish.push.banner.dismissed";

/** Soft opt-in on /player for release learners. Free Web Push only. */
export function PushRemindBanner({ enabled }: { enabled: boolean }) {
  const lang = useLessonLanguage();
  const bn = lang === "bn";
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!enabled || !isWebPushSupported()) return;
    try {
      if (window.localStorage.getItem(DISMISS_KEY) === "1") return;
      if (hasLocalPushOptIn()) return;
    } catch {
      return;
    }
    void getPushPermission().then((permission) => {
      if (permission === "denied" || permission === "unsupported") return;
      if (permission === "granted" && hasLocalPushOptIn()) return;
      setVisible(true);
    });
  }, [enabled]);

  if (!enabled || !visible || done) return null;

  async function onEnable() {
    setBusy(true);
    const result = await enableWebPushReminders();
    setBusy(false);
    if (result === "subscribed") {
      setDone(true);
      setVisible(false);
      return;
    }
    if (result === "denied") {
      setVisible(false);
      try {
        window.localStorage.setItem(DISMISS_KEY, "1");
      } catch {
        /* ignore */
      }
    }
  }

  function onDismiss() {
    setVisible(false);
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="mt-4 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3">
      <p className="text-sm font-semibold text-sky-950">
        {bn ? "দৈনিক রিমাইন্ডার চালু করো" : "Turn on daily reminders"}
      </p>
      <p className="mt-0.5 text-xs text-sky-800/90">
        {bn
          ? "বিনামূল্যে ব্রাউজার নোটিফিকেশন। ইমেইলও পাবে।"
          : "Free browser notifications. Email reminders stay available too."}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={() => void onEnable()}
          className="rounded-lg bg-sky-700 px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-60"
        >
          {busy ? (bn ? "…" : "…") : bn ? "চালু করো" : "Enable"}
        </button>
        <button
          type="button"
          onClick={onDismiss}
          className="rounded-lg px-2 py-1.5 text-xs font-medium text-sky-900/70"
        >
          {bn ? "পরে" : "Later"}
        </button>
        <Link href="/download" className="ml-auto text-xs font-medium text-sky-900 underline">
          {bn ? "ইন্সটল / সেটিংস" : "Install / settings"}
        </Link>
      </div>
    </div>
  );
}
