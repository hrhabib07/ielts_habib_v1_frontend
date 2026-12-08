"use client";

import { useEffect, useState } from "react";
import { getPublicLearnerFeedback } from "@/src/lib/api/learnerFeedback";
import type { LearnerFeedbackPublicItem } from "@/src/lib/learner-feedback";
import { CAMPUS_MISSIONS_TOTAL } from "@/src/components/feedback/LearnerFeedbackCard";
import {
  TEST_LANDING_SECTION_CLASS,
  TestLandingContainer,
  TestLandingSectionHead,
} from "@/src/components/home/test-landing/TestLandingSection";
import { useTestLandingCopy } from "@/src/components/home/test-landing/useTestLandingCopy";
import {
  selectPlayingNowStories,
  TEST_LANDING_PLAYING_NOW_FALLBACK,
} from "@/src/lib/test-landing-playing-now";

const FEEDBACK_LIMIT = 4;

function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = Array.from(words[0] ?? "?")[0] ?? "?";
  const last =
    words.length > 1 ? (Array.from(words[words.length - 1] ?? "")[0] ?? "") : "";
  return `${first}${last}`.toUpperCase();
}

export function TestLandingLearnerFeedback() {
  const { copy } = useTestLandingCopy();
  const [items, setItems] = useState<readonly LearnerFeedbackPublicItem[]>([]);

  useEffect(() => {
    let cancelled = false;
    const fallback = TEST_LANDING_PLAYING_NOW_FALLBACK.slice(0, FEEDBACK_LIMIT);
    void getPublicLearnerFeedback(100)
      .then((rows) => {
        if (cancelled) return;
        const selected = selectPlayingNowStories(rows, FEEDBACK_LIMIT);
        setItems(selected.length > 0 ? selected : fallback);
      })
      .catch(() => {
        if (!cancelled) setItems(fallback);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <section
      id="feedback"
      className={`${TEST_LANDING_SECTION_CLASS} lv2-testi-bg text-white`}
      aria-labelledby="test-landing-feedback-title"
    >
      <TestLandingContainer>
        <TestLandingSectionHead
          eyebrow={copy.playingNowEyebrow}
          title={copy.playingNowTitle}
          sub={copy.playingNowSub}
          titleId="test-landing-feedback-title"
          tone="dark"
        />

        <ul className="grid grid-cols-1 gap-5 min-[861px]:grid-cols-2">
          {items.map((item) => {
            const stars = Math.max(0, Math.min(5, Math.round(item.rating)));
            const levels = Math.min(
              CAMPUS_MISSIONS_TOTAL,
              Math.max(
                0,
                item.missionsCompleted ?? item.highestCompletedMissionOrder ?? 0,
              ),
            );
            return (
              <li key={item.id} className="flex">
                <figure className="flex w-full flex-col gap-4 rounded-3xl border border-white/[0.08] bg-lv2-navy-card p-[22px] sm:p-[26px]">
                  <div
                    role="img"
                    aria-label={`${stars} / 5`}
                    className="text-lg tracking-[2px] text-lv2-gold"
                  >
                    <span aria-hidden>
                      {"★".repeat(stars)}
                      <span className="text-white/20">{"★".repeat(5 - stars)}</span>
                    </span>
                  </div>
                  <blockquote className="flex-1 break-words text-[17px] leading-[1.7] text-[#E6EEF9] sm:text-lg">
                    {item.body.trim()}
                  </blockquote>
                  <figcaption className="flex items-center gap-3">
                    <span
                      className="grid size-[46px] shrink-0 place-items-center rounded-full bg-lv2-cyan-light font-bold text-lv2-navy-deep"
                      aria-hidden
                    >
                      {initials(item.displayName)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <b className="block truncate text-[17px] leading-snug">
                        {item.displayName}
                      </b>
                      <small className="block text-[15px] text-[#A9BCD6]">
                        {item.title}
                      </small>
                    </span>
                    {levels > 0 ? (
                      <span className="shrink-0 whitespace-nowrap rounded-full bg-lv2-gold px-2.5 py-1 text-sm font-bold text-lv2-navy-deep">
                        {levels} {copy.playingNowMissions}
                      </span>
                    ) : null}
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </TestLandingContainer>
    </section>
  );
}
