import { MISSION_1_FINAL_TEST } from "@/src/features/final-test/content/mission1FinalTest";
import { LEVEL_2_FINAL_TEST } from "@/src/features/final-test/content/level2FinalTest";
import { LEVEL_3_FINAL_TEST } from "@/src/features/final-test/content/level3FinalTest";
import { LEVEL_4_FINAL_TEST } from "@/src/features/final-test/content/level4FinalTest";
import { LEVEL_5_FINAL_TEST } from "@/src/features/final-test/content/level5FinalTest";
import { LEVEL_6_FINAL_TEST } from "@/src/features/final-test/content/level6FinalTest";
import { LEVEL_7_FINAL_TEST } from "@/src/features/final-test/content/level7FinalTest";
import { LEVEL_8_FINAL_TEST } from "@/src/features/final-test/content/level8FinalTest";
import { LEVEL_9_FINAL_TEST } from "@/src/features/final-test/content/level9FinalTest";
import type { FinalTest, FinalTestQuestion, FinalTestSection } from "@/src/features/final-test/types";

export type SourceLevelNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

const SOURCE_FINALS: Record<SourceLevelNumber, FinalTest> = {
  1: MISSION_1_FINAL_TEST,
  2: LEVEL_2_FINAL_TEST,
  3: LEVEL_3_FINAL_TEST,
  4: LEVEL_4_FINAL_TEST,
  5: LEVEL_5_FINAL_TEST,
  6: LEVEL_6_FINAL_TEST,
  7: LEVEL_7_FINAL_TEST,
  8: LEVEL_8_FINAL_TEST,
  9: LEVEL_9_FINAL_TEST,
};

export const LEVEL_TITLES: Record<SourceLevelNumber, { en: string; bn: string }> = {
  1: { en: "Sentence Machine", bn: "Sentence Machine" },
  2: { en: "Meet the Words", bn: "শব্দের সাথে পরিচয়" },
  3: { en: "Articles & Determiners", bn: "Articles & Determiners" },
  4: { en: "Prepositions", bn: "Prepositions" },
  5: { en: "Simple Tense Engine", bn: "Simple Tense Engine" },
  6: { en: "Continuous Engine", bn: "Continuous Engine" },
  7: { en: "Perfect Engine", bn: "Perfect Engine" },
  8: { en: "Perfect Continuous Engine", bn: "Perfect Continuous Engine" },
  9: { en: "Mixed Tense Boss", bn: "Mixed Tense Boss" },
};

function tagQuestion(level: SourceLevelNumber, question: FinalTestQuestion): FinalTestQuestion {
  return {
    ...question,
    id: `l${level}-${question.id}`,
    sourceLevel: level,
    topic: question.topic ?? question.section,
  };
}

/** All final-test questions for one level, tagged for reuse. */
export function questionsForLevel(level: SourceLevelNumber): FinalTestQuestion[] {
  return SOURCE_FINALS[level].questions.map((q) => tagQuestion(level, q));
}

/** Sections from a level, with practice ids kept for rematch links. */
export function sectionsForLevel(level: SourceLevelNumber): readonly FinalTestSection[] {
  return SOURCE_FINALS[level].sections;
}

/**
 * Build a balanced pool: take up to `perLevel` questions from each listed level.
 * Prefers choice questions first (faster for screeners), then fills with the rest.
 */
export function pickQuestionsFromLevels(params: {
  levels: readonly SourceLevelNumber[];
  perLevel: number;
  preferChoice?: boolean;
}): FinalTestQuestion[] {
  const preferChoice = params.preferChoice ?? true;
  const out: FinalTestQuestion[] = [];

  for (const level of params.levels) {
    const tagged = questionsForLevel(level);
    const ranked = preferChoice
      ? [...tagged].sort((a, b) => Number(b.kind === "choice") - Number(a.kind === "choice"))
      : tagged;
    out.push(...ranked.slice(0, params.perLevel));
  }

  return out;
}

export function mergeSectionsForLevels(levels: readonly SourceLevelNumber[]): FinalTestSection[] {
  const seen = new Set<string>();
  const sections: FinalTestSection[] = [];
  for (const level of levels) {
    for (const section of sectionsForLevel(level)) {
      if (seen.has(section.key)) continue;
      seen.add(section.key);
      sections.push(section);
    }
  }
  return sections;
}

export function allSourceLevels(): SourceLevelNumber[] {
  return [1, 2, 3, 4, 5, 6, 7, 8, 9];
}
