import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { NameSwapItem, Playground, SpotlightItem, TalkItem, WordTrap } from "@/src/features/playground/types";
import { helperTalk } from "./continuousHelpers.ts";
import { presentPcSlips } from "./durationHelpers.ts";
import { swapItem } from "./tenseHelpers.ts";

const HELPER_HINT: Bilingual = {
  en: "That is the helper (have or has + been). Tap the -ing word that follows it.",
  bn: "এটি সাহায্যকারী শব্দ (have বা has + been)। এর পরের -ing শব্দটিতে ট্যাপ করুন।",
};

const SUBJECT_HINT: Bilingual = {
  en: "That is the Subject, the one doing the action. Find the -ing word.",
  bn: "এটি Subject, যে কাজটি করছে। -ing শব্দটি খুঁজুন।",
};

const CLUE_HINT: Bilingual = {
  en: "That is a clue word for how long. Find the -ing word after been.",
  bn: "এটি কতক্ষণ বোঝানোর সংকেত শব্দ। been-এর পরের -ing শব্দটি খুঁজুন।",
};

const REST_HINT: Bilingual = {
  en: "That tells what, where or how long. The action is the -ing word.",
  bn: "এটি কী, কোথায় বা কতক্ষণ বলে। কাজ হলো -ing শব্দটি।",
};

type Gloss = { text: string; bn: string };

/** `helpers` are the have, has and been tiles; `subject` and `clue` list the tempting tiles; any other wrong tile gets the rest hint. */
function spot(
  id: string,
  words: readonly string[],
  verb: number,
  helpers: readonly number[],
  subject: readonly number[],
  clue: readonly number[],
  bn: string,
  glosses: readonly Gloss[],
): SpotlightItem {
  const traps: WordTrap[] = words.flatMap((_, index) => {
    if (index === verb) return [];
    const hint = helpers.includes(index) ? HELPER_HINT : subject.includes(index) ? SUBJECT_HINT : clue.includes(index) ? CLUE_HINT : REST_HINT;
    return [{ index, hint }];
  });
  const answer = (words[verb] ?? "").replace(/[.,!?]+$/, "");
  const why: Bilingual = {
    en: `${answer} is the -ing word, the action that has been going on. Have or has + been only helps.`,
    bn: `${answer} হলো -ing শব্দ, যে কাজটি চলছে। have বা has + been শুধু সাহায্য করে।`,
  };
  return { id, words, verb, bn, why, traps, glosses, role: "Verb" };
}

const PRESENT_PC_SPOT: SpotlightItem[] = [
  spot("Abdullah-playing", ["Abdullah", "has", "been", "playing", "cricket", "since", "morning."], 3, [1, 2], [0], [5, 6], "আবদুল্লাহ সকাল থেকে ক্রিকেট খেলছে।", [{ text: "playing", bn: "খেলছে" }, { text: "since", bn: "থেকে" }, { text: "morning", bn: "সকাল" }]),
  spot("i-waiting", ["I", "have", "been", "waiting", "for", "two", "hours."], 3, [1, 2], [0], [4, 5, 6], "আমি দুই ঘণ্টা ধরে অপেক্ষা করছি।", [{ text: "waiting", bn: "অপেক্ষা করছি" }, { text: "hours", bn: "ঘণ্টা" }]),
  spot("Aisha-cooking", ["Aisha", "has", "been", "cooking", "all", "afternoon."], 3, [1, 2], [0], [4, 5], "আয়শা সারা বিকেল রান্না করছে।", [{ text: "cooking", bn: "রান্না করছে" }, { text: "afternoon", bn: "বিকেল" }]),
  spot("we-studying", ["We", "have", "been", "studying", "English", "since", "2022."], 3, [1, 2], [0], [5, 6], "আমরা ২০২২ সাল থেকে ইংরেজি পড়ছি।", [{ text: "studying", bn: "পড়ছি" }, { text: "since", bn: "থেকে" }]),
  spot("they-rain", ["They", "have", "been", "playing", "in", "the", "rain."], 3, [1, 2], [0], [], "তারা বৃষ্টিতে খেলছে।", [{ text: "playing", bn: "খেলছে" }, { text: "rain", bn: "বৃষ্টি" }]),
  spot("father-working", ["My", "father", "has", "been", "working", "in", "Dhaka", "for", "ten", "years."], 4, [2, 3], [0, 1], [7, 8, 9], "আমার বাবা দশ বছর ধরে ঢাকায় কাজ করছেন।", [{ text: "working", bn: "কাজ করছেন" }, { text: "years", bn: "বছর" }]),
  spot("it-raining", ["It", "has", "been", "raining", "all", "day."], 3, [1, 2], [0], [4, 5], "সারা দিন বৃষ্টি হচ্ছে।", [{ text: "raining", bn: "বৃষ্টি হচ্ছে" }, { text: "day", bn: "দিন" }]),
  spot("boys-running", ["The", "boys", "have", "been", "running", "since", "six", "o'clock."], 4, [2, 3], [0, 1], [5, 6, 7], "ছেলেরা ছয়টা থেকে দৌড়াচ্ছে।", [{ text: "running", bn: "দৌড়াচ্ছে" }, { text: "since", bn: "থেকে" }]),
  spot("how-long", ["How", "long", "have", "you", "been", "waiting?"], 5, [2, 4], [3], [0, 1], "তুমি কতক্ষণ ধরে অপেক্ষা করছ?", [{ text: "long", bn: "কতক্ষণ" }, { text: "waiting", bn: "অপেক্ষা করছ" }]),
  spot("Aisha-reading", ["Aisha", "has", "been", "reading", "a", "book", "lately."], 3, [1, 2], [0], [6], "আয়শা ইদানীং একটি বই পড়ছে।", [{ text: "reading", bn: "পড়ছে" }, { text: "lately", bn: "ইদানীং" }]),
  spot("i-learning", ["I", "have", "been", "learning", "English", "for", "three", "years."], 3, [1, 2], [0], [5, 6, 7], "আমি তিন বছর ধরে ইংরেজি শিখছি।", [{ text: "learning", bn: "শিখছি" }, { text: "years", bn: "বছর" }]),
  spot("Abdullah-sleeping", ["Abdullah", "has", "been", "sleeping", "for", "ten", "hours."], 3, [1, 2], [0], [4, 5, 6], "আবদুল্লাহ দশ ঘণ্টা ধরে ঘুমাচ্ছে।", [{ text: "sleeping", bn: "ঘুমাচ্ছে" }, { text: "hours", bn: "ঘণ্টা" }]),
];

type PickKind = "have" | "been" | "ing";

const PICK_TRAP: Readonly<Record<PickKind, Bilingual>> = {
  have: {
    en: "Match the helper to the Subject: I, you, we, they have been. He, she, it has been. Never am, is or are for how long.",
    bn: "Subject-এর সঙ্গে সাহায্যকারী শব্দ মেলান: I, you, we, they have been। He, she, it has been। কতক্ষণ বোঝাতে am, is বা are নয়।",
  },
  been: {
    en: "Never drop been. Present Perfect Continuous is have, has + been + V-ing, not be or being.",
    bn: "been কখনো বাদ দেবেন না। Present Perfect Continuous হলো have, has + been + V-ing, be বা being নয়।",
  },
  ing: {
    en: "After been the Verb ends in -ing: waiting, playing, cooking. Not the plain Verb or the past form.",
    bn: "been-এর পরে Verb -ing দিয়ে শেষ হয়: waiting, playing, cooking। সাধারণ রূপ বা অতীত রূপ নয়।",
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
      ? { en: `${before} goes with ${answer}: ${before} ${answer} + V-ing.`, bn: `${before}-এর সঙ্গে ${answer}: ${before} ${answer} + V-ing।` }
      : kind === "been"
        ? { en: "After have or has the next word is been, then the -ing Verb.", bn: "have বা has-এর পরে আসে been, তারপর -ing Verb।" }
        : { en: `After been the Verb takes -ing: ${answer}.`, bn: `been-এর পরে Verb-এ -ing: ${answer}।` };
  return swapItem(id, before, answer, wrong, after, bn, why, PICK_TRAP[kind]);
}

const PICK_ROWS: readonly PickRow[] = [
  { id: "i-have", before: "I", answer: "have been", wrong: ["has been", "am"], after: "waiting for two hours.", kind: "have", bn: "আমি দুই ঘণ্টা ধরে অপেক্ষা করছি।" },
  { id: "Abdullah-has", before: "Abdullah", answer: "has been", wrong: ["have been", "is"], after: "playing cricket since morning.", kind: "have", bn: "আবদুল্লাহ সকাল থেকে ক্রিকেট খেলছে।" },
  { id: "we-have", before: "We", answer: "have been", wrong: ["has been", "are"], after: "studying English for three years.", kind: "have", bn: "আমরা তিন বছর ধরে ইংরেজি পড়ছি।" },
  { id: "Aisha-has", before: "Aisha", answer: "has been", wrong: ["have been", "is"], after: "cooking all afternoon.", kind: "have", bn: "আয়শা সারা বিকেল রান্না করছে।" },
  { id: "friends-have", before: "Abdullah and Aisha", answer: "have been", wrong: ["has been", "are"], after: "playing in the rain.", kind: "have", bn: "আবদুল্লাহ আর আয়শা বৃষ্টিতে খেলছে।" },
  { id: "mother-has", before: "My mother", answer: "has been", wrong: ["have been", "is"], after: "working in the bazar since ten.", kind: "have", bn: "আমার মা দশটা থেকে বাজারে কাজ করছেন।" },
  { id: "students-have", before: "The students", answer: "have been", wrong: ["has been", "are"], after: "waiting for the teacher.", kind: "have", bn: "ছাত্রছাত্রীরা শিক্ষকের জন্য অপেক্ষা করছে।" },
  { id: "it-has", before: "It", answer: "has been", wrong: ["have been", "is"], after: "raining all day in Chattogram.", kind: "have", bn: "চট্টগ্রামে সারা দিন বৃষ্টি হচ্ছে।" },
  { id: "i-been", before: "I have", answer: "been", wrong: ["be", "being"], after: "studying since morning.", kind: "been", bn: "আমি সকাল থেকে পড়ছি।" },
  { id: "Abdullah-been", before: "Abdullah has", answer: "been", wrong: ["be", "being"], after: "waiting for the bus.", kind: "been", bn: "আবদুল্লাহ বাসের জন্য অপেক্ষা করছে।" },
  { id: "they-been", before: "They have", answer: "been", wrong: ["be", "being"], after: "playing cricket for an hour.", kind: "been", bn: "তারা এক ঘণ্টা ধরে ক্রিকেট খেলছে।" },
  { id: "she-been", before: "She has", answer: "been", wrong: ["be", "being"], after: "teaching English for ten years.", kind: "been", bn: "সে দশ বছর ধরে ইংরেজি পড়াচ্ছে।" },
  { id: "she-cooking", before: "She has been", answer: "cooking", wrong: ["cooked", "cook"], after: "since morning.", kind: "ing", bn: "সে সকাল থেকে রান্না করছে।" },
  { id: "we-waiting", before: "We have been", answer: "waiting", wrong: ["waited", "wait"], after: "at the station.", kind: "ing", bn: "আমরা স্টেশনে অপেক্ষা করছি।" },
  { id: "Abdullah-running", before: "Abdullah has been", answer: "running", wrong: ["ran", "runned"], after: "since six o'clock.", kind: "ing", bn: "আবদুল্লাহ ছয়টা থেকে দৌড়াচ্ছে।" },
  { id: "i-writing", before: "I have been", answer: "writing", wrong: ["wrote", "written"], after: "emails all morning.", kind: "ing", bn: "আমি সারা সকাল ইমেইল লিখছি।" },
  { id: "they-playing", before: "They have been", answer: "playing", wrong: ["played", "play"], after: "in the field for hours.", kind: "ing", bn: "তারা কয়েক ঘণ্টা ধরে মাঠে খেলছে।" },
  { id: "how-long", before: "How long have you been", answer: "learning", wrong: ["learned", "learn"], after: "English?", kind: "ing", bn: "তুমি কতদিন ধরে ইংরেজি শিখছ?" },
];

const PRESENT_PC_PICK: NameSwapItem[] = PICK_ROWS.map(pick);

const PRESENT_PC_TALK: TalkItem[] = [
  helperTalk(
    "waiting",
    { en: "How long have you been waiting? Type I / We + have been.", bn: "আপনি কতক্ষণ ধরে অপেক্ষা করছেন? I / We + have been লিখুন।" },
    "waiting for two hours.",
    [["I", "have been"], ["We", "have been"], ["Aisha", "has been"], ["They", "have been"]],
    presentPcSlips,
  ),
  helperTalk(
    "cricket",
    { en: "What has Abdullah been doing since morning? Type He / Abdullah + has been.", bn: "আবদুল্লাহ সকাল থেকে কী করছে? He / Abdullah + has been লিখুন।" },
    "playing cricket since morning.",
    [["He", "has been"], ["Abdullah", "has been"], ["I", "have been"], ["We", "have been"]],
    presentPcSlips,
  ),
  helperTalk(
    "kitchen",
    { en: "Why does the kitchen smell good? Type She / Aisha + has been.", bn: "রান্নাঘরে এত ভালো গন্ধ কেন? She / Aisha + has been লিখুন।" },
    "cooking since ten o'clock.",
    [["She", "has been"], ["Aisha", "has been"], ["I", "have been"], ["My mother", "has been"]],
    presentPcSlips,
  ),
  helperTalk(
    "english",
    { en: "How long have you been learning English? Type I / We + have been.", bn: "আপনি কতদিন ধরে ইংরেজি শিখছেন? I / We + have been লিখুন।" },
    "learning English for three years.",
    [["I", "have been"], ["We", "have been"], ["Abdullah", "has been"], ["They", "have been"]],
    presentPcSlips,
  ),
  helperTalk(
    "wet-shoes",
    { en: "Why are your shoes wet? Type I / We + have been.", bn: "আপনার জুতা ভেজা কেন? I / We + have been লিখুন।" },
    "walking in the rain.",
    [["I", "have been"], ["We", "have been"], ["Abdullah", "has been"], ["They", "have been"]],
    presentPcSlips,
  ),
  helperTalk(
    "brother",
    { en: "Where is your brother? Type He / My brother + has been.", bn: "আপনার ভাই কোথায়? He / My brother + has been লিখুন।" },
    "studying in the library all morning.",
    [["He", "has been"], ["My brother", "has been"], ["Abdullah", "has been"], ["She", "has been"]],
    presentPcSlips,
  ),
  helperTalk(
    "friends",
    { en: "What have your friends been doing? Type They / My friends + have been.", bn: "আপনার বন্ধুরা কী করছে? They / My friends + have been লিখুন।" },
    "playing cricket in Chattogram.",
    [["They", "have been"], ["My friends", "have been"], ["We", "have been"], ["I", "have been"]],
    presentPcSlips,
  ),
  helperTalk(
    "cold-tea",
    { en: "Why is the tea cold? Type I / We + have been.", bn: "চা ঠান্ডা কেন? I / We + have been লিখুন।" },
    "talking for an hour.",
    [["I", "have been"], ["We", "have been"], ["Aisha", "has been"], ["They", "have been"]],
    presentPcSlips,
  ),
];

export const PRESENT_PC_PLAYGROUND: Playground = {
  id: "level-8-playground-present-pc",
  afterStepId: "level-8-step-present-pc",
  title: { en: "Present Perfect Cont. Playground", bn: "Present Perfect Cont. প্লেগ্রাউন্ড" },
  topic: { en: "Present Perfect Cont.", bn: "Present Perfect Cont." },
  rounds: [
    {
      id: "ppc-spot",
      kind: "verb-spotlight",
      title: { en: "Spot the -ing Verb", bn: "-ing Verb খুঁজুন" },
      goal: {
        en: "Every sentence says how long up to now. Find the -ing word, not the helper have, has or been.",
        bn: "প্রতিটি বাক্য এখন পর্যন্ত কতক্ষণ বলে। -ing শব্দটি খুঁজুন, সাহায্যকারী have, has বা been নয়।",
      },
      instruction: { en: "Tap the -ing Verb.", bn: "-ing Verb-এ ট্যাপ করুন।" },
      rule: {
        text: {
          en: "Present Perfect Continuous = have, has + been + V-ing. The -ing word is the action that keeps going.",
          bn: "Present Perfect Continuous = have, has + been + V-ing। -ing শব্দটি চলতে থাকা কাজ।",
        },
        example: "Abdullah has been playing cricket since morning.",
        mark: "playing",
      },
      pick: 8,
      items: PRESENT_PC_SPOT,
    },
    {
      id: "ppc-pick",
      kind: "name-swap",
      title: { en: "Pick have been, has been, V-ing", bn: "have been, has been, V-ing বেছে নিন" },
      goal: {
        en: "Match have or has to the Subject, keep been, then use -ing. Never drop been.",
        bn: "Subject-এর সঙ্গে have বা has মেলান, been রাখুন, তারপর -ing দিন। been কখনো বাদ দেবেন না।",
      },
      instruction: { en: "Pick the missing word.", bn: "বাদ পড়া শব্দটি বেছে নিন।" },
      rule: {
        text: {
          en: "I, you, we, they have been · he, she, it has been. Then V-ing: waiting, playing, cooking, studying.",
          bn: "I, you, we, they have been · he, she, it has been। তারপর V-ing: waiting, playing, cooking, studying।",
        },
        example: "They have been waiting for an hour.",
        mark: "have been",
      },
      pick: 8,
      items: PRESENT_PC_PICK,
    },
    {
      id: "ppc-talk",
      kind: "talk",
      title: { en: "Present Perfect Cont. Talk", bn: "Present Perfect Cont. নিয়ে কথা" },
      goal: {
        en: "Answer with the Subject and have been or has been. Tap a card if you need help.",
        bn: "Subject আর have been বা has been দিয়ে উত্তর দিন। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + have been or has been.", bn: "Subject + have been বা has been লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and the right helper with been. The -ing part of the sentence is ready.",
          bn: "Subject আর been-সহ সঠিক সাহায্যকারী শব্দ লিখুন। বাক্যের -ing অংশ তৈরি আছে।",
        },
        example: "We have been waiting for two hours.",
        mark: "We have been",
      },
      pick: 5,
      items: PRESENT_PC_TALK,
    },
  ],
  learned: [
    { en: "Present Perfect Continuous shows how long an action has been going on, or has just stopped.", bn: "Present Perfect Continuous দেখায় একটি কাজ কতক্ষণ ধরে চলছে, বা এইমাত্র থেমেছে।" },
    { en: "Form: have, has + been + V-ing. I, you, we, they have been · he, she, it has been.", bn: "রূপ: have, has + been + V-ing। I, you, we, they have been · he, she, it has been।" },
    { en: "Clues: how long, for, since, all day, lately, recently.", bn: "সংকেত: how long, for, since, all day, lately, recently।" },
    { en: "Bangla traps: I have studying, She have been working, I am waiting for two hours.", bn: "বাংলা ফাঁদ: I have studying, She have been working, I am waiting for two hours।" },
  ],
  realLifeTip: {
    en: "{name}, say three how-long sentences today: I have been studying since morning. I have been learning English for a year. I have been waiting for ten minutes.",
    bn: "{name}, আজ কতক্ষণ-নিয়ে তিনটি বাক্য বলুন: I have been studying since morning. I have been learning English for a year. I have been waiting for ten minutes।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Present Perfect Cont. Sentences", bn: "আমার Present Perfect Cont. বাক্য" },
    sub: { en: "How-long sentences from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার কতক্ষণ-বাক্য!" },
  },
};
