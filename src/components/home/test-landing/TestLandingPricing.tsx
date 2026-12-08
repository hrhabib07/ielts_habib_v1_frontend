"use client";

import { Check } from "lucide-react";
import {
  TestLandingLink,
} from "@/src/components/home/test-landing/TestLandingLink";
import {
  TEST_LANDING_SECTION_CLASS,
  TestLandingContainer,
  TestLandingSectionHead,
} from "@/src/components/home/test-landing/TestLandingSection";
import { useTestLandingCopy } from "@/src/components/home/test-landing/useTestLandingCopy";
import {
  TEST_LANDING_BUY_HREF,
  TEST_LANDING_OFFER_PRICE,
  TEST_LANDING_PRIMARY_HREF,
} from "@/src/lib/test-landing-copy";

export function TestLandingPricing() {
  const { copy } = useTestLandingCopy();

  return (
    <section
      id="pricing"
      className={TEST_LANDING_SECTION_CLASS}
      aria-labelledby="test-landing-pricing-title"
    >
      <TestLandingContainer>
        <TestLandingSectionHead
          eyebrow={copy.pricingEyebrow}
          title={copy.pricingTitle}
          sub={copy.pricingSub}
          titleId="test-landing-pricing-title"
        />

        <div className="grid grid-cols-1 items-stretch gap-7 min-[861px]:grid-cols-2">
          <div className="rounded-3xl bg-lv2-soft p-6 sm:p-8">
            <h3 className="mb-3.5 text-2xl sm:text-[26px]">{copy.whoTitle}</h3>
            <ul className="grid gap-3">
              {copy.whoItems.map((item) => (
                <li key={item} className="flex gap-2.5 text-[17px] sm:text-[17.5px]">
                  <Check
                    className="mt-1.5 size-[18px] shrink-0 text-[#0E9F6E]"
                    strokeWidth={3}
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-xl border border-dashed border-[#C9D6E6] bg-white px-3.5 py-3 text-[15.5px] text-lv2-muted">
              {copy.whoNote}
            </p>
          </div>

          <div className="relative rounded-3xl border-2 border-lv2-cyan bg-white p-6 shadow-[0_20px_50px_-24px_rgba(22,119,166,0.45)] sm:p-8">
            <p className="text-[15px] font-bold tracking-[0.03em] text-lv2-cyan-ink">
              {copy.priceLabel}
            </p>
            <div className="mb-0.5 mt-1.5 flex items-baseline gap-2.5">
              <strong className="font-sans text-[46px] font-extrabold leading-[1.1] sm:text-[52px]">
                {TEST_LANDING_OFFER_PRICE}
              </strong>
              <span className="text-[17px] text-lv2-muted">{copy.priceOnce}</span>
            </div>
            <p className="mb-[18px] text-base text-lv2-muted">{copy.priceSub}</p>
            <ul className="mb-6 grid gap-2.5">
              {copy.priceItems.map((item) => (
                <li key={item} className="flex gap-2.5 text-[17px]">
                  <Check
                    className="mt-1.5 size-[18px] shrink-0 text-[#0E9F6E]"
                    strokeWidth={3}
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="grid gap-2.5">
              <TestLandingLink
                href={TEST_LANDING_BUY_HREF}
                variant="dark"
                size="lg"
                source="pricing"
                className="w-full"
              >
                {copy.ctaBuy}
              </TestLandingLink>
              <TestLandingLink
                href={TEST_LANDING_PRIMARY_HREF}
                variant="ghostLight"
                size="md"
                source="pricing"
                className="w-full"
              >
                {copy.pricePlayFirst}
              </TestLandingLink>
            </div>
            <p className="mt-3.5 text-center text-[14.5px] text-lv2-muted">
              {copy.priceFine}
            </p>
          </div>
        </div>
      </TestLandingContainer>
    </section>
  );
}
