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
import { LANG_FACE } from "@/src/features/chat-lesson/lib/uiCopy";
import { AdvancedCurriculumPreview } from "@/src/features/release/components/AdvancedCurriculumPreview";
import { FinisherCountdown } from "@/src/features/release/components/FinisherCountdown";
import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";
import {
  GAME_CARD,
  GAME_EYEBROW,
  GAME_INPUT,
  GAME_PAGE,
  GAME_PRIMARY_BTN,
  GAME_SECONDARY_BTN,
} from "@/src/lib/game-chrome";
import { cn } from "@/lib/utils";

export function GraduationClient() {
  const lang = useLessonLanguage();
  const face = LANG_FACE[lang];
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
        <main className={cn(GAME_PAGE, "px-4 py-16")}>
          <div className={cn(GAME_CARD, "mx-auto max-w-lg p-6 text-center")}>
            <h1 className={cn(face, "text-2xl font-black text-slate-900")}>Graduation is not live yet</h1>
            <Link href="/player" className={cn(GAME_SECONDARY_BTN, "mt-6")}>
              Back to levels
            </Link>
          </div>
        </main>
      );
    }
    return (
      <main className={cn(GAME_PAGE, "px-4 py-16 text-center")}>
        <p className={cn(face, "text-sm font-semibold text-slate-500")}>{error ?? "Loading…"}</p>
      </main>
    );
  }

  if (!state.certificate) {
    return (
      <main className={cn(GAME_PAGE, "px-4 py-16")}>
        <div className={cn(GAME_CARD, "mx-auto max-w-lg space-y-4 p-6 text-center")}>
          <h1 className={cn(face, "text-2xl font-black text-slate-900")}>
            {bn ? "আগে Level 10 পাস করো" : "Pass Level 10 first"}
          </h1>
          <p className={cn(face, "text-sm font-semibold text-slate-600")}>
            {bn
              ? "Tense Graduation Final Boss পাস করলে এখানে সার্টিফিকেট দেখাবে।"
              : "Finish the Tense Graduation Final Boss to unlock this screen."}
          </p>
          <Link href="/player/level/level-10" className={GAME_PRIMARY_BTN}>
            {bn ? "Final Boss খেলুন" : "Play Final Boss"}
          </Link>
        </div>
      </main>
    );
  }

  const selected = state.plans.find((item) => item.code === plan);
  const amountDue = selected?.priceBdt ?? 0;
  const unlocked = state.certificate.downloadStatus === "unlocked";
  const reviewHours =
    state.pendingPayment?.reviewWithinHours ?? state.paymentReviewHours ?? 24;

  return (
    <main className={cn(GAME_PAGE, "px-4 py-8")}>
      <div className="mx-auto max-w-2xl space-y-5">
        <section className={cn(GAME_CARD, "p-5 sm:p-6")}>
          <p className={cn(face, GAME_EYEBROW)}>Tense Graduation</p>
          <h1 className={cn(face, "mt-2 text-3xl font-black text-slate-900")}>
            {bn ? "আপনার সার্টিফিকেট প্রস্তুত" : "Your certificate is ready"}
          </h1>
          <p className={cn(face, "mt-2 text-sm font-semibold text-slate-600")}>
            {unlocked
              ? bn
                ? "পেমেন্ট অনুমোদিত · ফাইল ডাউনলোড করতে পারেন।"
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
            <p className="mt-4 rounded-2xl border-2 border-b-4 border-red-200 bg-red-50 px-3 py-2 text-sm font-bold text-red-800">
              {error}
            </p>
          ) : null}
          {message ? (
            <p className="mt-4 rounded-2xl border-2 border-b-4 border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-800">
              {message}
            </p>
          ) : null}
        </section>

        <FinisherCountdown
          finisher={state.finisher}
          foundingPriceBdt={state.pricing.foundingNowBdt}
          lang={lang}
          onExtended={setState}
        />

        <section className={cn(GAME_CARD, "relative overflow-hidden")}>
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
            <div className={cn(face, "flex h-64 items-center justify-center text-sm font-semibold text-slate-500")}>
              Loading certificate…
            </div>
          )}
          {state.certificate.blurred && !unlocked ? (
            <div className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-white via-white/40 to-transparent p-6">
              <p className="rounded-full bg-accent px-3 py-1 text-xs font-black text-white">
                {bn ? "স্যাম্পল · পেমেন্টের পর আনলক" : "Sample · unlocks after payment"}
              </p>
            </div>
          ) : null}
        </section>

        {unlocked ? (
          <a
            href={pdfUrl ?? "#"}
            download={`${state.certificate.certificateId}.pdf`}
            className={GAME_PRIMARY_BTN}
          >
            {bn ? "সার্টিফিকেট ডাউনলোড" : "Download certificate"}
          </a>
        ) : (
          <section className={cn(GAME_CARD, "space-y-4 p-5 sm:p-6")}>
            <h2 className={cn(face, "text-lg font-black text-slate-900")}>
              {bn ? "প্ল্যান বেছে নাও" : "Choose a plan"}
            </h2>
            <div className="space-y-3">
              {state.plans.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setPlan(item.code)}
                  className={cn(
                    "w-full rounded-2xl border-2 border-b-4 px-4 py-3 text-left transition",
                    plan === item.code
                      ? "border-primary bg-accent text-white"
                      : "border-slate-200 bg-white text-slate-900",
                  )}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className={cn(face, "font-black")}>{item.title}</span>
                    <span className={cn(face, "shrink-0 text-sm font-black")}>
                      ৳{item.priceBdt}
                      {item.listPriceBdt ? (
                        <span className="ml-2 text-xs font-semibold line-through opacity-70">
                          ৳{item.listPriceBdt}
                        </span>
                      ) : null}
                    </span>
                  </span>
                  {item.highlighted ? (
                    <span
                      className={cn(
                        face,
                        "mt-1 block text-xs font-bold",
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
              <p className={cn(face, "rounded-2xl border-2 border-b-4 border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-600")}>
                {bn
                  ? "শুধু সার্টিফিকেট। পরে চাইলে Advanced (Level 11-21) আপগ্রেড করা যাবে।"
                  : "Certificate only. You can upgrade later to Advanced (Levels 11-21)."}
              </p>
            )}

            {state.pendingPayment ? (
              <div className="rounded-2xl border-2 border-b-4 border-amber-300 bg-amber-50 px-4 py-4 text-amber-950">
                <p className={cn(face, "text-base font-black")}>
                  {bn
                    ? `পেমেন্ট পেয়েছি · ${reviewHours} ঘন্টার মধ্যে চেক করব`
                    : `Payment received · we will check within ${reviewHours} hours`}
                </p>
                <p className={cn(face, "mt-2 text-sm font-semibold")}>
                  {bn
                    ? "অনুমোদন হলে সার্টিফিকেট এখানেই আনলক হবে। নতুন করে আবার জমা দিতে হবে না।"
                    : "When Habib approves, your certificate unlocks here. You do not need to submit again."}
                </p>
                <dl className="mt-3 space-y-1 text-sm font-semibold">
                  <div className="flex justify-between gap-3">
                    <dt className="text-amber-900/70">TrxID</dt>
                    <dd className="font-black">{state.pendingPayment.transactionId}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-amber-900/70">{bn ? "পরিমাণ" : "Amount"}</dt>
                    <dd className="font-black">৳{state.pendingPayment.paidAmount}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-amber-900/70">{bn ? "পাঠানো নম্বর" : "Sender"}</dt>
                    <dd className="font-black">{state.pendingPayment.senderNumber}</dd>
                  </div>
                </dl>
              </div>
            ) : (
              <form
                className="space-y-3 rounded-2xl border-2 border-b-4 border-slate-200 bg-white p-4"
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
                <p className={cn(face, "text-sm font-semibold text-slate-600")}>
                  {bn ? "bKash Send Money" : "bKash Send Money"} ·{" "}
                  <span className="font-black text-slate-900">
                    {state.bkashNumber || "ask Habib"}
                  </span>{" "}
                  · ৳{amountDue}
                </p>
                <label className={cn(face, "block text-sm font-bold text-slate-800")}>
                  {bn ? "যে নম্বর থেকে পাঠিয়েছ" : "bKash number you paid from"}
                  <input
                    value={senderNumber}
                    onChange={(e) => setSenderNumber(e.target.value)}
                    className={GAME_INPUT}
                    placeholder="01XXXXXXXXX"
                    required
                  />
                </label>
                <label className={cn(face, "block text-sm font-bold text-slate-800")}>
                  TrxID
                  <input
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    className={GAME_INPUT}
                    placeholder="Transaction ID"
                    required
                  />
                </label>
                <button type="submit" disabled={busy} className={GAME_PRIMARY_BTN}>
                  {busy ? "…" : bn ? "পেমেন্ট জমা দাও" : "Submit payment"}
                </button>
                <p className={cn(face, "text-xs font-semibold text-slate-500")}>
                  {bn
                    ? `জমার পর আমরা ${reviewHours} ঘন্টার মধ্যে চেক করব। একই TrxID দুবার ব্যবহার করা যাবে না।`
                    : `After submit we check within ${reviewHours} hours. The same TrxID cannot be used twice.`}
                </p>
              </form>
            )}
            <p className={cn(face, "text-xs font-semibold text-slate-500")}>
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

        <Link href="/player" className={GAME_SECONDARY_BTN}>
          {bn ? "লেভেল ম্যাপে ফিরে যাও" : "Back to level map"}
        </Link>
      </div>
    </main>
  );
}
