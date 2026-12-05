import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dirs = [
  "src/features/chat-lesson/content",
  "src/features/playground/content",
  "src/features/final-test/content",
].map((rel) => path.join(root, rel));

const pairs = [
  [/\bRafi\b/g, "Abdullah"],
  [/রাফি/g, "আবদুল্লাহ"],
  [/\bMina\b/g, "Aisha"],
  [/মিনা/g, "আয়শা"],
  [/\bKarim\b/g, "Yusuf"],
  [/করিম/g, "ইউসুফ"],
  [/\bSadia\b/g, "Maryam"],
  [/সাদিয়া/g, "মারিয়াম"],
  [/\bRahim\b/g, "Ibrahim"],
  [/রহিম/g, "ইব্রাহিম"],
  [/\bNadia\b/g, "Fatima"],
  [/নাদিয়া/g, "ফাতিমা"],
];

let updated = 0;

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) {
      walk(full);
      continue;
    }
    if (!/\.(ts|tsx)$/.test(name)) continue;
    const before = fs.readFileSync(full, "utf8");
    let after = before;
    for (const [re, to] of pairs) after = after.replace(re, to);
    if (after !== before) {
      fs.writeFileSync(full, after);
      updated += 1;
      process.stdout.write(`${path.relative(root, full)}\n`);
    }
  }
}

for (const dir of dirs) walk(dir);
process.stdout.write(`updated_files=${updated}\n`);
