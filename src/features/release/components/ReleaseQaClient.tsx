"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  createReleaseTesters,
  extendReleaseDeadline,
  fetchReleaseCertificatePdf,
  getReleaseState,
  simulateReleaseGraduation,
  submitReleasePayment,
  type CreatedReleaseTester,
  type ReleasePlanCode,
  type ReleaseState,
} from "@/src/lib/api/release";
import { getApiErrorMessage } from "@/src/lib/api-error";
import { RELEASE_V2_UI_ENABLED, releaseV2Mode } from "@/src/lib/platform-config";
import { useAuth } from "@/src/hooks/useAuth";

function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  return `${days}d ${hours}h ${mins}m`;
}

/** Admin-only ops tools. Hidden from students when release mode is on. */
export function ReleaseQaClient() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const mode = releaseV2Mode();
  const isAdmin = user?.role === "ADMIN";
  const [state, setState] = useState<ReleaseState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [plan, setPlan] = useState<ReleasePlanCode>("cert_plus_advanced");
  const [senderNumber, setSenderNumber] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [testerAccounts, setTesterAccounts] = useState<CreatedReleaseTester[] | null>(null);

  const reload = useCallback(async () => {
    setError(null);
    try {
      const next = await getReleaseState();
      setState(next);
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not load release state"));
      setState(null);
    }
  }, []);

  useEffect(() => {
    if (!RELEASE_V2_UI_ENABLED || !isAdmin) return;
    void reload();
  }, [reload, isAdmin]);

  if (!RELEASE_V2_UI_ENABLED) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">Ops tools are off</h1>
        <Link href="/player" className="mt-6 inline-block text-sm underline">
          Back to player
        </Link>
      </main>
    );
  }

  if (isLoading) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-sm text-slate-500">Checking access…</p>
      </main>
    );
  }

  if (!isAuthenticated || !isAdmin) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">Admin only</h1>
        <p className="mt-3 text-sm text-slate-600">
          Students use the normal game and certificate page. This page is for Habib only.
        </p>
        <Link
          href="/player"
          className="mt-6 inline-block rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Go to player
        </Link>
      </main>
    );
  }

  const selectedPlan = state?.plans.find((item) => item.code === plan);
  const amountDue = selectedPlan?.priceBdt ?? 0;
  const allowSimulate = mode !== "on";

  async function run(label: string, action: () => Promise<void>) {
    setBusy(true);
    setMessage(null);
    setError(null);
    try {
      await action();
      setMessage(label);
      await reload();
    } catch (err) {
      setError(getApiErrorMessage(err, "Something went wrong"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">Admin ops</p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-900">Release tools</h1>
      <p className="mt-2 text-sm text-slate-600">
        Friend accounts, payment check, certificate PDF. Students never see this page.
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

      {!state ? (
        <p className="mt-8 text-sm text-slate-500">Loading…</p>
      ) : (
        <div className="mt-8 space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-4">
            <h2 className="font-semibold text-slate-900">Finisher clock</h2>
            <p className="mt-2 text-sm text-slate-600">
              {state.finisher.started && state.finisher.deadlineAt
                ? `Deadline: ${new Date(state.finisher.deadlineAt).toLocaleString("en-GB", { timeZone: "Asia/Dhaka" })} (Dhaka)`
                : "Clock not started yet."}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Remaining: {formatCountdown(state.finisher.msRemaining)} · Founding price now: ৳
              {state.finisher.foundingPriceBdt}
            </p>
            {state.finisher.canExtend ? (
              <button
                type="button"
                disabled={busy}
                className="mt-3 rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
                onClick={() =>
                  void run("48-hour extension applied", async () => {
                    await extendReleaseDeadline();
                  })
                }
              >
                Use one 48-hour extension
              </button>
            ) : null}
          </section>

          {allowSimulate ? (
            <section className="rounded-xl border border-slate-200 bg-white p-4">
              <h2 className="font-semibold text-slate-900">Simulate graduation (testers mode only)</h2>
              <button
                type="button"
                disabled={busy || Boolean(state.certificate)}
                className="mt-3 rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
                onClick={() =>
                  void run("Locked certificate created", async () => {
                    await simulateReleaseGraduation();
                  })
                }
              >
                {state.certificate ? "Certificate already created" : "Simulate graduation"}
              </button>
            </section>
          ) : null}

          <section className="rounded-xl border border-slate-200 bg-white p-4">
            <h2 className="font-semibold text-slate-900">Certificate PDF</h2>
            <p className="mt-2 text-sm text-slate-600">
              Status: {state.certificate?.downloadStatus ?? "none"} · bKash:{" "}
              <strong>{state.bkashNumber || "(set in admin pricing)"}</strong>
            </p>
            {state.certificate ? (
              <button
                type="button"
                disabled={busy}
                className="mt-3 rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
                onClick={() =>
                  void run("PDF opened", async () => {
                    const { blob } = await fetchReleaseCertificatePdf();
                    const url = URL.createObjectURL(blob);
                    window.open(url, "_blank", "noopener,noreferrer");
                  })
                }
              >
                Open certificate PDF
              </button>
            ) : (
              <p className="mt-2 text-sm text-slate-500">
                Pass Level 10 (or simulate in testers mode) first.
              </p>
            )}
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-4">
            <h2 className="font-semibold text-slate-900">Submit payment (self-check)</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {state.plans.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setPlan(item.code)}
                  className={
                    plan === item.code
                      ? "rounded-lg bg-slate-900 px-3 py-1.5 text-sm text-white"
                      : "rounded-lg border border-slate-200 px-3 py-1.5 text-sm"
                  }
                >
                  {item.title} · ৳{item.priceBdt}
                </button>
              ))}
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <input
                value={senderNumber}
                onChange={(e) => setSenderNumber(e.target.value)}
                placeholder="01XXXXXXXXX"
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                placeholder="TrxID"
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <button
              type="button"
              disabled={busy || !state.certificate}
              className="mt-3 rounded-lg bg-emerald-700 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
              onClick={() =>
                void run("Payment submitted", async () => {
                  await submitReleasePayment({
                    plan,
                    senderNumber,
                    transactionId,
                    paidAmount: amountDue,
                  });
                })
              }
            >
              Submit ৳{amountDue}
            </button>
            {state.pendingPayment ? (
              <p className="mt-2 text-sm text-amber-800">
                Pending · {state.pendingPayment.transactionId}
              </p>
            ) : null}
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-4">
            <h2 className="font-semibold text-slate-900">Friend accounts (no Gmail)</h2>
            <button
              type="button"
              disabled={busy}
              className="mt-3 rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
              onClick={() =>
                void run("Accounts ready", async () => {
                  const result = await createReleaseTesters(5);
                  setTesterAccounts(result.accounts);
                })
              }
            >
              Generate / refresh 5 friend accounts
            </button>
            {testerAccounts ? (
              <ul className="mt-3 space-y-1 text-sm text-slate-700">
                {testerAccounts.map((account) => (
                  <li key={account.loginId}>
                    {account.loginId} · password same as login ID
                  </li>
                ))}
              </ul>
            ) : null}
          </section>

          <Link href="/player/graduation" className="inline-block text-sm underline">
            Open student graduation page
          </Link>
        </div>
      )}
    </main>
  );
}
