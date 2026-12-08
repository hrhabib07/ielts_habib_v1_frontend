import fs from "node:fs";
import path from "node:path";
import { buildLessonReviewItems } from "../src/features/content-review/buildLessonPack";
import { buildFinalTestReviewItems } from "../src/features/content-review/buildFinalTestPack";

function norm(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, " ")
    .replace(/[.!?]+$/g, "")
    .trim();
}

function keyOf(prompt: string, answer: string, sentence = ""): string {
  return `${norm(prompt)}||${norm(sentence)}||${norm(answer)}`;
}

const lessons = buildLessonReviewItems().filter((i) => i.type === "lesson-question");
const finals = buildFinalTestReviewItems().filter(
  (i) => i.type === "final-test-question" && i.level !== "10",
);

const lessonMap = new Map<string, string[]>();
for (const item of lessons) {
  const key = keyOf(item.prompt_en, item.answer_en, item.sentence);
  const list = lessonMap.get(key) ?? [];
  list.push(item.id);
  lessonMap.set(key, list);
}

const dupes: Array<{ finalId: string; lessonIds: string[]; prompt: string; answer: string }> = [];
for (const item of finals) {
  const key = keyOf(item.prompt_en, item.answer_en, item.sentence);
  const lessonIds = lessonMap.get(key);
  if (lessonIds?.length) {
    dupes.push({
      finalId: item.id,
      lessonIds,
      prompt: item.prompt_en,
      answer: item.answer_en,
    });
  }
}

const outDir = path.join(process.cwd(), "tmp");
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "lesson-final-dupes.json");
fs.writeFileSync(outFile, JSON.stringify({ count: dupes.length, dupes }, null, 2));
console.log(JSON.stringify({ count: dupes.length, outFile, sample: dupes.slice(0, 8) }, null, 2));
