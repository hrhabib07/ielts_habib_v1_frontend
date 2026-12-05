"use client";

import { useCallback, useEffect, useState } from "react";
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
import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";

function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  return `${days}d ${hours}h ${mins}m`;
}

export function ReleaseQaClient() {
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
    if (!RELEASE_V2_UI_ENABLED) return;
    void reload();
  }, [reload]);

  if (!RELEASE_V2_UI_ENABLED) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">Release QA is off</h1>
        <p className="mt-3 text-sm text-slate-600">
          Set <code>NEXT_PUBLIC_GAMLISH_RELEASE_V2_MODE=testers</code> on the frontend and{" "}
          <code>GAMLISH_RELEASE_V2_MODE=testers</code> on the backend to test.
        </p>
      </main>
    );
  }

  const selectedPlan = state?.plans.find((item) => item.code === plan);
  const amountDue = selectedPlan?.priceBdt ?? 0;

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
      <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
        Tester only · hidden from live learners
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-900">Release payment QA</h1>
      <p className="mt-2 text-sm text-slate-600">
        Fake bKash → admin approve → certificate unlock → email. Live Double Duration stays
        unchanged while mode is <code>testers</code>.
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
            <h2 className="font-semibold text-slate-900">1. Finisher clock</h2>
            <p className="mt-2 text-sm text-slate-600">
              Deadline: {new Date(state.finisher.deadlineAt).toLocaleString("en-GB", { timeZone: "Asia/Dhaka" })}{" "}
              (Dhaka)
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

          <section className="rounded-xl border border-slate-200 bg-white p-4">
            <h2 className="font-semibold text-slate-900">2. Simulate Tense Graduation</h2>
            <p className="mt-2 text-sm text-slate-600">
              Creates a locked certificate so you can test checkout before Level 10 ships.
            </p>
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
            {state.certificate ? (
              <div className="mt-3 text-sm text-slate-700">
                <p>
                  {state.certificate.officialName} · {state.certificate.certificateId}
                </p>
                <p>
                  Status:{" "}
                  <strong>{state.certificate.downloadStatus}</strong>
                  {state.certificate.blurred ? " (sample watermark)" : " (clear download)"}
                </p>
                <button
                  type="button"
                  disabled={busy}
                  className="mt-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-800 disabled:opacity-50"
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
              </div>
            ) : null}
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-4">
            <h2 className="font-semibold text-slate-900">3. Fake bKash payment</h2>
            <p className="mt-2 text-sm text-slate-600">
              Send to <strong>{state.bkashNumber || "(set bKash number in admin pricing)"}</strong>. Use any
              unused TrxID for QA.
            </p>
            <div className="mt-3 space-y-2">
              {state.plans.map((item) => (
                <label
                  key={item.code}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-3 ${
                    plan === item.code ? "border-slate-900 bg-slate-50" : "border-slate-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="plan"
                    checked={plan === item.code}
                    onChange={() => setPlan(item.code)}
                    className="mt-1"
                  />
                  <span>
                    <span className="block font-medium text-slate-900">{item.title}</span>
                    <span className="block text-sm text-slate-600">
                      ৳{item.priceBdt}
                      {item.listPriceBdt ? (
                        <>
                          {" "}
                          <span className="text-slate-400 line-through">৳{item.listPriceBdt}</span>
                        </>
                      ) : null}
                      {item.highlighted ? " · highlighted founding offer" : null}
                    </span>
                  </span>
                </label>
              ))}
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="text-sm text-slate-700">
                Your bKash number
                <input
                  value={senderNumber}
                  onChange={(e) => setSenderNumber(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </label>
              <label className="text-sm text-slate-700">
                Transaction ID
                <input
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  placeholder="FAKETRX123"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </label>
            </div>
            <button
              type="button"
              disabled={busy || !state.certificate || Boolean(state.pendingPayment)}
              className="mt-4 rounded-lg bg-emerald-700 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
              onClick={() =>
                void run("Payment submitted. Approve it on admin.", async () => {
                  await submitReleasePayment({
                    plan,
                    senderNumber,
                    transactionId,
                    paidAmount: amountDue,
                  });
                })
              }
            >
              Submit ৳{amountDue} payment
            </button>
            {state.pendingPayment ? (
              <p className="mt-3 text-sm text-amber-800">
                Pending review: {state.pendingPayment.transactionId} · ৳{state.pendingPayment.paidAmount}. Approve
                on the admin subscription requests page.
              </p>
            ) : null}
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-4">
            <h2 className="font-semibold text-slate-900">0. Create friend login IDs (admin)</h2>
            <p className="mt-2 text-sm text-slate-600">
              No Gmail needed. Friends open <strong>/login</strong>, paste Login ID and Password (same
              text), then go to <strong>/player/release-qa</strong> or <strong>/player/level/level-10</strong>.
            </p>
            <button
              type="button"
              disabled={busy}
              className="mt-3 rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
              onClick={() =>
                void run("5 friend accounts ready. Copy and send them.", async () => {
                  const result = await createReleaseTesters(5);
                  setTesterAccounts(result.accounts);
                })
              }
            >
              Generate 5 friend accounts
            </button>
            {testerAccounts ? (
              <div className="mt-4 space-y-2">
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-800"
                  onClick={() => {
                    const text = testerAccounts
                      .map(
                        (a, i) =>
                          `Friend ${i + 1}\nLogin ID: ${a.loginId}\nPassword: ${a.password}\nOpen: https://www.gamlish.com/login`,
                      )
                      .join("\n\n");
                    void navigator.clipboard.writeText(text);
                    setMessage("Copied all 5 logins. Paste into WhatsApp.");
                  }}
                >
                  Copy all for WhatsApp
                </button>
                <ul className="space-y-2 text-sm text-slate-800">
                  {testerAccounts.map((account) => (
                    <li
                      key={account.loginId}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs"
                    >
                      <div>{account.displayName}</div>
                      <div>ID: {account.loginId}</div>
                      <div>Pass: {account.password}</div>
                      <div className="text-slate-500">
                        {account.created ? "new" : "reset existing"}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>

          <section className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-700">
            <h2 className="font-semibold text-slate-900">Habib checklist</h2>
            <ol className="mt-2 list-decimal space-y-1 pl-5">
              <li>Generate 5 friend accounts and send logins</li>
              <li>Simulate graduation</li>
              <li>Submit fake bKash</li>
              <li>Approve on admin</li>
              <li>Reload this page · certificate should say unlocked</li>
              <li>Check Resend / inbox for Advanced refund-promise email</li>
            </ol>
          </section>
        </div>
      )}
    </main>
  );
}
