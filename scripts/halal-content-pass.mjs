/**
 * Conservative halal / taste swaps across lesson + final-test content.
 * Skips he/she contrast teaching by only doing phrase-level replacements.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const targets = [
  path.join(root, "src", "features", "chat-lesson", "content"),
  path.join(root, "src", "features", "final-test", "content"),
];

const pairs = [
  // Openers / chat
  [/Abdullah texts Aisha/g, "Abdullah texts Yusuf"],
  [/Aisha replies/g, "Yusuf replies"],
  [/Abdullah asks Aisha/g, "Abdullah asks Yusuf"],
  [/Aisha asks Abdullah/g, "Yusuf asks Abdullah"],
  [/Aisha calls Abdullah/g, "Yusuf calls Abdullah"],
  [/আয়শা উত্তর দেয়/g, "ইউসুফ উত্তর দেয়"],
  // Media
  [/\bwatches TV\b/g, "reads the newspaper"],
  [/\bwatch TV\b/g, "read the newspaper"],
  [/\bwatching TV\b/g, "reading the newspaper"],
  [/\bwatched TV\b/g, "read the newspaper"],
  [/___ TV\b/g, "___ the newspaper"],
  [/\bTV every\b/g, "the newspaper every"],
  [/\bTV in the\b/g, "the newspaper in the"],
  [/\bTV at night\b/g, "the newspaper at night"],
  [/\bnew film\b/g, "new book"],
  [/\bthat film\b/g, "that book"],
  [/\bthe film\b/g, "the book"],
  [/\bcinema\b/g, "library"],
  // Pets / food / dates
  [/\bcute dog\b/g, "cute cat"],
  [/\bafraid of dogs\b/g, "afraid of snakes"],
  [/\bTwo dogs play\b/g, "Two birds play"],
  [/\bown the dog\b/g, "own the bird"],
  [/___ dog is cute/g, "___ bird is cute"],
  [/birthday is ___/g, "exam is ___"],
  [/birthday is on/g, "exam is on"],
  [/\bcold drink\b/g, "glass of water"],
  [/We never eat fish on Friday\./g, "We never eat fish for breakfast."],
  // Bangla mirrors where obvious
  [/টিভি দেখে/g, "খবরের কাগজ পড়ে"],
  [/টিভি দেখ/g, "খবরের কাগজ পড়"],
  [/নতুন সিনেমা/g, "নতুন বই"],
  [/সিনেমা/g, "লাইব্রেরি"],
  [/জন্মদিন/g, "পরীক্ষা"],
  [/ঠান্ডা পানীয়/g, "এক গ্লাস পানি"],
];

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (/\.(ts|tsx)$/.test(entry.name)) files.push(full);
  }
  return files;
}

let filesTouched = 0;
let replacements = 0;
for (const target of targets) {
  for (const file of walk(target)) {
    let src = fs.readFileSync(file, "utf8");
    let next = src;
    for (const [from, to] of pairs) {
      const before = next;
      next = next.replace(from, to);
      if (next !== before) {
        const matches = before.match(from);
        replacements += matches ? matches.length : 1;
      }
    }
    if (next !== src) {
      fs.writeFileSync(file, next);
      filesTouched += 1;
    }
  }
}

console.log(JSON.stringify({ filesTouched, replacements }));
