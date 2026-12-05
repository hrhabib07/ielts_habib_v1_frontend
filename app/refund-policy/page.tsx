import type { Metadata } from "next";
import Link from "next/link";
import { GAMLISH_CANONICAL_ORIGIN } from "@/lib/gamlish-canonical";

const path = "/refund-policy";
const url = `${GAMLISH_CANONICAL_ORIGIN}${path}`;

export const metadata: Metadata = {
  title: { absolute: "Refund Policy | Gamlish" },
  description:
    "Short Gamlish refund policy for certificate and founding pre-order payments via bKash.",
  alternates: { canonical: url },
  robots: { index: true, follow: true },
};

export default function RefundPolicyPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">Gamlish</p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-900">Refund policy</h1>
      <p className="mt-3 text-sm text-slate-600">
        Short policy for certificate unlock and Advanced founding pre-order payments.
      </p>

      <section className="mt-8 space-y-4 text-sm leading-relaxed text-slate-700">
        <p>
          Levels 1-10 gameplay is free. You pay only when you unlock the official Tense Graduation
          certificate (and optional Advanced founding pre-order).
        </p>
        <p>
          <strong className="text-slate-900">Before approval:</strong> if you submitted the wrong
          amount or TrxID by mistake, message Habib with your account email and TrxID. We can cancel
          the pending request so you can submit the correct one.
        </p>
        <p>
          <strong className="text-slate-900">After approval:</strong> the digital certificate PDF is
          delivered immediately. Because this is a digital product, refunds after unlock are not
          standard. If there is a clear duplicate charge or a verified technical failure on our side,
          we will refund the duplicate or failed payment.
        </p>
        <p>
          <strong className="text-slate-900">Review time:</strong> we aim to check new bKash payments
          within 24 hours.
        </p>
        <p>
          Contact:{" "}
          <a className="font-medium underline" href="mailto:hello@gamlish.com">
            hello@gamlish.com
          </a>
        </p>
      </section>

      <p className="mt-10 text-sm">
        <Link href="/privacy-policy" className="underline">
          Privacy policy
        </Link>
        {" · "}
        <Link href="/player/graduation" className="underline">
          Back to checkout
        </Link>
      </p>
    </main>
  );
}
