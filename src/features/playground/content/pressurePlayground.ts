import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";
import { fix } from "./continuousHelpers.ts";
import { MIX_HINTS, mixTalk, type PickGuide, type PickRow, pickBuilder, slip } from "./mixHelpers.ts";

type PressureKind = "finished" | "linked" | "story" | "if" | "reported";

const guide = (why: Bilingual): PickGuide => ({ why, trap: why });

const GUIDES: Readonly<Record<PressureKind, PickGuide>> = {
  finished: guide({
    en: "A finished time (yesterday, last night, in 2018) takes Past Simple. Never have or has + V3.",
    bn: "শেষ হওয়া সময় (yesterday, last night, in 2018) Past Simple নেয়। have বা has + V3 কখনো নয়।",
  }),
  linked: guide({
    en: "Since, for, yet and so far link the past to now: have, has + V3 or been + V-ing. Not am, is, are.",
    bn: "Since, for, yet আর so far অতীতকে এখনের সঙ্গে জোড়ে: have, has + V3 বা been + V-ing। am, is, are নয়।",
  }),
  story: guide({
    en: "Once a story is in the past, keep it in the past until the time truly changes.",
    bn: "গল্প অতীতে শুরু হলে সময় সত্যিই না বদলানো পর্যন্ত অতীতেই রাখুন।",
  }),
  if: guide({
    en: "After if or when for the future, use the present. The result takes will.",
    bn: "ভবিষ্যতের if বা when-এর পরে present। ফলাফলে will।",
  }),
  reported: guide({
    en: "When you report an earlier moment in a past story, keep it past: He said he was tired.",
    bn: "অতীতের গল্পে আগের কথা বলতে অতীত রাখুন: He said he was tired।",
  }),
};

const pick = pickBuilder<PressureKind>(GUIDES);

const PICK_ROWS: readonly PickRow<PressureKind>[] = [
  { id: "went-bazar", before: "I", answer: "went", wrong: ["have gone", "go"], after: "to the bazar yesterday.", kind: "finished", bn: "আমি গতকাল বাজারে গিয়েছিলাম।" },
  { id: "Aisha-been", before: "Aisha", answer: "has been", wrong: ["is", "was"], after: "here since morning.", kind: "linked", bn: "আয়শা সকাল থেকে এখানে আছে।" },
  { id: "if-rains", before: "If it", answer: "rains", wrong: ["will rain", "would rain"], after: "tomorrow, we will cancel the match.", kind: "if", bn: "আগামীকাল বৃষ্টি হলে আমরা ম্যাচ বাতিল করব।" },
  { id: "turned-on", before: "Abdullah opened the door and then he", answer: "turned on", wrong: ["turns on", "has turned on"], after: "the light.", kind: "story", bn: "আবদুল্লাহ দরজা খুলল, তারপর বাতি জ্বালাল।" },
  { id: "said-was", before: "Abdullah said he", answer: "was", wrong: ["will be", "has been"], after: "tired, so he went home.", kind: "reported", bn: "আবদুল্লাহ বলল সে ক্লান্ত, তাই সে বাসায় গেল।" },
  { id: "known-ten", before: "I", answer: "have known", wrong: ["know", "knew"], after: "Abdullah for ten years.", kind: "linked", bn: "আমি দশ বছর ধরে আবদুল্লাহকে চিনি।" },
  { id: "took-exam", before: "We", answer: "took", wrong: ["have taken", "take"], after: "the exam last Sunday.", kind: "finished", bn: "আমরা গত রবিবার পরীক্ষা দিয়েছিলাম।" },
  { id: "when-reach", before: "I will call you when I", answer: "reach", wrong: ["will reach", "am reaching"], after: "home.", kind: "if", bn: "বাসায় পৌঁছালে আমি তোমাকে ফোন করব।" },
  { id: "lived-2018", before: "Aisha", answer: "lived", wrong: ["has lived", "lives"], after: "in Chattogram in 2018, and then she moved to Dhaka.", kind: "finished", bn: "আয়শা ২০১৮ সালে চট্টগ্রামে থাকত, তারপর ঢাকায় চলে গেল।" },
  { id: "practising-two-months", before: "I", answer: "have been practising", wrong: ["am practising", "practised"], after: "IELTS Speaking for two months.", kind: "linked", bn: "আমি দুই মাস ধরে IELTS Speaking অনুশীলন করছি।" },
  { id: "rained-heavily", before: "Last night it", answer: "rained", wrong: ["rains", "has rained"], after: "heavily, so we stayed home.", kind: "story", bn: "গত রাতে ভারি বৃষ্টি হয়েছিল, তাই আমরা বাসায় ছিলাম।" },
  { id: "if-study", before: "If you", answer: "study", wrong: ["will study", "studied"], after: "hard, you will pass.", kind: "if", bn: "কঠিন পরিশ্রম করে পড়লে তুমি পাস করবে।" },
  { id: "not-finished-yet", before: "I", answer: "have not finished", wrong: ["am not finishing", "did not finished"], after: "my homework yet.", kind: "linked", bn: "আমি এখনো হোমওয়ার্ক শেষ করিনি।" },
  { id: "then-saw", before: "I went to the market. Then I", answer: "saw", wrong: ["see", "have seen"], after: "my friend there.", kind: "story", bn: "আমি বাজারে গেলাম। তারপর সেখানে আমার বন্ধুকে দেখলাম।" },
];

const PRESS_PICK: NameSwapItem[] = PICK_ROWS.map(pick);

const PRESS_TRAP: DoctorItem[] = [
  fix("yesterday-go", "গতকাল আমি বাজারে গিয়েছিলাম।", "Yesterday I go to the bazar.", [
    "Yesterday I went to the bazar.",
    "Yesterday I have gone to the bazar.",
    "Yesterday I going to the bazar.",
  ], { en: "Yesterday is finished: Past Simple, went.", bn: "Yesterday শেষ: Past Simple, went।" }),
  fix("finished-yesterday", "আমি গতকাল আমার কাজ শেষ করেছি।", "I have finished my work yesterday.", [
    "I finished my work yesterday.",
    "I finish my work yesterday.",
    "I had finish my work yesterday.",
  ], { en: "Yesterday closes the time. Do not use have: I finished.", bn: "Yesterday সময় বন্ধ করে। have নয়: I finished।" }),
  fix("then-enters", "আবদুল্লাহ দরজা খুলল, তারপর ঘরে ঢুকল।", "Abdullah opened the door and then he enters the room.", [
    "Abdullah opened the door and then he entered the room.",
    "Abdullah opened the door and then he has entered the room.",
    "Abdullah opened the door and then he will enter the room.",
  ], { en: "Story slip: opened is past, so entered.", bn: "Story slip: opened অতীত, তাই entered।" }),
  fix("if-will-rain", "বৃষ্টি হলে ম্যাচ বন্ধ হবে।", "If it will rain, the match will stop.", [
    "If it rains, the match will stop.",
    "If it rained, the match will stop.",
    "If it will rain, the match stops.",
  ], { en: "After if, use the present: If it rains.", bn: "if-এর পরে present: If it rains।" }),
  fix("said-is-tired", "আবদুল্লাহ বলল সে ক্লান্ত, তাই আমরা বাসায় গেলাম।", "Abdullah said that he is tired, so we went home.", [
    "Abdullah said that he was tired, so we went home.",
    "Abdullah said that he has been tired, so we went home.",
    "Abdullah said that he will be tired, so we went home.",
  ], { en: "The story is past: he was tired.", bn: "গল্প অতীত: he was tired।" }),
  fix("live-two-years", "আমি দুই বছর ধরে এখানে থাকি।", "I live here for two years.", [
    "I have lived here for two years.",
    "I had lived here for two years.",
    "I am living here for two years.",
  ], { en: "For two years reaches now: have lived.", bn: "For two years এখন পর্যন্ত আসে: have lived।" }),
  fix("come-2020", "আমি ২০২০ সালে ঢাকায় এসেছিলাম।", "I have come to Dhaka in 2020.", [
    "I came to Dhaka in 2020.",
    "I come to Dhaka in 2020.",
    "I had come to Dhaka in 2020.",
  ], { en: "In 2020 is closed: Past Simple, came.", bn: "In 2020 বন্ধ সময়: Past Simple, came।" }),
  fix("not-finishing-yet", "আমি এখনো রিপোর্ট শেষ করিনি।", "I am not finishing the report yet.", [
    "I have not finished the report yet.",
    "I not finished the report yet.",
    "I did not finished the report yet.",
  ], { en: "Yet links to now: have not finished.", bn: "Yet এখনের সঙ্গে জোড়ে: have not finished।" }),
  fix("when-will-reach", "পৌঁছালে আমি তোমাকে ফোন করব।", "When I will reach, I will call you.", [
    "When I reach, I will call you.",
    "When I reached, I will call you.",
    "When I will reach, I call you.",
  ], { en: "After when, use the present: When I reach.", bn: "when-এর পরে present: When I reach।" }),
  fix("last-week-taken", "গত সপ্তাহে আয়শা পরীক্ষা দিয়েছে।", "Aisha has taken the exam last week.", [
    "Aisha took the exam last week.",
    "Aisha takes the exam last week.",
    "Aisha has been taking the exam last week.",
  ], { en: "Last week is closed: Past Simple, took.", bn: "Last week বন্ধ সময়: Past Simple, took।" }),
];

const PRESS_TALK: TalkItem[] = [
  mixTalk(
    "did-bazar",
    { en: "What did you do yesterday? Type I / We + went.", bn: "আপনি গতকাল কী করেছিলেন? I / We + went লিখুন।" },
    "to the bazar yesterday.",
    ["I went", "We went"],
    [slip(MIX_HINTS.finishedTime, "i go", "we go", "i have gone", "we have gone", "i will go", "we will go")],
  ),
  mixTalk(
    "homework-yet",
    { en: "Have you finished your homework? Type I / We + have.", bn: "আপনি কি হোমওয়ার্ক শেষ করেছেন? I / We + have লিখুন।" },
    "not finished my homework yet.",
    ["I have", "We have"],
    [
      slip(MIX_HINTS.agreeHave, "i has", "we has"),
      slip(MIX_HINTS.linkToNow, "i am", "we are", "i did", "we did", "i was", "we were"),
    ],
  ),
  mixTalk(
    "if-rains",
    { en: "What happens if it rains tomorrow? Type If it + rains.", bn: "আগামীকাল বৃষ্টি হলে কী হবে? If it + rains লিখুন।" },
    "tomorrow, we will stay home.",
    ["If it rains"],
    [slip(MIX_HINTS.ifPresent, "if it will rain", "if it will rains", "if it rained", "if it is raining")],
  ),
  mixTalk(
    "turned-on-light",
    { en: "Abdullah opened the door. Then what did he do? Type He / Abdullah + turned on.", bn: "আবদুল্লাহ দরজা খুলল। তারপর সে কী করল? He / Abdullah + turned on লিখুন।" },
    "the light.",
    ["He turned on", "Abdullah turned on"],
    [slip(MIX_HINTS.storyPast, "he turns on", "Abdullah turns on", "he has turned on", "Abdullah has turned on", "he will turn on", "Abdullah will turn on")],
  ),
  mixTalk(
    "lived-dhaka",
    { en: "How long have you lived in Dhaka? Type I / We + have.", bn: "আপনি কতদিন ধরে ঢাকায় আছেন? I / We + have লিখুন।" },
    "lived in Dhaka for five years.",
    ["I have", "We have"],
    [slip(MIX_HINTS.linkToNow, "i live", "we live", "i lived", "we lived", "i am living", "we are living")],
  ),
  mixTalk(
    "Abdullah-said",
    { en: "Why did Abdullah go home early? Type He / Abdullah said he + was.", bn: "আবদুল্লাহ তাড়াতাড়ি বাসায় গেল কেন? He / Abdullah said he + was লিখুন।" },
    "tired.",
    ["He said he was", "Abdullah said he was"],
    [slip(MIX_HINTS.storyPast, "he said he is", "Abdullah said he is", "he said he has been", "Abdullah said he has been")],
  ),
  mixTalk(
    "mock-test",
    { en: "What did you do last Sunday? Type I / We + took.", bn: "আপনি গত রবিবার কী করেছিলেন? I / We + took লিখুন।" },
    "the IELTS mock test last Sunday.",
    ["I took", "We took"],
    [slip(MIX_HINTS.finishedTime, "i have taken", "we have taken", "i take", "we take", "i will take", "we will take")],
  ),
];

export const PRESSURE_PLAYGROUND: Playground = {
  id: "level-9-playground-pressure",
  afterStepId: "level-9-step-pressure",
  title: { en: "Pressure Playground", bn: "Pressure প্লেগ্রাউন্ড" },
  topic: { en: "Pressure Traps", bn: "প্রেশার ফাঁদ" },
  rounds: [
    {
      id: "press-pick",
      kind: "name-swap",
      title: { en: "Pick Under Pressure", bn: "চাপের মধ্যে বাছুন" },
      goal: {
        en: "The clock is running. Find the time clue fast: finished time, since or yet, a past story, if or when. Pick the right form.",
        bn: "ঘড়ি চলছে। সময়ের সংকেত দ্রুত খুঁজুন: শেষ সময়, since বা yet, অতীতের গল্প, if বা when। সঠিক রূপ বাছুন।",
      },
      instruction: { en: "Pick the right form.", bn: "সঠিক রূপ বেছে নিন।" },
      rule: {
        text: {
          en: "Finished time: Past Simple. Since, yet: have, has. Past story: stay past. If, when: present, then will.",
          bn: "শেষ সময়: Past Simple। Since, yet: have, has। অতীতের গল্প: অতীত থাকুন। If, when: present, তারপর will।",
        },
        example: "I went to the bazar yesterday.",
        mark: "went",
      },
      pick: 8,
      items: PRESS_PICK,
    },
    {
      id: "press-trap",
      kind: "sentence-doctor",
      title: { en: "Pressure Trap Doctor", bn: "Pressure ফাঁদ ডাক্তার" },
      goal: {
        en: "Bangla traps: Yesterday I go, I have finished yesterday, story slips to present, If it will rain, He said he is tired. Cure each one.",
        bn: "বাংলা ফাঁদ: Yesterday I go, I have finished yesterday, গল্প present-এ পিছলে যাওয়া, If it will rain, He said he is tired। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "Finished time: Past Simple, never have. Past story: keep past. Since, for, yet: have, has. If, when: present.",
          bn: "শেষ সময়: Past Simple, have কখনো নয়। অতীতের গল্প: অতীত রাখুন। Since, for, yet: have, has। If, when: present।",
        },
        example: "If it rains, the match will stop.",
        mark: "rains",
      },
      pick: 8,
      items: PRESS_TRAP,
    },
    {
      id: "press-talk",
      kind: "talk",
      title: { en: "Pressure Talk", bn: "Pressure নিয়ে কথা" },
      goal: {
        en: "Stay calm and answer fast. Read the question, find the time clue, and type the Subject and the right form. Tap a card if you need help.",
        bn: "শান্ত থেকে দ্রুত উত্তর দিন। প্রশ্ন পড়ে সময়ের সংকেত খুঁজুন, আর Subject ও সঠিক রূপ লিখুন। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + the right form.", bn: "Subject + সঠিক রূপ লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and the form the question asks for. The rest of the sentence is ready.",
          bn: "Subject আর প্রশ্ন অনুযায়ী রূপ লিখুন। বাক্যের বাকি অংশ তৈরি আছে।",
        },
        example: "We went to the bazar yesterday.",
        mark: "We went",
      },
      pick: 5,
      items: PRESS_TALK,
    },
  ],
  learned: [
    { en: "Finished time takes Past Simple: Yesterday I went. Never I have finished yesterday.", bn: "শেষ সময়ে Past Simple: Yesterday I went। I have finished yesterday কখনো নয়।" },
    { en: "Since, for, yet and so far take have, has: I have known him for ten years.", bn: "Since, for, yet আর so far-এ have, has: I have known him for ten years।" },
    { en: "Keep a past story past: Abdullah opened the door and then he entered. Say he was tired.", bn: "অতীতের গল্প অতীত রাখুন: Abdullah opened the door and then he entered। বলুন he was tired।" },
    { en: "After if or when for the future, use the present: If it rains, we will stay home.", bn: "ভবিষ্যতের if বা when-এর পরে present: If it rains, we will stay home।" },
  ],
  realLifeTip: {
    en: "{name}, before every answer today, pause for one second and name the time anchor. Then speak.",
    bn: "{name}, আজ প্রতিটি উত্তরের আগে এক সেকেন্ড থেমে সময়ের অ্যাঙ্কর বলুন। তারপর কথা বলুন।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Pressure Sentences", bn: "আমার Pressure বাক্য" },
    sub: { en: "Choices from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার বেছে নেওয়া বাক্য!" },
  },
};
