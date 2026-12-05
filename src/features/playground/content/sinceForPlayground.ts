import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";
import { fix, helperTalk } from "./continuousHelpers.ts";
import { sinceForSlips } from "./durationHelpers.ts";
import { swapItem } from "./tenseHelpers.ts";

type PickKind = "since" | "for";

const PICK_TRAP: Readonly<Record<PickKind, Bilingual>> = {
  since: {
    en: "A starting point (2020, morning, Monday, nine o'clock, I was a child) takes since. Not for, and not ago.",
    bn: "শুরুর সময় (2020, morning, Monday, nine o'clock, I was a child) since নেয়। for নয়, ago-ও নয়।",
  },
  for: {
    en: "A length of time (two hours, three years, a week) takes for. Not since, and not ago.",
    bn: "সময়ের দৈর্ঘ্য (two hours, three years, a week) for নেয়। since নয়, ago-ও নয়।",
  },
};

type PickRow = {
  id: string;
  before: string;
  answer: PickKind;
  after: string;
  bn: string;
};

function pick({ id, before, answer, after, bn }: PickRow): NameSwapItem {
  const wrong: readonly [string, string] = answer === "since" ? ["for", "ago"] : ["since", "ago"];
  const why: Bilingual =
    answer === "since"
      ? { en: `${after.replace(/[.,!?]+$/, "")} is a starting point, so use since.`, bn: `${after.replace(/[.,!?]+$/, "")} শুরুর সময়, তাই since।` }
      : { en: `${after.replace(/[.,!?]+$/, "")} is a length of time, so use for.`, bn: `${after.replace(/[.,!?]+$/, "")} সময়ের দৈর্ঘ্য, তাই for।` };
  return swapItem(id, before, answer, wrong, after, bn, why, PICK_TRAP[answer]);
}

const PICK_ROWS: readonly PickRow[] = [
  { id: "morning", before: "Abdullah has been playing cricket", answer: "since", after: "morning.", bn: "আবদুল্লাহ সকাল থেকে ক্রিকেট খেলছে।" },
  { id: "two-hours", before: "I have been waiting", answer: "for", after: "two hours.", bn: "আমি দুই ঘণ্টা ধরে অপেক্ষা করছি।" },
  { id: "year-2020", before: "We have lived in Dhaka", answer: "since", after: "2020.", bn: "আমরা ২০২০ সাল থেকে ঢাকায় আছি।" },
  { id: "three-years", before: "Aisha has been teaching", answer: "for", after: "three years.", bn: "আয়শা তিন বছর ধরে পড়াচ্ছে।" },
  { id: "monday", before: "It has been raining", answer: "since", after: "Monday.", bn: "সোমবার থেকে বৃষ্টি হচ্ছে।" },
  { id: "an-hour", before: "They have been cooking", answer: "for", after: "an hour.", bn: "তারা এক ঘণ্টা ধরে রান্না করছে।" },
  { id: "nine", before: "We have been studying", answer: "since", after: "nine o'clock.", bn: "আমরা নয়টা থেকে পড়ছি।" },
  { id: "a-week", before: "Abdullah has been ill", answer: "for", after: "a week.", bn: "আবদুল্লাহ এক সপ্তাহ ধরে অসুস্থ।" },
  { id: "child", before: "I have loved cricket", answer: "since", after: "I was a child.", bn: "আমি ছোটবেলা থেকে ক্রিকেট ভালোবাসি।" },
  { id: "ten-minutes", before: "She has been waiting", answer: "for", after: "ten minutes.", bn: "সে দশ মিনিট ধরে অপেক্ষা করছে।" },
  { id: "january", before: "I have been learning IELTS", answer: "since", after: "January.", bn: "আমি জানুয়ারি থেকে IELTS শিখছি।" },
  { id: "long-time", before: "We have known Aisha", answer: "for", after: "a long time.", bn: "আমরা অনেক দিন ধরে আয়েশাকে চিনি।" },
  { id: "eid", before: "Abdullah has been in Sylhet", answer: "since", after: "Eid.", bn: "আবদুল্লাহ ঈদ থেকে সিলেটে আছে।" },
  { id: "ten-years", before: "My father has been working here", answer: "for", after: "ten years.", bn: "আমার বাবা দশ বছর ধরে এখানে কাজ করছেন।" },
  { id: "six", before: "The boys have been running", answer: "since", after: "six o'clock.", bn: "ছেলেরা ছয়টা থেকে দৌড়াচ্ছে।" },
  { id: "three-hours", before: "Aisha has been sleeping", answer: "for", after: "three hours.", bn: "আয়শা তিন ঘণ্টা ধরে ঘুমাচ্ছে।" },
];

const SF_PICK: NameSwapItem[] = PICK_ROWS.map(pick);

const SF_FIX: DoctorItem[] = [
  fix("three-years", "আমি তিন বছর ধরে এখানে কাজ করছি।", "I have been working here since three years.", [
    "I have been working here for three years.",
    "I am working here for three years.",
    "I have working here for three years.",
  ], { en: "Three years is a length: for three years.", bn: "Three years একটি দৈর্ঘ্য: for three years।" }),
  fix("for-2020", "সে ২০২০ সাল থেকে ঢাকায় আছে।", "She has lived in Dhaka for 2020.", [
    "She has lived in Dhaka since 2020.",
    "She lives in Dhaka since 2020.",
    "She has live in Dhaka since 2020.",
  ], { en: "2020 is a starting point: since 2020.", bn: "২০২০ একটি শুরুর সময়: since 2020।" }),
  fix("for-morning", "আমরা সকাল থেকে অপেক্ষা করছি।", "We have been waiting for morning.", [
    "We have been waiting since morning.",
    "We are waiting since morning.",
    "We have waiting since morning.",
  ], { en: "Morning is a starting point: since morning.", bn: "Morning একটি শুরুর সময়: since morning।" }),
  fix("since-two-hours", "আবদুল্লাহ দুই ঘণ্টা ধরে খেলছে।", "Abdullah has been playing since two hours.", [
    "Abdullah has been playing for two hours.",
    "Abdullah is playing for two hours.",
    "Abdullah has playing for two hours.",
  ], { en: "Two hours is a length: for two hours.", bn: "Two hours একটি দৈর্ঘ্য: for two hours।" }),
  fix("since-a-week", "আয়শা এক সপ্তাহ ধরে অসুস্থ।", "Aisha has been ill since a week.", [
    "Aisha has been ill for a week.",
    "Aisha is ill for a week.",
    "Aisha has ill for a week.",
  ], { en: "A week is a length: for a week.", bn: "A week একটি দৈর্ঘ্য: for a week।" }),
  fix("for-monday", "আমি সোমবার থেকে পড়ছি।", "I have been studying for Monday.", [
    "I have been studying since Monday.",
    "I am studying since Monday.",
    "I have studying since Monday.",
  ], { en: "Monday is a starting point: since Monday.", bn: "Monday একটি শুরুর সময়: since Monday।" }),
  fix("since-ten-minutes", "তারা দশ মিনিট ধরে অপেক্ষা করছে।", "They have been waiting since ten minutes.", [
    "They have been waiting for ten minutes.",
    "They are waiting for ten minutes.",
    "They has been waiting for ten minutes.",
  ], { en: "Ten minutes is a length: for ten minutes.", bn: "Ten minutes একটি দৈর্ঘ্য: for ten minutes।" }),
  fix("child", "আমি ছোটবেলা থেকে ক্রিকেট খেলছি।", "I have been playing cricket for I was a child.", [
    "I have been playing cricket since I was a child.",
    "I have been playing cricket since I am a child.",
    "I am playing cricket since I was a child.",
  ], { en: "A starting event takes since: since I was a child.", bn: "শুরুর ঘটনায় since: since I was a child।" }),
  fix("five-years", "আমরা পাঁচ বছর ধরে এই স্কুলে পড়ছি।", "We have been studying at this school since five years.", [
    "We have been studying at this school for five years.",
    "We study at this school for five years.",
    "We have studying at this school for five years.",
  ], { en: "Five years is a length: for five years.", bn: "Five years একটি দৈর্ঘ্য: for five years।" }),
  fix("six-oclock", "আবদুল্লাহ ছয়টা থেকে জেগে আছে।", "Abdullah has been awake for six o'clock.", [
    "Abdullah has been awake since six o'clock.",
    "Abdullah is awake since six o'clock.",
    "Abdullah has awake since six o'clock.",
  ], { en: "Six o'clock is a starting point: since six o'clock.", bn: "Six o'clock একটি শুরুর সময়: since six o'clock।" }),
  fix("ago-reached", "আমি দুই ঘণ্টা আগে পৌঁছেছি।", "I have reached two hours ago.", [
    "I reached two hours ago.",
    "I have been reaching two hours ago.",
    "I had reached two hours ago.",
  ], { en: "Ago closes the time. Use Past Simple: I reached.", bn: "Ago সময় বন্ধ করে। Past Simple: I reached।" }),
  fix("know-Aisha", "আমি তিন বছর ধরে আয়েশাকে চিনি।", "I know Aisha since three years.", [
    "I have known Aisha for three years.",
    "I have known Aisha since three years.",
    "I have been knowing Aisha for three years.",
  ], { en: "A length up to now takes have known and for: for three years.", bn: "এখন পর্যন্ত দৈর্ঘ্যে have known আর for: for three years।" }),
];

const SF_TALK: TalkItem[] = [
  helperTalk(
    "living-dhaka",
    { en: "Since when have you been living in Dhaka? Type I / We + have been.", bn: "আপনি কবে থেকে ঢাকায় থাকছেন? I / We + have been লিখুন।" },
    "living in Dhaka since 2019.",
    [["I", "have been"], ["We", "have been"], ["Aisha", "has been"], ["They", "have been"]],
    sinceForSlips,
  ),
  helperTalk(
    "Abdullah-three-hours",
    { en: "How long has Abdullah been playing? Type He / Abdullah + has been.", bn: "আবদুল্লাহ কতক্ষণ ধরে খেলছে? He / Abdullah + has been লিখুন।" },
    "playing cricket for three hours.",
    [["He", "has been"], ["Abdullah", "has been"], ["I", "have been"], ["We", "have been"]],
    sinceForSlips,
  ),
  helperTalk(
    "studying-today",
    { en: "How long have you been studying today? Type I / We + have been.", bn: "আজ আপনি কতক্ষণ ধরে পড়ছেন? I / We + have been লিখুন।" },
    "studying for two hours.",
    [["I", "have been"], ["We", "have been"], ["Abdullah", "has been"], ["They", "have been"]],
    sinceForSlips,
  ),
  helperTalk(
    "Aisha-cooking",
    { en: "Since when has Aisha been cooking? Type She / Aisha + has been.", bn: "আয়শা কখন থেকে রান্না করছে? She / Aisha + has been লিখুন।" },
    "cooking since morning.",
    [["She", "has been"], ["Aisha", "has been"], ["I", "have been"], ["My mother", "has been"]],
    sinceForSlips,
  ),
  helperTalk(
    "waiting-here",
    { en: "How long have you been waiting here? Type I / We + have been.", bn: "আপনি এখানে কতক্ষণ ধরে অপেক্ষা করছেন? I / We + have been লিখুন।" },
    "waiting here for ten minutes.",
    [["I", "have been"], ["We", "have been"], ["Aisha", "has been"], ["They", "have been"]],
    sinceForSlips,
  ),
  helperTalk(
    "friends-four",
    { en: "Since when have your friends been playing? Type They / My friends + have been.", bn: "আপনার বন্ধুরা কখন থেকে খেলছে? They / My friends + have been লিখুন।" },
    "playing since four o'clock.",
    [["They", "have been"], ["My friends", "have been"], ["We", "have been"], ["I", "have been"]],
    sinceForSlips,
  ),
  helperTalk(
    "brother-work",
    { en: "How long has your brother been working? Type He / My brother + has been.", bn: "আপনার ভাই কতদিন ধরে কাজ করছে? He / My brother + has been লিখুন।" },
    "working in Dhaka for five years.",
    [["He", "has been"], ["My brother", "has been"], ["Abdullah", "has been"], ["She", "has been"]],
    sinceForSlips,
  ),
  helperTalk(
    "ielts-january",
    { en: "Since when have you been learning IELTS? Type I / We + have been.", bn: "আপনি কবে থেকে IELTS শিখছেন? I / We + have been লিখুন।" },
    "learning IELTS since January.",
    [["I", "have been"], ["We", "have been"], ["Abdullah", "has been"], ["They", "have been"]],
    sinceForSlips,
  ),
];

export const SINCE_FOR_PLAYGROUND: Playground = {
  id: "level-8-playground-since-for",
  afterStepId: "level-8-step-since-for",
  title: { en: "Since · For Playground", bn: "Since · For প্লেগ্রাউন্ড" },
  topic: { en: "Since · For", bn: "Since · For" },
  rounds: [
    {
      id: "sf-pick",
      kind: "name-swap",
      title: { en: "Since or For?", bn: "Since না For?" },
      goal: {
        en: "Look at the time word. A starting point takes since. A length of time takes for.",
        bn: "সময়ের শব্দটি দেখুন। শুরুর সময়ে since। সময়ের দৈর্ঘ্যে for।",
      },
      instruction: { en: "Pick since or for.", bn: "since বা for বেছে নিন।" },
      rule: {
        text: {
          en: "Since + a point (2020, morning, Monday). For + a length (two hours, three years, a week).",
          bn: "Since + বিন্দু (2020, morning, Monday)। For + দৈর্ঘ্য (two hours, three years, a week)।",
        },
        example: "I have been waiting for two hours.",
        mark: "for",
      },
      pick: 8,
      items: SF_PICK,
    },
    {
      id: "sf-trap",
      kind: "sentence-doctor",
      title: { en: "Since · For Trap Doctor", bn: "Since · For ফাঁদ ডাক্তার" },
      goal: {
        en: "Bangla traps: since three years, for 2020, for morning, since two hours. Cure each one.",
        bn: "বাংলা ফাঁদ: since three years, for 2020, for morning, since two hours। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "Ask: point or length? A point takes since. A length takes for. Keep have been + V-ing.",
          bn: "জিজ্ঞেস করুন: বিন্দু না দৈর্ঘ্য? বিন্দুতে since। দৈর্ঘ্যে for। have been + V-ing রাখুন।",
        },
        example: "She has lived in Dhaka since 2020.",
        mark: "since 2020",
      },
      pick: 8,
      items: SF_FIX,
    },
    {
      id: "sf-talk",
      kind: "talk",
      title: { en: "Since · For Talk", bn: "Since · For নিয়ে কথা" },
      goal: {
        en: "Answer how long or since when. Type the Subject and have been or has been. Tap a card if you need help.",
        bn: "কতক্ষণ বা কখন থেকে-র উত্তর দিন। Subject আর have been বা has been লিখুন। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + have been or has been.", bn: "Subject + have been বা has been লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and the right helper with been. The since or for part is ready.",
          bn: "Subject আর been-সহ সঠিক সাহায্যকারী শব্দ লিখুন। since বা for অংশ তৈরি আছে।",
        },
        example: "We have been waiting for ten minutes.",
        mark: "We have been",
      },
      pick: 5,
      items: SF_TALK,
    },
  ],
  learned: [
    { en: "Since gives the starting point: since 2020, since morning, since Monday.", bn: "Since শুরুর সময় দেয়: since 2020, since morning, since Monday।" },
    { en: "For gives the length: for two hours, for three years, for a week.", bn: "For দৈর্ঘ্য দেয়: for two hours, for three years, for a week।" },
    { en: "Both work with have been + V-ing and have + V3. Never use ago with have or has.", bn: "দুটিই have been + V-ing আর have + V3-এর সঙ্গে চলে। have বা has-এর সঙ্গে ago নয়।" },
    { en: "Bangla traps: since three years, for 2020, for morning.", bn: "বাংলা ফাঁদ: since three years, for 2020, for morning।" },
  ],
  realLifeTip: {
    en: "{name}, write one pair today. A point: I have been studying since morning. A length: I have been studying for three hours.",
    bn: "{name}, আজ এক জোড়া বাক্য লিখুন। একটি বিন্দু: I have been studying since morning। একটি দৈর্ঘ্য: I have been studying for three hours।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Since · For Sentences", bn: "আমার Since · For বাক্য" },
    sub: { en: "Time lines from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার সময়ের বাক্য!" },
  },
};
