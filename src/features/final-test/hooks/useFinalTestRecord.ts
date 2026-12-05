"use client";

import { useMemo, useSyncExternalStore } from "react";
import { saveStepResult } from "@/src/features/chat-lesson/hooks/useLabProgress";
import { hasPassedFinal } from "@/src/features/final-test/lib/scoring";
import type { FinalTestAttempt, FinalTestResult } from "@/src/features/final-test/types";

/**
 * Lab-only record of one learner's Final Test, kept in this browser (the lab has no login).
 * Official attempts: up to `maxAttempts`, best score kept; soft unlock on the first submit.
 * Later runs after the official limit are practice.
 */
export type FinalTestRecord = {
  /** Best official result so far (null until the first official submit). */
  official: FinalTestResult | null;
  /** How many official attempts have been submitted. */
  officialAttemptCount: number;
  /** The official attempt while it runs: survives reloads so closing the tab never resets it. */
  inProgress: FinalTestAttempt | null;
  practiceBest: number | null;
  practiceCount: number;
};

export type OfficialAttemptRules = {
  passMark: number;
  maxAttempts: number;
};

const STORAGE_KEY = "gamlish-lab-final-test-v2";
const CHANGE_EVENT = "gamlish-lab-final-test-change";
const EMPTY: FinalTestRecord = {
  official: null,
  officialAttemptCount: 0,
  inProgress: null,
  practiceBest: null,
  practiceCount: 0,
};

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function parse(raw: string | null): FinalTestRecord {
  if (!raw) return EMPTY;
  try {
    const value = JSON.parse(raw) as Partial<FinalTestRecord>;
    const official = value.official ?? null;
    const counted =
      typeof value.officialAttemptCount === "number"
        ? value.officialAttemptCount
        : official
          ? 1
          : 0;
    return {
      official,
      officialAttemptCount: counted,
      inProgress: value.inProgress ?? null,
      practiceBest: typeof value.practiceBest === "number" ? value.practiceBest : null,
      practiceCount: typeof value.practiceCount === "number" ? value.practiceCount : 0,
    };
  } catch {
    return EMPTY;
  }
}

function write(next: FinalTestRecord): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    return;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function readFinalTestRecord(): FinalTestRecord {
  return parse(readRaw());
}

/** Starts an official attempt when retries remain and the learner has not passed yet. */
export function startOfficialAttempt(
  attempt: FinalTestAttempt,
  rules: OfficialAttemptRules,
): FinalTestAttempt {
  const current = readFinalTestRecord();
  if (current.inProgress) return current.inProgress;
  if (hasPassedFinal(current.official, rules.passMark)) {
    throw new Error("The official attempt is already passed");
  }
  if (current.officialAttemptCount >= rules.maxAttempts) {
    throw new Error("No official attempts left");
  }
  write({ ...current, inProgress: attempt });
  return attempt;
}

export function saveOfficialAnswers(answers: Record<string, string>): void {
  const current = readFinalTestRecord();
  if (!current.inProgress) return;
  write({ ...current, inProgress: { ...current.inProgress, answers } });
}

/**
 * Records one official submit. Keeps the best score as `official`, soft-unlocks the map on first submit,
 * and returns the result of this attempt (for the result screen).
 */
export function submitOfficialAttempt(
  testId: string,
  result: FinalTestResult,
  _rules: OfficialAttemptRules,
): FinalTestResult {
  const current = readFinalTestRecord();
  const best =
    !current.official || result.score > current.official.score || (result.score === current.official.score && result.max >= current.official.max)
      ? result
      : current.official;
  const count = current.officialAttemptCount + 1;
  write({
    ...current,
    official: best,
    officialAttemptCount: count,
    inProgress: null,
  });
  saveStepResult(testId, best.score, best.max);
  return result;
}

export function recordPracticeAttempt(score: number): void {
  const current = readFinalTestRecord();
  write({
    ...current,
    practiceBest: Math.max(current.practiceBest ?? 0, score),
    practiceCount: current.practiceCount + 1,
  });
}

export function resetFinalTestRecord(): void {
  write(EMPTY);
}

export function useFinalTestRecord(): FinalTestRecord {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  return useMemo(() => parse(raw), [raw]);
}
