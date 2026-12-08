"use client";

import Link from "next/link";
import { TestLandingMedia } from "@/src/components/home/test-landing/TestLandingMedia";
import { useTestLandingCopy } from "@/src/components/home/test-landing/useTestLandingCopy";
import { TEST_LANDING_PRIMARY_HREF } from "@/src/lib/test-landing-copy";
import { logLandingCtaClick } from "@/src/lib/micro-telemetry";
import { cn } from "@/lib/utils";

export const TEST_LANDING_HERO_COMPARE_IMAGE =
  "https://res.cloudinary.com/daqvhd097/image/upload/v1789704610/Gamlish_hero_section_visual_story_1_jukkcb.png";

const TAG_CLASS =
  "absolute rounded-[14px] bg-white px-3.5 py-2 text-[14px] leading-snug text-lv2-navy shadow-lv2-card sm:text-[15px]";

/** Weak vs strong foundation image in a rounded frame, with the three labels as floating tags. */
export function TestLandingHeroCompareVisual({
  className,
}: {
  className?: string;
}) {
  const { copy } = useTestLandingCopy();

  return (
    <div className={cn("relative mx-auto w-full max-w-[440px] min-[861px]:max-w-[500px] min-[861px]:justify-self-end", className)}>
      <Link
        href={TEST_LANDING_PRIMARY_HREF}
        onClick={() => logLandingCtaClick("hero_visual")}
        aria-label={copy.ctaPrimary}
        className="block touch-manipulation overflow-hidden rounded-[28px] border-[6px] border-white/10 bg-white shadow-[0_30px_70px_-25px_rgba(0,0,0,0.6)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lv2-cyan"
      >
        <TestLandingMedia
          src={TEST_LANDING_HERO_COMPARE_IMAGE}
          alt={copy.heroCompareAlt}
          variant="hero"
          priority
          sizes="(min-width: 861px) 500px, calc(100vw - 2.5rem)"
        />
      </Link>

      <p className={cn(TAG_CLASS, "-left-1.5 top-[18%] min-[861px]:-left-[18px]")}>
        <b className="block text-base text-[#C2410C]">
          {copy.heroCompareWithoutTitle}
        </b>
        {copy.heroCompareWithoutSub}
      </p>
      <p className={cn(TAG_CLASS, "-right-1.5 top-[18%] min-[861px]:-right-[18px]")}>
        <b className="block text-base text-[#0E8A5F]">
          {copy.heroCompareWithTitle}
        </b>
        {copy.heroCompareWithSub}
      </p>
      <p className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[14px] bg-lv2-gold px-3.5 py-2 text-[14px] font-bold leading-snug text-lv2-navy-deep shadow-lv2-card sm:text-[15px]">
        {copy.heroFoundationLabel}
      </p>
    </div>
  );
}
