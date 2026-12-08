"use client";

import {
  TestLandingArrow,
  TestLandingLink,
} from "@/src/components/home/test-landing/TestLandingLink";
import { TestLandingLogoMark } from "@/src/components/home/test-landing/TestLandingBrand";
import { TestLandingContainer } from "@/src/components/home/test-landing/TestLandingSection";
import { useTestLandingCopy } from "@/src/components/home/test-landing/useTestLandingCopy";
import {
  TEST_LANDING_PRIMARY_HREF,
  TEST_LANDING_REGISTER_HREF,
} from "@/src/lib/test-landing-copy";

export function TestLandingFinalCta() {
  const { copy } = useTestLandingCopy();

  return (
    <section
      className="py-14 sm:py-[72px]"
      aria-labelledby="test-landing-final-title"
    >
      <TestLandingContainer>
        <div className="lv2-final-bg relative overflow-hidden rounded-[32px] px-5 py-11 text-center text-white sm:px-8 sm:py-14">
          <TestLandingLogoMark className="mx-auto mb-3.5 h-16 w-16" />
          <h2
            id="test-landing-final-title"
            className="mb-2.5 text-[clamp(30px,4.4vw,46px)]"
          >
            {copy.graduatesYourTurn}
          </h2>
          <p className="mx-auto mb-[26px] max-w-[620px] text-pretty text-[17px] text-[#C9D6EA] sm:text-[19px]">
            {copy.graduatesYourTurnBody}
            <br />
            <span className="font-bold text-lv2-cyan">{copy.tagline}</span>
          </p>
          <div className="flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <TestLandingLink
              href={TEST_LANDING_PRIMARY_HREF}
              variant="primary"
              size="lg"
              source="footer"
            >
              {copy.ctaPrimary}
              <TestLandingArrow />
            </TestLandingLink>
            <TestLandingLink
              href={TEST_LANDING_REGISTER_HREF}
              variant="ghost"
              size="lg"
              source="footer"
            >
              {copy.ctaGhost}
            </TestLandingLink>
          </div>
        </div>
      </TestLandingContainer>
    </section>
  );
}
