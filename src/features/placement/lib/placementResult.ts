import { LEVEL_TITLES, type SourceLevelNumber } from "@/src/features/final-test/lib/reuseFromLevels";
import { isAnswerCorrect } from "@/src/features/final-test/lib/scoring";
import type { FinalTest, FinalTestQuestion, FinalTestResult } from "@/src/features/final-test/types";

export type LevelPlacementScore = {
  level: SourceLevelNumber;
  title: string;
  score: number;
  max: number;
  status: "strong" | "weak";
};

export type PlacementPathResult = {
  byLevel: LevelPlacementScore[];
  strongLevels: SourceLevelNumber[];
  weakLevels: SourceLevelNumber[];
  pathLevels: SourceLevelNumber[];
  /** Weak levels to study + Level 10 graduation. */
  pathCount: number;
  skippedCount: number;
  summaryEn: string;
  summaryBn: string;
};

function levelOf(question: FinalTestQuestion): SourceLevelNumber | null {
  const n = question.sourceLevel;
  if (n === 1 || n === 2 || n === 3 || n === 4 || n === 5 || n === 6 || n === 7 || n === 8 || n === 9) {
    return n;
  }
  return null;
}

/**
 * Placement uses 2 questions per level.
 * Strong = both correct (can skip). Weak = needs that level on the path.
 * Path count = weak levels + Level 10 graduation.
 */
export function scorePlacementResult(test: FinalTest, result: FinalTestResult): PlacementPathResult {
  const byId = new Map(test.questions.map((q) => [q.id, q]));
  const clean = new Map<SourceLevelNumber, { score: number; max: number }>();

  for (const id of result.order ?? Object.keys(result.answers)) {
    const question = byId.get(id);
    if (!question) continue;
    const level = levelOf(question);
    if (!level) continue;
    const row = clean.get(level) ?? { score: 0, max: 0 };
    row.max += 1;
    if (isAnswerCorrect(question, result.answers[id])) row.score += 1;
    clean.set(level, row);
  }

  const levels: SourceLevelNumber[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const byLevel: LevelPlacementScore[] = levels.map((level) => {
    const row = clean.get(level) ?? { score: 0, max: 0 };
    const status: "strong" | "weak" = row.max > 0 && row.score === row.max ? "strong" : "weak";
    return {
      level,
      title: LEVEL_TITLES[level].en,
      score: row.score,
      max: row.max,
      status,
    };
  });

  const strongLevels = byLevel.filter((row) => row.status === "strong").map((row) => row.level);
  const weakLevels = byLevel.filter((row) => row.status === "weak").map((row) => row.level);
  const pathCount = weakLevels.length + 1;

  const skippedCount = strongLevels.length;
  const startLevel = weakLevels[0] ?? 10;

  return {
    byLevel,
    strongLevels,
    weakLevels,
    pathLevels: weakLevels,
    pathCount,
    skippedCount,
    summaryEn:
      weakLevels.length === 0
        ? "Basics look strong. You can skip Levels 1-9."
        : `Start at Level ${startLevel}. Skip ${skippedCount} levels · practice ${weakLevels.length}, then Level 10.`,
    summaryBn:
      weakLevels.length === 0
        ? "বেসিক শক্ত দেখাচ্ছে। Level 1-9 স্কিপ করা যায়।"
        : `Level ${startLevel} থেকে শুরু। ${skippedCount} লেভেল স্কিপ · ${weakLevels.length}টিতে প্র্যাকটিস, তারপর Level 10।`,
  };
}

/** Strong enough on basics to unlock the optional Advanced diagnostic. */
export function qualifiesForAdvancedDiagnostic(path: PlacementPathResult): boolean {
  const levelsChecked = path.byLevel.length;
  if (levelsChecked === 0) return false;
  if (path.weakLevels.length === 0) return true;
  return path.strongLevels.length / levelsChecked >= 0.8;
}
