"use client";

import {
  TEST_LANDING_SECTION_CLASS,
  TestLandingContainer,
  TestLandingSectionHead,
} from "@/src/components/home/test-landing/TestLandingSection";
import { useTestLandingCopy } from "@/src/components/home/test-landing/useTestLandingCopy";
import { cn } from "@/lib/utils";

const LEVEL_COUNT = 21;
const BN_DIGITS = ["১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"] as const;

export function TestLandingHowItWorks() {
  const { copy, locale } = useTestLandingCopy();

  return (
    <section
      id="how"
      className={TEST_LANDING_SECTION_CLASS}
      aria-labelledby="test-landing-how-title"
    >
      <TestLandingContainer>
        <TestLandingSectionHead
          eyebrow={copy.howEyebrow}
          title={copy.howTitle}
          sub={copy.howSub}
          titleId="test-landing-how-title"
        />

        <ol className="grid gap-[22px] min-[861px]:grid-cols-3">
          {copy.howSteps.map((step, index) => (
            <li
              key={step.title}
              className="relative rounded-3xl border border-lv2-border bg-white p-[22px] shadow-lv2-card sm:p-7"
            >
              <div className="mb-4 grid size-12 place-items-center rounded-[14px] bg-lv2-navy text-[22px] font-extrabold text-lv2-cyan">
                {locale === "bn" ? BN_DIGITS[index] : index + 1}
              </div>
              <h3 className="mb-1.5 text-xl sm:text-[22px]">{step.title}</h3>
              <p className="text-[17px] text-lv2-muted">{step.body}</p>
            </li>
          ))}
        </ol>

        <div
          role="img"
          aria-label={copy.levelPathLabel}
          className="mt-[34px] grid items-center gap-[22px] rounded-3xl bg-lv2-navy p-6 text-center text-white sm:p-7 min-[861px]:grid-cols-[auto_1fr_auto] min-[861px]:text-left"
        >
          <div className="text-[15px] leading-snug text-[#9FB3CF]">
            <b className="block text-[19px] text-white">{copy.levelPathStartTitle}</b>
            {copy.levelPathStartSub}
          </div>
          <div className="flex items-center gap-[3px] sm:gap-1.5" aria-hidden>
            {Array.from({ length: LEVEL_COUNT }, (_, index) => (
              <span
                key={index}
                className={cn(
                  "h-2.5 flex-1 rounded-full",
                  index === 0
                    ? "bg-lv2-cyan"
                    : index === LEVEL_COUNT - 1
                      ? "bg-lv2-gold"
                      : "bg-white/[0.12]",
                )}
              />
            ))}
          </div>
          <div className="text-[15px] leading-snug text-[#9FB3CF] min-[861px]:text-right">
            <b className="block text-[19px] text-white">{copy.levelPathEndTitle}</b>
            {copy.levelPathEndSub}
          </div>
        </div>
        <p className="mt-3 text-center text-[15px] text-lv2-muted">
          {copy.levelPathNote}
        </p>
      </TestLandingContainer>
    </section>
  );
}
