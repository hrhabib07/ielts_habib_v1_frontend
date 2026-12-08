"use client";

import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";
import { GuestLandingLocaleProvider } from "@/src/components/home/guest/GuestLandingLocale";
import { LANDING_FONT_VARIABLES } from "@/src/components/home/test-landing/landing-fonts";
import { TestLandingHero } from "@/src/components/home/test-landing/TestLandingHero";
import { TestLandingHowItWorks } from "@/src/components/home/test-landing/TestLandingHowItWorks";
import { TestLandingPricing } from "@/src/components/home/test-landing/TestLandingPricing";
import { TestLandingStickyCta } from "@/src/components/home/test-landing/TestLandingStickyCta";
import { TestLandingWhy } from "@/src/components/home/test-landing/TestLandingWhy";
import { useTestLandingCopy } from "@/src/components/home/test-landing/useTestLandingCopy";

const TestLandingGraduates = dynamic(() =>
  import("@/src/components/home/test-landing/TestLandingGraduates").then(
    (m) => m.TestLandingGraduates,
  ),
);

const TestLandingLearnerFeedback = dynamic(() =>
  import("@/src/components/home/test-landing/TestLandingLearnerFeedback").then(
    (m) => m.TestLandingLearnerFeedback,
  ),
);

const TestLandingFaq = dynamic(() =>
  import("@/src/components/home/test-landing/TestLandingFaq").then(
    (m) => m.TestLandingFaq,
  ),
);

const TestLandingFinalCta = dynamic(() =>
  import("@/src/components/home/test-landing/TestLandingFinalCta").then(
    (m) => m.TestLandingFinalCta,
  ),
);

const TestLandingFooter = dynamic(() =>
  import("@/src/components/home/test-landing/TestLandingFooter").then(
    (m) => m.TestLandingFooter,
  ),
);

function TestLandingSurface() {
  const { locale } = useTestLandingCopy();

  return (
    <div
      className={cn(
        LANDING_FONT_VARIABLES,
        "landing-v2 relative isolate overflow-x-clip bg-white",
      )}
      lang={locale === "bn" ? "bn" : "en"}
    >
      <TestLandingHero />
      <TestLandingHowItWorks />
      <TestLandingWhy />
      <TestLandingGraduates />
      <TestLandingLearnerFeedback />
      <TestLandingPricing />
      <TestLandingFaq />
      <TestLandingFinalCta />
      <TestLandingFooter />
      <TestLandingStickyCta />
    </div>
  );
}

export function TestLandingPage() {
  return (
    <GuestLandingLocaleProvider>
      <TestLandingSurface />
    </GuestLandingLocaleProvider>
  );
}
