import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";
import { fix, helperTalk } from "./continuousHelpers.ts";
import { futurePerfSlips } from "./perfectHelpers.ts";
import { swapItem } from "./tenseHelpers.ts";

type PickKind = "will" | "form" | "by";

const PICK_TRAP: Readonly<Record<PickKind, Bilingual>> = {
  will: {
    en: "A future deadline takes will have + V3 for every Subject. Not will has, have or had.",
    bn: "ভবিষ্যতের সময়সীমায় সব Subject-এর জন্য will have + V3। will has, have বা had নয়।",
  },
  form: {
    en: "After will have the Verb is V3: written, eaten, gone, taken, done, been.",
    bn: "will have-এর পরে Verb হয় V3: written, eaten, gone, taken, done, been।",
  },
  by: {
    en: "Use by for a deadline, not until or since. After by the time use Present Simple: by the time you come.",
    bn: "সময়সীমার জন্য by, until বা since নয়। by the time-এর পরে Present Simple: by the time you come।",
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
      ? { en: `After will have the Verb takes V3: ${answer}.`, bn: `will have-এর পরে Verb-এ V3: ${answer}।` }
      : kind === "will"
        ? { en: `${answer} shows the action complete by that future time.`, bn: `${answer} সেই ভবিষ্যৎ সময়ের মধ্যে সম্পূর্ণ কাজ দেখায়।` }
        : { en: `${answer} is the right word for this deadline.`, bn: `এই সময়সীমার জন্য ${answer} সঠিক শব্দ।` };
  return swapItem(id, before, answer, wrong, after, bn, why, PICK_TRAP[kind]);
}

const PICK_ROWS: readonly PickRow[] = [
  { id: "i-finish-by-nine", before: "By nine tonight, I", answer: "will have finished", wrong: ["will has finished", "had finished"], after: "my work.", kind: "will", bn: "আজ রাত নয়টার মধ্যে আমি আমার কাজ শেষ করে ফেলব।" },
  { id: "Abdullah-read-by-friday", before: "By Friday, Abdullah", answer: "will have read", wrong: ["will has read", "has read"], after: "the whole book.", kind: "will", bn: "শুক্রবারের মধ্যে আবদুল্লাহ পুরো বইটি পড়ে ফেলবে।" },
  { id: "we-school-by-june", before: "By next June, we", answer: "will have finished", wrong: ["will has finished", "finished"], after: "school.", kind: "will", bn: "আগামী জুনের মধ্যে আমরা স্কুল শেষ করে ফেলব।" },
  { id: "Aisha-saved-2030", before: "By 2030, Aisha", answer: "will have saved", wrong: ["will has saved", "saved"], after: "enough money.", kind: "will", bn: "২০৩০ সালের মধ্যে আয়শা যথেষ্ট টাকা জমিয়ে ফেলবে।" },
  { id: "i-cooked-by-time", before: "By the time you come home, I", answer: "will have cooked", wrong: ["will has cooked", "had cooked"], after: "dinner.", kind: "will", bn: "তুমি বাসায় আসার আগেই আমি রাতের খাবার রান্না করে ফেলব।" },
  { id: "they-lived-december", before: "By December, they", answer: "will have lived", wrong: ["will has lived", "have lived"], after: "here for ten years.", kind: "will", bn: "ডিসেম্বরের মধ্যে তারা দশ বছর এখানে থাকা শেষ করবে।" },
  { id: "i-written", before: "By tonight, I will have", answer: "written", wrong: ["wrote", "write"], after: "all my letters.", kind: "form", bn: "আজ রাতের মধ্যে আমি আমার সব চিঠি লিখে ফেলব।" },
  { id: "we-eaten", before: "By noon, we will have", answer: "eaten", wrong: ["ate", "eat"], after: "the biryani.", kind: "form", bn: "দুপুরের মধ্যে আমরা বিরিয়ানি খেয়ে ফেলব।" },
  { id: "Abdullah-gone", before: "By Friday, Abdullah will have", answer: "gone", wrong: ["went", "go"], after: "to Sylhet.", kind: "form", bn: "শুক্রবারের মধ্যে আবদুল্লাহ সিলেটে চলে যাবে।" },
  { id: "i-taken", before: "By 2030, I will have", answer: "taken", wrong: ["took", "take"], after: "the IELTS test.", kind: "form", bn: "২০৩০ সালের মধ্যে আমি IELTS পরীক্ষা দিয়ে ফেলব।" },
  { id: "they-begun", before: "By ten, they will have", answer: "begun", wrong: ["began", "begin"], after: "the exam.", kind: "form", bn: "দশটার মধ্যে তারা পরীক্ষা শুরু করে ফেলবে।" },
  { id: "i-done", before: "By next week, I will have", answer: "done", wrong: ["did", "do"], after: "all my homework.", kind: "form", bn: "আগামী সপ্তাহের মধ্যে আমি সব হোমওয়ার্ক করে ফেলব।" },
  { id: "we-been", before: "By Eid, we will have", answer: "been", wrong: ["was", "be"], after: "here for a year.", kind: "form", bn: "ঈদের মধ্যে আমাদের এখানে এক বছর হয়ে যাবে।" },
  { id: "by-noon", before: "Abdullah will have reached Sylhet", answer: "by", wrong: ["until", "since"], after: "noon.", kind: "by", bn: "দুপুরের মধ্যে আবদুল্লাহ সিলেটে পৌঁছে যাবে।" },
  { id: "by-nine", before: "I will have finished my work", answer: "by", wrong: ["until", "since"], after: "nine.", kind: "by", bn: "নয়টার মধ্যে আমি কাজ শেষ করে ফেলব।" },
  { id: "time-clause-arrives", before: "By the time Aisha", answer: "arrives", wrong: ["will arrive", "will have arrived"], after: "home, we will have eaten.", kind: "by", bn: "আয়শা পৌঁছানোর আগেই আমরা খেয়ে ফেলব।" },
  { id: "time-clause-start", before: "By the time the class", answer: "starts", wrong: ["will start", "will have started"], after: "at nine, I will have reached school.", kind: "by", bn: "ক্লাস শুরুর আগেই আমি স্কুলে পৌঁছে যাব।" },
];

const FUTURE_PERF_PICK: NameSwapItem[] = PICK_ROWS.map(pick);

const FUTURE_PERF_FIX: DoctorItem[] = [
  fix("i-will-finished", "নয়টার মধ্যে আমি শেষ করে ফেলব।", "I will finished by nine.", [
    "I will have finished by nine.",
    "I will has finished by nine.",
    "I had finished by nine.",
  ], { en: "A deadline needs all three parts: will have + V3.", bn: "সময়সীমায় তিনটি অংশই লাগে: will have + V3।" }, "verb"),
  fix("Abdullah-will-has", "জুনের মধ্যে আবদুল্লাহ স্কুল শেষ করে ফেলবে।", "Abdullah will has finished school by June.", [
    "Abdullah will have finished school by June.",
    "Abdullah will had finished school by June.",
    "Abdullah has finished school by June.",
  ], { en: "will goes with have for every Subject, never has.", bn: "will সব Subject-এর সঙ্গে have নেয়, has কখনো নয়।" }),
  fix("friday-finish", "শুক্রবারের মধ্যে আমরা বইটি শেষ করে ফেলব।", "By Friday, we will have finish the book.", [
    "By Friday, we will have finished the book.",
    "By Friday, we will has finished the book.",
    "By Friday, we will finished the book.",
  ], { en: "After will have use V3: finished.", bn: "will have-এর পরে V3: finished।" }),
  fix("Aisha-wrote", "২০৩০ সালের মধ্যে আয়শা একটি বই লিখে ফেলবে।", "By 2030, Aisha will have wrote a book.", [
    "By 2030, Aisha will have written a book.",
    "By 2030, Aisha will have write a book.",
    "By 2030, Aisha will has written a book.",
  ], { en: "After will have use V3: written, not wrote.", bn: "will have-এর পরে V3: written, wrote নয়।" }),
  fix("time-will-arrive", "তুমি আসার আগেই আমি রান্না করে ফেলব।", "By the time you will arrive, I will have cooked dinner.", [
    "By the time you arrive, I will have cooked dinner.",
    "By the time you arrived, I will have cooked dinner.",
    "By the time you will have arrived, I will have cooked dinner.",
  ], { en: "After by the time use Present Simple: you arrive.", bn: "by the time-এর পরে Present Simple: you arrive।" }),
  fix("they-by-tomorrow", "আগামীকালের মধ্যে তারা শেষ করে ফেলবে।", "They have finished by tomorrow.", [
    "They will have finished by tomorrow.",
    "They had finished by tomorrow.",
    "They will finished by tomorrow.",
  ], { en: "A future deadline needs will have + V3, not have + V3.", bn: "ভবিষ্যতের সময়সীমায় will have + V3, have + V3 নয়।" }, "verb"),
  fix("noon-went", "দুপুরের মধ্যে আমরা সিলেটে চলে যাব।", "By noon, we will have went to Sylhet.", [
    "By noon, we will have gone to Sylhet.",
    "By noon, we will have go to Sylhet.",
    "By noon, we will has gone to Sylhet.",
  ], { en: "After will have use V3: gone, not went.", bn: "will have-এর পরে V3: gone, went নয়।" }),
  fix("year-taking", "আগামী বছরের মধ্যে আমি IELTS পরীক্ষা দিয়ে ফেলব।", "By next year, I will have taking the IELTS test.", [
    "By next year, I will have taken the IELTS test.",
    "By next year, I will have took the IELTS test.",
    "By next year, I will having taken the IELTS test.",
  ], { en: "After will have use V3: taken.", bn: "will have-এর পরে V3: taken।" }),
  fix("Abdullah-ate", "আমরা আসার আগেই আবদুল্লাহ খেয়ে ফেলবে।", "Abdullah will have ate before we arrive.", [
    "Abdullah will have eaten before we arrive.",
    "Abdullah will have eat before we arrive.",
    "Abdullah will has eaten before we arrive.",
  ], { en: "After will have use V3: eaten.", bn: "will have-এর পরে V3: eaten।" }),
  fix("tonight-do", "আজ রাতের মধ্যে আমি হোমওয়ার্ক করে ফেলব।", "By ten tonight, I will have do my homework.", [
    "By ten tonight, I will have done my homework.",
    "By ten tonight, I will have did my homework.",
    "By ten tonight, I will has done my homework.",
  ], { en: "After will have use V3: done.", bn: "will have-এর পরে V3: done।" }),
  fix("she-will-had", "সন্ধ্যার মধ্যে সে কাজ শেষ করে ফেলবে।", "She will had finished the work by evening.", [
    "She will have finished the work by evening.",
    "She will has finished the work by evening.",
    "She had finished the work by evening.",
  ], { en: "After will always use have: will have finished.", bn: "will-এর পরে সবসময় have: will have finished।" }),
  fix("december-live", "ডিসেম্বরের মধ্যে আমাদের এখানে দশ বছর হয়ে যাবে।", "By December, we will have live here for ten years.", [
    "By December, we will have lived here for ten years.",
    "By December, we will has lived here for ten years.",
    "By December, we will having lived here for ten years.",
  ], { en: "After will have use V3: lived.", bn: "will have-এর পরে V3: lived।" }),
];

const FUTURE_PERF_TALK: TalkItem[] = [
  helperTalk(
    "friday",
    { en: "What will you have done by Friday? Type I / We + will have.", bn: "শুক্রবারের মধ্যে আপনি কী করে ফেলবেন? I / We + will have লিখুন।" },
    "finished the project by Friday.",
    [["I", "will have"], ["We", "will have"], ["Abdullah", "will have"], ["They", "will have"]],
    futurePerfSlips,
  ),
  helperTalk(
    "school",
    { en: "Will Aisha finish school by next year? Type She / Aisha + will have.", bn: "আয়শা কি আগামী বছরের মধ্যে স্কুল শেষ করবে? She / Aisha + will have লিখুন।" },
    "finished school by next June.",
    [["She", "will have"], ["Aisha", "will have"], ["I", "will have"], ["We", "will have"]],
    futurePerfSlips,
  ),
  helperTalk(
    "ielts",
    { en: "What will Abdullah have done by 2030? Type He / Abdullah + will have.", bn: "২০৩০ সালের মধ্যে আবদুল্লাহ কী করে ফেলবে? He / Abdullah + will have লিখুন।" },
    "taken the IELTS test by 2030.",
    [["He", "will have"], ["Abdullah", "will have"], ["I", "will have"], ["We", "will have"]],
    futurePerfSlips,
  ),
  helperTalk(
    "dinner",
    { en: "Will dinner be ready at eight? Type My mother / She + will have.", bn: "আটটায় কি রাতের খাবার তৈরি থাকবে? My mother / She + will have লিখুন।" },
    "cooked the rice by eight.",
    [["My mother", "will have"], ["She", "will have"], ["I", "will have"], ["We", "will have"]],
    futurePerfSlips,
  ),
  helperTalk(
    "english",
    { en: "What will you have learned by next year? Type I / We + will have.", bn: "আগামী বছরের মধ্যে আপনি কী শিখে ফেলবেন? I / We + will have লিখুন।" },
    "learned a lot of English by next year.",
    [["I", "will have"], ["We", "will have"], ["Aisha", "will have"], ["They", "will have"]],
    futurePerfSlips,
  ),
  helperTalk(
    "rain",
    { en: "Will the rain stop by evening? Type It / The rain + will have.", bn: "সন্ধ্যার মধ্যে কি বৃষ্টি থামবে? It / The rain + will have লিখুন।" },
    "stopped by evening.",
    [["It", "will have"], ["The rain", "will have"], ["The storm", "will have"], ["The wind", "will have"]],
    futurePerfSlips,
  ),
  helperTalk(
    "sylhet",
    { en: "Will your friends reach Sylhet by noon? Type They / My friends + will have.", bn: "দুপুরের মধ্যে কি আপনার বন্ধুরা সিলেটে পৌঁছাবে? They / My friends + will have লিখুন।" },
    "reached Sylhet by noon.",
    [["They", "will have"], ["My friends", "will have"], ["We", "will have"], ["I", "will have"]],
    futurePerfSlips,
  ),
  helperTalk(
    "eid",
    { en: "What will you have saved by Eid? Type I / We + will have.", bn: "ঈদের মধ্যে আপনি কত জমিয়ে ফেলবেন? I / We + will have লিখুন।" },
    "saved some money by Eid.",
    [["I", "will have"], ["We", "will have"], ["Abdullah", "will have"], ["They", "will have"]],
    futurePerfSlips,
  ),
];

export const FUTURE_PERF_PLAYGROUND: Playground = {
  id: "level-7-playground-future-perf",
  afterStepId: "level-7-step-future-perf",
  title: { en: "Future Perfect Playground", bn: "Future Perfect প্লেগ্রাউন্ড" },
  topic: { en: "Future Perfect", bn: "Future Perfect" },
  rounds: [
    {
      id: "fp-pick",
      kind: "name-swap",
      title: { en: "Pick will have + V3", bn: "will have + V3 বেছে নিন" },
      goal: {
        en: "A future deadline needs will have + V3. Use by for the deadline.",
        bn: "ভবিষ্যতের সময়সীমায় will have + V3। সময়সীমার জন্য by ব্যবহার করুন।",
      },
      instruction: { en: "Pick the missing word.", bn: "বাদ পড়া শব্দটি বেছে নিন।" },
      rule: {
        text: {
          en: "Future Perfect = will have + V3 for every Subject. Clues: by Friday, by noon, by 2030, by the time.",
          bn: "Future Perfect = সব Subject-এর জন্য will have + V3। সংকেত: by Friday, by noon, by 2030, by the time।",
        },
        example: "By Friday, I will have finished the book.",
        mark: "will have finished",
      },
      pick: 8,
      items: FUTURE_PERF_PICK,
    },
    {
      id: "fp-trap",
      kind: "sentence-doctor",
      title: { en: "Future Perfect Doctor", bn: "Future Perfect ডাক্তার" },
      goal: {
        en: "Mixed slips: I will finished, will has, will have went, by the time you will arrive. Cure each one.",
        bn: "মিশ্র ভুল: I will finished, will has, will have went, by the time you will arrive। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "Keep all three parts: will have + V3. After by the time use Present Simple.",
          bn: "তিনটি অংশই রাখুন: will have + V3। by the time-এর পরে Present Simple।",
        },
        example: "By noon, we will have gone to Sylhet.",
        mark: "will have gone",
      },
      pick: 8,
      items: FUTURE_PERF_FIX,
    },
    {
      id: "fp-talk",
      kind: "talk",
      title: { en: "Future Perfect Talk", bn: "Future Perfect নিয়ে কথা" },
      goal: {
        en: "Answer with the Subject and will have. Tap a card if you need help.",
        bn: "Subject আর will have দিয়ে উত্তর দিন। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + will have.", bn: "Subject + will have লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and will have. The V3 part of the sentence is ready.",
          bn: "Subject আর will have লিখুন। বাক্যের V3 অংশ তৈরি আছে।",
        },
        example: "I will have finished the project by Friday.",
        mark: "I will have",
      },
      pick: 5,
      items: FUTURE_PERF_TALK,
    },
  ],
  learned: [
    { en: "Future Perfect shows an action complete by a future time: will have + V3.", bn: "Future Perfect ভবিষ্যতের একটি সময়ের মধ্যে সম্পূর্ণ কাজ দেখায়: will have + V3।" },
    { en: "will have goes with every Subject. Never will has, will had or will finished.", bn: "will have সব Subject-এর সঙ্গে যায়। will has, will had বা will finished কখনো নয়।" },
    { en: "Clue words: by Friday, by noon, by 2030, by then, by the time. After by the time use Present Simple.", bn: "সংকেত শব্দ: by Friday, by noon, by 2030, by then, by the time। by the time-এর পরে Present Simple।" },
    { en: "Great for IELTS Speaking Part 3 plans: By 2030, I will have saved enough money.", bn: "IELTS Speaking Part 3-এর পরিকল্পনায় দারুণ: By 2030, I will have saved enough money।" },
  ],
  realLifeTip: {
    en: "{name}, say three deadline sentences today: By Friday I will have finished this lesson. By June I will have taken my test. By 2030 I will have saved enough money.",
    bn: "{name}, আজ সময়সীমা নিয়ে তিনটি বাক্য বলুন: By Friday I will have finished this lesson. By June I will have taken my test. By 2030 I will have saved enough money।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Future Perfect Sentences", bn: "আমার Future Perfect বাক্য" },
    sub: { en: "Plans from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার পরিকল্পনা!" },
  },
};
