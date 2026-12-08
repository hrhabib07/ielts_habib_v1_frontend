/**
 * Find final-test questions that reuse a lesson prompt + answer word-for-word.
 * Usage: node scripts/find-lesson-final-dupes.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
// Load via tsx register if available; otherwise print guidance.
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

async function main() {
  const { register } = await import("node:module");
  try {
    const { pathToFileURL } = await import("node:url");
    // dynamic import compiled content via tsx path
  } catch {
    /* ignore */
  }

  const { execFileSync } = await import("node:child_process");
  const out = execFileSync(
    process.execPath,
    [
      "--import",
      "tsx",
      "-e",
      `
import { buildLessonReviewItems } from ${JSON.stringify(path.join(root, "src/features/content-review/buildLessonPack.ts").replace(/\\\\/g, "/"))};
import { buildFinalTestReviewItems } from ${JSON.stringify(path.join(root, "src/features/content-review/buildFinalTestPack.ts").replace(/\\\\/g, "/"))};

function norm(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\\s+/g, " ")
    .replace(/[.!?]+$/g, "")
    .trim();
}

const lessons = buildLessonReviewItems().filter((i) => i.itemType === "question" || i.kind === "question" || i.prompt_en);
const finals = buildFinalTestReviewItems().filter((i) => i.itemType === "question" || i.kind === "question" || i.prompt_en);
console.log(JSON.stringify({ lessonSample: lessons[0], finalSample: finals[0], lessonN: lessons.length, finalN: finals.length }, null, 2));
`,
    ],
    { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
  );
  process.stdout.write(out);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
