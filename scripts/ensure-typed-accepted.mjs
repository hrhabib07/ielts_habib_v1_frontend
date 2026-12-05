/**
 * Ensures every final-test `type` question includes answer in `accepted`
 * (plus common no-period / contraction-safe companions already listed).
 * Runtime already matches [answer, ...accepted]; this keeps exports clean.
 *
 * Usage: node scripts/ensure-typed-accepted.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "features", "final-test", "content");
const files = fs.readdirSync(root).filter((f) => f.endsWith("FinalTest.ts") || f === "mission1FinalTest.ts");

let patchedBlocks = 0;

for (const file of files) {
  const full = path.join(root, file);
  let src = fs.readFileSync(full, "utf8");
  const next = src.replace(
    /(kind:\s*"type",[\s\S]*?answer:\s*"([^"]+)",\s*)(accepted:\s*\[([\s\S]*?)\],|)/g,
    (match, before, answer, acceptedPart) => {
      if (!acceptedPart || acceptedPart.startsWith("accepted:")) {
        const listRaw = acceptedPart && acceptedPart.startsWith("accepted:")
          ? acceptedPart.replace(/^accepted:\s*/, "").replace(/,$/, "")
          : "[]";
        let items = [];
        try {
          items = Function(`"use strict"; return (${listRaw});`)();
        } catch {
          return match;
        }
        if (!Array.isArray(items)) return match;
        const set = new Set(items.map(String));
        if (!set.has(answer)) set.add(answer);
        const withoutPeriod = answer.replace(/[.!?]+$/, "");
        if (withoutPeriod !== answer) set.add(withoutPeriod);
        const arr = [...set].map((s) => JSON.stringify(s)).join(", ");
        patchedBlocks += 1;
        return `${before}accepted: [${arr}],`;
      }
      patchedBlocks += 1;
      const withoutPeriod = answer.replace(/[.!?]+$/, "");
      const extras = withoutPeriod !== answer ? `, ${JSON.stringify(withoutPeriod)}` : "";
      return `${before}accepted: [${JSON.stringify(answer)}${extras}],`;
    },
  );
  if (next !== src) {
    fs.writeFileSync(full, next);
    console.log("patched", file);
  }
}

console.log(JSON.stringify({ files: files.length, patchedBlocks }));
