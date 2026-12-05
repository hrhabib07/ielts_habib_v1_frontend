import { MISSION_1_FINAL_TEST } from "@/src/features/final-test/content/mission1FinalTest";
import { LEVEL_2_FINAL_TEST } from "@/src/features/final-test/content/level2FinalTest";
import { LEVEL_3_FINAL_TEST } from "@/src/features/final-test/content/level3FinalTest";
import { LEVEL_4_FINAL_TEST } from "@/src/features/final-test/content/level4FinalTest";
import { LEVEL_5_FINAL_TEST } from "@/src/features/final-test/content/level5FinalTest";
import { LEVEL_6_FINAL_TEST } from "@/src/features/final-test/content/level6FinalTest";
import { LEVEL_7_FINAL_TEST } from "@/src/features/final-test/content/level7FinalTest";
import { LEVEL_8_FINAL_TEST } from "@/src/features/final-test/content/level8FinalTest";
import { LEVEL_9_FINAL_TEST } from "@/src/features/final-test/content/level9FinalTest";
import { LEVEL_10_FINAL_TEST } from "@/src/features/final-test/content/level10FinalTest";
import { choiceEn } from "@/src/features/final-test/lib/scoring";
import type { FinalTest, FinalTestQuestion } from "@/src/features/final-test/types";
import { bankSizeReport } from "@/src/features/placement/lib/testBanks";
import {
  REVIEW_BRIEF,
  serializeItem,
  type ContentReviewItem,
} from "@/src/features/content-review/format";
import {
  buildLessonReadableOutline,
  buildLessonReviewItems,
  lessonPackStats,
} from "@/src/features/content-review/buildLessonPack";
import {
  buildPlaygroundReviewItems,
  playgroundPackStats,
} from "@/src/features/content-review/buildPlaygroundPack";

function bilingual(value: { en: string; bn: string } | string | undefined): { en: string; bn: string } {
  if (!value) return { en: "", bn: "" };
  if (typeof value === "string") return { en: value, bn: "" };
  return value;
}

function questionToItem(level: string, testId: string, question: FinalTestQuestion): ContentReviewItem {
  const prompt = bilingual(question.prompt);
  const why = bilingual(question.why);
  const options =
    question.kind === "choice" || question.kind === "arrange"
      ? question.options.map((opt) => (typeof opt === "string" ? opt : choiceEn(opt))).join(" || ")
      : "";
  const accepted =
    question.kind === "type" && question.accepted ? question.accepted.join(" || ") : "";

  return {
    id: `${testId}::${question.id}`,
    level,
    section: question.section,
    type: "final-test-question",
    kind: question.kind,
    prompt_en: prompt.en,
    prompt_bn: prompt.bn,
    sentence: question.sentence ?? "",
    source_bn: question.sourceBn ?? "",
    options_en: options,
    answer_en: question.answer,
    accepted_en: accepted,
    why_en: why.en,
    why_bn: why.bn,
  };
}

function packTest(level: string, test: FinalTest): ContentReviewItem[] {
  return test.questions.map((question) => questionToItem(level, test.id, question));
}

export function buildFinalTestReviewItems(): ContentReviewItem[] {
  return [
    ...packTest("1", MISSION_1_FINAL_TEST),
    ...packTest("2", LEVEL_2_FINAL_TEST),
    ...packTest("3", LEVEL_3_FINAL_TEST),
    ...packTest("4", LEVEL_4_FINAL_TEST),
    ...packTest("5", LEVEL_5_FINAL_TEST),
    ...packTest("6", LEVEL_6_FINAL_TEST),
    ...packTest("7", LEVEL_7_FINAL_TEST),
    ...packTest("8", LEVEL_8_FINAL_TEST),
    ...packTest("9", LEVEL_9_FINAL_TEST),
    ...packTest("10", LEVEL_10_FINAL_TEST),
  ];
}

/** Full student-content pack: lesson notes + playgrounds + Final Test banks. */
export function buildFullContentReviewItems(): ContentReviewItem[] {
  return [
    ...buildLessonReviewItems(),
    ...buildPlaygroundReviewItems(),
    ...buildFinalTestReviewItems(),
  ];
}

export function buildFinalTestReviewText(): string {
  return buildFullContentReviewText();
}

export function buildFullContentReviewText(): string {
  const lessonItems = buildLessonReviewItems();
  const playgroundItems = buildPlaygroundReviewItems();
  const finalItems = buildFinalTestReviewItems();
  const items = [...lessonItems, ...playgroundItems, ...finalItems];
  const banks = bankSizeReport()
    .map(
      (row) =>
        `- L${row.level} ${row.title}: bank ${row.bank}, sections ${row.sections}` +
        (row.note ? ` · ${row.note}` : ""),
    )
    .join("\n");
  const lessonStats = lessonPackStats()
    .map(
      (row) =>
        `- L${row.level} ${row.title}: steps ${row.steps}, note bubbles ${row.notes}, in-lesson Q ${row.questions}`,
    )
    .join("\n");
  const playgroundStats = playgroundPackStats()
    .map((row) => `- ${row.id}: ${row.title} · rounds ${row.rounds} · items ${row.items}`)
    .join("\n");

  const header = [
    REVIEW_BRIEF,
    "",
    "WHAT THIS FILE CONTAINS",
    "- Lesson intros, every note bubble, remember cards, examples (Levels 1-9)",
    "- Every in-lesson practice question with answer + explanation",
    "- Every playground bank item (practice games after steps)",
    "- Full Final Test banks for Levels 1-10 (game draws 10 per attempt)",
    "- Readable lesson outline first (for AI/human teaching review), then machine ITEM blocks",
    "",
    "REVIEW GOALS FOR OTHER AI TOOLS",
    "1. Respectful, friendly BD tone. No rough or shaming language.",
    "2. Practical tense/grammar: after finishing a level, a student should truly understand it.",
    "3. No haram themes (alcohol, dating, clubs, entertainment singing/dancing as lifestyle).",
    "4. Prefer Abdullah / Aisha / Yusuf / Maryam style Islamic-friendly BD names.",
    "5. Keep IDs stable. Improve wording/explanations without breaking structure.",
    "6. No em dash or en dash. Use · : . or - .",
    "",
    "LESSON STATS",
    lessonStats,
    "",
    "PLAYGROUND STATS",
    playgroundStats,
    "",
    "FINAL TEST BANK SIZE (for 10-question draws)",
    banks,
    "",
    `TOTAL ITEMS: ${items.length} (notes/questions ${lessonItems.length} · playground ${playgroundItems.length} · final-test ${finalItems.length})`,
    `GENERATED_AT: ${new Date().toISOString()}`,
    "",
    buildLessonReadableOutline(),
    "",
    "MACHINE ITEM BLOCKS (import-stable)",
    "=================================",
    "",
  ].join("\n");

  return `${header}\n${items.map(serializeItem).join("\n\n")}\n`;
}
