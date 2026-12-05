import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";
import { fix, helperTalk } from "./continuousHelpers.ts";
import { pastPcSlips, perfectSimpleSlips, presentPcSlips } from "./durationHelpers.ts";
import { swapItem } from "./tenseHelpers.ts";

type PickKind = "duration" | "result";

const PICK_TRAP: Readonly<Record<PickKind, Bilingual>> = {
  duration: {
    en: "How long, since and for with an action take have been + V-ing. Never am, is or are for how long.",
    bn: "কাজের সঙ্গে how long, since আর for থাকলে have been + V-ing। কতক্ষণ বোঝাতে am, is বা are নয়।",
  },
  result: {
    en: "A count, a finished result or a state Verb (know, love, own, want) takes have + V3, with no been and no -ing.",
    bn: "সংখ্যা, শেষ হওয়া ফলাফল বা অবস্থার Verb (know, love, own, want) have + V3 নেয়, been আর -ing ছাড়া।",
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
    kind === "duration"
      ? { en: `The activity and how long matter: ${answer}.`, bn: `কাজ আর কতক্ষণ গুরুত্বপূর্ণ: ${answer}।` }
      : { en: `A count, result or state takes have + V3: ${answer}.`, bn: `সংখ্যা, ফলাফল বা অবস্থায় have + V3: ${answer}।` };
  return swapItem(id, before, answer, wrong, after, bn, why, PICK_TRAP[kind]);
}

const PICK_ROWS: readonly PickRow[] = [
  { id: "Abdullah-playing", before: "Abdullah", answer: "has been playing", wrong: ["has played", "is playing"], after: "cricket since morning.", kind: "duration", bn: "আবদুল্লাহ সকাল থেকে ক্রিকেট খেলছে।" },
  { id: "i-waiting", before: "I", answer: "have been waiting", wrong: ["am waiting", "have waited"], after: "for two hours.", kind: "duration", bn: "আমি দুই ঘণ্টা ধরে অপেক্ষা করছি।" },
  { id: "Aisha-cooking", before: "Aisha", answer: "has been cooking", wrong: ["has cooked", "is cooking"], after: "all afternoon.", kind: "duration", bn: "আয়শা সারা বিকেল রান্না করছে।" },
  { id: "we-learning", before: "We", answer: "have been learning", wrong: ["are learning", "have learned"], after: "English since 2022.", kind: "duration", bn: "আমরা ২০২২ সাল থেকে ইংরেজি শিখছি।" },
  { id: "it-raining", before: "It", answer: "has been raining", wrong: ["has rained", "is raining"], after: "all day in Chattogram.", kind: "duration", bn: "চট্টগ্রামে সারা দিন বৃষ্টি হচ্ছে।" },
  { id: "they-studying", before: "They", answer: "have been studying", wrong: ["are studying", "have studied"], after: "for three hours.", kind: "duration", bn: "তারা তিন ঘণ্টা ধরে পড়ছে।" },
  { id: "Aisha-cooked", before: "Aisha", answer: "has cooked", wrong: ["has been cooking", "is cooking"], after: "three dishes today.", kind: "result", bn: "আয়শা আজ তিনটি পদ রান্না করেছে।" },
  { id: "i-written", before: "I", answer: "have written", wrong: ["have been writing", "am writing"], after: "five emails this morning.", kind: "result", bn: "আজ সকালে আমি পাঁচটি ইমেইল লিখেছি।" },
  { id: "we-known", before: "We", answer: "have known", wrong: ["have been knowing", "are knowing"], after: "Abdullah for ten years.", kind: "result", bn: "আমরা দশ বছর ধরে আবদুল্লাহকে চিনি।" },
  { id: "Abdullah-finished", before: "Abdullah", answer: "has finished", wrong: ["has been finishing", "is finishing"], after: "his homework.", kind: "result", bn: "আবদুল্লাহ তার হোমওয়ার্ক শেষ করেছে।" },
  { id: "she-owned", before: "She", answer: "has owned", wrong: ["has been owning", "is owning"], after: "this shop since 2015.", kind: "result", bn: "সে ২০১৫ সাল থেকে এই দোকানের মালিক।" },
  { id: "i-read", before: "I", answer: "have read", wrong: ["have been reading", "am reading"], after: "three chapters so far.", kind: "result", bn: "এখন পর্যন্ত আমি তিনটি অধ্যায় পড়েছি।" },
  { id: "they-loved", before: "They", answer: "have loved", wrong: ["have been loving", "are loving"], after: "cricket since childhood.", kind: "result", bn: "তারা ছোটবেলা থেকে ক্রিকেট ভালোবাসে।" },
  { id: "he-wanted", before: "He", answer: "has wanted", wrong: ["has been wanting", "is wanting"], after: "a bicycle for months.", kind: "result", bn: "সে কয়েক মাস ধরে একটি সাইকেল চায়।" },
  { id: "Aisha-made", before: "Aisha", answer: "has made", wrong: ["has been making", "is making"], after: "ten sandwiches for the picnic.", kind: "result", bn: "আয়শা পিকনিকের জন্য দশটি স্যান্ডউইচ বানিয়েছে।" },
  { id: "i-teaching", before: "I", answer: "have been teaching", wrong: ["am teaching", "have taught"], after: "Bangla and English since 2018.", kind: "duration", bn: "আমি ২০১৮ সাল থেকে বাংলা আর ইংরেজি পড়াচ্ছি।" },
];

const VS_PICK: NameSwapItem[] = PICK_ROWS.map(pick);

const VS_FIX: DoctorItem[] = [
  fix("waiting-two-hours", "আমি দুই ঘণ্টা ধরে অপেক্ষা করছি।", "I am waiting for two hours.", [
    "I have been waiting for two hours.",
    "I waiting for two hours.",
    "I was waiting for two hours.",
  ], { en: "For two hours looks back to the past: I have been waiting.", bn: "For two hours অতীতের দিকে তাকায়: I have been waiting।" }),
  fix("learning-since", "আমি ২০২০ সাল থেকে ইংরেজি শিখছি।", "I am learning English since 2020.", [
    "I have been learning English since 2020.",
    "I learn English since 2020.",
    "I have been learn English since 2020.",
  ], { en: "Since links the past to now: I have been learning.", bn: "Since অতীতকে এখনের সঙ্গে জোড়ে: I have been learning।" }),
  fix("know-since", "আমি আবদুল্লাহকে ২০১৫ সাল থেকে চিনি।", "I know Abdullah since 2015.", [
    "I have known Abdullah since 2015.",
    "I have been knowing Abdullah since 2015.",
    "I knew Abdullah since 2015.",
  ], { en: "Know is a state Verb. Use have + V3: I have known.", bn: "Know অবস্থার Verb। have + V3: I have known।" }),
  fix("been-knowing", "আমি তাকে অনেক দিন ধরে চিনি।", "I have been knowing him for a long time.", [
    "I have known him for a long time.",
    "I am knowing him for a long time.",
    "I have knew him for a long time.",
  ], { en: "State Verbs never take been + -ing: I have known him.", bn: "অবস্থার Verb-এ been + -ing হয় না: I have known him।" }),
  fix("has-studying", "সে সকাল থেকে পড়ছে।", "She has studying since morning.", [
    "She has been studying since morning.",
    "She have been studying since morning.",
    "She is studying since morning.",
  ], { en: "Do not drop been: She has been studying.", bn: "been বাদ দেবেন না: She has been studying।" }, "verb"),
  fix("been-writing-five", "আমি পাঁচটি চিঠি লিখেছি।", "I have been writing five letters.", [
    "I have written five letters.",
    "I have been wrote five letters.",
    "I am writing five letters.",
  ], { en: "A count needs the result: I have written five letters.", bn: "সংখ্যায় ফলাফল লাগে: I have written five letters।" }),
  fix("been-owning", "সে দশ বছর ধরে এই দোকানের মালিক।", "He has been owning this shop for ten years.", [
    "He has owned this shop for ten years.",
    "He is owning this shop for ten years.",
    "He has been own this shop for ten years.",
  ], { en: "Own is a state Verb: He has owned.", bn: "Own অবস্থার Verb: He has owned।" }),
  fix("playing-three-hours", "আমরা তিন ঘণ্টা ধরে ক্রিকেট খেলছি।", "We are playing cricket for three hours.", [
    "We have been playing cricket for three hours.",
    "We play cricket for three hours.",
    "We have been play cricket for three hours.",
  ], { en: "For three hours looks back to the past: have been playing.", bn: "For three hours অতীতের দিকে তাকায়: have been playing।" }),
  fix("raining-since", "সকাল থেকে বৃষ্টি হচ্ছে।", "It is raining since morning.", [
    "It has been raining since morning.",
    "It has rain since morning.",
    "It was raining since morning.",
  ], { en: "Since morning links the past to now: has been raining.", bn: "Since morning অতীতকে এখনের সঙ্গে জোড়ে: has been raining।" }),
  fix("Abdullah-waiting-me", "আবদুল্লাহ এক ঘণ্টা ধরে আমার জন্য অপেক্ষা করছে।", "Abdullah is waiting for me for an hour.", [
    "Abdullah has been waiting for me for an hour.",
    "Abdullah has waiting for me for an hour.",
    "Abdullah waits for me for an hour.",
  ], { en: "For an hour looks back to the past: has been waiting.", bn: "For an hour অতীতের দিকে তাকায়: has been waiting।" }),
];

const VS_TALK: TalkItem[] = [
  helperTalk(
    "bus-waiting",
    { en: "How long have you been waiting? Type I / We + have been.", bn: "আপনি কতক্ষণ ধরে অপেক্ষা করছেন? I / We + have been লিখুন।" },
    "waiting for the bus.",
    [["I", "have been"], ["We", "have been"], ["Aisha", "has been"], ["They", "have been"]],
    presentPcSlips,
  ),
  helperTalk(
    "emails-written",
    { en: "How many emails have you written? Type I / We + have.", bn: "আপনি কতগুলো ইমেইল লিখেছেন? I / We + have লিখুন।" },
    "written five emails.",
    [["I", "have"], ["We", "have"], ["Aisha", "has"], ["They", "have"]],
    perfectSimpleSlips,
  ),
  helperTalk(
    "known-Abdullah",
    { en: "How long have you known Abdullah? Type I / We + have.", bn: "আপনি আবদুল্লাহকে কতদিন ধরে চেনেন? I / We + have লিখুন।" },
    "known Abdullah for ten years.",
    [["I", "have"], ["We", "have"], ["Aisha", "has"], ["They", "have"]],
    perfectSimpleSlips,
  ),
  helperTalk(
    "Aisha-today",
    { en: "What has Aisha been doing today? Type She / Aisha + has been.", bn: "আয়শা আজ কী করছে? She / Aisha + has been লিখুন।" },
    "cooking since morning.",
    [["She", "has been"], ["Aisha", "has been"], ["I", "have been"], ["We", "have been"]],
    presentPcSlips,
  ),
  helperTalk(
    "dishes-cooked",
    { en: "How many dishes has Aisha cooked? Type She / Aisha + has.", bn: "আয়শা কতগুলো পদ রান্না করেছে? She / Aisha + has লিখুন।" },
    "cooked three dishes.",
    [["She", "has"], ["Aisha", "has"], ["I", "have"], ["We", "have"]],
    perfectSimpleSlips,
  ),
  helperTalk(
    "Abdullah-tired",
    { en: "Why is Abdullah so tired? Type He / Abdullah + has been.", bn: "আবদুল্লাহ এত ক্লান্ত কেন? He / Abdullah + has been লিখুন।" },
    "running since morning.",
    [["He", "has been"], ["Abdullah", "has been"], ["I", "have been"], ["We", "have been"]],
    presentPcSlips,
  ),
  helperTalk(
    "loved-cricket",
    { en: "How long have you loved cricket? Type I / We + have.", bn: "আপনি কতদিন ধরে ক্রিকেট ভালোবাসেন? I / We + have লিখুন।" },
    "loved cricket since childhood.",
    [["I", "have"], ["We", "have"], ["Abdullah", "has"], ["They", "have"]],
    perfectSimpleSlips,
  ),
  helperTalk(
    "dirty-hands",
    { en: "Why were your hands dirty? Type I / We + had been.", bn: "আপনার হাত নোংরা ছিল কেন? I / We + had been লিখুন।" },
    "working in the garden.",
    [["I", "had been"], ["We", "had been"], ["Abdullah", "had been"], ["They", "had been"]],
    pastPcSlips,
  ),
];

export const VS_SIMPLE_PLAYGROUND: Playground = {
  id: "level-8-playground-vs-simple",
  afterStepId: "level-8-step-vs-simple",
  title: { en: "Duration vs Perfect Playground", bn: "Duration vs Perfect প্লেগ্রাউন্ড" },
  topic: { en: "Duration · vs Perfect", bn: "Duration · vs Perfect" },
  rounds: [
    {
      id: "vs-pick",
      kind: "name-swap",
      title: { en: "Duration or Result?", bn: "কতক্ষণ না ফলাফল?" },
      goal: {
        en: "How long with an action takes have been + V-ing. A count, a result or a state Verb takes have + V3.",
        bn: "কাজের সঙ্গে কতক্ষণ হলে have been + V-ing। সংখ্যা, ফলাফল বা অবস্থার Verb-এ have + V3।",
      },
      instruction: { en: "Pick the right form.", bn: "সঠিক রূপ বেছে নিন।" },
      rule: {
        text: {
          en: "How long (action) = have been + V-ing. How many, done, state (know, love, own) = have + V3.",
          bn: "কতক্ষণ (কাজ) = have been + V-ing। কতগুলো, শেষ, অবস্থা (know, love, own) = have + V3।",
        },
        example: "Abdullah has been playing cricket since morning.",
        mark: "has been playing",
      },
      pick: 8,
      items: VS_PICK,
    },
    {
      id: "vs-trap",
      kind: "sentence-doctor",
      title: { en: "Bangla Duration Trap Doctor", bn: "বাংলা সময়ের ফাঁদ ডাক্তার" },
      goal: {
        en: "Bangla traps: I am waiting for two hours, I am learning since 2020, I have been knowing him, I have studying. Cure each one.",
        bn: "বাংলা ফাঁদ: I am waiting for two hours, I am learning since 2020, I have been knowing him, I have studying। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "For or since with an action: have been + V-ing. State Verb or a count: have + V3. Never am, is or are, and never drop been.",
          bn: "কাজের সঙ্গে for বা since: have been + V-ing। অবস্থার Verb বা সংখ্যা: have + V3। am, is বা are নয়, আর been বাদ নয়।",
        },
        example: "I have been waiting for two hours.",
        mark: "have been waiting",
      },
      pick: 8,
      items: VS_FIX,
    },
    {
      id: "vs-talk",
      kind: "talk",
      title: { en: "Duration vs Perfect Talk", bn: "Duration vs Perfect নিয়ে কথা" },
      goal: {
        en: "Read the question. How long needs have been or has been. How many or a state needs have or has. Tap a card if you need help.",
        bn: "প্রশ্নটি পড়ুন। কতক্ষণে have been বা has been। কতগুলো বা অবস্থায় have বা has। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + the right helper.", bn: "Subject + সঠিক সাহায্যকারী শব্দ লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and the helper the question asks for. The rest of the sentence is ready.",
          bn: "Subject আর প্রশ্ন অনুযায়ী সাহায্যকারী শব্দ লিখুন। বাক্যের বাকি অংশ তৈরি আছে।",
        },
        example: "We have been waiting for the bus.",
        mark: "We have been",
      },
      pick: 5,
      items: VS_TALK,
    },
  ],
  learned: [
    { en: "How long with an action takes have been + V-ing: I have been waiting for two hours.", bn: "কাজের সঙ্গে কতক্ষণে have been + V-ing: I have been waiting for two hours।" },
    { en: "A count, a result or a state Verb takes have + V3: I have written five emails. I have known him.", bn: "সংখ্যা, ফলাফল বা অবস্থার Verb-এ have + V3: I have written five emails। I have known him।" },
    { en: "Stative Verbs never take been + -ing: know, love, own, want, need.", bn: "অবস্থার Verb-এ কখনো been + -ing নয়: know, love, own, want, need।" },
    { en: "Bangla traps: I am waiting for two hours, I am learning since 2020, I have been knowing him.", bn: "বাংলা ফাঁদ: I am waiting for two hours, I am learning since 2020, I have been knowing him।" },
  ],
  realLifeTip: {
    en: "{name}, write two pairs today. One how long: I have been studying for two hours. One result: I have finished three chapters.",
    bn: "{name}, আজ দুই জোড়া বাক্য লিখুন। একটি কতক্ষণ: I have been studying for two hours। একটি ফলাফল: I have finished three chapters।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Duration vs Perfect Sentences", bn: "আমার Duration vs Perfect বাক্য" },
    sub: { en: "Choices from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার বেছে নেওয়া বাক্য!" },
  },
};
