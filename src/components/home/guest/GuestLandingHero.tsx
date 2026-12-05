"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GuestHeroHeadline } from "@/src/components/home/guest/GuestHeroHeadline";
import { GuestHeroMissionVisual } from "@/src/components/home/guest/GuestHeroMissionVisual";
import { useGuestLandingLocale } from "@/src/components/home/guest/GuestLandingLocale";
import { GUEST_EASE } from "@/src/components/home/guest/guest-landing-motion";
import {
  LANDING_CTA_CLASS,
  LANDING_EYEBROW_CLASS,
} from "@/src/components/home/guest/guest-landing-theme";
import { cn } from "@/lib/utils";
import { DoubleDurationUrgency } from "@/src/components/pricing/DoubleDurationUrgency";
import { MonthlyOfferLive } from "@/src/components/pricing/MonthlyOfferStory";
import { PlayALittleCtaContent } from "@/src/components/shared/PlayALittleCtaContent";
import { FREE_PLAY_HREF, RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";

export function GuestLandingHero() {
  const reduceMotion = useReducedMotion();
  const { copy, locale } = useGuestLandingLocale();
  const releaseLive = RELEASE_V2_UI_ENABLED;
  const primaryHref = releaseLive
    ? `/register?next=${encodeURIComponent("/placement")}`
    : FREE_PLAY_HREF;
  const primaryLabel = releaseLive
    ? locale === "bn"
      ? "ফ্রি শুরু · নিজের লেভেল খুঁজে নাও"
      : "Start free · find your level"
    : copy.ctaPrimary;
  const primarySub = releaseLive
    ? locale === "bn"
      ? "Levels 1-10 ফ্রি। সার্টিফিকেট Level 10-এর পর।"
      : "Levels 1-10 free. Certificate after Level 10."
    : copy.ctaPrimarySub;

  return (
    <section className="relative isolate overflow-hidden px-4 pb-10 pt-5 sm:px-6 sm:pb-14 sm:pt-8">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_55%_at_50%_-5%,rgba(56,189,248,0.12),transparent_55%),linear-gradient(180deg,hsl(var(--background))_0%,hsl(var(--muted)/0.35)_100%)]"
        aria-hidden
      />

      <div className="mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div className="text-center lg:text-left">
          <motion.p
            className={LANDING_EYEBROW_CLASS}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: GUEST_EASE }}
          >
            {copy.heroEyebrow}
          </motion.p>

          <GuestHeroHeadline className="mx-auto mt-4 max-w-xl lg:mx-0" />

          <motion.p
            className="mx-auto mt-4 max-w-lg text-pretty text-base font-semibold leading-snug text-foreground/90 sm:text-lg lg:mx-0"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: GUEST_EASE }}
          >
            <span className="mr-1.5 inline-flex items-center gap-1.5 align-middle">
              <span
                className="relative inline-flex h-[1.05em] w-[1.75em] shrink-0 overflow-hidden rounded-[3px] shadow-[0_0_0_1px_rgba(0,0,0,0.12)]"
                role="img"
                aria-label="Bangladesh"
              >
                <svg
                  viewBox="0 0 20 12"
                  className="h-full w-full"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden
                >
                  <rect width="20" height="12" fill="#006A4E" />
                  <circle cx="9" cy="6" r="4" fill="#F42A41" />
                </svg>
              </span>
              <span className="font-black tracking-tight text-sky-700 dark:text-sky-300">
                {copy.heroClaimRank}
              </span>
              <span className="font-semibold text-foreground/35" aria-hidden>
                ·
              </span>
            </span>
            {copy.heroSubheadline}
          </motion.p>

          <motion.div
            className="mt-6 flex w-full flex-col items-center gap-3 lg:items-start"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: GUEST_EASE }}
          >
            <Button
              size="lg"
              className={cn(
                "h-14 w-full max-w-sm rounded-2xl text-base font-bold lg:w-auto lg:min-w-[15rem]",
                LANDING_CTA_CLASS,
              )}
              asChild
            >
              <Link href={primaryHref} className="group">
                {releaseLive ? (
                  primaryLabel
                ) : (
                  <PlayALittleCtaContent label={copy.ctaPrimary} size="md" badge={false} />
                )}
              </Link>
            </Button>
            <p className="text-sm text-foreground/75">{primarySub}</p>

            {releaseLive ? (
              <>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 w-full max-w-sm rounded-2xl border-2 border-sky-500/40 bg-sky-50 text-base font-bold text-sky-950 hover:bg-sky-100 lg:w-auto lg:min-w-[15rem]"
                  asChild
                >
                  <Link href="/placement">
                    {locale === "bn" ? "আগে placement খেলো" : "Try placement first"}
                  </Link>
                </Button>
                <p className="text-xs font-medium text-foreground/65">
                  {locale === "bn"
                    ? "অ্যাকাউন্ট ছাড়াও পথ দেখা যায় · সেভ করতে Google লাগে।"
                    : "No account needed to see your path · Google to save it."}
                </p>
              </>
            ) : (
              <>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 w-full max-w-sm rounded-2xl border-2 border-amber-500/50 bg-amber-400/10 text-base font-bold text-amber-950 hover:bg-amber-400/20 dark:border-amber-400/45 dark:text-amber-100 lg:w-auto lg:min-w-[15rem]"
                  asChild
                >
                  <Link href="/pricing">{copy.ctaPreOrder}</Link>
                </Button>
                <p className="text-xs font-medium text-foreground/65">
                  {copy.ctaPreOrderSub}
                </p>
                <div className="w-full max-w-sm space-y-2 lg:max-w-md">
                  <MonthlyOfferLive size="sm" className="mt-1" />
                  <DoubleDurationUrgency variant="compact" showBuy={false} />
                </div>
              </>
            )}
          </motion.div>
        </div>

        <GuestHeroMissionVisual />
      </div>
    </section>
  );
}
