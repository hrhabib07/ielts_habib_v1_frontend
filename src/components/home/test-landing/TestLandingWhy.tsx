"use client";

import type { ComponentType } from "react";
import {
  Award,
  Check,
  CheckCircle2,
  Gamepad2,
  Smartphone,
  TextAlignStart,
  Trophy,
  X,
} from "lucide-react";
import {
  TEST_LANDING_SECTION_CLASS,
  TestLandingContainer,
  TestLandingSectionHead,
} from "@/src/components/home/test-landing/TestLandingSection";
import { useTestLandingCopy } from "@/src/components/home/test-landing/useTestLandingCopy";
import type { TestLandingFeatureIcon } from "@/src/lib/test-landing-copy";

const FEATURE_ICONS: Record<
  TestLandingFeatureIcon,
  ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  game: Gamepad2,
  feedback: CheckCircle2,
  bangla: TextAlignStart,
  rank: Trophy,
  certificate: Award,
  device: Smartphone,
};

export function TestLandingWhy() {
  const { copy } = useTestLandingCopy();

  return (
    <section
      id="why"
      className={`${TEST_LANDING_SECTION_CLASS} bg-lv2-soft`}
      aria-labelledby="test-landing-why-title"
    >
      <TestLandingContainer>
        <TestLandingSectionHead
          eyebrow={copy.compareEyebrow}
          title={copy.compareTitle}
          sub={copy.compareSub}
          titleId="test-landing-why-title"
        />

        <div
          role="table"
          aria-label={copy.compareLabel}
          className="mb-7 overflow-hidden rounded-3xl border border-lv2-border bg-white shadow-lv2-card"
        >
          <div role="row" className="grid grid-cols-2">
            <div role="columnheader" className="px-3.5 py-3.5 text-base font-bold tracking-[0.02em] sm:px-6">
              {copy.compareOld}
            </div>
            <div
              role="columnheader"
              className="bg-lv2-navy px-3.5 py-3.5 text-base font-bold tracking-[0.02em] text-lv2-cyan sm:px-6"
            >
              {copy.compareNew}
            </div>
          </div>
          {copy.compareRows.map((row) => (
            <div
              key={row.neu}
              role="row"
              className="grid grid-cols-2 border-t border-lv2-border"
            >
              <div
                role="cell"
                className="flex items-center gap-2.5 px-3.5 py-3.5 text-[15.5px] text-[#5F6C85] sm:px-6 sm:py-4 sm:text-[17px]"
              >
                <X className="size-[18px] shrink-0 text-[#D14343]" strokeWidth={3} aria-hidden />
                <span>{row.old}</span>
              </div>
              <div
                role="cell"
                className="flex items-center gap-2.5 bg-[#F2FAFE] px-3.5 py-3.5 text-[15.5px] font-semibold sm:px-6 sm:py-4 sm:text-[17px]"
              >
                <Check className="size-[18px] shrink-0 text-[#0E9F6E]" strokeWidth={3} aria-hidden />
                <span>{row.neu}</span>
              </div>
            </div>
          ))}
        </div>

        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {copy.features.map((feature) => {
            const Icon = FEATURE_ICONS[feature.icon];
            return (
              <li
                key={feature.title}
                className="grid grid-cols-[46px_1fr] gap-x-3.5 rounded-2xl border border-lv2-border bg-white p-[18px] sm:block sm:p-6"
              >
                <span className="row-span-2 grid size-[46px] place-items-center rounded-xl bg-lv2-cyan-50 text-lv2-cyan-ink sm:mb-3">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mb-1 text-[19px] sm:text-xl">{feature.title}</h3>
                <p className="text-base text-lv2-muted sm:text-[16.5px]">
                  {feature.body}
                </p>
              </li>
            );
          })}
        </ul>
      </TestLandingContainer>
    </section>
  );
}
