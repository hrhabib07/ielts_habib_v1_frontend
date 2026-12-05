"use client";

import { useEffect, useState } from "react";
import { extendReleaseDeadline, type ReleaseState } from "@/src/lib/api/release";
import { getApiErrorMessage } from "@/src/lib/api-error";
import { cn } from "@/lib/utils";

function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  if (days > 0) return `${days}d ${hours}h ${mins}m`;
  return `${hours}h ${mins}m`;
}

type Props = {
  finisher: ReleaseState["finisher"];
  foundingPriceBdt: number;
  lang?: "en" | "bn";
  className?: string;
  onExtended?: (state: ReleaseState) => void;
};

export function FinisherCountdown({
  finisher,
  foundingPriceBdt,
  lang = "en",
  className,
  onExtended,
}: Props) {
  const [remaining, setRemaining] = useState(finisher.msRemaining);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setRemaining(finisher.msRemaining);
  }, [finisher.msRemaining, finisher.deadlineAt]);

  useEffect(() => {
    if (!finisher.started || !finisher.deadlineAt) return;
    const deadline = new Date(finisher.deadlineAt).getTime();
    const tick = () => setRemaining(Math.max(0, deadline - Date.now()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [finisher.started, finisher.deadlineAt]);

  if (!finisher.started) return null;

  const early = finisher.earlyPriceOpen && remaining > 0;
  const bn = lang === "bn";

  return (
    <div
      className={cn(
        "rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-amber-950",
        className,
      )}
    >
      <p className="text-xs font-black uppercase tracking-wider text-amber-800">
        {early
          ? bn
            ? "Founding price · ৳" + foundingPriceBdt
            : `Founding price · ৳${foundingPriceBdt}`
          : bn
            ? "Founding window closed"
            : "Founding window closed"}
      </p>
      <p className="mt-1 text-sm font-semibold">
        {early
          ? bn
            ? `বাকি ${formatCountdown(remaining)} · ৳1,590 থেকে ছাড়`
            : `${formatCountdown(remaining)} left at ৳${foundingPriceBdt} (list ৳1,590)`
          : bn
            ? `এখন ৳${foundingPriceBdt} · একবার 48 ঘণ্টা বাড়ানো যায়`
            : `Now ৳${foundingPriceBdt}. You can extend once by 48 hours.`}
      </p>
      {finisher.canExtend ? (
        <button
          type="button"
          disabled={busy}
          className="mt-2 rounded-lg bg-amber-900 px-3 py-1.5 text-xs font-bold text-white disabled:opacity-50"
          onClick={() => {
            setBusy(true);
            setError(null);
            void extendReleaseDeadline()
              .then((state) => onExtended?.(state))
              .catch((err) => setError(getApiErrorMessage(err, "Could not extend")))
              .finally(() => setBusy(false));
          }}
        >
          {bn ? "48 ঘণ্টা বাড়াও" : "Add 48 hours once"}
        </button>
      ) : null}
      {error ? <p className="mt-1 text-xs text-red-700">{error}</p> : null}
    </div>
  );
}
