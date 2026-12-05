import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";
import { fix, helperTalk, pastSlips } from "./continuousHelpers.ts";
import { swapItem } from "./tenseHelpers.ts";

type PickKind = "cont" | "be" | "form";

const PICK_TRAP: Readonly<Record<PickKind, Bilingual>> = {
  cont: {
    en: "A past moment plus an action in progress: was or were + -ing. Match was or were to the Subject.",
    bn: "অতীতের একটি মুহূর্ত আর চলমান কাজ: was বা were + -ing। Subject-এর সঙ্গে was বা were মেলান।",
  },
  be: {
    en: "Past of be: I, he, she, it say was. You, we, they say were.",
    bn: "be-এর Past: I, he, she, it বলে was। You, we, they বলে were।",
  },
  form: {
    en: "After was or were the Verb takes -ing: watching, reading, running.",
    bn: "was বা were-এর পরে Verb-এ -ing: watching, reading, running।",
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
    kind === "cont"
      ? { en: `${answer} shows the action in progress at that past time.`, bn: `${answer} সেই অতীত সময়ে চলমান কাজ দেখায়।` }
      : kind === "be"
        ? { en: `${before} goes with ${answer} in the Past.`, bn: `Past-এ ${before}-এর সঙ্গে ${answer}।` }
        : { en: `After was or were the Verb takes -ing: ${answer}.`, bn: `was বা were-এর পরে Verb-এ -ing: ${answer}।` };
  return swapItem(id, before, answer, wrong, after, bn, why, PICK_TRAP[kind]);
}

const PICK_ROWS: readonly PickRow[] = [
  { id: "Abdullah-watching", before: "At eight last night, Abdullah", answer: "was watching", wrong: ["were watching", "is watching"], after: "TV.", kind: "cont", bn: "গত রাত আটটায় আবদুল্লাহ টিভি দেখছিল।" },
  { id: "we-playing", before: "At four o'clock, we", answer: "were playing", wrong: ["was playing", "are playing"], after: "cricket.", kind: "cont", bn: "চারটায় আমরা ক্রিকেট খেলছিলাম।" },
  { id: "i-studying", before: "At nine yesterday, I", answer: "was studying", wrong: ["were studying", "am studying"], after: "English.", kind: "cont", bn: "গতকাল নয়টায় আমি ইংরেজি পড়ছিলাম।" },
  { id: "Aisha-cooking", before: "At noon, Aisha", answer: "was cooking", wrong: ["were cooking", "is cooking"], after: "rice.", kind: "cont", bn: "দুপুরে আয়শা ভাত রান্না করছিল।" },
  { id: "they-waiting", before: "At seven this morning, they", answer: "were waiting", wrong: ["was waiting", "are waiting"], after: "for the bus.", kind: "cont", bn: "আজ সকাল সাতটায় তারা বাসের জন্য অপেক্ষা করছিল।" },
  { id: "Abdullah-sleeping", before: "When I called, Abdullah", answer: "was sleeping", wrong: ["were sleeping", "is sleeping"], after: "in his room.", kind: "cont", bn: "আমি যখন ফোন করলাম আবদুল্লাহ তার ঘরে ঘুমাচ্ছিল।" },
  { id: "it-was", before: "It", answer: "was", wrong: ["were", "is"], after: "raining when we left home.", kind: "be", bn: "আমরা যখন বাসা ছাড়লাম তখন বৃষ্টি হচ্ছিল।" },
  { id: "you-were", before: "You", answer: "were", wrong: ["was", "are"], after: "walking home at six.", kind: "be", bn: "তুমি ছয়টায় হেঁটে বাসায় ফিরছিলে।" },
  { id: "boys-were", before: "The boys", answer: "were", wrong: ["was", "are"], after: "playing in the field at five.", kind: "be", bn: "পাঁচটায় ছেলেরা মাঠে খেলছিল।" },
  { id: "mother-was", before: "My mother", answer: "was", wrong: ["were", "is"], after: "making tea at eight.", kind: "be", bn: "আটটায় আমার মা চা বানাচ্ছিলেন।" },
  { id: "we-watching", before: "We were", answer: "watching", wrong: ["watch", "watched"], after: "TV at nine last night.", kind: "form", bn: "গত রাত নয়টায় আমরা টিভি দেখছিলাম।" },
  { id: "Aisha-reading", before: "Aisha was", answer: "reading", wrong: ["read", "reads"], after: "a book at ten.", kind: "form", bn: "দশটায় আয়শা একটি বই পড়ছিল।" },
  { id: "i-running", before: "I was", answer: "running", wrong: ["runing", "ran"], after: "in the field at six.", kind: "form", bn: "ছয়টায় আমি মাঠে দৌড়াচ্ছিলাম।" },
  { id: "Abdullah-writing", before: "Abdullah was", answer: "writing", wrong: ["writeing", "wrote"], after: "a letter at eight.", kind: "form", bn: "আটটায় আবদুল্লাহ একটি চিঠি লিখছিল।" },
];

const PASTC_PICK: NameSwapItem[] = PICK_ROWS.map(pick);

const PASTC_FIX: DoctorItem[] = [
  fix("he-play", "সে চারটায় ক্রিকেট খেলছিল।", "He was play cricket at four.", [
    "He was playing cricket at four.",
    "He were playing cricket at four.",
    "He was played cricket at four.",
  ], { en: "After was the Verb takes -ing: playing.", bn: "was-এর পরে Verb-এ -ing: playing।" }),
  fix("we-was", "আমরা গত রাতে টিভি দেখছিলাম।", "We was watching TV last night.", [
    "We were watching TV last night.",
    "We are watching TV last night.",
    "We was watch TV last night.",
  ], { en: "We takes were in the Past.", bn: "We-এর Past-এ were।" }),
  fix("Aisha-cooking", "আমি যখন বাসায় এলাম আয়শা তখন ভাত রান্না করছিল।", "Aisha cooking rice when I came home.", [
    "Aisha was cooking rice when I came home.",
    "Aisha is cooking rice when I came home.",
    "Aisha was cook rice when I came home.",
  ], { en: "Never drop be: was cooking.", bn: "be বাদ দেবেন না: was cooking।" }, "verb"),
  fix("walk-saw", "আমি হাঁটছিলাম যখন আবদুল্লাহকে দেখলাম।", "I was walking when I was seeing Abdullah.", [
    "I was walking when I saw Abdullah.",
    "I walked when I was seeing Abdullah.",
    "I was walking when I seeing Abdullah.",
  ], { en: "The short action that interrupts uses Past Simple: saw.", bn: "যে ছোট কাজ বাধা দেয় সেটি Past Simple: saw।" }),
  fix("rain-play", "ক্রিকেট খেলার সময় বৃষ্টি শুরু হলো।", "They were played cricket when it started to rain.", [
    "They were playing cricket when it started to rain.",
    "They was playing cricket when it started to rain.",
    "They were play cricket when it started to rain.",
  ], { en: "After were the Verb takes -ing: playing.", bn: "were-এর পরে Verb-এ -ing: playing।" }),
  fix("it-raining", "আমরা যখন বাসা ছাড়লাম তখন বৃষ্টি হচ্ছিল।", "It raining when we left home.", [
    "It was raining when we left home.",
    "It were raining when we left home.",
    "It was rain when we left home.",
  ], { en: "Never drop be: it was raining.", bn: "be বাদ দেবেন না: it was raining।" }, "verb"),
  fix("you-studying", "গত রাত নয়টায় তুমি পড়ছিলে।", "At nine last night, you was studying.", [
    "At nine last night, you were studying.",
    "At nine last night, you are studying.",
    "At nine last night, you was study.",
  ], { en: "You takes were in the Past.", bn: "You-এর Past-এ were।" }),
  fix("i-sleeping", "আবদুল্লাহ যখন ফোন করল আমি ঘুমাচ্ছিলাম।", "I were sleeping when Abdullah called.", [
    "I was sleeping when Abdullah called.",
    "I am sleeping when Abdullah called.",
    "I was sleep when Abdullah called.",
  ], { en: "I takes was in the Past.", bn: "I-এর Past-এ was।" }),
  fix("students-waiting", "আজ সকাল সাতটায় ছাত্রছাত্রীরা বাসের জন্য অপেক্ষা করছিল।", "The students was waiting for the bus at seven this morning.", [
    "The students were waiting for the bus at seven this morning.",
    "The students are waiting for the bus at seven this morning.",
    "The students was wait for the bus at seven this morning.",
  ], { en: "The students is many people: were.", bn: "The students অনেকজন: were।" }),
  fix("power-went", "আবদুল্লাহ যখন পড়ছিল তখন বিদ্যুৎ চলে গেল।", "Abdullah was reading when the power was going out.", [
    "Abdullah was reading when the power went out.",
    "Abdullah read when the power was going out.",
    "Abdullah was reading when the power go out.",
  ], { en: "The short action that interrupts uses Past Simple: went.", bn: "যে ছোট কাজ বাধা দেয় সেটি Past Simple: went।" }),
  fix("tea-arrived", "আমি যখন পৌঁছালাম সে চা বানাচ্ছিল।", "She making tea when I arrived.", [
    "She was making tea when I arrived.",
    "She is making tea when I arrived.",
    "She was make tea when I arrived.",
  ], { en: "Never drop be: she was making.", bn: "be বাদ দেবেন না: she was making।" }, "verb"),
  fix("jam-sitting", "গত রাতে আমরা জ্যামে বসে ছিলাম।", "We was sitting in the traffic jam last night.", [
    "We were sitting in the traffic jam last night.",
    "We are sitting in the traffic jam last night.",
    "We were sit in the traffic jam last night.",
  ], { en: "We takes were in the Past.", bn: "We-এর Past-এ were।" }),
];

const PASTC_TALK: TalkItem[] = [
  helperTalk(
    "tv",
    { en: "What were you and Abdullah doing at eight last night? Type We + were.", bn: "গত রাত আটটায় আপনি আর আবদুল্লাহ কী করছিলেন? We + were লিখুন।" },
    "watching TV at eight last night.",
    [["We", "were"], ["I", "was"], ["They", "were"], ["Abdullah", "was"]],
    pastSlips,
  ),
  helperTalk(
    "cooking",
    { en: "What was Aisha doing at noon? Type She / Aisha + was.", bn: "দুপুরে আয়শা কী করছিল? She / Aisha + was লিখুন।" },
    "cooking rice at noon.",
    [["She", "was"], ["Aisha", "was"], ["I", "was"], ["We", "were"]],
    pastSlips,
  ),
  helperTalk(
    "rain",
    { en: "What were the boys doing when it started to rain? Type They / The boys + were.", bn: "বৃষ্টি শুরু হওয়ার সময় ছেলেরা কী করছিল? They / The boys + were লিখুন।" },
    "playing cricket when it started to rain.",
    [["They", "were"], ["The boys", "were"], ["We", "were"], ["I", "was"]],
    pastSlips,
  ),
  helperTalk(
    "bus",
    { en: "What were you doing at seven this morning? Type I / We + was, were.", bn: "আজ সকাল সাতটায় আপনি কী করছিলেন? I / We + was, were লিখুন।" },
    "waiting for the bus at seven.",
    [["I", "was"], ["We", "were"], ["They", "were"], ["Aisha", "was"]],
    pastSlips,
  ),
  helperTalk(
    "study",
    { en: "What was Abdullah doing at ten last night? Type He / Abdullah + was.", bn: "গত রাত দশটায় আবদুল্লাহ কী করছিল? He / Abdullah + was লিখুন।" },
    "studying English at ten last night.",
    [["He", "was"], ["Abdullah", "was"], ["I", "was"], ["You", "were"]],
    pastSlips,
  ),
  helperTalk(
    "jam",
    { en: "What were you doing in the traffic jam? Type We / I + were, was.", bn: "জ্যামে আপনি কী করছিলেন? We / I + were, was লিখুন।" },
    "sitting in the rickshaw.",
    [["We", "were"], ["I", "was"], ["They", "were"], ["She", "was"]],
    pastSlips,
  ),
  helperTalk(
    "sleep",
    { en: "What was your father doing at midnight? Type He / My father + was.", bn: "মধ্যরাতে আপনার বাবা কী করছিলেন? He / My father + was লিখুন।" },
    "sleeping at midnight.",
    [["He", "was"], ["My father", "was"], ["We", "were"], ["They", "were"]],
    pastSlips,
  ),
];

export const PAST_CONT_PLAYGROUND: Playground = {
  id: "level-6-playground-past-cont",
  afterStepId: "level-6-step-past-cont",
  title: { en: "Past Continuous Playground", bn: "Past Continuous প্লেগ্রাউন্ড" },
  topic: { en: "Past Continuous", bn: "Past Continuous" },
  rounds: [
    {
      id: "pastc-pick",
      kind: "name-swap",
      title: { en: "Pick the Past Continuous", bn: "Past Continuous বেছে নিন" },
      goal: {
        en: "A past moment with an action in progress needs was or were + -ing. Match was or were to the Subject.",
        bn: "অতীতের একটি মুহূর্তে চলমান কাজে was বা were + -ing লাগে। Subject-এর সঙ্গে was বা were মেলান।",
      },
      instruction: { en: "Pick the right form.", bn: "সঠিক রূপ বেছে নিন।" },
      rule: {
        text: {
          en: "Past Continuous = was, were + Verb-ing. I, he, she, it was · you, we, they were.",
          bn: "Past Continuous = was, were + Verb-ing। I, he, she, it was · you, we, they were।",
        },
        example: "We were playing cricket at four.",
        mark: "were playing",
      },
      pick: 8,
      items: PASTC_PICK,
    },
    {
      id: "pastc-trap",
      kind: "sentence-doctor",
      title: { en: "Past Continuous Doctor", bn: "Past Continuous ডাক্তার" },
      goal: {
        en: "Mixed slips: They was, dropped be, was seeing for a short interrupt. Cure each one.",
        bn: "মিশ্র ভুল: They was, be বাদ, ছোট বাধার জন্য was seeing। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "Long action: was, were + -ing. Short interrupt: Past Simple. I was walking when I saw Abdullah.",
          bn: "লম্বা কাজ: was, were + -ing। ছোট বাধা: Past Simple। I was walking when I saw Abdullah।",
        },
        example: "I was walking when I saw Abdullah.",
        mark: "was walking",
      },
      pick: 8,
      items: PASTC_FIX,
    },
    {
      id: "pastc-talk",
      kind: "talk",
      title: { en: "Past Continuous Talk", bn: "Past Continuous নিয়ে কথা" },
      goal: {
        en: "Answer with the Subject and was or were. Tap a card if you need help.",
        bn: "Subject আর was বা were দিয়ে উত্তর দিন। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + was or were.", bn: "Subject + was বা were লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and was or were. The -ing part of the sentence is ready.",
          bn: "Subject আর was বা were লিখুন। বাক্যের -ing অংশ তৈরি আছে।",
        },
        example: "We were watching TV at eight last night.",
        mark: "We were",
      },
      pick: 5,
      items: PASTC_TALK,
    },
  ],
  learned: [
    { en: "Past Continuous shows an action in progress at a past moment: at eight last night, at four o'clock.", bn: "Past Continuous অতীতের একটি মুহূর্তে চলমান কাজ দেখায়: at eight last night, at four o'clock।" },
    { en: "Form: was, were + Verb-ing. I, he, she, it was · you, we, they were.", bn: "রূপ: was, were + Verb-ing। I, he, she, it was · you, we, they were।" },
    { en: "A long action in progress, then a short Past Simple interrupt: I was walking when I saw Abdullah.", bn: "লম্বা চলমান কাজ, তারপর ছোট Past Simple বাধা: I was walking when I saw Abdullah।" },
    { en: "Never drop be: It was raining, not It raining.", bn: "কখনো be বাদ দেবেন না: It was raining, It raining নয়।" },
  ],
  realLifeTip: {
    en: "{name}, remember one moment from yesterday and say it: At eight last night, I was watching TV. My mother was cooking rice.",
    bn: "{name}, গতকালের একটি মুহূর্ত মনে করে বলুন: At eight last night, I was watching TV. My mother was cooking rice।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Past Continuous Sentences", bn: "আমার Past Continuous বাক্য" },
    sub: { en: "Past moments from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার অতীতের মুহূর্ত!" },
  },
};
