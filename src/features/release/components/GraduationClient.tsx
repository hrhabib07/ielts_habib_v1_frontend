"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  fetchReleaseCertificatePdf,
  getReleaseState,
  graduateReleaseLevel10,
  submitReleasePayment,
  type ReleasePlanCode,
  type ReleaseState,
} from "@/src/lib/api/release";
import { getApiErrorMessage } from "@/src/lib/api-error";
import { useLessonLanguage } from "@/src/features/chat-lesson/hooks/useLessonLanguage";
import { AdvancedCurriculumPreview } from "@/src/features/release/components/AdvancedCurriculumPreview";
import { FinisherCountdown } from "@/src/features/release/components/FinisherCountdown";
import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";
import { cn } from "@/lib/utils";

export function GraduationClient() {
  const lang = useLessonLanguage();
  const bn = lang === "bn";
  const [state, setState] = useState<ReleaseState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [plan, setPlan] = useState<ReleasePlanCode>("cert_plus_advanced");
  const [senderNumber, setSenderNumber] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setError(null);
    try {
      const next = await getReleaseState();
      setState(next);
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not load graduation"));
      setState(null);
    }
  }, []);

  useEffect(() => {
    void reload().then(async () => {
      if (typeof window === "undefined") return;
      if (!RELEASE_V2_UI_ENABLED) return;
      const params = new URLSearchParams(window.location.search);
      if (params.get("issue") !== "1") return;
      try {
        await graduateReleaseLevel10();
        await reload();
        window.history.replaceState({}, "", "/player/graduation");
      } catch (err) {
        setError(getApiErrorMessage(err, "Could not create certificate. Try again from Level 10."));
      }
    });
  }, [reload]);

  useEffect(() => {
    if (!state?.certificate) return;
    let revoked = false;
    void fetchReleaseCertificatePdf()
      .then(({ blob }) => {
        if (revoked) return;
        const url = URL.createObjectURL(blob);
        setPdfUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
      })
      .catch(() => undefined);
    return () => {
      revoked = true;
    };
  }, [state?.certificate?.certificateId, state?.certificate?.downloadStatus]);

  useEffect(() => {
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, [pdfUrl]);

  if (!state) {
    if (!RELEASE_V2_UI_ENABLED && error) {
      return (
        <main className="mx-auto max-w-lg px-4 py-16 text-center">
          <h1 className="text-2xl font-semibold text-slate-900">Graduation is not live yet</h1>
          <Link href="/player" className="mt-6 inline-block text-sm underline">
            Back to levels
          </Link>
        </main>
      );
    }
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-sm text-slate-500">{error ?? "Loading…"}</p>
      </main>
    );
  }

  if (!state.certificate) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">
          {bn ? "আগে Level 10 পাস করো" : "Pass Level 10 first"}
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          {bn
            ? "Tense Graduation Final Boss পাস করলে এখানে সার্টিফিকেট দেখাবে।"
            : "Finish the Tense Graduation Final Boss to unlock this screen."}
        </p>
        <Link
          href="/player/level/level-10"
          className="mt-6 inline-block rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
        >
          {bn ? "Final Boss খেলো" : "Play Final Boss"}
        </Link>
      </main>
    );
  }

  const selected = state.plans.find((item) => item.code === plan);
  const amountDue = selected?.priceBdt ?? 0;
  const unlocked = state.certificate.downloadStatus === "unlocked";
  const reviewHours =
    state.pendingPayment?.reviewWithinHours ?? state.paymentReviewHours ?? 24;

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
        Tense Graduation
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-900">
        {bn ? "তোমার সার্টিফিকেট প্রস্তুত" : "Your certificate is ready"}
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        {unlocked
          ? bn
            ? "পেমেন্ট অনুমোদিত · ফাইল ডাউনলোড করতে পারো।"
            : "Payment approved · you can download the official file."
          : state.pendingPayment
            ? bn
              ? `পেমেন্ট পেয়েছি · ${reviewHours} ঘন্টার মধ্যে চেক করব।`
              : `Payment received · we will check within ${reviewHours} hours.`
            : bn
              ? "নিচে স্যাম্পল দেখাচ্ছে। প্ল্যান বেছে bKash পাঠাও · অনুমোদনের পর আনলক।"
              : "Sample preview below. Pick a plan, send bKash, unlock after approval."}
      </p>

      {error ? (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      ) : null}
      {message ? (
        <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          {message}
        </p>
      ) : null}

      <FinisherCountdown
        className="mt-6"
        finisher={state.finisher}
        foundingPriceBdt={state.pricing.foundingNowBdt}
        lang={lang}
        onExtended={setState}
      />

      <section className="relative mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
        {pdfUrl ? (
          <iframe
            title="Certificate preview"
            src={pdfUrl}
            className={cn(
              "h-[28rem] w-full bg-white",
              state.certificate.blurred && !unlocked ? "scale-[1.02] blur-[2.5px]" : "",
            )}
          />
        ) : (
          <div className="flex h-64 items-center justify-center text-sm text-slate-500">
            Loading certificate…
          </div>
        )}
        {state.certificate.blurred && !unlocked ? (
          <div className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-white via-white/40 to-transparent p-6">
            <p className="rounded-full bg-slate-900/90 px-3 py-1 text-xs font-bold text-white">
              {bn ? "স্যাম্পল · পেমেন্টের পর আনলক" : "Sample · unlocks after payment"}
            </p>
          </div>
        ) : null}
      </section>

      {unlocked ? (
        <a
          href={pdfUrl ?? "#"}
          download={`${state.certificate.certificateId}.pdf`}
          className="mt-4 inline-block rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white"
        >
          {bn ? "সার্টিফিকেট ডাউনলোড" : "Download certificate"}
        </a>
      ) : (
        <section className="mt-8 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">
            {bn ? "প্ল্যান বেছে নাও" : "Choose a plan"}
          </h2>
          <div className="space-y-3">
            {state.plans.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setPlan(item.code)}
                className={cn(
                  "w-full rounded-2xl border px-4 py-3 text-left transition",
                  plan === item.code
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-900",
                )}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-semibold">{item.title}</span>
                  <span className="shrink-0 text-sm font-bold">
                    ৳{item.priceBdt}
                    {item.listPriceBdt ? (
                      <span className="ml-2 text-xs font-medium line-through opacity-70">
                        ৳{item.listPriceBdt}
                      </span>
                    ) : null}
                  </span>
                </span>
                {item.highlighted ? (
                  <span
                    className={cn(
                      "mt-1 block text-xs",
                      plan === item.code ? "text-emerald-200" : "text-emerald-700",
                    )}
                  >
                    {bn
                      ? "সাজেস্টেড · Level 11-21 Advanced রিজার্ভ"
                      : "Suggested · reserves Levels 11-21 Advanced"}
                  </span>
                ) : null}
              </button>
            ))}
          </div>

          {plan === "cert_plus_advanced" ? (
            <AdvancedCurriculumPreview
              lang={lang}
              deliveryByIso={state.pricing.advancedDeliveryBy}
            />
          ) : (
            <p className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
              {bn
                ? "শুধু সার্টিফিকেট। পরে চাইলে Advanced (Level 11-21) আপগ্রেড করা যাবে।"
                : "Certificate only. You can upgrade later to Advanced (Levels 11-21)."}
            </p>
          )}

          {state.pendingPayment ? (
            <div className="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-4 text-amber-950">
              <p className="text-base font-semibold">
                {bn
                  ? `পেমেন্ট পেয়েছি · ${reviewHours} ঘন্টার মধ্যে চেক করব`
                  : `Payment received · we will check within ${reviewHours} hours`}
              </p>
              <p className="mt-2 text-sm">
                {bn
                  ? "অনুমোদন হলে সার্টিফিকেট এখানেই আনলক হবে। নতুন করে আবার জমা দিতে হবে না।"
                  : "When Habib approves, your certificate unlocks here. You do not need to submit again."}
              </p>
              <dl className="mt-3 space-y-1 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-amber-900/70">TrxID</dt>
                  <dd className="font-semibold">{state.pendingPayment.transactionId}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-amber-900/70">{bn ? "পরিমাণ" : "Amount"}</dt>
                  <dd className="font-semibold">৳{state.pendingPayment.paidAmount}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-amber-900/70">{bn ? "পাঠানো নম্বর" : "Sender"}</dt>
                  <dd className="font-semibold">{state.pendingPayment.senderNumber}</dd>
                </div>
              </dl>
            </div>
          ) : (
            <form
              className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4"
              onSubmit={(event) => {
                event.preventDefault();
                setBusy(true);
                setError(null);
                setMessage(null);
                void submitReleasePayment({
                  plan,
                  senderNumber,
                  transactionId,
                  paidAmount: amountDue,
                })
                  .then(async () => {
                    setMessage(
                      bn
                        ? `পেমেন্ট পেয়েছি · ${reviewHours} ঘন্টার মধ্যে চেক করব।`
                        : `Payment received · we will check within ${reviewHours} hours.`,
                    );
                    setTransactionId("");
                    await reload();
                  })
                  .catch((err) => setError(getApiErrorMessage(err, "Payment submit failed")))
                  .finally(() => setBusy(false));
              }}
            >
              <p className="text-sm text-slate-600">
                {bn ? "bKash Send Money" : "bKash Send Money"} ·{" "}
                <span className="font-semibold text-slate-900">
                  {state.bkashNumber || "ask Habib"}
                </span>{" "}
                · ৳{amountDue}
              </p>
              <label className="block text-sm">
                <span className="font-medium text-slate-800">
                  {bn ? "যে নম্বর থেকে পাঠিয়েছ" : "bKash number you paid from"}
                </span>
                <input
                  value={senderNumber}
                  onChange={(e) => setSenderNumber(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  placeholder="01XXXXXXXXX"
                  required
                />
              </label>
              <label className="block text-sm">
                <span className="font-medium text-slate-800">TrxID</span>
                <input
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  placeholder="Transaction ID"
                  required
                />
              </label>
              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white disabled:opacity-50"
              >
                {busy ? "…" : bn ? "পেমেন্ট জমা দাও" : "Submit payment"}
              </button>
              <p className="text-xs text-slate-500">
                {bn
                  ? `জমার পর আমরা ${reviewHours} ঘন্টার মধ্যে চেক করব। একই TrxID দুবার ব্যবহার করা যাবে না।`
                  : `After submit we check within ${reviewHours} hours. The same TrxID cannot be used twice.`}
              </p>
            </form>
          )}
          <p className="text-xs text-slate-500">
            <Link href="/refund-policy" className="underline">
              {bn ? "রিফান্ড নীতি" : "Refund policy"}
            </Link>
            {" · "}
            <Link href="/privacy-policy" className="underline">
              {bn ? "প্রাইভেসি" : "Privacy"}
            </Link>
          </p>
        </section>
      )}

      <Link href="/player" className="mt-8 inline-block text-sm font-medium text-slate-900 underline">
        {bn ? "লেভেল ম্যাপে ফিরে যাও" : "Back to level map"}
      </Link>
    </main>
  );
}
