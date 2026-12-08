"use client";

import { useId, useState } from "react";
import {
  TEST_LANDING_SECTION_CLASS,
  TestLandingContainer,
  TestLandingSectionHead,
} from "@/src/components/home/test-landing/TestLandingSection";
import { useTestLandingCopy } from "@/src/components/home/test-landing/useTestLandingCopy";
import { cn } from "@/lib/utils";
import {
  PUBLIC_LEVEL_ROADMAP,
  type PublicLevelRoadmapItem,
} from "@/src/lib/public-level-roadmap";

function LevelDot({
  level,
  active,
  onActivate,
  freeLabel,
  paidLabel,
  levelWord,
}: {
  level: PublicLevelRoadmapItem;
  active: boolean;
  onActivate: () => void;
  freeLabel: string;
  paidLabel: string;
  levelWord: string;
}) {
  const isFree = level.access === "free";

  return (
    <button
      type="button"
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      aria-label={`${levelWord} ${level.number}: ${level.title.en}. ${isFree ? freeLabel : paidLabel}. ${level.learn.en}`}
      aria-pressed={active}
      className={cn(
        "group relative h-3 flex-1 rounded-full transition-[height,background-color,transform] duration-200",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lv2-cyan",
        isFree
          ? active
            ? "h-3.5 bg-lv2-cyan"
            : "bg-lv2-cyan/55 hover:bg-lv2-cyan"
          : active
            ? "h-3.5 bg-lv2-gold"
            : "bg-white/[0.16] hover:bg-lv2-gold/80",
      )}
    />
  );
}

export function TestLandingHowItWorks() {
  const { copy, locale } = useTestLandingCopy();
  const tipId = useId();
  const [activeNumber, setActiveNumber] = useState(1);
  const active =
    PUBLIC_LEVEL_ROADMAP.find((level) => level.number === activeNumber) ??
    PUBLIC_LEVEL_ROADMAP[0];
  const isBn = locale === "bn";
  if (!active) return null;
  const title = isBn ? active.title.bn : active.title.en;
  const learn = isBn ? active.learn.bn : active.learn.en;
  const accessLabel = active.access === "free" ? copy.levelPathFreeBadge : copy.levelPathPaidBadge;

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

        <ol className="grid grid-cols-1 gap-[22px] min-[861px]:grid-cols-3">
          {copy.howSteps.map((step, index) => (
            <li
              key={step.title}
              className="relative rounded-3xl border border-lv2-border bg-white p-[22px] shadow-lv2-card sm:p-7"
            >
              <div className="mb-4 grid size-12 place-items-center rounded-[14px] bg-lv2-navy text-[22px] font-extrabold text-lv2-cyan">
                {index + 1}
              </div>
              <h3 className="mb-1.5 text-xl sm:text-[22px]">{step.title}</h3>
              <p className="text-[17px] text-lv2-muted">{step.body}</p>
            </li>
          ))}
        </ol>

        <div
          className="mt-[34px] rounded-3xl bg-lv2-navy p-6 text-white sm:p-7"
          aria-label={copy.levelPathLabel}
        >
          <div className="grid grid-cols-1 items-start gap-5 min-[861px]:grid-cols-[auto_1fr_auto] min-[861px]:items-center">
            <div className="text-center text-[15px] leading-snug text-[#9FB3CF] min-[861px]:text-left">
              <b className="block text-[19px] text-white">{copy.levelPathStartTitle}</b>
              {copy.levelPathStartSub}
            </div>

            <div className="min-w-0">
              <div
                className="flex items-center gap-[3px] sm:gap-1"
                role="list"
                aria-label={copy.levelPathLabel}
              >
                {PUBLIC_LEVEL_ROADMAP.map((level) => (
                  <div key={level.number} role="listitem" className="flex-1">
                    <LevelDot
                      level={level}
                      active={level.number === active.number}
                      onActivate={() => setActiveNumber(level.number)}
                      freeLabel={copy.levelPathFreeBadge}
                      paidLabel={copy.levelPathPaidBadge}
                      levelWord={copy.levelPathLevelWord}
                    />
                  </div>
                ))}
              </div>

              <div
                id={tipId}
                className="mt-4 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-left"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[15px] font-extrabold text-white">
                    {copy.levelPathLevelWord} {active.number}
                    <span className="font-semibold text-[#9FB3CF]"> · {title}</span>
                  </p>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-[12px] font-bold",
                      active.access === "free"
                        ? "bg-lv2-cyan/20 text-lv2-cyan"
                        : "bg-lv2-gold/20 text-lv2-gold",
                    )}
                  >
                    {accessLabel}
                  </span>
                </div>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#C9D6EA] sm:text-[15px]">
                  {learn}
                </p>
                <p className="mt-2 text-[12px] text-[#9FB3CF] sm:text-[13px]">
                  {copy.levelPathHint}
                </p>
              </div>
            </div>

            <div className="text-center text-[15px] leading-snug text-[#9FB3CF] min-[861px]:text-right">
              <b className="block text-[19px] text-white">{copy.levelPathEndTitle}</b>
              {copy.levelPathEndSub}
            </div>
          </div>
        </div>

        <p className="mt-3 text-center text-[15px] text-lv2-muted">
          {copy.levelPathNote}
        </p>
      </TestLandingContainer>
    </section>
  );
}
