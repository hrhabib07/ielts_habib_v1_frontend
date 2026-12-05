import {
  allSourceLevels,
  mergeSectionsForLevels,
  pickQuestionsFromLevels,
} from "@/src/features/final-test/lib/reuseFromLevels";
import type { FinalTest } from "@/src/features/final-test/types";

const LEVELS = allSourceLevels();

/**
 * Slim Level 10 · Tense Graduation Final Boss.
 * Reuses existing Level 1-9 Final Test questions (including basics for skippers).
 * No new question bank.
 */
export const LEVEL_10_FINAL_TEST: FinalTest = {
  id: "level-10-final-test",
  title: { en: "Tense Graduation · Final Boss", bn: "Tense Graduation · Final Boss" },
  minutes: 40,
  passMark: 0.7,
  /** Balanced draw across Levels 1-9 so skippers still meet early grammar. */
  questionsPerAttempt: 36,
  maxOfficialAttempts: 2,
  sections: mergeSectionsForLevels(LEVELS),
  questions: pickQuestionsFromLevels({
    levels: LEVELS,
    perLevel: 5,
    preferChoice: true,
  }),
};
