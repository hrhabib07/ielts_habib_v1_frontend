/**
 * Replace final-test questions that were word-for-word lesson copies.
 * Keeps the same id/section; changes prompt/options/answer/why.
 */
import fs from "node:fs";
import path from "node:path";

type Patch = {
  file: string;
  id: string;
  /** Full question object body without trailing comma (we match by id block). */
  replacement: string;
};

const patches: Patch[] = [
  {
    file: "level2FinalTest.ts",
    id: "b2",
    replacement: `id: "b2",
    section: "be",
    kind: "choice",
    prompt: FILL_BLANK("We ___ ready for class."),
    options: ["am", "is", "are", "be"],
    answer: "are",
    why: { en: "We takes are.", bn: "We-এর সঙ্গে are।" },`,
  },
  {
    file: "level2FinalTest.ts",
    id: "a1",
    replacement: `id: "a1",
    section: "agreement",
    kind: "choice",
    prompt: { en: "What is the Plural of “tooth”?", bn: "“tooth”-এর Plural কী?" },
    options: ["tooths", "teeth", "toothes", "tooth"],
    answer: "teeth",
    why: { en: "tooth → teeth.", bn: "tooth → teeth।" },`,
  },
  {
    file: "level2FinalTest.ts",
    id: "a2",
    replacement: `id: "a2",
    section: "agreement",
    kind: "choice",
    prompt: FILL_BLANK("The girls in my street ___ kind."),
    options: ["am", "is", "are", "be"],
    answer: "are",
    why: { en: "Girls is more than one: are.", bn: "Girls একাধিক: are।" },`,
  },
  {
    file: "level2FinalTest.ts",
    id: "a4",
    replacement: `id: "a4",
    section: "agreement",
    kind: "choice",
    prompt: WHICH_CORRECT,
    options: ["She work in a bank.", "She works in a bank.", "She working in a bank.", "She are work in a bank."],
    answer: "She works in a bank.",
    why: { en: "She takes -s: works.", bn: "She-এর সঙ্গে -s: works।" },`,
  },
  {
    file: "level2FinalTest.ts",
    id: "a5",
    replacement: `id: "a5",
    section: "agreement",
    kind: "choice",
    prompt: WHICH_CORRECT,
    options: ["They works in Chattogram.", "They work in Chattogram.", "They working in Chattogram.", "They is work in Chattogram."],
    answer: "They work in Chattogram.",
    why: { en: "They takes the plain Verb: work.", bn: "They সাধারণ Verb নেয়: work।" },`,
  },
  {
    file: "level2FinalTest.ts",
    id: "bu3",
    replacement: `id: "bu3",
    section: "build",
    kind: "type",
    prompt: TYPE_IT,
    sourceBn: "আমরা খুশি।",
    answer: "We are happy.",
    accepted: ["We are happy", "We're happy.", "We're happy"],
    why: { en: "We + are + happy.", bn: "We + are + happy।" },`,
  },
  {
    file: "level3FinalTest.ts",
    id: "ps6",
    replacement: `id: "ps6",
    section: "possessives",
    kind: "choice",
    prompt: WHICH_CORRECT,
    options: [
      "Cox's Bazar is famous for it's beach.",
      "Cox's Bazar is famous for its beach.",
      "Cox's Bazar is famous for its' beach.",
      "Cox's Bazar is famous for it beach.",
    ],
    answer: "Cox's Bazar is famous for its beach.",
    why: { en: "its = belonging to it (no apostrophe).", bn: "its = তার (অ্যাপস্ট্রফি নেই)।" },`,
  },
  {
    file: "level5FinalTest.ts",
    id: "pr2",
    replacement: `id: "pr2",
    section: "present",
    kind: "choice",
    prompt: { en: "Which sentence is a habit?", bn: "কোন বাক্যটি অভ্যাস?" },
    options: ["Abdullah ate rice yesterday.", "We drink tea every morning.", "Aisha went to school last week."],
    answer: "We drink tea every morning.",
    why: { en: "Every morning shows a habit: Present Simple.", bn: "Every morning অভ্যাস দেখায়: Present Simple।" },`,
  },
  {
    file: "level6FinalTest.ts",
    id: "pc5",
    replacement: `id: "pc5",
    section: "present-cont",
    kind: "choice",
    prompt: WHICH_CORRECT,
    options: ["He go to school now.", "He is going to school now.", "He goes to school now only always.", "He going to school now."],
    answer: "He is going to school now.",
    why: { en: "Now needs Continuous: is going.", bn: "Now-এ Continuous: is going।" },`,
  },
  {
    file: "level6FinalTest.ts",
    id: "fu3",
    replacement: `id: "fu3",
    section: "future-cont",
    kind: "choice",
    prompt: { en: "Which sentence is Future Continuous?", bn: "কোন বাক্যটি Future Continuous?" },
    options: ["We wait at six.", "We will wait at six.", "We will be waiting at six.", "We waited at six."],
    answer: "We will be waiting at six.",
    why: { en: "will be + V-ing = Future Continuous.", bn: "will be + V-ing = Future Continuous।" },`,
  },
  {
    file: "level7FinalTest.ts",
    id: "pp5",
    replacement: `id: "pp5",
    section: "present-perf",
    kind: "choice",
    prompt: WHICH_CORRECT,
    options: ["He have gone to Rajshahi.", "He has gone to Rajshahi.", "He has go to Rajshahi.", "He gone to Rajshahi."],
    answer: "He has gone to Rajshahi.",
    why: { en: "He takes has + V3: has gone.", bn: "He-এর সঙ্গে has + V3: has gone।" },`,
  },
  {
    file: "level7FinalTest.ts",
    id: "pa3",
    replacement: `id: "pa3",
    section: "past-perf",
    kind: "choice",
    prompt: { en: "Which action happened first?", bn: "কোন কাজটি আগে হয়েছিল?" },
    sentence: "When Yusuf arrived, the class had already started.",
    options: ["Yusuf arrived", "The class started", "Both together", "Neither"],
    answer: "The class started",
    why: { en: "had started = earlier past.", bn: "had started = আগের অতীত।" },`,
  },
  {
    file: "level7FinalTest.ts",
    id: "pa4",
    replacement: `id: "pa4",
    section: "past-perf",
    kind: "choice",
    prompt: WHICH_CORRECT,
    options: [
      "They had go home before dark.",
      "They had gone home before dark.",
      "They have gone home before dark yesterday.",
      "They gone home before dark.",
    ],
    answer: "They had gone home before dark.",
    why: { en: "Earlier past: had + V3.", bn: "আগের অতীত: had + V3।" },`,
  },
  {
    file: "level7FinalTest.ts",
    id: "fp3",
    replacement: `id: "fp3",
    section: "future-perf",
    kind: "choice",
    prompt: { en: "Which sentence is Future Perfect?", bn: "কোন বাক্যটি Future Perfect?" },
    options: [
      "We will arrive by six.",
      "We will have arrived by six.",
      "We are arriving by six.",
      "We arrived by six.",
    ],
    answer: "We will have arrived by six.",
    why: { en: "will have + V3 = Future Perfect.", bn: "will have + V3 = Future Perfect।" },`,
  },
  {
    file: "level7FinalTest.ts",
    id: "vs3",
    replacement: `id: "vs3",
    section: "vs-past",
    kind: "choice",
    prompt: WHICH_CORRECT,
    options: [
      "We have seen that book last week.",
      "We saw that book last week.",
      "We seen that book last week.",
      "We see that book last week.",
    ],
    answer: "We saw that book last week.",
    why: { en: "Last week closes the time: Past Simple.", bn: "Last week সময় বন্ধ করে: Past Simple।" },`,
  },
  {
    file: "level7FinalTest.ts",
    id: "vs4",
    replacement: `id: "vs4",
    section: "vs-past",
    kind: "choice",
    prompt: { en: "Which time word needs Past Simple?", bn: "কোন সময় শব্দে Past Simple লাগে?" },
    options: ["since 2020", "already", "last Friday", "ever"],
    answer: "last Friday",
    why: { en: "Last Friday is finished time.", bn: "Last Friday শেষ সময়।" },`,
  },
  {
    file: "level7FinalTest.ts",
    id: "bt1",
    replacement: `id: "bt1",
    section: "bangla-traps",
    kind: "choice",
    prompt: ASK_WHAT_WRONG,
    sentence: "I have finished the homework yesterday.",
    options: [
      "“have finished” should be “finished”",
      "“yesterday” should be “now”",
      "“the homework” should be “a homework”",
      "Nothing is wrong",
    ],
    answer: "“have finished” should be “finished”",
    why: { en: "Yesterday needs Past Simple: I finished…", bn: "Yesterday-এ Past Simple: I finished…" },`,
  },
  {
    file: "level8FinalTest.ts",
    id: "ppc5",
    replacement: `id: "ppc5",
    section: "present-pc",
    kind: "choice",
    prompt: WHICH_CORRECT,
    options: [
      "She has working.",
      "She has been working.",
      "She have been working.",
      "She is been working.",
    ],
    answer: "She has been working.",
    why: { en: "has been + V-ing.", bn: "has been + V-ing।" },`,
  },
  {
    file: "level8FinalTest.ts",
    id: "sf3",
    replacement: `id: "sf3",
    section: "since-for",
    kind: "choice",
    prompt: WHICH_CORRECT,
    options: [
      "He has been working since three years.",
      "He has been working for three years.",
      "He has been working from three years.",
      "He has been working during three years.",
    ],
    answer: "He has been working for three years.",
    why: { en: "A length takes for.", bn: "দৈর্ঘ্যে for।" },`,
  },
  {
    file: "level8FinalTest.ts",
    id: "sf6",
    replacement: `id: "sf6",
    section: "since-for",
    kind: "choice",
    prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
    options: [
      "I have studied since Monday.",
      "I have studied for Monday.",
      "I have studied for two days.",
      "I have studied since morning.",
    ],
    answer: "I have studied for Monday.",
    why: { en: "Monday is a point: use since, not for.", bn: "Monday একটি বিন্দু: since, for নয়।" },`,
  },
  {
    file: "level8FinalTest.ts",
    id: "pcp4",
    replacement: `id: "pcp4",
    section: "past-pc",
    kind: "choice",
    prompt: { en: "Which action started first?", bn: "কোন কাজ আগে শুরু হয়েছিল?" },
    sentence: "When the teacher came, the students had been waiting for ten minutes.",
    options: ["The teacher came", "The students started waiting", "Both together", "Neither"],
    answer: "The students started waiting",
    why: { en: "had been waiting started earlier.", bn: "had been waiting আগে শুরু।" },`,
  },
  {
    file: "level9FinalTest.ts",
    id: "bt2",
    replacement: `id: "bt2",
    section: "bangla-traps",
    kind: "choice",
    prompt: ASK_WHAT_WRONG,
    sentence: "If it will rain tomorrow, we will stay home.",
    options: [
      "“will rain” should be “rains”",
      "“stay” should be “stayed”",
      "“If” should be “When only”",
      "Nothing is wrong",
    ],
    answer: "“will rain” should be “rains”",
    why: { en: "After if, use present: If it rains.", bn: "if-এর পরে present: If it rains।" },`,
  },
];

const dir = path.join(process.cwd(), "src", "features", "final-test", "content");

function replaceIdBlock(src: string, id: string, body: string): string {
  const re = new RegExp(
    String.raw`\{\s*id:\s*"${id}",[\s\S]*?\n\s*\},`,
    "m",
  );
  if (!re.test(src)) {
    throw new Error(`Block not found for id=${id}`);
  }
  return src.replace(re, `{\n    ${body}\n  },`);
}

let ok = 0;
for (const patch of patches) {
  const full = path.join(dir, patch.file);
  let src = fs.readFileSync(full, "utf8");
  src = replaceIdBlock(src, patch.id, patch.replacement.trim());
  fs.writeFileSync(full, src);
  ok += 1;
  console.log("patched", patch.file, patch.id);
}
console.log(JSON.stringify({ patched: ok }));
