import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const file = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "src",
  "features",
  "final-test",
  "content",
  "level10FinalTest.ts",
);

let src = fs.readFileSync(file, "utf8");
const before = src;
// Choice helpers wrongly gained accepted arrays from a broad regex.
src = src.replace(
  /answer:\s*("(?:\\.|[^"\\])*"),\s*accepted:\s*\[[^\]]*\],\s*why:/g,
  "answer: $1,\n    why:",
);
src = src.replace(/accepted:\s*\[[^\]]*\],why:/g, "why:");
fs.writeFileSync(file, src);
console.log(src === before ? "no change" : "fixed");
