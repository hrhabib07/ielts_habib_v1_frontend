import {
  LEVEL_TITLES,
  questionsForLevel,
  sectionsForLevel,
  type SourceLevelNumber,
} from "@/src/features/final-test/lib/reuseFromLevels";
import type { FinalTest } from "@/src/features/final-test/types";

/** Per-level Final Test and test-out: 10 questions drawn from the same bank. */
export const ATTEMPT_QUESTION_COUNT = 10;
/** Final Test pass: 7/10. */
export const FINAL_TEST_PASS_MARK = 0.7;
/** Test-out pass: 8/10. */
export const TEST_OUT_PASS_MARK = 0.8;
/** Placement: 2 questions per level · 20 total. */
export const PLACEMENT_PER_LEVEL = 2;

export function bankSize(level: SourceLevelNumber): number {
  return questionsForLevel(level).length;
}

export function bankSizeReport(): Array<{
  level: SourceLevelNumber;
  title: string;
  bank: number;
  sections: number;
  okForFinal10: boolean;
  okForTestOut10: boolean;
  okForPlacement2: boolean;
  note: string | null;
}> {
  const levels: SourceLevelNumber[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  return levels.map((level) => {
    const bank = bankSize(level);
    const sections = sectionsForLevel(level).length;
    const okForFinal10 = bank >= ATTEMPT_QUESTION_COUNT;
    const okForTestOut10 = bank >= ATTEMPT_QUESTION_COUNT;
    const okForPlacement2 = bank >= PLACEMENT_PER_LEVEL;
    let note: string | null = null;
    if (!okForFinal10) note = "TOO SMALL for a 10-question Final Test";
    else if (bank < 20) note = "Bank is thin for many fresh retries (under 20)";
    return {
      level,
      title: LEVEL_TITLES[level].en,
      bank,
      sections,
      okForFinal10,
      okForTestOut10,
      okForPlacement2,
      note,
    };
  });
}

/** 10-question test-out for one level · pass 8/10 · same bank as Final Test. */
export function buildTestOut(level: SourceLevelNumber): FinalTest {
  const title = LEVEL_TITLES[level];
  return {
    id: `level-${level}-test-out`,
    title: {
      en: `Level ${level} Test-Out · ${title.en}`,
      bn: `লেভেল ${level} Test-Out · ${title.bn}`,
    },
    minutes: 15,
    passMark: TEST_OUT_PASS_MARK,
    questionsPerAttempt: ATTEMPT_QUESTION_COUNT,
    maxOfficialAttempts: 2,
    sections: [...sectionsForLevel(level)],
    questions: questionsForLevel(level).map((q) => ({
      ...q,
      id: `testout-${q.id}`,
      sourceLevel: level,
      topic: q.topic ?? q.section,
    })),
  };
}

/** No-account placement screener · ~20 questions · 2 per level from Final Test banks. */
export function buildPlacementScreener(): FinalTest {
  const levels: SourceLevelNumber[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const questions = levels.flatMap((level) =>
    questionsForLevel(level)
      .filter((q) => q.kind === "choice")
      .slice(0, 8)
      .map((q) => ({
        ...q,
        id: `place-${q.id}`,
        sourceLevel: level,
        topic: q.topic ?? q.section,
      })),
  );

  return {
    id: "placement-screener",
    title: { en: "Find your English level", bn: "আপনার English লেভেল খুঁজে বের করুন" },
    minutes: 20,
    passMark: 0,
    questionsPerAttempt: levels.length * PLACEMENT_PER_LEVEL,
    maxOfficialAttempts: 1,
    sections: levels.flatMap((level) => [...sectionsForLevel(level)]),
    questions,
  };
}
