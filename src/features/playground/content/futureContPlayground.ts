import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";
import { fix, futureSlips, helperTalk } from "./continuousHelpers.ts";
import { swapItem } from "./tenseHelpers.ts";

type PickKind = "full" | "part";

const PICK_TRAP: Readonly<Record<PickKind, Bilingual>> = {
  full: {
    en: "Future Continuous is will + be + -ing. Keep all three parts.",
    bn: "Future Continuous হলো will + be + -ing। তিনটি অংশই রাখুন।",
  },
  part: {
    en: "After will comes be, then the Verb with -ing: will be eating.",
    bn: "will-এর পরে be, তারপর -ing যুক্ত Verb: will be eating।",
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
    kind === "full"
      ? { en: `${answer} shows an action in progress at that future time.`, bn: `${answer} সেই ভবিষ্যৎ সময়ে চলমান কাজ দেখায়।` }
      : { en: `Will + be + -ing: will ${answer}.`, bn: `Will + be + -ing: will ${answer}।` };
  return swapItem(id, before, answer, wrong, after, bn, why, PICK_TRAP[kind]);
}

const PICK_ROWS: readonly PickRow[] = [
  { id: "i-sitting", before: "This time tomorrow, I", answer: "will be sitting", wrong: ["will sitting", "sat"], after: "in the exam hall.", kind: "full", bn: "আগামীকাল এই সময়ে আমি পরীক্ষার হলে বসে থাকব।" },
  { id: "we-studying", before: "At nine tomorrow, we", answer: "will be studying", wrong: ["will studying", "studied"], after: "in the library.", kind: "full", bn: "আগামীকাল নয়টায় আমরা লাইব্রেরিতে পড়তে থাকব।" },
  { id: "Abdullah-playing", before: "At noon tomorrow, Abdullah", answer: "will be playing", wrong: ["will playing", "played"], after: "cricket.", kind: "full", bn: "আগামীকাল দুপুরে আবদুল্লাহ ক্রিকেট খেলতে থাকবে।" },
  { id: "they-flying", before: "This time next week, they", answer: "will be flying", wrong: ["will flying", "flew"], after: "to Sylhet.", kind: "full", bn: "আগামী সপ্তাহে এই সময়ে তারা সিলেটের পথে উড়ে যাবে।" },
  { id: "Aisha-sleeping", before: "At ten tomorrow night, Aisha", answer: "will be sleeping", wrong: ["will sleeping", "slept"], after: "peacefully.", kind: "full", bn: "আগামীকাল রাত দশটায় আয়শা শান্তিতে ঘুমিয়ে থাকবে।" },
  { id: "i-waiting", before: "At eight tomorrow morning, I", answer: "will be waiting", wrong: ["will waiting", "waited"], after: "for the bus.", kind: "full", bn: "আগামীকাল সকাল আটটায় আমি বাসের জন্য অপেক্ষা করব।" },
  { id: "Abdullah-eating", before: "At eight tomorrow, Abdullah will", answer: "be eating", wrong: ["eating", "be eat"], after: "breakfast.", kind: "part", bn: "আগামীকাল আটটায় আবদুল্লাহ নাশতা করবে।" },
  { id: "we-watching", before: "At six tomorrow, we will", answer: "be watching", wrong: ["watching", "be watch"], after: "the match.", kind: "part", bn: "আগামীকাল ছয়টায় আমরা ম্যাচ দেখতে থাকব।" },
  { id: "i-working", before: "This time tomorrow, I will", answer: "be working", wrong: ["working", "be work"], after: "in the office.", kind: "part", bn: "আগামীকাল এই সময়ে আমি অফিসে কাজ করতে থাকব।" },
  { id: "mother-cooking", before: "At noon tomorrow, my mother will", answer: "be cooking", wrong: ["cooking", "be cook"], after: "rice.", kind: "part", bn: "আগামীকাল দুপুরে আমার মা ভাত রান্না করতে থাকবেন।" },
  { id: "they-walking", before: "At nine tomorrow, they will", answer: "be walking", wrong: ["walking", "be walk"], after: "to school.", kind: "part", bn: "আগামীকাল নয়টায় তারা হেঁটে স্কুলে যেতে থাকবে।" },
  { id: "people-using", before: "In ten years, people will", answer: "be using", wrong: ["using", "be use"], after: "more robots.", kind: "part", bn: "দশ বছর পর মানুষ আরও রোবট ব্যবহার করতে থাকবে।" },
  { id: "you-playing", before: "At four tomorrow, you will", answer: "be playing", wrong: ["playing", "be play"], after: "cricket.", kind: "part", bn: "আগামীকাল চারটায় তুমি ক্রিকেট খেলতে থাকবে।" },
];

const FC_PICK: NameSwapItem[] = PICK_ROWS.map(pick);

const FC_FIX: DoctorItem[] = [
  fix("i-studying", "আগামীকাল নয়টায় আমি পড়তে থাকব।", "I will studying at nine tomorrow.", [
    "I will be studying at nine tomorrow.",
    "I will be study at nine tomorrow.",
    "I am will studying at nine tomorrow.",
  ], { en: "Future Continuous is will + be + -ing: will be studying.", bn: "Future Continuous হলো will + be + -ing: will be studying।" }, "verb"),
  fix("she-sleeping", "আগামীকাল রাত দশটায় সে ঘুমিয়ে থাকবে।", "She will be sleeps at ten tomorrow night.", [
    "She will be sleeping at ten tomorrow night.",
    "She will sleeping at ten tomorrow night.",
    "She wills be sleeping at ten tomorrow night.",
  ], { en: "After will be the Verb takes -ing: sleeping.", bn: "will be-এর পরে Verb-এ -ing: sleeping।" }),
  fix("they-waiting", "আগামীকাল ছয়টায় তারা বাস স্টপে অপেক্ষা করবে।", "They will be wait at the bus stop at six tomorrow.", [
    "They will be waiting at the bus stop at six tomorrow.",
    "They will waiting at the bus stop at six tomorrow.",
    "They will be waited at the bus stop at six tomorrow.",
  ], { en: "After will be the Verb takes -ing: waiting.", bn: "will be-এর পরে Verb-এ -ing: waiting।" }),
  fix("we-going", "আগামী সপ্তাহে এই সময়ে আমরা সিলেটের পথে থাকব।", "We will be go to Sylhet this time next week.", [
    "We will be going to Sylhet this time next week.",
    "We will be gone to Sylhet this time next week.",
    "We will going to Sylhet this time next week.",
  ], { en: "After will be the Verb takes -ing: going.", bn: "will be-এর পরে Verb-এ -ing: going।" }),
  fix("i-eating", "আগামীকাল দুপুরে আমি পরিবারের সঙ্গে ভাত খাব।", "At noon tomorrow, I will be eat rice with my family.", [
    "At noon tomorrow, I will be eating rice with my family.",
    "At noon tomorrow, I will be ate rice with my family.",
    "At noon tomorrow, I will eating rice with my family.",
  ], { en: "After will be the Verb takes -ing: eating.", bn: "will be-এর পরে Verb-এ -ing: eating।" }),
  fix("Aisha-cooking", "আগামীকাল আটটায় আয়শা রান্না করবে।", "At eight tomorrow, Aisha will cooking dinner.", [
    "At eight tomorrow, Aisha will be cooking dinner.",
    "At eight tomorrow, Aisha will be cook dinner.",
    "At eight tomorrow, Aisha will be cooked dinner.",
  ], { en: "Do not forget be after will: will be cooking.", bn: "will-এর পরে be ভুলবেন না: will be cooking।" }, "verb"),
  fix("Abdullah-working", "আগামীকাল সকাল দশটায় আবদুল্লাহ অফিসে কাজ করবে।", "Abdullah will working in the office at ten tomorrow.", [
    "Abdullah will be working in the office at ten tomorrow.",
    "Abdullah will be work in the office at ten tomorrow.",
    "Abdullah will be worked in the office at ten tomorrow.",
  ], { en: "Do not forget be after will: will be working.", bn: "will-এর পরে be ভুলবেন না: will be working।" }, "verb"),
  fix("people-robots", "দশ বছর পর মানুষ কাজে রোবট ব্যবহার করবে।", "People will using robots at work in ten years.", [
    "People will be using robots at work in ten years.",
    "People will be use robots at work in ten years.",
    "People are will using robots at work in ten years.",
  ], { en: "Future Continuous is will + be + -ing: will be using.", bn: "Future Continuous হলো will + be + -ing: will be using।" }, "verb"),
  fix("we-watching", "আগামীকাল চারটায় আমরা ম্যাচ দেখতে থাকব।", "Tomorrow at four, we will be watch the match.", [
    "Tomorrow at four, we will be watching the match.",
    "Tomorrow at four, we will watching the match.",
    "Tomorrow at four, we will be watched the match.",
  ], { en: "After will be the Verb takes -ing: watching.", bn: "will be-এর পরে Verb-এ -ing: watching।" }),
  fix("he-playing", "আগামীকাল পাঁচটায় সে মাঠে ক্রিকেট খেলতে থাকবে।", "He will be play cricket in the field at five tomorrow.", [
    "He will be playing cricket in the field at five tomorrow.",
    "He will playing cricket in the field at five tomorrow.",
    "He will be played cricket in the field at five tomorrow.",
  ], { en: "After will be the Verb takes -ing: playing.", bn: "will be-এর পরে Verb-এ -ing: playing।" }),
  fix("you-reading", "আগামীকাল রাতে তুমি পরীক্ষার জন্য পড়তে থাকবে।", "Tomorrow night, you will be reads for the exam.", [
    "Tomorrow night, you will be reading for the exam.",
    "Tomorrow night, you will reading for the exam.",
    "Tomorrow night, you wills be reading for the exam.",
  ], { en: "No -s after will. After will be the Verb takes -ing: reading.", bn: "will-এর পরে -s নেই। will be-এর পরে Verb-এ -ing: reading।" }),
  fix("father-driving", "আগামীকাল এই সময়ে বাবা ঢাকার দিকে গাড়ি চালাতে থাকবেন।", "This time tomorrow, my father will be drive to Dhaka.", [
    "This time tomorrow, my father will be driving to Dhaka.",
    "This time tomorrow, my father will driving to Dhaka.",
    "This time tomorrow, my father will be drived to Dhaka.",
  ], { en: "After will be the Verb takes -ing: driving.", bn: "will be-এর পরে Verb-এ -ing: driving।" }),
];

const FC_TALK: TalkItem[] = [
  helperTalk(
    "exam",
    { en: "Where will you be sitting this time tomorrow? Type I / We + will be.", bn: "আগামীকাল এই সময়ে আপনি কোথায় বসে থাকবেন? I / We + will be লিখুন।" },
    "sitting in the exam hall this time tomorrow.",
    [["I", "will be"], ["We", "will be"], ["Abdullah", "will be"], ["They", "will be"]],
    futureSlips,
  ),
  helperTalk(
    "study",
    { en: "What will Aisha be doing at nine tomorrow? Type She / Aisha + will be.", bn: "আগামীকাল নয়টায় আয়শা কী করতে থাকবে? She / Aisha + will be লিখুন।" },
    "studying at nine tomorrow.",
    [["She", "will be"], ["Aisha", "will be"], ["I", "will be"], ["We", "will be"]],
    futureSlips,
  ),
  helperTalk(
    "match",
    { en: "What will you and your friends be doing at four tomorrow? Type We + will be.", bn: "আগামীকাল চারটায় আপনি আর বন্ধুরা কী করতে থাকবেন? We + will be লিখুন।" },
    "watching the match at four tomorrow.",
    [["We", "will be"], ["I", "will be"], ["They", "will be"], ["Abdullah", "will be"]],
    futureSlips,
  ),
  helperTalk(
    "sleep",
    { en: "What will you be doing at midnight tonight? Type I / We + will be.", bn: "আজ মধ্যরাতে আপনি কী করতে থাকবেন? I / We + will be লিখুন।" },
    "sleeping at midnight tonight.",
    [["I", "will be"], ["We", "will be"], ["Aisha", "will be"], ["They", "will be"]],
    futureSlips,
  ),
  helperTalk(
    "work",
    { en: "What will your father be doing at ten tomorrow? Type He / My father + will be.", bn: "আগামীকাল দশটায় আপনার বাবা কী করতে থাকবেন? He / My father + will be লিখুন।" },
    "working in the office at ten tomorrow.",
    [["He", "will be"], ["My father", "will be"], ["We", "will be"], ["They", "will be"]],
    futureSlips,
  ),
  helperTalk(
    "sylhet",
    { en: "What will your family be doing this time next week? Type We / My family + will be.", bn: "আগামী সপ্তাহে এই সময়ে আপনার পরিবার কী করতে থাকবে? We / My family + will be লিখুন।" },
    "flying to Sylhet this time next week.",
    [["We", "will be"], ["My family", "will be"], ["I", "will be"], ["They", "will be"]],
    futureSlips,
  ),
  helperTalk(
    "robots",
    { en: "What will people be doing in ten years? Type People / They + will be.", bn: "দশ বছর পর মানুষ কী করতে থাকবে? People / They + will be লিখুন।" },
    "using more robots in ten years.",
    [["People", "will be"], ["They", "will be"], ["We", "will be"], ["Students", "will be"]],
    futureSlips,
  ),
];

export const FUTURE_CONT_PLAYGROUND: Playground = {
  id: "level-6-playground-future-cont",
  afterStepId: "level-6-step-future-cont",
  title: { en: "Future Continuous Playground", bn: "Future Continuous প্লেগ্রাউন্ড" },
  topic: { en: "Future Continuous", bn: "Future Continuous" },
  rounds: [
    {
      id: "fc-pick",
      kind: "name-swap",
      title: { en: "Pick will be + -ing", bn: "will be + -ing বেছে নিন" },
      goal: {
        en: "An action in progress at a future time needs will + be + -ing. Keep all three parts.",
        bn: "ভবিষ্যতের একটি সময়ে চলমান কাজে will + be + -ing লাগে। তিনটি অংশই রাখুন।",
      },
      instruction: { en: "Pick the right form.", bn: "সঠিক রূপ বেছে নিন।" },
      rule: {
        text: {
          en: "Future Continuous = will be + Verb-ing. It is the same for every Subject.",
          bn: "Future Continuous = will be + Verb-ing। সব Subject-এর জন্য একই।",
        },
        example: "This time tomorrow, I will be sitting in the exam hall.",
        mark: "will be sitting",
      },
      pick: 8,
      items: FC_PICK,
    },
    {
      id: "fc-trap",
      kind: "sentence-doctor",
      title: { en: "Future Continuous Doctor", bn: "Future Continuous ডাক্তার" },
      goal: {
        en: "Mixed slips: will studying, will be sleeps, will be wait. Cure each one.",
        bn: "মিশ্র ভুল: will studying, will be sleeps, will be wait। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "will + be + Verb-ing. No be, no -ing, or an extra -s breaks the pattern.",
          bn: "will + be + Verb-ing। be না থাকা, -ing না থাকা বা বাড়তি -s প্যাটার্ন ভাঙে।",
        },
        example: "At nine tomorrow, I will be studying.",
        mark: "will be studying",
      },
      pick: 8,
      items: FC_FIX,
    },
    {
      id: "fc-talk",
      kind: "talk",
      title: { en: "Future Continuous Talk", bn: "Future Continuous নিয়ে কথা" },
      goal: {
        en: "Answer with the Subject and will be. Tap a card if you need help.",
        bn: "Subject আর will be দিয়ে উত্তর দিন। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + will be.", bn: "Subject + will be লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and will be. The -ing part of the sentence is ready.",
          bn: "Subject আর will be লিখুন। বাক্যের -ing অংশ তৈরি আছে।",
        },
        example: "We will be watching the match at four tomorrow.",
        mark: "We will be",
      },
      pick: 5,
      items: FC_TALK,
    },
  ],
  learned: [
    { en: "Future Continuous shows an action in progress at a future time: this time tomorrow, at nine tomorrow.", bn: "Future Continuous ভবিষ্যতের একটি সময়ে চলমান কাজ দেখায়: this time tomorrow, at nine tomorrow।" },
    { en: "Form: will be + Verb-ing. Same for I, you, he, she, we, they.", bn: "রূপ: will be + Verb-ing। I, you, he, she, we, they সবার জন্য একই।" },
    { en: "Use it in Speaking Part 3 for the future: In ten years, people will be using more robots.", bn: "Speaking Part 3-এ ভবিষ্যতের জন্য ব্যবহার করুন: In ten years, people will be using more robots।" },
    { en: "Bangla trap: I will studying. Keep be: I will be studying.", bn: "বাংলা ফাঁদ: I will studying। be রাখুন: I will be studying।" },
  ],
  realLifeTip: {
    en: "{name}, picture tomorrow at nine and say it: At nine tomorrow, I will be studying. My mother will be cooking.",
    bn: "{name}, আগামীকাল নয়টার ছবি কল্পনা করে বলুন: At nine tomorrow, I will be studying. My mother will be cooking।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Future Continuous Sentences", bn: "আমার Future Continuous বাক্য" },
    sub: { en: "Tomorrows from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার আগামীকাল!" },
  },
};
