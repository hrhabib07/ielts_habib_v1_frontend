import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";
import { fix, helperTalk } from "./continuousHelpers.ts";
import { pastPcSlips } from "./durationHelpers.ts";
import { swapItem } from "./tenseHelpers.ts";

type PickKind = "had" | "been" | "ing" | "order";

const PICK_TRAP: Readonly<Record<PickKind, Bilingual>> = {
  had: {
    en: "The earlier background takes had been + V-ing for every Subject. Not have been, has been, was or were.",
    bn: "আগের পটভূমিতে সব Subject-এর জন্য had been + V-ing। have been, has been, was বা were নয়।",
  },
  been: {
    en: "Never drop been. Past Perfect Continuous is had + been + V-ing, not had + be or being.",
    bn: "been কখনো বাদ দেবেন না। Past Perfect Continuous হলো had + been + V-ing, had + be বা being নয়।",
  },
  ing: {
    en: "After had been the Verb ends in -ing: waiting, running, cooking. Not the plain Verb or the past form.",
    bn: "had been-এর পরে Verb -ing দিয়ে শেষ হয়: waiting, running, cooking। সাধারণ রূপ বা অতীত রূপ নয়।",
  },
  order: {
    en: "With when, before and by the time, the earlier background takes had been + V-ing. The later event stays Past Simple.",
    bn: "when, before আর by the time-এর সঙ্গে আগের পটভূমিতে had been + V-ing। পরের ঘটনা Past Simple থাকে।",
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
    kind === "been"
      ? { en: "After had the next word is been, then the -ing Verb.", bn: "had-এর পরে আসে been, তারপর -ing Verb।" }
      : kind === "ing"
        ? { en: `After had been the Verb takes -ing: ${answer}.`, bn: `had been-এর পরে Verb-এ -ing: ${answer}।` }
        : { en: `${answer} shows the background that was going on first.`, bn: `${answer} যে পটভূমি আগে চলছিল তা দেখায়।` };
  return swapItem(id, before, answer, wrong, after, bn, why, PICK_TRAP[kind]);
}

const PICK_ROWS: readonly PickRow[] = [
  { id: "Abdullah-tired", before: "Abdullah was tired because he", answer: "had been", wrong: ["has been", "was"], after: "running.", kind: "had", bn: "আবদুল্লাহ ক্লান্ত ছিল কারণ সে দৌড়াচ্ছিল।" },
  { id: "road-wet", before: "The road was wet because it", answer: "had been", wrong: ["has been", "was"], after: "raining all night.", kind: "had", bn: "রাস্তা ভেজা ছিল কারণ সারা রাত বৃষ্টি হচ্ছিল।" },
  { id: "Aisha-cooking", before: "Aisha", answer: "had been", wrong: ["has been", "were"], after: "cooking since morning.", kind: "had", bn: "আয়শা সকাল থেকে রান্না করছিল।" },
  { id: "we-waiting", before: "We", answer: "had been", wrong: ["have been", "was"], after: "waiting for an hour.", kind: "had", bn: "আমরা এক ঘণ্টা ধরে অপেক্ষা করছিলাম।" },
  { id: "they-playing", before: "They", answer: "had been", wrong: ["have been", "was"], after: "playing in the rain.", kind: "had", bn: "তারা বৃষ্টিতে খেলছিল।" },
  { id: "i-studying", before: "I", answer: "had been", wrong: ["have been", "were"], after: "studying all night.", kind: "had", bn: "আমি সারা রাত পড়ছিলাম।" },
  { id: "i-had-been", before: "I had", answer: "been", wrong: ["be", "being"], after: "waiting for Abdullah.", kind: "been", bn: "আমি আবদুল্লাহর জন্য অপেক্ষা করছিলাম।" },
  { id: "she-had-been", before: "She had", answer: "been", wrong: ["be", "being"], after: "working in the bazar.", kind: "been", bn: "সে বাজারে কাজ করছিল।" },
  { id: "they-had-been", before: "They had", answer: "been", wrong: ["be", "being"], after: "playing cricket since morning.", kind: "been", bn: "তারা সকাল থেকে ক্রিকেট খেলছিল।" },
  { id: "he-had-been", before: "He had", answer: "been", wrong: ["be", "being"], after: "sleeping for two hours.", kind: "been", bn: "সে দুই ঘণ্টা ধরে ঘুমাচ্ছিল।" },
  { id: "she-waiting", before: "She had been", answer: "waiting", wrong: ["waited", "wait"], after: "for an hour.", kind: "ing", bn: "সে এক ঘণ্টা ধরে অপেক্ষা করছিল।" },
  { id: "Abdullah-running", before: "Abdullah had been", answer: "running", wrong: ["ran", "runned"], after: "before the match.", kind: "ing", bn: "খেলার আগে আবদুল্লাহ দৌড়াচ্ছিল।" },
  { id: "Aisha-cooking-ing", before: "Aisha had been", answer: "cooking", wrong: ["cooked", "cook"], after: "rice for the guests.", kind: "ing", bn: "আয়শা অতিথিদের জন্য ভাত রান্না করছিল।" },
  { id: "we-writing", before: "We had been", answer: "writing", wrong: ["wrote", "written"], after: "letters all afternoon.", kind: "ing", bn: "আমরা সারা বিকেল চিঠি লিখছিলাম।" },
  { id: "teacher-arrived", before: "When the teacher arrived, we", answer: "had been waiting", wrong: ["have been waiting", "were wait"], after: "for an hour.", kind: "order", bn: "শিক্ষক আসার সময় আমরা এক ঘণ্টা ধরে অপেক্ষা করছিলাম।" },
  { id: "before-called", before: "Before I called Aisha, she", answer: "had been studying", wrong: ["has been studying", "had studying"], after: "for two hours.", kind: "order", bn: "আমি আয়েশাকে ফোন করার আগে সে দুই ঘণ্টা ধরে পড়ছিল।" },
  { id: "by-the-time", before: "By the time Abdullah came, the boys", answer: "had been playing", wrong: ["have been playing", "had playing"], after: "for hours.", kind: "order", bn: "আবদুল্লাহ আসার আগেই ছেলেরা কয়েক ঘণ্টা ধরে খেলছিল।" },
];

const PASTPC_PICK: NameSwapItem[] = PICK_ROWS.map(pick);

const PASTPC_FIX: DoctorItem[] = [
  fix("i-had-waiting", "আমি এক ঘণ্টা ধরে অপেক্ষা করছিলাম।", "I had waiting for an hour.", [
    "I had been waiting for an hour.",
    "I had been wait for an hour.",
    "I was been waiting for an hour.",
  ], { en: "Do not drop been: I had been waiting.", bn: "been বাদ দেবেন না: I had been waiting।" }, "verb"),
  fix("she-has-been-waiting", "আমি পৌঁছানোর সময় সে অপেক্ষা করছিল।", "She has been waiting when I arrived.", [
    "She had been waiting when I arrived.",
    "She have been waiting when I arrived.",
    "She had waiting when I arrived.",
  ], { en: "A past story takes had been, not has been: She had been waiting.", bn: "অতীতের গল্পে had been, has been নয়: She had been waiting।" }),
  fix("they-had-been-play", "বৃষ্টির আগে তারা খেলছিল।", "They had been play before it rained.", [
    "They had been playing before it rained.",
    "They had been played before it rained.",
    "They have been playing before it rained.",
  ], { en: "After had been use V-ing: playing.", bn: "had been-এর পরে V-ing: playing।" }),
  fix("Abdullah-tired", "আবদুল্লাহ ক্লান্ত ছিল কারণ সে দৌড়াচ্ছিল।", "Abdullah was tired because he has been running.", [
    "Abdullah was tired because he had been running.",
    "Abdullah was tired because he had running.",
    "Abdullah was tired because he was been running.",
  ], { en: "The running came before the tiredness, both in the past: had been running.", bn: "দৌড়ানো ক্লান্তির আগে, দুটিই অতীতে: had been running।" }),
  fix("we-studying", "শিক্ষক আসার আগে আমরা এক ঘণ্টা ধরে পড়ছিলাম।", "We have been studying for an hour before the teacher came.", [
    "We had been studying for an hour before the teacher came.",
    "We had studying for an hour before the teacher came.",
    "We has been studying for an hour before the teacher came.",
  ], { en: "Before the teacher came is past, so use had been studying.", bn: "Before the teacher came অতীতের, তাই had been studying।" }),
  fix("road-wet", "সারা রাত বৃষ্টি হচ্ছিল, তাই রাস্তা ভেজা ছিল।", "The road was wet because it has been raining all night.", [
    "The road was wet because it had been raining all night.",
    "The road was wet because it had raining all night.",
    "The road was wet because it had been rain all night.",
  ], { en: "Both are past, and the rain came first: had been raining.", bn: "দুটিই অতীত, আর বৃষ্টি আগে: had been raining।" }),
  fix("Aisha-cooking", "আয়শা সকাল থেকে রান্না করছিল।", "Aisha had been cooked since morning.", [
    "Aisha had been cooking since morning.",
    "Aisha have been cooking since morning.",
    "Aisha had cooking since morning.",
  ], { en: "After had been use V-ing: cooking.", bn: "had been-এর পরে V-ing: cooking।" }),
  fix("he-had-be-working", "ক্রিকেট খেলার আগে সে সারা দিন কাজ করছিল।", "He had been work all day before the match.", [
    "He had been working all day before the match.",
    "He had been worked all day before the match.",
    "He had working all day before the match.",
  ], { en: "After had been use V-ing: working.", bn: "had been-এর পরে V-ing: working।" }),
  fix("before-called", "আমি ফোন করার আগে সে অনেকক্ষণ ধরে অপেক্ষা করছিল।", "Before I called, she has been waiting for a long time.", [
    "Before I called, she had been waiting for a long time.",
    "Before I called, she had waiting for a long time.",
    "Before I called, she was been waiting for a long time.",
  ], { en: "Waiting came before the call, both past: had been waiting.", bn: "অপেক্ষা ফোনের আগে, দুটিই অতীত: had been waiting।" }),
  fix("he-sleeping", "আমি আসার আগে সে দুই ঘণ্টা ধরে ঘুমাচ্ছিল।", "He had be sleeping for two hours before I came.", [
    "He had been sleeping for two hours before I came.",
    "He had been sleep for two hours before I came.",
    "He has been sleeping for two hours before I came.",
  ], { en: "The helper is been, not be: had been sleeping.", bn: "সাহায্যকারী শব্দ been, be নয়: had been sleeping।" }),
];

const PASTPC_TALK: TalkItem[] = [
  helperTalk(
    "Abdullah-tired",
    { en: "Why was Abdullah tired? Type He / Abdullah + had been.", bn: "আবদুল্লাহ ক্লান্ত ছিল কেন? He / Abdullah + had been লিখুন।" },
    "running before the match.",
    [["He", "had been"], ["Abdullah", "had been"], ["I", "had been"], ["We", "had been"]],
    pastPcSlips,
  ),
  helperTalk(
    "class-waiting",
    { en: "What had the class been doing when the teacher arrived? Type They / The class + had been.", bn: "শিক্ষক আসার সময় ক্লাস কী করছিল? They / The class + had been লিখুন।" },
    "waiting for an hour.",
    [["They", "had been"], ["The class", "had been"], ["We", "had been"], ["I", "had been"]],
    pastPcSlips,
  ),
  helperTalk(
    "Aisha-tired",
    { en: "Why was Aisha tired? Type She / Aisha + had been.", bn: "আয়শা ক্লান্ত ছিল কেন? She / Aisha + had been লিখুন।" },
    "working in the bazar all day.",
    [["She", "had been"], ["Aisha", "had been"], ["I", "had been"], ["They", "had been"]],
    pastPcSlips,
  ),
  helperTalk(
    "muddy-shoes",
    { en: "Why were your shoes muddy? Type I / We + had been.", bn: "আপনার জুতা কাদামাখা ছিল কেন? I / We + had been লিখুন।" },
    "playing football in the field.",
    [["I", "had been"], ["We", "had been"], ["Abdullah", "had been"], ["They", "had been"]],
    pastPcSlips,
  ),
  helperTalk(
    "waiting-Abdullah",
    { en: "How long had you been waiting when Abdullah came? Type I / We + had been.", bn: "আবদুল্লাহ আসার সময় আপনি কতক্ষণ ধরে অপেক্ষা করছিলেন? I / We + had been লিখুন।" },
    "waiting for an hour.",
    [["I", "had been"], ["We", "had been"], ["Aisha", "had been"], ["They", "had been"]],
    pastPcSlips,
  ),
  helperTalk(
    "hot-kitchen",
    { en: "Why was the kitchen so hot? Type She / My mother + had been.", bn: "রান্নাঘর এত গরম ছিল কেন? She / My mother + had been লিখুন।" },
    "cooking since morning.",
    [["She", "had been"], ["My mother", "had been"], ["Aisha", "had been"], ["I", "had been"]],
    pastPcSlips,
  ),
  helperTalk(
    "dead-phone",
    { en: "Why was Abdullah's phone dead? Type He / Abdullah + had been.", bn: "আবদুল্লাহর ফোন বন্ধ ছিল কেন? He / Abdullah + had been লিখুন।" },
    "using it all day.",
    [["He", "had been"], ["Abdullah", "had been"], ["I", "had been"], ["We", "had been"]],
    pastPcSlips,
  ),
  helperTalk(
    "hungry-boys",
    { en: "Why were the boys hungry? Type They / The boys + had been.", bn: "ছেলেরা ক্ষুধার্ত ছিল কেন? They / The boys + had been লিখুন।" },
    "playing cricket since morning.",
    [["They", "had been"], ["The boys", "had been"], ["We", "had been"], ["I", "had been"]],
    pastPcSlips,
  ),
];

export const PAST_PC_PLAYGROUND: Playground = {
  id: "level-8-playground-past-pc",
  afterStepId: "level-8-step-past-pc",
  title: { en: "Past Perfect Cont. Playground", bn: "Past Perfect Cont. প্লেগ্রাউন্ড" },
  topic: { en: "Past Perfect Cont.", bn: "Past Perfect Cont." },
  rounds: [
    {
      id: "pastpc-pick",
      kind: "name-swap",
      title: { en: "Pick had been, V-ing", bn: "had been, V-ing বেছে নিন" },
      goal: {
        en: "A background that was going on before a past moment takes had been + V-ing. Keep been and use -ing.",
        bn: "অতীতের একটি মুহূর্তের আগে চলতে থাকা পটভূমিতে had been + V-ing। been রাখুন আর -ing দিন।",
      },
      instruction: { en: "Pick the missing word.", bn: "বাদ পড়া শব্দটি বেছে নিন।" },
      rule: {
        text: {
          en: "Past Perfect Continuous = had been + V-ing, the same for every Subject.",
          bn: "Past Perfect Continuous = had been + V-ing, সব Subject-এর জন্য একই।",
        },
        example: "Abdullah had been running before the match.",
        mark: "had been",
      },
      pick: 8,
      items: PASTPC_PICK,
    },
    {
      id: "pastpc-trap",
      kind: "sentence-doctor",
      title: { en: "Past Trap Doctor", bn: "অতীতের ফাঁদ ডাক্তার" },
      goal: {
        en: "Bangla traps: I had waiting, She has been waiting when I arrived, had been play. Cure each one.",
        bn: "বাংলা ফাঁদ: I had waiting, She has been waiting when I arrived, had been play। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "Past story: had been + V-ing. Keep been, use had not has or have, and end with -ing.",
          bn: "অতীতের গল্প: had been + V-ing। been রাখুন, has বা have নয় had ব্যবহার করুন, আর -ing দিয়ে শেষ করুন।",
        },
        example: "She had been waiting when I arrived.",
        mark: "had been waiting",
      },
      pick: 8,
      items: PASTPC_FIX,
    },
    {
      id: "pastpc-talk",
      kind: "talk",
      title: { en: "Past Perfect Cont. Talk", bn: "Past Perfect Cont. নিয়ে কথা" },
      goal: {
        en: "Explain what was going on before. Type the Subject and had been. Tap a card if you need help.",
        bn: "আগে কী চলছিল তা বলুন। Subject আর had been লিখুন। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + had been.", bn: "Subject + had been লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and had been. The -ing part of the sentence is ready.",
          bn: "Subject আর had been লিখুন। বাক্যের -ing অংশ তৈরি আছে।",
        },
        example: "We had been waiting for an hour.",
        mark: "We had been",
      },
      pick: 5,
      items: PASTPC_TALK,
    },
  ],
  learned: [
    { en: "Past Perfect Continuous shows how long an action had been going on before a past moment.", bn: "Past Perfect Continuous দেখায় অতীতের একটি মুহূর্তের আগে একটি কাজ কতক্ষণ ধরে চলছিল।" },
    { en: "Form: had been + V-ing, the same for every Subject.", bn: "রূপ: had been + V-ing, সব Subject-এর জন্য একই।" },
    { en: "It gives the background for a result: Abdullah was tired because he had been running.", bn: "এটি ফলাফলের পটভূমি দেয়: Abdullah was tired because he had been running।" },
    { en: "Bangla traps: I had waiting, She has been waiting when I arrived, had been play.", bn: "বাংলা ফাঁদ: I had waiting, She has been waiting when I arrived, had been play।" },
  ],
  realLifeTip: {
    en: "{name}, explain one past mood today: I was tired because I had been studying. Abdullah was wet because he had been playing in the rain.",
    bn: "{name}, আজ অতীতের একটি অবস্থার কারণ বলুন: I was tired because I had been studying. Abdullah was wet because he had been playing in the rain।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Past Perfect Cont. Sentences", bn: "আমার Past Perfect Cont. বাক্য" },
    sub: { en: "Backgrounds from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার পটভূমি!" },
  },
};
