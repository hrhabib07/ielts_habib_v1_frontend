import { ALL_LEVEL_1_STEPS, LEVEL_1 } from "@/src/features/chat-lesson/content/level1";
import { ALL_LEVEL_2_STEPS, LEVEL_2 } from "@/src/features/chat-lesson/content/level2";
import { ALL_LEVEL_3_STEPS, LEVEL_3 } from "@/src/features/chat-lesson/content/level3";
import { ALL_LEVEL_4_STEPS, LEVEL_4 } from "@/src/features/chat-lesson/content/level4";
import { ALL_LEVEL_5_STEPS, LEVEL_5 } from "@/src/features/chat-lesson/content/level5";
import { ALL_LEVEL_6_STEPS, LEVEL_6 } from "@/src/features/chat-lesson/content/level6";
import { ALL_LEVEL_7_STEPS, LEVEL_7 } from "@/src/features/chat-lesson/content/level7";
import { ALL_LEVEL_8_STEPS, LEVEL_8 } from "@/src/features/chat-lesson/content/level8";
import { ALL_LEVEL_9_STEPS, LEVEL_9 } from "@/src/features/chat-lesson/content/level9";
import type { ChatLessonLevel, ChatLessonStep, LessonMessage, LessonQuestion } from "@/src/features/chat-lesson/types";
import { serializeItem, type ContentReviewItem } from "@/src/features/content-review/format";

type LevelPack = {
  level: string;
  meta: ChatLessonLevel;
  steps: readonly ChatLessonStep[];
};

const LEVEL_PACKS: LevelPack[] = [
  { level: "1", meta: LEVEL_1, steps: ALL_LEVEL_1_STEPS },
  { level: "2", meta: LEVEL_2, steps: ALL_LEVEL_2_STEPS },
  { level: "3", meta: LEVEL_3, steps: ALL_LEVEL_3_STEPS },
  { level: "4", meta: LEVEL_4, steps: ALL_LEVEL_4_STEPS },
  { level: "5", meta: LEVEL_5, steps: ALL_LEVEL_5_STEPS },
  { level: "6", meta: LEVEL_6, steps: ALL_LEVEL_6_STEPS },
  { level: "7", meta: LEVEL_7, steps: ALL_LEVEL_7_STEPS },
  { level: "8", meta: LEVEL_8, steps: ALL_LEVEL_8_STEPS },
  { level: "9", meta: LEVEL_9, steps: ALL_LEVEL_9_STEPS },
];

function messageBody(message: LessonMessage): { en: string; bn: string } {
  const partsEn: string[] = [message.en];
  const partsBn: string[] = [message.bn];
  if (message.items?.length) {
    for (const item of message.items) {
      partsEn.push(`- ${item.term}${item.termBn ? ` (${item.termBn})` : ""}: ${item.en}`);
      partsBn.push(`- ${item.term}${item.termBn ? ` (${item.termBn})` : ""}: ${item.bn}`);
    }
  }
  if (message.table) {
    const colsEn = message.table.columns.map((c) => c.en).join(" | ");
    const colsBn = message.table.columns.map((c) => c.bn).join(" | ");
    partsEn.push(`[table] ${colsEn}`);
    partsBn.push(`[table] ${colsBn}`);
    for (const row of message.table.rows) {
      const cells = row.map((cell) => (typeof cell === "string" ? cell : cell.en)).join(" | ");
      partsEn.push(`  ${cells}`);
      const cellsBn = row.map((cell) => (typeof cell === "string" ? cell : cell.bn)).join(" | ");
      partsBn.push(`  ${cellsBn}`);
    }
  }
  return { en: partsEn.join("\n"), bn: partsBn.join("\n") };
}

function questionOptions(question: LessonQuestion): string {
  // Export bare option text (no "A:" prefix) so answer_en matches an option exactly.
  return question.options.map((opt) => opt.text.en).join(" || ");
}

function questionAnswer(question: LessonQuestion): string {
  if (question.kind === "arrange") {
    const order = question.correctOptionId.split(/\s+/).filter(Boolean);
    const byId = new Map(question.options.map((opt) => [opt.id, opt.text.en]));
    return order.map((id) => byId.get(id) ?? id).join(" ");
  }
  if (question.kind === "type") {
    const model = question.options.find((opt) => opt.id === question.correctOptionId);
    return model?.text.en ?? question.correctOptionId;
  }
  const correct = question.options.find((opt) => opt.id === question.correctOptionId);
  return correct?.text.en ?? question.correctOptionId;
}

function questionAccepted(question: LessonQuestion): string {
  if (question.kind !== "type") return "";
  return question.options.map((opt) => opt.text.en).join(" || ");
}

export function buildLessonReviewItems(): ContentReviewItem[] {
  const items: ContentReviewItem[] = [];

  for (const pack of LEVEL_PACKS) {
    for (const step of pack.steps) {
      if (step.intro) {
        items.push({
          id: `${step.id}::intro`,
          level: pack.level,
          section: step.id,
          type: "lesson-intro",
          kind: "note",
          prompt_en: step.intro.title.en,
          prompt_bn: step.intro.title.bn,
          sentence: "",
          source_bn: "",
          options_en: "",
          answer_en: "",
          accepted_en: "",
          why_en: step.intro.text.en,
          why_bn: step.intro.text.bn,
        });
      }

      for (const chunk of step.chunks) {
        chunk.messages.forEach((message, index) => {
          const body = messageBody(message);
          items.push({
            id: `${step.id}::${chunk.id}::msg-${index + 1}`,
            level: pack.level,
            section: `${step.id}/${chunk.id}`,
            type: "lesson-note",
            kind: message.variant === "remember" ? "remember" : message.variant === "example" ? "example" : "note",
            prompt_en: chunk.title.en,
            prompt_bn: chunk.title.bn,
            sentence: body.en,
            source_bn: body.bn,
            options_en: "",
            answer_en: "",
            accepted_en: "",
            why_en: step.title.en,
            why_bn: step.title.bn,
          });
        });

        for (const question of chunk.questions) {
          items.push({
            id: `${step.id}::${chunk.id}::${question.id}`,
            level: pack.level,
            section: `${step.id}/${chunk.id}`,
            type: "lesson-question",
            kind: question.kind ?? "choice",
            prompt_en: question.prompt.en,
            prompt_bn: question.prompt.bn,
            sentence: question.sentence ?? "",
            source_bn: question.sourceBn ?? "",
            options_en: questionOptions(question),
            answer_en: questionAnswer(question),
            accepted_en: questionAccepted(question),
            why_en: question.explanation.en,
            why_bn: question.explanation.bn,
          });
        }
      }
    }
  }

  return items;
}

/** Human-readable outline so Habib / other AIs can review teaching flow, not only raw items. */
export function buildLessonReadableOutline(): string {
  const lines: string[] = [
    "LESSON OUTLINE (readable)",
    "=========================",
    "Use this section to check: respectful tone, practical BD examples, no haram themes,",
    "clear teaching order, and whether a learner who finishes the notes+games would really understand the tense/topic.",
    "",
  ];

  for (const pack of LEVEL_PACKS) {
    lines.push(`## Level ${pack.level} · ${pack.meta.title.en} / ${pack.meta.title.bn}`);
    lines.push(`Map nodes: ${pack.meta.nodes.map((n) => n.title.en).join(" · ")}`);
    lines.push("");
    for (const step of pack.steps) {
      lines.push(`### Step: ${step.title.en} (${step.id}) · ${step.status ?? "published"}`);
      if (step.intro) {
        lines.push(`Intro: ${step.intro.title.en}`);
        lines.push(`  EN: ${step.intro.text.en}`);
        lines.push(`  BN: ${step.intro.text.bn}`);
      }
      for (const chunk of step.chunks) {
        lines.push(`  Chunk: ${chunk.title.en}`);
        for (const message of chunk.messages) {
          const body = messageBody(message);
          const tag = message.variant ? `[${message.variant}] ` : "";
          lines.push(`    ${tag}EN: ${body.en.replace(/\n/g, " / ")}`);
          lines.push(`    ${tag}BN: ${body.bn.replace(/\n/g, " / ")}`);
        }
        for (const question of chunk.questions) {
          lines.push(
            `    Q(${question.kind ?? "choice"}): ${question.prompt.en} → ${questionAnswer(question)}`,
          );
        }
      }
      lines.push("");
    }
  }

  return lines.join("\n");
}

export function buildLessonReviewText(items: ContentReviewItem[]): string {
  return items.map(serializeItem).join("\n\n");
}

export function lessonPackStats(): Array<{ level: string; title: string; steps: number; notes: number; questions: number }> {
  return LEVEL_PACKS.map((pack) => {
    let notes = 0;
    let questions = 0;
    for (const step of pack.steps) {
      if (step.intro) notes += 1;
      for (const chunk of step.chunks) {
        notes += chunk.messages.length;
        questions += chunk.questions.length;
      }
    }
    return {
      level: pack.level,
      title: pack.meta.title.en,
      steps: pack.steps.length,
      notes,
      questions,
    };
  });
}
