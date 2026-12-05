import { recordHabitMistake } from "@/src/features/habit/lib/habitStore";
import { RELEASE_V2_UI_ENABLED } from "@/src/lib/platform-config";

/** Hook from playground / chat / final-test wrong answers (local only). */
export function recordPlayMistake(input: {
  level?: number;
  topic: string;
  promptEn: string;
  promptBn?: string;
  wrongAnswer: string;
  correctAnswer: string;
  whyEn?: string;
  whyBn?: string;
  itemKey?: string;
}): void {
  if (!RELEASE_V2_UI_ENABLED) return;
  if (!input.wrongAnswer && !input.correctAnswer) return;
  recordHabitMistake({
    level: input.level ?? 1,
    topic: input.topic,
    promptEn: input.promptEn,
    promptBn: input.promptBn,
    wrongAnswer: input.wrongAnswer,
    correctAnswer: input.correctAnswer,
    whyEn: input.whyEn,
    whyBn: input.whyBn,
    itemKey: input.itemKey,
  });
}
