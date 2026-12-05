import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";
import { fix, helperTalk } from "./continuousHelpers.ts";
import { pastPerfSlips } from "./perfectHelpers.ts";
import { swapItem } from "./tenseHelpers.ts";

type PickKind = "had" | "form" | "order";

const PICK_TRAP: Readonly<Record<PickKind, Bilingual>> = {
  had: {
    en: "The earlier past action takes had + V3 for every Subject: had left, had eaten, had begun.",
    bn: "আগের অতীত কাজে সব Subject-এর জন্য had + V3: had left, had eaten, had begun।",
  },
  form: {
    en: "After had the Verb is the past participle (V3): eaten, gone, written, not ate, went or wrote.",
    bn: "had-এর পরে Verb হয় past participle (V3): eaten, gone, written, ate, went বা wrote নয়।",
  },
  order: {
    en: "With before, after and by the time, the earlier action takes had + V3. The later action stays Past Simple.",
    bn: "before, after আর by the time-এর সঙ্গে আগের কাজে had + V3। পরের কাজ Past Simple থাকে।",
  },
};

type PickRow = {
  id: string;
  before: string;
  answer: string;
  wrong: readonly [string, string];
  after: string;
  kind: PickKind;
  bn: string;
};

function pick({ id, before, answer, wrong, after, kind, bn }: PickRow): NameSwapItem {
  const why: Bilingual =
    kind === "form"
      ? { en: `After had the Verb takes V3: ${answer}.`, bn: `had-এর পরে Verb-এ V3: ${answer}।` }
      : { en: `${answer} marks the action that happened first.`, bn: `${answer} যে কাজটি আগে ঘটেছে তা চিহ্নিত করে।` };
  return swapItem(id, before, answer, wrong, after, bn, why, PICK_TRAP[kind]);
}

const PICK_ROWS: readonly PickRow[] = [
  { id: "train-left", before: "The train", answer: "had left", wrong: ["has left", "leaves"], after: "before we reached the station.", kind: "had", bn: "আমরা স্টেশনে পৌঁছানোর আগেই ট্রেন ছেড়ে গিয়েছিল।" },
  { id: "Aisha-cooked", before: "Aisha", answer: "had cooked", wrong: ["has cooked", "cooks"], after: "rice before the guests came.", kind: "had", bn: "অতিথিরা আসার আগেই আয়শা ভাত রান্না করেছিল।" },
  { id: "i-finished", before: "I", answer: "had finished", wrong: ["have finished", "finish"], after: "my homework before Abdullah called.", kind: "had", bn: "আবদুল্লাহ ফোন করার আগেই আমি হোমওয়ার্ক শেষ করেছিলাম।" },
  { id: "they-eaten", before: "They", answer: "had eaten", wrong: ["have eaten", "eat"], after: "before we arrived at the restaurant.", kind: "had", bn: "আমরা রেস্তোরাঁয় পৌঁছানোর আগেই তারা খেয়েছিল।" },
  { id: "rain-stopped", before: "When I woke up, it", answer: "had stopped", wrong: ["has stopped", "stops"], after: "raining.", kind: "had", bn: "আমি যখন ঘুম থেকে উঠলাম তখন বৃষ্টি থেমে গিয়েছিল।" },
  { id: "match-begun", before: "The match", answer: "had begun", wrong: ["has begun", "begins"], after: "when we reached the field.", kind: "had", bn: "আমরা মাঠে পৌঁছানোর সময় খেলা শুরু হয়ে গিয়েছিল।" },
  { id: "Abdullah-sea", before: "Abdullah", answer: "had never seen", wrong: ["has never seen", "never sees"], after: "the sea before he went to Cox's Bazar.", kind: "had", bn: "কক্সবাজারে যাওয়ার আগে আবদুল্লাহ কখনো সমুদ্র দেখেনি।" },
  { id: "Aisha-eaten", before: "Aisha had", answer: "eaten", wrong: ["ate", "eat"], after: "before we came.", kind: "form", bn: "আমরা আসার আগেই আয়শা খেয়েছিল।" },
  { id: "we-gone", before: "We had", answer: "gone", wrong: ["went", "go"], after: "home before it rained.", kind: "form", bn: "বৃষ্টির আগেই আমরা বাসায় চলে গিয়েছিলাম।" },
  { id: "i-written", before: "I had", answer: "written", wrong: ["wrote", "write"], after: "the letter before dinner.", kind: "form", bn: "রাতের খাবারের আগেই আমি চিঠিটি লিখেছিলাম।" },
  { id: "they-taken", before: "They had", answer: "taken", wrong: ["took", "take"], after: "their seats before the film began.", kind: "form", bn: "সিনেমা শুরুর আগেই তারা নিজেদের আসনে বসেছিল।" },
  { id: "class-begun", before: "The class had", answer: "begun", wrong: ["began", "begin"], after: "before Abdullah arrived.", kind: "form", bn: "আবদুল্লাহ আসার আগেই ক্লাস শুরু হয়ে গিয়েছিল।" },
  { id: "he-done", before: "He had", answer: "done", wrong: ["did", "do"], after: "his work before he played cricket.", kind: "form", bn: "ক্রিকেট খেলার আগেই সে তার কাজ করে ফেলেছিল।" },
  { id: "she-been", before: "She had", answer: "been", wrong: ["was", "be"], after: "ill before the exam.", kind: "form", bn: "পরীক্ষার আগে সে অসুস্থ ছিল।" },
  { id: "after-eaten", before: "After Abdullah", answer: "had eaten", wrong: ["has eaten", "eats"], after: "lunch, he went out.", kind: "order", bn: "আবদুল্লাহ দুপুরের খাবার খাওয়ার পর বাইরে গেল।" },
  { id: "called-gone", before: "Before I called Aisha, she", answer: "had gone", wrong: ["has gone", "goes"], after: "to bed.", kind: "order", bn: "আমি আয়েশাকে ফোন করার আগেই সে ঘুমাতে গিয়েছিল।" },
  { id: "arrived-finished", before: "By the time Abdullah arrived, we", answer: "had finished", wrong: ["have finished", "finish"], after: "the tea.", kind: "order", bn: "আবদুল্লাহ আসার আগেই আমরা চা শেষ করেছিলাম।" },
];

const PASTP_PICK: NameSwapItem[] = PICK_ROWS.map(pick);

const PASTP_FIX: DoctorItem[] = [
  fix("i-had-went", "আমি বৃষ্টির আগেই বাসায় চলে গিয়েছিলাম।", "I had went home before it rained.", [
    "I had gone home before it rained.",
    "I had goed home before it rained.",
    "I has gone home before it rained.",
  ], { en: "After had the Verb is V3: gone, not went.", bn: "had-এর পরে Verb হয় V3: gone, went নয়।" }),
  fix("she-have-finished", "আমরা আসার আগেই সে শেষ করেছিল।", "She have finished before we came.", [
    "She had finished before we came.",
    "She has finished before we came.",
    "She had finish before we came.",
  ], { en: "The earlier past action takes had, not have: She had finished.", bn: "আগের অতীত কাজে had, have নয়: She had finished।" }),
  fix("train-has-left", "আমরা স্টেশনে পৌঁছানোর আগেই ট্রেন ছেড়ে গিয়েছিল।", "When we reached the station, the train has left.", [
    "When we reached the station, the train had left.",
    "When we reached the station, the train have left.",
    "When we reached the station, the train had leave.",
  ], { en: "The train left earlier in the past: had left.", bn: "ট্রেন অতীতের আগের সময়ে ছেড়েছে: had left।" }),
  fix("Abdullah-had-ate", "অতিথিরা আসার আগেই আবদুল্লাহ খেয়েছিল।", "Abdullah had ate before the guests came.", [
    "Abdullah had eaten before the guests came.",
    "Abdullah had eat before the guests came.",
    "Abdullah has eaten before the guests came.",
  ], { en: "After had use V3: eaten, not ate.", bn: "had-এর পরে V3: eaten, ate নয়।" }),
  fix("they-had-finish", "অন্ধকারের আগেই তারা কাজ শেষ করেছিল।", "They had finish the work before dark.", [
    "They had finished the work before dark.",
    "They had finishing the work before dark.",
    "They have finished the work before dark.",
  ], { en: "After had use V3: finished.", bn: "had-এর পরে V3: finished।" }),
  fix("after-have-eaten", "খাওয়ার পর আমি বাইরে গেলাম।", "After I have eaten, I went out.", [
    "After I had eaten, I went out.",
    "After I had eat, I went out.",
    "After I have eaten, I go out.",
  ], { en: "Eating came first: had eaten. Going out is the later Past Simple.", bn: "খাওয়া আগে: had eaten। বাইরে যাওয়া পরের Past Simple।" }),
  fix("Aisha-had-not-wrote", "রাতের খাবারের আগে আয়শা চিঠিটি লেখেনি।", "Aisha had not wrote the letter before dinner.", [
    "Aisha had not written the letter before dinner.",
    "Aisha had not write the letter before dinner.",
    "Aisha has not written the letter before dinner.",
  ], { en: "After had not use V3: written.", bn: "had not-এর পরে V3: written।" }),
  fix("called-has-gone", "আমি ফোন করার আগেই সে ঘুমাতে গিয়েছিল।", "Before I called, he has gone to bed.", [
    "Before I called, he had gone to bed.",
    "Before I called, he have gone to bed.",
    "Before I called, he had go to bed.",
  ], { en: "Going to bed was earlier than the call: had gone.", bn: "ঘুমাতে যাওয়া ফোনের আগের ঘটনা: had gone।" }),
  fix("she-had-did", "রাতের খাবারের আগেই সে হোমওয়ার্ক করে ফেলেছিল।", "She had did her homework before dinner.", [
    "She had done her homework before dinner.",
    "She had do her homework before dinner.",
    "She has done her homework before dinner.",
  ], { en: "After had use V3: done, not did.", bn: "had-এর পরে V3: done, did নয়।" }),
  fix("they-had-begin", "আমি পৌঁছানোর আগেই তারা খেলা শুরু করেছিল।", "They had begin the game before I arrived.", [
    "They had begun the game before I arrived.",
    "They had began the game before I arrived.",
    "They have begun the game before I arrived.",
  ], { en: "After had use V3: begun, not begin or began.", bn: "had-এর পরে V3: begun, begin বা began নয়।" }),
  fix("we-had-see", "আমরা আগে কখনো সমুদ্র দেখিনি।", "We had never see the sea before.", [
    "We had never seen the sea before.",
    "We had never saw the sea before.",
    "We have never seen the sea before.",
  ], { en: "After had use V3: seen.", bn: "had-এর পরে V3: seen।" }),
  fix("match-begun-missing", "আমরা পৌঁছানোর আগেই খেলা শুরু হয়ে গিয়েছিল।", "The match begun before we arrived.", [
    "The match had begun before we arrived.",
    "The match has begun before we arrived.",
    "The match had begin before we arrived.",
  ], { en: "Never drop had. The earlier action needs had + V3.", bn: "had বাদ দেবেন না। আগের কাজে had + V3।" }, "verb"),
];

const PASTP_TALK: TalkItem[] = [
  helperTalk(
    "train",
    { en: "Why did you miss the train? Type The train + had.", bn: "আপনি ট্রেন মিস করলেন কেন? The train + had লিখুন।" },
    "left before we reached the station.",
    [["The train", "had"], ["It", "had"], ["They", "had"], ["Abdullah", "had"]],
    pastPerfSlips,
  ),
  helperTalk(
    "rice",
    { en: "What had Aisha done before the guests came? Type She / Aisha + had.", bn: "অতিথিরা আসার আগে আয়শা কী করেছিল? She / Aisha + had লিখুন।" },
    "cooked rice before the guests came.",
    [["She", "had"], ["Aisha", "had"], ["I", "had"], ["We", "had"]],
    pastPerfSlips,
  ),
  helperTalk(
    "not-hungry",
    { en: "Why was Abdullah not hungry? Type He / Abdullah + had.", bn: "আবদুল্লাহর খিদে ছিল না কেন? He / Abdullah + had লিখুন।" },
    "eaten before we came.",
    [["He", "had"], ["Abdullah", "had"], ["I", "had"], ["They", "had"]],
    pastPerfSlips,
  ),
  helperTalk(
    "homework",
    { en: "What had you done before dinner? Type I / We + had.", bn: "রাতের খাবারের আগে আপনি কী করেছিলেন? I / We + had লিখুন।" },
    "finished the homework before dinner.",
    [["I", "had"], ["We", "had"], ["Aisha", "had"], ["They", "had"]],
    pastPerfSlips,
  ),
  helperTalk(
    "match",
    { en: "Was the match still on when you arrived? Type It / The match + had.", bn: "আপনি পৌঁছানোর সময় কি খেলা চলছিল? It / The match + had লিখুন।" },
    "already begun when we arrived.",
    [["It", "had"], ["The match", "had"], ["The game", "had"], ["The class", "had"]],
    pastPerfSlips,
  ),
  helperTalk(
    "sea",
    { en: "Had Abdullah seen the sea before Cox's Bazar? Type He / Abdullah + had.", bn: "কক্সবাজারের আগে আবদুল্লাহ কি সমুদ্র দেখেছিল? He / Abdullah + had লিখুন।" },
    "never seen the sea before that trip.",
    [["He", "had"], ["Abdullah", "had"], ["I", "had"], ["We", "had"]],
    pastPerfSlips,
  ),
  helperTalk(
    "shop",
    { en: "The shop was closed. What had happened? Type It / The shop + had.", bn: "দোকান বন্ধ ছিল। কী ঘটেছিল? It / The shop + had লিখুন।" },
    "closed before I reached the bazar.",
    [["It", "had"], ["The shop", "had"], ["The bank", "had"], ["The school", "had"]],
    pastPerfSlips,
  ),
  helperTalk(
    "tired",
    { en: "Why were Abdullah and Aisha tired? Type They + had.", bn: "আবদুল্লাহ আর আয়শা ক্লান্ত ছিল কেন? They + had লিখুন।" },
    "walked a long way before the bus came.",
    [["They", "had"], ["Abdullah and Aisha", "had"], ["We", "had"], ["I", "had"]],
    pastPerfSlips,
  ),
];

export const PAST_PERF_PLAYGROUND: Playground = {
  id: "level-7-playground-past-perf",
  afterStepId: "level-7-step-past-perf",
  title: { en: "Past Perfect Playground", bn: "Past Perfect প্লেগ্রাউন্ড" },
  topic: { en: "Past Perfect", bn: "Past Perfect" },
  rounds: [
    {
      id: "pastp-pick",
      kind: "name-swap",
      title: { en: "Pick had + V3", bn: "had + V3 বেছে নিন" },
      goal: {
        en: "Find the action that happened first and mark it with had + V3.",
        bn: "যে কাজটি আগে ঘটেছে সেটি খুঁজুন এবং had + V3 দিয়ে চিহ্নিত করুন।",
      },
      instruction: { en: "Pick the missing word.", bn: "বাদ পড়া শব্দটি বেছে নিন।" },
      rule: {
        text: {
          en: "Earlier past action = had + V3 for every Subject. Later action = Past Simple.",
          bn: "আগের অতীত কাজ = সব Subject-এর জন্য had + V3। পরের কাজ = Past Simple।",
        },
        example: "The train had left before we reached the station.",
        mark: "had left",
      },
      pick: 8,
      items: PASTP_PICK,
    },
    {
      id: "pastp-trap",
      kind: "sentence-doctor",
      title: { en: "Past Perfect Doctor", bn: "Past Perfect ডাক্তার" },
      goal: {
        en: "Mixed slips: had went, She have finished, the train has left, a dropped had. Cure each one.",
        bn: "মিশ্র ভুল: had went, She have finished, the train has left, বাদ পড়া had। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "Use had + V3 for the earlier past action. Never have or has, never drop had, and always V3 (gone, eaten, done).",
          bn: "আগের অতীত কাজে had + V3। কখনো have বা has নয়, had বাদ নয়, আর সবসময় V3 (gone, eaten, done)।",
        },
        example: "I had gone home before it rained.",
        mark: "had gone",
      },
      pick: 8,
      items: PASTP_FIX,
    },
    {
      id: "pastp-talk",
      kind: "talk",
      title: { en: "Past Perfect Talk", bn: "Past Perfect নিয়ে কথা" },
      goal: {
        en: "Answer with the Subject and had. Tap a card if you need help.",
        bn: "Subject আর had দিয়ে উত্তর দিন। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + had.", bn: "Subject + had লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and had. The V3 part of the sentence is ready.",
          bn: "Subject আর had লিখুন। বাক্যের V3 অংশ তৈরি আছে।",
        },
        example: "The train had left before we reached the station.",
        mark: "The train had",
      },
      pick: 5,
      items: PASTP_TALK,
    },
  ],
  learned: [
    { en: "Past Perfect shows the earlier of two past actions: had + V3.", bn: "Past Perfect অতীতের দুটি কাজের আগেরটি দেখায়: had + V3।" },
    { en: "had goes with every Subject. Not have, has or was.", bn: "had সব Subject-এর সঙ্গে যায়। have, has বা was নয়।" },
    { en: "Clue words: before, after, by the time, already. The later action stays Past Simple.", bn: "সংকেত শব্দ: before, after, by the time, already। পরের কাজ Past Simple থাকে।" },
    { en: "Bangla traps: She have finished, I had went, The match begun.", bn: "বাংলা ফাঁদ: She have finished, I had went, The match begun।" },
  ],
  realLifeTip: {
    en: "{name}, tell a small story today with two past actions: When I reached the bazar, the shop had closed. When Aisha came, I had already eaten.",
    bn: "{name}, আজ অতীতের দুটি কাজ নিয়ে একটি ছোট গল্প বলুন: When I reached the bazar, the shop had closed. When Aisha came, I had already eaten।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Past Perfect Sentences", bn: "আমার Past Perfect বাক্য" },
    sub: { en: "Stories from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার গল্প!" },
  },
};
