"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { getPublicPricing, type PublicPricing } from "@/src/lib/api/pricing";
import { BkashCheckoutForm } from "@/src/components/pricing/BkashCheckoutForm";
import { PricingFaqSection } from "@/src/components/pricing/PricingFaqSection";
import {
  hasBlockingPaymentStatus,
  PaymentApplicationStatusCard,
} from "@/src/components/pricing/PaymentApplicationStatusCard";
import { usePaymentApplicationStatus } from "@/src/hooks/usePaymentApplicationStatus";
import { useCheckoutCopy } from "@/src/hooks/useLocalizedCopy";
import { useUiLocale } from "@/src/contexts/UiLocaleContext";
import { waitForClientAuthReady } from "@/src/lib/auth-session-ready";
import type { CurrentUser } from "@/src/lib/auth-server";
import { brandStatus } from "@/src/lib/brand-theme";
import {
  GAME_CARD,
  GAME_PAGE,
  GAME_PRIMARY_BTN,
  GAME_SECONDARY_BTN,
} from "@/src/lib/game-chrome";
import { cn } from "@/lib/utils";

const PAYMENT_BOOT_WAIT_MS = 2000;

export function CheckoutContent({
  initialPricing = null,
  initialUser = null,
}: {
  initialPricing?: PublicPricing | null;
  initialUser?: CurrentUser | null;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const forceCheckoutForm = searchParams.get("again") === "1";
  const copy = useCheckoutCopy();
  const { locale } = useUiLocale();
  const bn = locale === "bn";
  const [pricing, setPricing] = useState<PublicPricing | null>(initialPricing);
  const [pricingError, setPricingError] = useState<string | null>(null);
  const [pricingLoading, setPricingLoading] = useState(!initialPricing);
  const [sessionReady, setSessionReady] = useState(Boolean(initialUser));
  const [sessionChecking, setSessionChecking] = useState(!initialUser);
  const [paymentWaitExpired, setPaymentWaitExpired] = useState(false);

  const hasSession = Boolean(initialUser) || sessionReady;
  const payment = usePaymentApplicationStatus(hasSession);
  const blocked = hasBlockingPaymentStatus(
    payment.activeSubscription,
    payment.latestRequest,
  );
  const hasPurchased = payment.hasPurchased;
  const hasActiveAccess = payment.hasActiveAccess;
  const isPendingReview = payment.latestRequest?.status === "PENDING";
  const isTestPending =
    isPendingReview && Boolean(payment.latestRequest?.isTest);

  const loadPricing = useCallback(
    async (silent = false) => {
      if (!silent) {
        setPricingLoading(true);
        setPricingError(null);
      }
      try {
        const data = await getPublicPricing();
        setPricing(data);
        setPricingError(null);
      } catch {
        if (!silent) {
          setPricingError(
            bn
              ? "মূল্য লোড করা যায়নি। ব্যাকএন্ড চালু আছে কিনা দেখুন, তারপর আবার চেষ্টা করুন।"
              : "Could not load pricing. Check the backend is running, then try again.",
          );
        }
      } finally {
        if (!silent) setPricingLoading(false);
      }
    },
    [bn],
  );

  useEffect(() => {
    if (initialPricing) {
      void loadPricing(true);
      return;
    }
    void loadPricing(false);
  }, [initialPricing, loadPricing]);

  useEffect(() => {
    if (initialUser) {
      setSessionReady(true);
      setSessionChecking(false);
      return;
    }
    let cancelled = false;
    setSessionChecking(true);
    void waitForClientAuthReady({ timeoutMs: 1_500 }).then((token) => {
      if (cancelled) return;
      setSessionReady(Boolean(token));
      setSessionChecking(false);
    });
    return () => {
      cancelled = true;
    };
  }, [initialUser]);

  useEffect(() => {
    if (!payment.loading) {
      setPaymentWaitExpired(false);
      return;
    }
    const timer = window.setTimeout(
      () => setPaymentWaitExpired(true),
      PAYMENT_BOOT_WAIT_MS,
    );
    return () => window.clearTimeout(timer);
  }, [payment.loading]);

  useEffect(() => {
    if (payment.loading) return;
    if (forceCheckoutForm && isTestPending) return;
    if (isPendingReview) {
      router.replace("/payment/confirmation");
    }
  }, [
    payment.loading,
    isPendingReview,
    isTestPending,
    forceCheckoutForm,
    router,
  ]);

  const bootLoading =
    pricingLoading ||
    (hasSession &&
      (sessionChecking || (payment.loading && !paymentWaitExpired)));

  if (bootLoading) {
    return (
      <div className={cn(GAME_PAGE, "flex items-center justify-center")}>
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
      </div>
    );
  }

  if (pricingError || !pricing) {
    return (
      <div
        className={cn(
          GAME_PAGE,
          "mx-auto max-w-lg px-4 py-16 text-center",
          bn && "font-bengali",
        )}
      >
        <div className={cn(GAME_CARD, "space-y-4 p-6")}>
          <p className="font-bold text-destructive">
            {pricingError ?? (bn ? "মূল্য পাওয়া যায়নি" : "Pricing unavailable")}
          </p>
          <button
            type="button"
            className={GAME_PRIMARY_BTN}
            onClick={() => void loadPricing(false)}
          >
            {bn ? "আবার চেষ্টা করুন" : "Try again"}
          </button>
        </div>
      </div>
    );
  }

  if (hasPurchased) {
    return (
      <div
        className={cn(
          GAME_PAGE,
          "mx-auto max-w-3xl space-y-6 px-4 py-8 md:py-12",
          bn && "font-bengali",
        )}
      >
        <PaymentApplicationStatusCard
          activeSubscription={payment.activeSubscription}
          latestRequest={payment.latestRequest}
        />
        {hasActiveAccess ? (
          <div
            className={cn(
              GAME_CARD,
              "p-8 text-center",
              brandStatus.success.card,
            )}
          >
            <h2 className="text-xl font-black text-foreground">
              {bn ? "প্রিমিয়াম অ্যাক্সেস সক্রিয়" : "Premium access is active"}
            </h2>
            <Link href="/player" className={cn(GAME_PRIMARY_BTN, "mt-4")}>
              {bn ? "খেলা চালিয়ে যান" : "Continue playing"}
            </Link>
          </div>
        ) : null}
      </div>
    );
  }

  if ((blocked || isPendingReview) && !(forceCheckoutForm && isTestPending)) {
    return (
      <div
        className={cn(
          GAME_PAGE,
          "mx-auto max-w-lg px-4 py-16 text-center",
          bn && "font-bengali",
        )}
      >
        <Loader2 className="mx-auto h-8 w-8 animate-spin text-accent" />
        <p className="mt-4 text-sm font-semibold text-muted-foreground">{copy.sessionPreparing}</p>
        <Link href="/payment/confirmation" className={cn(GAME_SECONDARY_BTN, "mt-6")}>
          {copy.statusNext}
        </Link>
      </div>
    );
  }

  return (
    <div
      className={cn(GAME_PAGE, "overflow-x-hidden", bn && "font-bengali")}
      lang={locale}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,rgba(30,58,138,0.1)_1px,transparent_0)] bg-[length:22px_22px] opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <div className="mx-auto max-w-xl space-y-5 px-4 py-6 sm:max-w-2xl sm:px-6 sm:py-10">
        {forceCheckoutForm && isTestPending ? (
          <p className="text-center text-xs font-black text-amber-700">
            QA test mode: you can submit again. This will not create a real Founder purchase.
          </p>
        ) : null}

        {payment.latestRequest?.status === "REJECTED" ? (
          <PaymentApplicationStatusCard
            activeSubscription={payment.activeSubscription}
            latestRequest={payment.latestRequest}
          />
        ) : null}

        <div id="bkash-checkout" className={cn(GAME_CARD, "scroll-mt-24 p-4 sm:p-6")}>
          <BkashCheckoutForm
            pricing={pricing}
            onClose={() => router.push("/pricing")}
            onSubmitted={() => {
              router.push("/payment/confirmation");
            }}
          />
        </div>

        <PricingFaqSection id="checkout-faq" className="pt-2" />
      </div>
    </div>
  );
}
