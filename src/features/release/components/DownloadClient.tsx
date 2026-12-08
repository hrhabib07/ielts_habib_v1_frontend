"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLessonLanguage } from "@/src/features/chat-lesson/hooks/useLessonLanguage";
import { ReminderHourPicker } from "@/src/features/habit/components/ReminderHourPicker";
import {
  disableWebPushReminders,
  enableWebPushReminders,
  getPushPermission,
  hasLocalPushOptIn,
  isWebPushSupported,
} from "@/src/lib/push";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export function DownloadClient() {
  const lang = useLessonLanguage();
  const bn = lang === "bn";
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [notifStatus, setNotifStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [alreadyOn, setAlreadyOn] = useState(false);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    const onInstalled = () => setInstalled(true);
    window.addEventListener("appinstalled", onInstalled);

    void (async () => {
      const permission = await getPushPermission();
      if (permission === "granted" && hasLocalPushOptIn()) {
        setAlreadyOn(true);
        setNotifStatus(bn ? "পুশ রিমাইন্ডার চালু আছে" : "Push reminders are on");
      }
    })();

    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, [bn]);

  async function askNotifications() {
    if (!isWebPushSupported()) {
      setNotifStatus(bn ? "এই ব্রাউজারে পুশ নেই" : "Web Push is not supported here");
      return;
    }
    setBusy(true);
    const result = await enableWebPushReminders();
    setBusy(false);
    if (result === "subscribed") {
      setAlreadyOn(true);
      setNotifStatus(
        bn
          ? "পুশ রিমাইন্ডার চালু · বিনামূল্যে ব্রাউজার নোটিফিকেশন"
          : "Push reminders on · free browser notifications",
      );
      return;
    }
    if (result === "denied") {
      setNotifStatus(bn ? "নোটিফিকেশন বন্ধ রাখা হয়েছে" : "Notifications stayed off");
      return;
    }
    if (result === "unsupported") {
      setNotifStatus(bn ? "এই ব্রাউজারে পুশ নেই" : "Web Push is not supported here");
      return;
    }
    setNotifStatus(
      bn
        ? "সাবস্ক্রাইব হয়নি · লগইন করে আবার চেষ্টা করো"
        : "Could not subscribe · sign in and try again",
    );
  }

  async function turnOff() {
    setBusy(true);
    await disableWebPushReminders();
    setBusy(false);
    setAlreadyOn(false);
    setNotifStatus(bn ? "পুশ রিমাইন্ডার বন্ধ" : "Push reminders off");
  }

  return (
    <main className="mx-auto max-w-lg px-4 py-10">
      <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">Gamlish</p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-900">
        {bn ? "হোম স্ক্রিনে যোগ করো" : "Add to Home Screen"}
      </h1>
      <p className="mt-3 text-sm text-slate-600">
        {bn
          ? "মোবাইলে অ্যাপের মতো খুলবে। iPhone: Share → Add to Home Screen. Android: Install বা মেনু থেকে Add to Home."
          : "Opens like an app on your phone. iPhone: Share → Add to Home Screen. Android: Install, or browser menu → Add to Home."}
      </p>

      {installed ? (
        <p className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900">
          {bn ? "ইন্সটল হয়েছে" : "Installed"}
        </p>
      ) : deferred ? (
        <button
          type="button"
          className="mt-6 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white"
          onClick={() => {
            void deferred.prompt().then(() => setDeferred(null));
          }}
        >
          {bn ? "ইনস্টল করো" : "Install Gamlish"}
        </button>
      ) : (
        <ol className="mt-6 list-decimal space-y-2 pl-5 text-sm text-slate-700">
          <li>{bn ? "ব্রাউজারের Share / Menu খুলো" : "Open your browser Share or Menu"}</li>
          <li>{bn ? "Add to Home Screen বেছে নাও" : "Choose Add to Home Screen"}</li>
          <li>{bn ? "Gamlish আইকনে ট্যাপ করে খোলো" : "Open from the Gamlish icon"}</li>
        </ol>
      )}

      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="font-semibold text-slate-900">
          {bn ? "রিমাইন্ডার (ঐচ্ছিক)" : "Reminders (optional)"}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {bn
            ? "ইমেইল + বিনামূল্যে ব্রাউজার পুশ। কোনো পেইড পুশ সার্ভিস নেই।"
            : "Email plus free browser push. No paid push provider."}
        </p>
        {alreadyOn ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => void turnOff()}
            className="mt-3 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 disabled:opacity-60"
          >
            {bn ? "পুশ বন্ধ করো" : "Turn push off"}
          </button>
        ) : (
          <button
            type="button"
            disabled={busy}
            onClick={() => void askNotifications()}
            className="mt-3 rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white disabled:opacity-60"
          >
            {busy
              ? bn
                ? "চালু হচ্ছে…"
                : "Enabling…"
              : bn
                ? "পুশ রিমাইন্ডার চালু"
                : "Enable push reminders"}
          </button>
        )}
        {notifStatus ? <p className="mt-2 text-xs text-slate-500">{notifStatus}</p> : null}
        <div className="mt-4">
          <ReminderHourPicker />
        </div>
      </section>

      <Link href="/player" className="mt-8 inline-block text-sm font-medium underline">
        {bn ? "গেম চালিয়ে যাও" : "Back to the game"}
      </Link>
    </main>
  );
}
