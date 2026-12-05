import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { NameSwapItem, Playground, SpotlightItem, TalkItem, WordTrap } from "@/src/features/playground/types";
import { helperTalk } from "./continuousHelpers.ts";
import { presentPerfSlips } from "./perfectHelpers.ts";
import { swapItem } from "./tenseHelpers.ts";

const HAVE_HINT: Bilingual = {
  en: "That is the helper have or has. Tap the V3 word that follows it.",
  bn: "এটি সাহায্যকারী have বা has। এর পরের V3 শব্দটিতে ট্যাপ করুন।",
};

const SUBJECT_HINT: Bilingual = {
  en: "That is the Subject, the one who did the action. Find the V3 word.",
  bn: "এটি Subject, যে কাজটি করেছে। V3 শব্দটি খুঁজুন।",
};

const CLUE_HINT: Bilingual = {
  en: "That is a clue word. Find the V3 word after have or has.",
  bn: "এটি একটি সংকেত শব্দ। have বা has-এর পরের V3 শব্দটি খুঁজুন।",
};

const REST_HINT: Bilingual = {
  en: "That tells what or where. The action is the V3 word.",
  bn: "এটি কী বা কোথায় বলে। কাজ হলো V3 শব্দটি।",
};

type Gloss = { text: string; bn: string };

/** `have` is the helper tile; `subject` and `clue` list the tempting tiles; any other wrong tile gets the what-or-where hint. */
function spot(
  id: string,
  words: readonly string[],
  verb: number,
  have: number,
  subject: readonly number[],
  clue: readonly number[],
  bn: string,
  glosses: readonly Gloss[],
): SpotlightItem {
  const traps: WordTrap[] = words.flatMap((_, index) => {
    if (index === verb) return [];
    const hint = index === have ? HAVE_HINT : subject.includes(index) ? SUBJECT_HINT : clue.includes(index) ? CLUE_HINT : REST_HINT;
    return [{ index, hint }];
  });
  const answer = words[verb] ?? "";
  const helper = words[have] ?? "";
  const why: Bilingual = {
    en: `${answer.replace(/[.,!?]+$/, "")} is the V3 word, the action done. ${helper} only helps.`,
    bn: `${answer.replace(/[.,!?]+$/, "")} হলো V3 শব্দ, করা কাজটি। ${helper} শুধু সাহায্য করে।`,
  };
  return { id, words, verb, bn, why, traps, glosses, role: "Verb" };
}

const PRESENT_PERF_SPOT: SpotlightItem[] = [
  spot("Abdullah-finished", ["Abdullah", "has", "finished", "his", "homework."], 2, 1, [0], [], "আবদুল্লাহ তার হোমওয়ার্ক শেষ করেছে।", [{ text: "finished", bn: "শেষ করেছে" }, { text: "homework", bn: "হোমওয়ার্ক" }]),
  spot("we-eaten", ["We", "have", "eaten", "lunch", "already."], 2, 1, [0], [4], "আমরা ইতিমধ্যে দুপুরের খাবার খেয়েছি।", [{ text: "eaten", bn: "খেয়েছি" }, { text: "already", bn: "ইতিমধ্যে" }]),
  spot("Aisha-seen", ["Aisha", "has", "never", "seen", "snow."], 3, 1, [0], [2], "আয়শা কখনো তুষার দেখেনি।", [{ text: "seen", bn: "দেখেছে" }, { text: "never", bn: "কখনো না" }, { text: "snow", bn: "তুষার" }]),
  spot("i-written", ["I", "have", "written", "three", "letters", "today."], 2, 1, [0], [5], "আমি আজ তিনটি চিঠি লিখেছি।", [{ text: "written", bn: "লিখেছি" }, { text: "today", bn: "আজ" }]),
  spot("they-reached", ["They", "have", "just", "reached", "Sylhet."], 3, 1, [0], [2], "তারা এইমাত্র সিলেটে পৌঁছেছে।", [{ text: "reached", bn: "পৌঁছেছে" }, { text: "just", bn: "এইমাত্র" }]),
  spot("she-taken", ["She", "has", "taken", "the", "bus", "to", "Dhaka."], 2, 1, [0], [], "সে বাসে করে ঢাকায় গেছে।", [{ text: "taken", bn: "নিয়েছে" }, { text: "bus", bn: "বাস" }]),
  spot("boys-played", ["The", "boys", "have", "played", "cricket", "since", "morning."], 3, 2, [0, 1], [5, 6], "ছেলেরা সকাল থেকে ক্রিকেট খেলছে।", [{ text: "played", bn: "খেলেছে" }, { text: "since", bn: "থেকে" }, { text: "morning", bn: "সকাল" }]),
  spot("i-done", ["I", "have", "not", "done", "my", "homework", "yet."], 3, 1, [0], [2, 6], "আমি এখনো আমার হোমওয়ার্ক করিনি।", [{ text: "done", bn: "করেছি" }, { text: "yet", bn: "এখনো" }]),
  spot("Abdullah-been", ["Abdullah", "has", "been", "to", "Cox's", "Bazar", "twice."], 2, 1, [0], [6], "আবদুল্লাহ দুবার কক্সবাজারে গিয়েছে।", [{ text: "been", bn: "গিয়েছে" }, { text: "twice", bn: "দুবার" }]),
  spot("we-lived", ["We", "have", "lived", "in", "Dhaka", "since", "2019."], 2, 1, [0], [5, 6], "আমরা ২০১৯ সাল থেকে ঢাকায় আছি।", [{ text: "lived", bn: "বাস করছি" }, { text: "since", bn: "থেকে" }]),
  spot("father-begun", ["My", "father", "has", "begun", "a", "new", "job."], 3, 2, [0, 1], [], "আমার বাবা একটি নতুন চাকরি শুরু করেছেন।", [{ text: "begun", bn: "শুরু করেছেন" }, { text: "job", bn: "চাকরি" }]),
  spot("you-seen", ["Have", "you", "ever", "seen", "the", "sea?"], 3, 0, [1], [2], "তুমি কি কখনো সমুদ্র দেখেছ?", [{ text: "seen", bn: "দেখেছ" }, { text: "ever", bn: "কখনো" }, { text: "sea", bn: "সমুদ্র" }]),
];

type PickKind = "have" | "form" | "clue";

const PICK_TRAP: Readonly<Record<PickKind, Bilingual>> = {
  have: {
    en: "Match the helper to the Subject: I, you, we, they have. He, she, it, Abdullah has.",
    bn: "Subject-এর সঙ্গে সাহায্যকারী শব্দ মেলান: I, you, we, they have। He, she, it, Abdullah has।",
  },
  form: {
    en: "After have or has the Verb is the past participle (V3): seen, written, taken, not saw or write.",
    bn: "have বা has-এর পরে Verb হয় past participle (V3): seen, written, taken, saw বা write নয়।",
  },
  clue: {
    en: "Since goes with a starting point (2019). For goes with a length (five years). Never and ever fit Present Perfect, not yesterday or ago.",
    bn: "Since শুরুর সময়ের সঙ্গে (2019)। For দৈর্ঘ্যের সঙ্গে (five years)। Never আর ever Present Perfect-এ বসে, yesterday বা ago নয়।",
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
    kind === "have"
      ? { en: `${before} goes with ${answer}: ${before} ${answer} + V3.`, bn: `${before}-এর সঙ্গে ${answer}: ${before} ${answer} + V3।` }
      : kind === "form"
        ? { en: `After have or has the Verb takes V3: ${answer}.`, bn: `have বা has-এর পরে Verb-এ V3: ${answer}।` }
        : { en: `${answer} fits Present Perfect here.`, bn: `এখানে ${answer} Present Perfect-এর সঙ্গে মানায়।` };
  return swapItem(id, before, answer, wrong, after, bn, why, PICK_TRAP[kind]);
}

const PICK_ROWS: readonly PickRow[] = [
  { id: "i-have", before: "I", answer: "have", wrong: ["has", "is"], after: "finished my homework.", kind: "have", bn: "আমি আমার হোমওয়ার্ক শেষ করেছি।" },
  { id: "Abdullah-has", before: "Abdullah", answer: "has", wrong: ["have", "are"], after: "never seen snow.", kind: "have", bn: "আবদুল্লাহ কখনো তুষার দেখেনি।" },
  { id: "we-have", before: "We", answer: "have", wrong: ["has", "is"], after: "already eaten lunch.", kind: "have", bn: "আমরা ইতিমধ্যে দুপুরের খাবার খেয়েছি।" },
  { id: "friends-have", before: "Abdullah and Aisha", answer: "have", wrong: ["has", "is"], after: "just arrived in Sylhet.", kind: "have", bn: "আবদুল্লাহ আর আয়শা এইমাত্র সিলেটে পৌঁছেছে।" },
  { id: "mother-has", before: "My mother", answer: "has", wrong: ["have", "are"], after: "cooked rice for us.", kind: "have", bn: "আমার মা আমাদের জন্য ভাত রান্না করেছেন।" },
  { id: "students-have", before: "The students", answer: "have", wrong: ["has", "is"], after: "not finished the exam yet.", kind: "have", bn: "ছাত্রছাত্রীরা এখনো পরীক্ষা শেষ করেনি।" },
  { id: "it-has", before: "It", answer: "has", wrong: ["have", "are"], after: "rained a lot this week.", kind: "have", bn: "এই সপ্তাহে অনেক বৃষ্টি হয়েছে।" },
  { id: "Aisha-seen", before: "Aisha has", answer: "seen", wrong: ["saw", "see"], after: "that film.", kind: "form", bn: "আয়শা সিনেমাটি দেখেছে।" },
  { id: "i-written", before: "I have", answer: "written", wrong: ["wrote", "write"], after: "three letters today.", kind: "form", bn: "আমি আজ তিনটি চিঠি লিখেছি।" },
  { id: "Abdullah-taken", before: "Abdullah has", answer: "taken", wrong: ["took", "take"], after: "the bus to school today.", kind: "form", bn: "আবদুল্লাহ আজ বাসে করে স্কুলে গেছে।" },
  { id: "we-eaten", before: "We have", answer: "eaten", wrong: ["ate", "eat"], after: "biryani in Dhaka many times.", kind: "form", bn: "আমরা ঢাকায় অনেকবার বিরিয়ানি খেয়েছি।" },
  { id: "they-begun", before: "They have", answer: "begun", wrong: ["began", "begin"], after: "the new lesson.", kind: "form", bn: "তারা নতুন পাঠ শুরু করেছে।" },
  { id: "i-done", before: "I have", answer: "done", wrong: ["did", "do"], after: "my homework already.", kind: "form", bn: "আমি ইতিমধ্যে আমার হোমওয়ার্ক করে ফেলেছি।" },
  { id: "she-gone", before: "She has", answer: "gone", wrong: ["went", "go"], after: "to the bazar.", kind: "form", bn: "সে বাজারে গেছে।" },
  { id: "he-been", before: "He has", answer: "been", wrong: ["was", "be"], after: "to Cox's Bazar twice.", kind: "form", bn: "সে দুবার কক্সবাজারে গিয়েছে।" },
  { id: "since-2019", before: "I have lived here", answer: "since", wrong: ["for", "ago"], after: "2019.", kind: "clue", bn: "আমি ২০১৯ সাল থেকে এখানে আছি।" },
  { id: "for-years", before: "We have known Abdullah", answer: "for", wrong: ["since", "ago"], after: "five years.", kind: "clue", bn: "আমরা পাঁচ বছর ধরে আবদুল্লাহকে চিনি।" },
  { id: "never-sylhet", before: "Aisha has", answer: "never", wrong: ["yesterday", "ago"], after: "been to Sylhet.", kind: "clue", bn: "আয়শা কখনো সিলেটে যায়নি।" },
];

const PRESENT_PERF_PICK: NameSwapItem[] = PICK_ROWS.map(pick);

const PRESENT_PERF_TALK: TalkItem[] = [
  helperTalk(
    "lunch",
    { en: "Have you eaten lunch? Type I / We + have.", bn: "আপনি কি দুপুরের খাবার খেয়েছেন? I / We + have লিখুন।" },
    "eaten lunch already.",
    [["I", "have"], ["We", "have"], ["Abdullah", "has"], ["They", "have"]],
    presentPerfSlips,
  ),
  helperTalk(
    "homework",
    { en: "Has Aisha finished the homework? Type She / Aisha + has.", bn: "আয়শা কি হোমওয়ার্ক শেষ করেছে? She / Aisha + has লিখুন।" },
    "finished the homework.",
    [["She", "has"], ["Aisha", "has"], ["I", "have"], ["We", "have"]],
    presentPerfSlips,
  ),
  helperTalk(
    "tea-gardens",
    { en: "Have you seen the tea gardens in Sylhet? Type I / We + have.", bn: "আপনি কি সিলেটের চা বাগান দেখেছেন? I / We + have লিখুন।" },
    "seen the tea gardens in Sylhet.",
    [["I", "have"], ["We", "have"], ["Aisha", "has"], ["They", "have"]],
    presentPerfSlips,
  ),
  helperTalk(
    "film",
    { en: "Has Abdullah seen the new film? Type He / Abdullah + has.", bn: "আবদুল্লাহ কি নতুন সিনেমাটি দেখেছে? He / Abdullah + has লিখুন।" },
    "seen the new film.",
    [["He", "has"], ["Abdullah", "has"], ["I", "have"], ["We", "have"]],
    presentPerfSlips,
  ),
  helperTalk(
    "coxs-bazar",
    { en: "Have your friends been to Cox's Bazar? Type They / My friends + have.", bn: "আপনার বন্ধুরা কি কক্সবাজারে গিয়েছে? They / My friends + have লিখুন।" },
    "been to Cox's Bazar.",
    [["They", "have"], ["My friends", "have"], ["We", "have"], ["I", "have"]],
    presentPerfSlips,
  ),
  helperTalk(
    "letters",
    { en: "What have you written today? Type I / We + have.", bn: "আজ আপনি কী লিখেছেন? I / We + have লিখুন।" },
    "written three letters today.",
    [["I", "have"], ["We", "have"], ["Abdullah", "has"], ["They", "have"]],
    presentPerfSlips,
  ),
  helperTalk(
    "cricket-bat",
    { en: "Has your brother taken his cricket bat? Type He / My brother + has.", bn: "আপনার ভাই কি তার ক্রিকেট ব্যাট নিয়েছে? He / My brother + has লিখুন।" },
    "taken his cricket bat.",
    [["He", "has"], ["My brother", "has"], ["Abdullah", "has"], ["She", "has"]],
    presentPerfSlips,
  ),
  helperTalk(
    "exams",
    { en: "Have the exams begun? Type They / The exams + have.", bn: "পরীক্ষা কি শুরু হয়েছে? They / The exams + have লিখুন।" },
    "begun already.",
    [["They", "have"], ["The exams", "have"], ["We", "have"], ["Abdullah and Aisha", "have"]],
    presentPerfSlips,
  ),
];

export const PRESENT_PERF_PLAYGROUND: Playground = {
  id: "level-7-playground-present-perf",
  afterStepId: "level-7-step-present-perf",
  title: { en: "Present Perfect Playground", bn: "Present Perfect প্লেগ্রাউন্ড" },
  topic: { en: "Present Perfect", bn: "Present Perfect" },
  rounds: [
    {
      id: "pp-spot",
      kind: "verb-spotlight",
      title: { en: "Spot the V3 Verb", bn: "V3 Verb খুঁজুন" },
      goal: {
        en: "Every sentence links the past to now. Find the V3 word (the past participle), not the helper have or has.",
        bn: "প্রতিটি বাক্য অতীতকে এখনের সঙ্গে জোড়ে। V3 শব্দটি (past participle) খুঁজুন, সাহায্যকারী have বা has নয়।",
      },
      instruction: { en: "Tap the V3 Verb.", bn: "V3 Verb-এ ট্যাপ করুন।" },
      rule: {
        text: {
          en: "Present Perfect = have, has + V3. The V3 word is the action done.",
          bn: "Present Perfect = have, has + V3। V3 শব্দটি করা কাজ।",
        },
        example: "Abdullah has finished his homework.",
        mark: "finished",
      },
      pick: 8,
      items: PRESENT_PERF_SPOT,
    },
    {
      id: "pp-pick",
      kind: "name-swap",
      title: { en: "Pick have, has, V3", bn: "have, has, V3 বেছে নিন" },
      goal: {
        en: "Match have or has to the Subject, then use V3. Never drop the helper.",
        bn: "Subject-এর সঙ্গে have বা has মেলান, তারপর V3 দিন। কখনো সাহায্যকারী শব্দ বাদ দেবেন না।",
      },
      instruction: { en: "Pick the missing word.", bn: "বাদ পড়া শব্দটি বেছে নিন।" },
      rule: {
        text: {
          en: "I, you, we, they have · he, she, it has. Then V3: seen, written, taken, eaten, done, gone, been.",
          bn: "I, you, we, they have · he, she, it has। তারপর V3: seen, written, taken, eaten, done, gone, been।",
        },
        example: "They have eaten lunch already.",
        mark: "have",
      },
      pick: 8,
      items: PRESENT_PERF_PICK,
    },
    {
      id: "pp-talk",
      kind: "talk",
      title: { en: "Present Perfect Talk", bn: "Present Perfect নিয়ে কথা" },
      goal: {
        en: "Answer with the Subject and have or has. Tap a card if you need help.",
        bn: "Subject আর have বা has দিয়ে উত্তর দিন। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + have or has.", bn: "Subject + have বা has লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and the right helper. The V3 part of the sentence is ready.",
          bn: "Subject আর সঠিক সাহায্যকারী শব্দ লিখুন। বাক্যের V3 অংশ তৈরি আছে।",
        },
        example: "We have seen the film.",
        mark: "We have",
      },
      pick: 5,
      items: PRESENT_PERF_TALK,
    },
  ],
  learned: [
    { en: "Present Perfect links the past to now: life experience, a result now, or a time not finished.", bn: "Present Perfect অতীতকে এখনের সঙ্গে জোড়ে: জীবনের অভিজ্ঞতা, এখনকার ফলাফল, বা যে সময় শেষ হয়নি।" },
    { en: "Form: have, has + V3. I, you, we, they have · he, she, it has.", bn: "রূপ: have, has + V3। I, you, we, they have · he, she, it has।" },
    { en: "Irregular V3: gone, seen, written, taken, begun, eaten, done, had, been.", bn: "অনিয়মিত V3: gone, seen, written, taken, begun, eaten, done, had, been।" },
    { en: "Bangla traps: She finished already, I have went, He have completed.", bn: "বাংলা ফাঁদ: She finished already, I have went, He have completed।" },
  ],
  realLifeTip: {
    en: "{name}, say three life-so-far sentences today: I have eaten biryani. I have seen the sea. I have never missed a class.",
    bn: "{name}, আজ জীবনের এখন পর্যন্ত নিয়ে তিনটি বাক্য বলুন: I have eaten biryani. I have seen the sea. I have never missed a class।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Present Perfect Sentences", bn: "আমার Present Perfect বাক্য" },
    sub: { en: "Experiences from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার অভিজ্ঞতা!" },
  },
};
