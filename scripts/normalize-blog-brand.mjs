import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(__dirname, "..", "content", "blog");

const brand = [
  "**GAMLISH - The Game of English** · গেইম খেলুন, ইংরেজি শিখুন!",
  "Levels 1-10 free · Levels 11-21 Advanced (paid).",
  "Short notes, then games, then the next level.",
  "Not a full IELTS course. No band score is guaranteed.",
  "Built by MD Habibur Rahman (Founder & ESL Instructor, Gamlish).",
  "[Play a little](/play) · [Find your level](/placement) · [About](/about) · [Pricing](/pricing) · [FAQ](/blog/gamlish-faq-free-paid-after-level-10)",
].join("\n");

/** Old trailing brand (plain lines before the shared footer existed). */
const oldBrandRe =
  /\r?\nGAMLISH - The Game of English\r?\nFree IELTS grammar path for beginners\.\r?\nLevels 1-10 free \(through Tense\)\.\r?\nLevels 11-21 paid \(Band 7 sentence structure\)\.\r?\nLearn a little [→\-] play [→\-] next idea\.\s*/g;

/** New brand already appended by a previous run. */
const newBrandRe =
  /\r?\n\*\*GAMLISH - The Game of English\*\* · গেইম খেলুন, ইংরেজি শিখুন!\r?\nLevels 1-10 free · Levels 11-21 Advanced \(paid\)\.\r?\nShort notes, then games, then the next level\.\r?\nNot a full IELTS course\. No band score is guaranteed\.\r?\nBuilt by MD Habibur Rahman \(Founder & ESL Instructor, Gamlish\)\.\r?\n\[Play a little\]\(\/play\) · \[Find your level\]\(\/placement\) · \[About\]\(\/about\) · \[Pricing\]\(\/pricing\) · \[FAQ\]\(\/blog\/gamlish-faq-free-paid-after-level-10\)\s*/g;

const replacements = [
  [
    "/blog/play-for-beginners-where-to-start",
    "/blog/ielts-grammar-for-beginners-where-to-start",
  ],
  [
    "Start free practice on /play.",
    "Play a little: Levels 1-10 free on /play.",
  ],
  [
    "Try Levels 1-10 free on Gamlish at [gamlish.com/play](/play).",
    "Play a little: [Levels 1-10 free](/play).",
  ],
  [
    "Start Level 1 free on Gamlish at [gamlish.com/play](/play).",
    "Play a little: start [Level 1 free](/play).",
  ],
  [
    "Try Levels 1-10 free: start Level 1 on Gamlish at [gamlish.com/play](/play).",
    "Play a little: start [Level 1 free](/play).",
  ],
  ["Start free at [/play](/play).", "Play a little at [/play](/play)."],
  ["Begin at [/play](/play).", "Play a little at [/play](/play)."],
  ["Start at [/play](/play).", "Play a little at [/play](/play)."],
  ["Try it at [/play](/play).", "Play a little at [/play](/play)."],
  [
    "You can start playing at [/play](/play).",
    "Play a little at [/play](/play).",
  ],
  [
    "Warm up on the free levels at [/play](/play).",
    "Play a little on the free levels at [/play](/play).",
  ],
  [
    "Warm up with free levels at [/play](/play).",
    "Play a little on the free levels at [/play](/play).",
  ],
  [
    "Try the free path at [/play](/play).",
    "Play a little on the free path at [/play](/play).",
  ],
  [
    "You can try the free levels any time at [/play](/play).",
    "Play a little on the free levels at [/play](/play).",
  ],
  [
    "You can reach Level 10 for free at [/play](/play).",
    "Reach Level 10 free: [play a little](/play).",
  ],
  ["You can test yourself at [/play](/play).", "Play a little at [/play](/play)."],
  ["Start or continue at [/play](/play).", "Play a little at [/play](/play)."],
  [
    "Continue structured practice at [/play](/play)",
    "Continue structured practice: [play a little](/play)",
  ],
  [
    "when you want guided repetition, open [/play](/play)",
    "when you want guided repetition, [play a little](/play)",
  ],
  [
    "When you want structured, repeated practice, open [/play](/play)",
    "When you want structured practice, [play a little](/play)",
  ],
  [
    "When you want structured practice, go to [/play](/play)",
    "When you want structured practice, [play a little](/play)",
  ],
  [
    "then go for Level 10 at [/play](/play).",
    "then go for Level 10: [play a little](/play).",
  ],
  ["Try Level 1 at [/play](/play).", "Play a little: [Level 1](/play)."],
];

let count = 0;
for (const name of fs.readdirSync(dir)) {
  if (!name.endsWith(".md") || name === "SCHEDULE.md") continue;
  if (name === "gamlish-faq-free-paid-after-level-10.md") continue;

  const file = path.join(dir, name);
  let text = fs.readFileSync(file, "utf8");
  const original = text;

  for (const [from, to] of replacements) {
    text = text.split(from).join(to);
  }

  text = text.replace(oldBrandRe, "\n");
  text = text.replace(newBrandRe, "\n");
  text = `${text.trimEnd()}\n\n${brand}\n`;

  // Bump updatedAt to brand refresh day when present
  text = text.replace(
    /^updatedAt:\s*\d{4}-\d{2}-\d{2}/m,
    "updatedAt: 2026-12-08",
  );

  if (text !== original) {
    fs.writeFileSync(file, text);
    count += 1;
    console.log("updated", name);
  }
}

console.log("count", count);
