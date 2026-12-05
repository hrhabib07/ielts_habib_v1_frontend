import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DiaryItem, DoctorItem, NameSwapItem, Playground } from "@/src/features/playground/types";
import { fix } from "./continuousHelpers.ts";

/** Playground-only map stop: it has no lesson of its own, so it hangs off the last topic lesson. */
export const CONTINUOUS_KIT_PLAYGROUND_ID = "level-6-playground-word-kit";

type Kind = "Present Continuous" | "Past Continuous" | "Future Continuous" | "Stative (Simple)";

const KIT_OPTIONS: readonly Kind[] = ["Present Continuous", "Past Continuous", "Future Continuous", "Stative (Simple)"];

const KIND_TRAP: Readonly<Record<Kind, Bilingual>> = {
  "Present Continuous": {
    en: "Present Continuous: am, is, are + -ing. An action in progress now.",
    bn: "Present Continuous: am, is, are + -ing। এখন চলমান কাজ।",
  },
  "Past Continuous": {
    en: "Past Continuous: was, were + -ing. An action in progress at a past moment.",
    bn: "Past Continuous: was, were + -ing। অতীতের একটি মুহূর্তে চলমান কাজ।",
  },
  "Future Continuous": {
    en: "Future Continuous: will be + -ing. An action in progress at a future time.",
    bn: "Future Continuous: will be + -ing। ভবিষ্যতের একটি সময়ে চলমান কাজ।",
  },
  "Stative (Simple)": {
    en: "Stative: know, want, need, like, believe stay Simple. No be and no -ing.",
    bn: "Stative: know, want, need, like, believe Simple থাকে। be নেই, -ing নেই।",
  },
};

const KIND_WHY: Readonly<Record<Kind, (word: string) => Bilingual>> = {
  "Present Continuous": (word) => ({
    en: `${word} is Present Continuous: an action in progress now.`,
    bn: `${word} Present Continuous: এখন চলমান কাজ।`,
  }),
  "Past Continuous": (word) => ({
    en: `${word} is Past Continuous: an action in progress at a past moment.`,
    bn: `${word} Past Continuous: অতীতের একটি মুহূর্তে চলমান কাজ।`,
  }),
  "Future Continuous": (word) => ({
    en: `${word} is Future Continuous: an action in progress at a future time.`,
    bn: `${word} Future Continuous: ভবিষ্যতের একটি সময়ে চলমান কাজ।`,
  }),
  "Stative (Simple)": (word) => ({
    en: `${word} is a state Verb. It stays Simple.`,
    bn: `${word} একটি অবস্থার Verb। এটি Simple থাকে।`,
  }),
};

function sort(id: string, words: readonly string[], focus: number, answer: Kind, bn: string): NameSwapItem {
  const word = (words[focus] ?? "").replace(/[.,!?]+$/, "");
  return { id, words, focus, options: KIT_OPTIONS, answer, bn, why: KIND_WHY[answer](word), trap: KIND_TRAP[answer], mode: "label" };
}

const KIT_SORT: NameSwapItem[] = [
  sort("Abdullah-playing", ["Abdullah", "is playing", "cricket", "now."], 1, "Present Continuous", "আবদুল্লাহ এখন ক্রিকেট খেলছে।"),
  sort("Aisha-was-cooking", ["Aisha", "was cooking", "rice", "at", "eight."], 1, "Past Continuous", "আটটায় আয়শা ভাত রান্না করছিল।"),
  sort("tomorrow-studying", ["At nine tomorrow,", "I", "will be studying", "English."], 2, "Future Continuous", "আগামীকাল নয়টায় আমি ইংরেজি পড়তে থাকব।"),
  sort("i-know", ["I", "know", "the", "answer."], 1, "Stative (Simple)", "আমি উত্তরটা জানি।"),
  sort("we-waiting", ["We", "are waiting", "for", "the", "bus."], 1, "Present Continuous", "আমরা বাসের জন্য অপেক্ষা করছি।"),
  sort("we-watching", ["We", "were watching", "TV", "last", "night."], 1, "Past Continuous", "গত রাতে আমরা টিভি দেখছিলাম।"),
  sort("flying-sylhet", ["This time next week,", "we", "will be flying", "to", "Sylhet."], 2, "Future Continuous", "আগামী সপ্তাহে এই সময়ে আমরা সিলেটের পথে উড়ে যাব।"),
  sort("Aisha-wants", ["Aisha", "wants", "a", "new", "phone."], 1, "Stative (Simple)", "আয়শা একটি নতুন ফোন চায়।"),
  sort("i-studying", ["I", "am studying", "English", "at", "the", "moment."], 1, "Present Continuous", "আমি এই মুহূর্তে ইংরেজি পড়ছি।"),
  sort("i-sleeping", ["I", "was sleeping", "when", "Abdullah", "called."], 1, "Past Continuous", "আবদুল্লাহ যখন ফোন করল আমি ঘুমাচ্ছিলাম।"),
  sort("Abdullah-sleeping", ["Abdullah", "will be sleeping", "at", "midnight."], 1, "Future Continuous", "মধ্যরাতে আবদুল্লাহ ঘুমিয়ে থাকবে।"),
  sort("we-need", ["We", "need", "more", "time."], 1, "Stative (Simple)", "আমাদের আরও সময় দরকার।"),
  sort("they-walking", ["They", "are walking", "to", "school", "today."], 1, "Present Continuous", "তারা আজ হেঁটে স্কুলে যাচ্ছে।"),
  sort("boys-playing", ["The", "boys", "were playing", "when", "it", "rained."], 2, "Past Continuous", "বৃষ্টির সময় ছেলেরা খেলছিল।"),
  sort("father-working", ["My", "father", "will be working", "in", "the", "office", "at", "ten."], 2, "Future Continuous", "দশটায় আমার বাবা অফিসে কাজ করতে থাকবেন।"),
  sort("they-like", ["They", "like", "cricket."], 1, "Stative (Simple)", "তারা ক্রিকেট পছন্দ করে।"),
  sort("Abdullah-believes", ["Abdullah", "believes", "in", "hard", "work."], 1, "Stative (Simple)", "আবদুল্লাহ পরিশ্রমে বিশ্বাস করে।"),
];

const KIT_FIX: DoctorItem[] = [
  fix("Abdullah-playing", "আবদুল্লাহ এখন ক্রিকেট খেলছে।", "Abdullah playing cricket now.", [
    "Abdullah is playing cricket now.",
    "Abdullah play cricket now.",
    "Abdullah are playing cricket now.",
  ], { en: "Now needs be + -ing. Never drop be: is playing.", bn: "Now-তে be + -ing। be বাদ দেবেন না: is playing।" }, "verb"),
  fix("they-was", "তারা গত রাতে টিভি দেখছিল।", "They was watching TV last night.", [
    "They were watching TV last night.",
    "They are watching TV last night.",
    "They was watch TV last night.",
  ], { en: "They takes were in the Past.", bn: "They-এর Past-এ were।" }),
  fix("will-studying", "আগামীকাল নয়টায় আমি পড়তে থাকব।", "At nine tomorrow, I will studying.", [
    "At nine tomorrow, I will be studying.",
    "At nine tomorrow, I will be study.",
    "At nine tomorrow, I am will studying.",
  ], { en: "Future Continuous is will + be + -ing.", bn: "Future Continuous হলো will + be + -ing।" }, "verb"),
  fix("i-knowing", "আমি উত্তরটা জানি।", "I am knowing the answer.", [
    "I know the answer.",
    "I knowing the answer.",
    "I am know the answer.",
  ], { en: "Know is a state Verb. Keep it Simple.", bn: "Know একটি অবস্থার Verb। Simple রাখুন।" }),
  fix("i-going-daily", "আমি প্রতিদিন স্কুলে যাই।", "I am going to school every day.", [
    "I go to school every day.",
    "I going to school every day.",
    "I am go to school every day.",
  ], { en: "Every day shows a habit. A habit stays Simple.", bn: "Every day অভ্যাস দেখায়। অভ্যাস Simple থাকে।" }),
  fix("we-is", "আমরা বাসের জন্য অপেক্ষা করছি।", "We is waiting for the bus.", [
    "We are waiting for the bus.",
    "We am waiting for the bus.",
    "We is wait for the bus.",
  ], { en: "We takes are: we are waiting.", bn: "We-এর সঙ্গে are: we are waiting।" }),
  fix("walk-saw", "আমি হাঁটছিলাম যখন আবদুল্লাহকে দেখলাম।", "I was walking when I was seeing Abdullah.", [
    "I was walking when I saw Abdullah.",
    "I walked when I was seeing Abdullah.",
    "I was walking when I seeing Abdullah.",
  ], { en: "The short action that interrupts uses Past Simple: saw.", bn: "যে ছোট কাজ বাধা দেয় সেটি Past Simple: saw।" }),
  fix("Aisha-wanting", "আয়শা একটি নতুন ফোন চায়।", "Aisha is wanting a new phone.", [
    "Aisha wants a new phone.",
    "Aisha want a new phone.",
    "Aisha is want a new phone.",
  ], { en: "Want is a state Verb. Keep it Simple: wants.", bn: "Want একটি অবস্থার Verb। Simple রাখুন: wants।" }),
  fix("Abdullah-runing", "আবদুল্লাহ মাঠে দৌড়াচ্ছে।", "Abdullah is runing in the field.", [
    "Abdullah is running in the field.",
    "Abdullah is runs in the field.",
    "Abdullah is runned in the field.",
  ], { en: "Short sound, one vowel: double the last letter. Run becomes running.", bn: "ছোট শব্দ, একটি স্বর: শেষ অক্ষর দ্বিগুণ। Run হয় running।" }),
  fix("will-be-fly", "আগামী সপ্তাহে এই সময়ে আমরা সিলেটের পথে উড়ে যাব।", "This time next week, we will be fly to Sylhet.", [
    "This time next week, we will be flying to Sylhet.",
    "This time next week, we will flying to Sylhet.",
    "This time next week, we will be flown to Sylhet.",
  ], { en: "After will be the Verb takes -ing: flying.", bn: "will be-এর পরে Verb-এ -ing: flying।" }),
  fix("while-cooking", "আয়শা যখন রান্না করছিল তখন বিদ্যুৎ চলে গেল।", "While Aisha cooking, the lights went out.", [
    "While Aisha was cooking, the lights went out.",
    "While Aisha is cooking, the lights went out.",
    "While Aisha were cooking, the lights went out.",
  ], { en: "The long action needs was + -ing: was cooking.", bn: "লম্বা কাজে was + -ing: was cooking।" }, "verb"),
  fix("they-needing", "তাদের সাহায্য দরকার।", "They are needing help.", [
    "They need help.",
    "They needs help.",
    "They are need help.",
  ], { en: "Need is a state Verb. Keep it Simple: they need.", bn: "Need একটি অবস্থার Verb। Simple রাখুন: they need।" }),
];

const HOME: Bilingual = { en: "Home", bn: "বাসা" };
const CLASS: Bilingual = { en: "Class", bn: "ক্লাস" };
const ROAD: Bilingual = { en: "Road", bn: "রাস্তা" };
const BAZAR: Bilingual = { en: "Bazar", bn: "বাজার" };

const KIT_WRITE: DiaryItem[] = [
  {
    id: "Abdullah-cricket-now",
    time: HOME,
    bangla: "আবদুল্লাহ এখন ক্রিকেট খেলছে।",
    accepted: ["Abdullah is playing cricket now.", "Now Abdullah is playing cricket.", "Abdullah is playing cricket right now.", "Abdullah's playing cricket now."],
    hint: { en: "Abdullah + is + playing + cricket + now. Never drop be.", bn: "Abdullah + is + playing + cricket + now। be বাদ দেবেন না।" },
  },
  {
    id: "we-bus",
    time: ROAD,
    bangla: "আমরা বাসের জন্য অপেক্ষা করছি।",
    accepted: ["We are waiting for the bus.", "We are waiting for a bus.", "We're waiting for the bus.", "We are waiting for the bus now."],
    hint: { en: "We + are + waiting + for the bus. We takes are.", bn: "We + are + waiting + for the bus। We-এর সঙ্গে are।" },
  },
  {
    id: "Aisha-cooking-eight",
    time: HOME,
    bangla: "আটটায় আয়শা ভাত রান্না করছিল।",
    accepted: [
      "Aisha was cooking rice at eight.",
      "At eight Aisha was cooking rice.",
      "At eight, Aisha was cooking rice.",
      "Aisha was cooking rice at eight o'clock.",
      "Aisha was cooking rice at 8.",
    ],
    hint: { en: "Aisha + was + cooking + rice + at eight. Past Continuous: was + -ing.", bn: "Aisha + was + cooking + rice + at eight। Past Continuous: was + -ing।" },
  },
  {
    id: "we-tv-last-night",
    time: HOME,
    bangla: "গত রাতে আমরা টিভি দেখছিলাম।",
    accepted: ["We were watching TV last night.", "Last night we were watching TV.", "Last night, we were watching TV."],
    hint: { en: "We + were + watching + TV + last night. We takes were.", bn: "We + were + watching + TV + last night। We-এর সঙ্গে were।" },
  },
  {
    id: "walking-saw",
    time: ROAD,
    bangla: "আমি হাঁটছিলাম যখন আবদুল্লাহকে দেখলাম।",
    accepted: ["I was walking when I saw Abdullah.", "I was walking when I saw Abdullah", "While I was walking, I saw Abdullah."],
    hint: { en: "I was walking (long action) + when I saw Abdullah (short interrupt).", bn: "I was walking (লম্বা কাজ) + when I saw Abdullah (ছোট বাধা)।" },
  },
  {
    id: "exam-hall",
    time: CLASS,
    bangla: "আগামীকাল এই সময়ে আমি পরীক্ষার হলে বসে থাকব।",
    accepted: [
      "This time tomorrow, I will be sitting in the exam hall.",
      "This time tomorrow I will be sitting in the exam hall.",
      "I will be sitting in the exam hall this time tomorrow.",
    ],
    hint: { en: "This time tomorrow + I + will be + sitting + in the exam hall.", bn: "This time tomorrow + I + will be + sitting + in the exam hall।" },
  },
  {
    id: "Abdullah-sleeping-night",
    time: HOME,
    bangla: "আগামীকাল রাত দশটায় আবদুল্লাহ ঘুমিয়ে থাকবে।",
    accepted: [
      "Abdullah will be sleeping at ten tomorrow night.",
      "Tomorrow night at ten Abdullah will be sleeping.",
      "At ten tomorrow night, Abdullah will be sleeping.",
      "Abdullah will be sleeping at ten o'clock tomorrow night.",
    ],
    hint: { en: "Abdullah + will be + sleeping + at ten tomorrow night.", bn: "Abdullah + will be + sleeping + at ten tomorrow night।" },
  },
  {
    id: "know-answer",
    time: CLASS,
    bangla: "আমি উত্তরটা জানি।",
    accepted: ["I know the answer.", "I know the answer"],
    hint: { en: "I + know + the answer. Know is a state Verb: no be, no -ing.", bn: "I + know + the answer। Know অবস্থার Verb: be নেই, -ing নেই।" },
  },
  {
    id: "Aisha-phone",
    time: BAZAR,
    bangla: "আয়শা একটি নতুন ফোন চায়।",
    accepted: ["Aisha wants a new phone.", "Aisha wants a new mobile phone.", "Aisha wants a new mobile."],
    hint: { en: "Aisha + wants + a new phone. State Verb, and one person takes -s.", bn: "Aisha + wants + a new phone। অবস্থার Verb, আর একজনের সঙ্গে -s।" },
  },
  {
    id: "school-daily",
    time: ROAD,
    bangla: "আমি প্রতিদিন স্কুলে যাই।",
    accepted: ["I go to school every day.", "Every day I go to school.", "Every day, I go to school."],
    hint: { en: "I + go + to school + every day. A habit stays Simple.", bn: "I + go + to school + every day। অভ্যাস Simple থাকে।" },
  },
  {
    id: "we-tea-now",
    time: HOME,
    bangla: "আমরা এখন চা খাচ্ছি।",
    accepted: ["We are drinking tea now.", "We are drinking tea right now.", "Now we are drinking tea.", "We're drinking tea now."],
    hint: { en: "We + are + drinking + tea + now.", bn: "We + are + drinking + tea + now।" },
  },
  {
    id: "Abdullah-english-night",
    time: CLASS,
    bangla: "আবদুল্লাহ প্রতি রাতে ইংরেজি পড়ে।",
    accepted: ["Abdullah studies English every night.", "Every night Abdullah studies English.", "Every night, Abdullah studies English."],
    hint: { en: "Abdullah + studies + English + every night. A habit stays Simple.", bn: "Abdullah + studies + English + every night। অভ্যাস Simple থাকে।" },
  },
];

export const CONTINUOUS_KIT_PLAYGROUND: Playground = {
  id: CONTINUOUS_KIT_PLAYGROUND_ID,
  afterStepId: "level-6-step-stative",
  title: { en: "Continuous Kit", bn: "Continuous কিট" },
  topic: { en: "Continuous Kit", bn: "Continuous কিট" },
  rounds: [
    {
      id: "kit-sort",
      kind: "name-swap",
      title: { en: "Kit Sort", bn: "কিট সাজান" },
      goal: {
        en: "Your Continuous Kit has four parts: Present, Past, Future Continuous, and Stative (Simple). Sort the coloured words.",
        bn: "আপনার Continuous কিটে চারটি অংশ: Present, Past, Future Continuous আর Stative (Simple)। রঙিন শব্দগুলো সাজান।",
      },
      instruction: { en: "Which part of the kit is this?", bn: "এটি কিটের কোন অংশ?" },
      rule: {
        text: {
          en: "Present: am, is, are + -ing. Past: was, were + -ing. Future: will be + -ing. Stative: know, want, need stay Simple.",
          bn: "Present: am, is, are + -ing। Past: was, were + -ing। Future: will be + -ing। Stative: know, want, need Simple থাকে।",
        },
        example: "At nine tomorrow, I will be studying English.",
        mark: "will be studying",
      },
      pick: 8,
      items: KIT_SORT,
    },
    {
      id: "kit-fix",
      kind: "sentence-doctor",
      title: { en: "Kit Fix", bn: "কিট ঠিক করুন" },
      goal: {
        en: "Mixed slips: Abdullah playing, They was, will studying, I am knowing. Cure each one.",
        bn: "মিশ্র ভুল: Abdullah playing, They was, will studying, I am knowing। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "Check the kit: keep be, match was or were, use will be + -ing, and keep state Verbs and habits Simple.",
          bn: "কিট দেখুন: be রাখুন, was বা were মেলান, will be + -ing ব্যবহার করুন, আর অবস্থার Verb ও অভ্যাস Simple রাখুন।",
        },
        example: "Abdullah is playing cricket now.",
        mark: "is playing",
      },
      pick: 8,
      items: KIT_FIX,
    },
    {
      id: "kit-write",
      kind: "my-diary",
      title: { en: "Kit Write", bn: "কিট দিয়ে লিখুন" },
      goal: {
        en: "{name}, build the whole sentence yourself with the right part of the kit.",
        bn: "{name}, কিটের সঠিক অংশ দিয়ে পুরো বাক্যটি নিজে বানান।",
      },
      instruction: { en: "Tap the words in English order.", bn: "শব্দগুলো ইংরেজি ক্রমে ট্যাপ করুন।" },
      rule: {
        text: {
          en: "Now: am, is, are + -ing. Past moment: was, were + -ing. Future moment: will be + -ing. State or habit: Simple.",
          bn: "এখন: am, is, are + -ing। অতীতের মুহূর্ত: was, were + -ing। ভবিষ্যতের মুহূর্ত: will be + -ing। অবস্থা বা অভ্যাস: Simple।",
        },
        example: "Abdullah is playing cricket now.",
        mark: "is playing",
      },
      pick: 5,
      items: KIT_WRITE,
    },
  ],
  learned: [
    { en: "Present Continuous: am, is, are + -ing for an action in progress now.", bn: "Present Continuous: এখন চলমান কাজে am, is, are + -ing।" },
    { en: "Past Continuous: was, were + -ing for a past moment. Interrupt it with Past Simple.", bn: "Past Continuous: অতীতের মুহূর্তে was, were + -ing। Past Simple দিয়ে বাধা দিন।" },
    { en: "Future Continuous: will be + -ing for an action in progress at a future time.", bn: "Future Continuous: ভবিষ্যতের সময়ে চলমান কাজে will be + -ing।" },
    { en: "Bangla traps: He going, They was, I will studying, I am knowing, I am going every day.", bn: "বাংলা ফাঁদ: He going, They was, I will studying, I am knowing, I am going every day।" },
  ],
  realLifeTip: {
    en: "{name}, write four lines about your day. One live moment now, one moment yesterday, one moment tomorrow, and one thing you know.",
    bn: "{name}, আজ নিজের দিন নিয়ে চারটি লাইন লিখুন। এখনকার একটি মুহূর্ত, গতকালের একটি মুহূর্ত, আগামীকালের একটি মুহূর্ত, আর আপনি যা জানেন সেরকম একটি কথা।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Continuous Sentences", bn: "আমার Continuous বাক্য" },
    sub: { en: "Sentences you built yourself, {name}!", bn: "{name}, নিজের বানানো বাক্য!" },
  },
};
