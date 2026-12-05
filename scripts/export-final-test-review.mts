/**
 * Writes docs/GAMLISH_CONTENT_REVIEW_L1_L10.txt (repo root docs/).
 * Run from frontend: npx --yes tsx --tsconfig tsconfig.json scripts/export-final-test-review.mts
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildFinalTestReviewText } from "../src/features/content-review/buildFinalTestPack.ts";

const here = dirname(fileURLToPath(import.meta.url));
const outPath = join(here, "..", "..", "docs", "GAMLISH_CONTENT_REVIEW_L1_L10.txt");
mkdirSync(dirname(outPath), { recursive: true });
const text = buildFinalTestReviewText();
writeFileSync(outPath, text, "utf8");
process.stdout.write(`Wrote ${outPath} (${text.length} chars)\n`);
