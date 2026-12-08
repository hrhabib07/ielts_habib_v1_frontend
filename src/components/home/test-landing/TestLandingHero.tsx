"use client";

import { Fragment } from "react";
import { cn } from "@/lib/utils";
import { TestLandingHeroCompareVisual } from "@/src/components/home/test-landing/TestLandingHeroCompareVisual";
import {
  TestLandingArrow,
  TestLandingLink,
} from "@/src/components/home/test-landing/TestLandingLink";
import {
  splitAccent,
  TestLandingContainer,
  TestLandingEyebrow,
} from "@/src/components/home/test-landing/TestLandingSection";
import { useRegisteredPlayerCount } from "@/src/components/home/test-landing/useRegisteredPlayerCount";
import { useTestLandingCopy } from "@/src/components/home/test-landing/useTestLandingCopy";
import { playersPlayingProofParts } from "@/src/lib/monthly-offer-copy";
import {
  TEST_LANDING_PRIMARY_HREF,
  TEST_LANDING_REGISTER_HREF,
} from "@/src/lib/test-landing-copy";
import { TEST_LANDING_PLAYING_NOW_FALLBACK } from "@/src/lib/test-landing-playing-now";

const AVATAR_TONES = [
  "bg-[#80C8F2]",
  "bg-[#45C2E7]",
  "bg-[#F2B53A]",
  "bg-[#B9E3F7]",
] as const;

function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = Array.from(words[0] ?? "?")[0] ?? "?";
  const last = words.length > 1 ? (Array.from(words[words.length - 1] ?? "")[0] ?? "") : "";
  return `${first}${last}`.toUpperCase();
}

const PROOF_AVATARS = TEST_LANDING_PLAYING_NOW_FALLBACK.slice(0, 4).map(
  (item, index) => ({
    id: item.id,
    initials: initials(item.displayName),
    tone: AVATAR_TONES[index % AVATAR_TONES.length] ?? AVATAR_TONES[0],
  }),
);

export function TestLandingHero() {
  const { copy, locale } = useTestLandingCopy();
  const players = useRegisteredPlayerCount();
  const proof = playersPlayingProofParts(players, locale);
  const headline = splitAccent(copy.headlineLine1, copy.accentWords);

  return (
    <section
      id="top"
      className="lv2-hero-bg relative overflow-hidden pb-24 pt-10 text-white min-[861px]:pt-16"
    >
      <TestLandingContainer className="relative grid grid-cols-1 items-center gap-11 min-[861px]:grid-cols-[1.05fr_0.95fr] min-[861px]:gap-14">
        <div>
          <TestLandingEyebrow tone="dark">{copy.eyebrow}</TestLandingEyebrow>
          <h1 className="mb-[18px] text-balance text-[clamp(40px,5.6vw,66px)] leading-[1.18]">
            {headline.map((part, index) => (
              <Fragment key={`${part.text}-${index}`}>
                {part.accent ? (
                  <span className="text-lv2-cyan">{part.text}</span>
                ) : (
                  part.text
                )}
              </Fragment>
            ))}
          </h1>
          <p className="mb-[22px] max-w-[560px] text-pretty text-[clamp(19px,2vw,22px)] text-[#D5E3F5]">
            {copy.subheadline}
          </p>

          <ul className="mb-[30px] flex flex-wrap gap-2.5">
            {copy.chips.map((chip) => (
              <li
                key={`${chip.strong ?? ""}${chip.text}`}
                className="rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-[15px]"
              >
                {chip.strong ? <b className="text-lv2-gold">{chip.strong}</b> : null}
                {chip.text}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <TestLandingLink
              href={TEST_LANDING_PRIMARY_HREF}
              variant="primary"
              size="lg"
              source="hero_button"
              className="w-full sm:w-auto"
            >
              {copy.ctaPrimary}
              <TestLandingArrow />
            </TestLandingLink>
            <TestLandingLink
              href={TEST_LANDING_REGISTER_HREF}
              variant="ghost"
              size="lg"
              source="hero_button"
              className="w-full sm:w-auto"
            >
              {copy.ctaGhost}
            </TestLandingLink>
          </div>
          <p className="mt-3.5 text-[15px] text-[#9FB3CF]">{copy.ctaTrust}</p>

          <div className="mt-[30px] flex items-center gap-3.5 border-t border-white/10 pt-6" role="status">
            <div className="flex" aria-hidden>
              {PROOF_AVATARS.map((avatar) => (
                <span
                  key={avatar.id}
                  className={cn(
                    "-ml-2.5 grid size-10 place-items-center rounded-full border-2 border-lv2-navy text-sm font-bold text-lv2-navy-deep first:ml-0",
                    avatar.tone,
                  )}
                >
                  {avatar.initials}
                </span>
              ))}
            </div>
            <div>
              <strong className="block text-xl leading-tight">{proof.lead}</strong>
              <small className="text-[15px] text-[#9FB3CF]">{proof.rest}</small>
            </div>
          </div>
        </div>

        <TestLandingHeroCompareVisual />
      </TestLandingContainer>

      <svg
        className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-[120px] w-full"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M0,70 C240,120 480,20 760,52 C1040,84 1220,30 1440,58 L1440,120 L0,120 Z"
          fill="#fff"
        />
        <path
          d="M0,60 C260,104 500,14 770,44 C1040,74 1230,22 1440,48"
          fill="none"
          stroke="#45C2E7"
          strokeOpacity={0.45}
          strokeWidth={2}
        />
      </svg>
    </section>
  );
}
