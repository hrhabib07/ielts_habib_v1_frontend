import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DiaryItem, DoctorItem, NameSwapItem, Playground } from "@/src/features/playground/types";
import { doctor } from "./tenseHelpers.ts";

/** Playground-only map stop: it has no lesson of its own, so it hangs off the last topic lesson. */
export const TENSE_KIT_PLAYGROUND_ID = "level-5-playground-word-kit";

type Kind = "Present Simple" | "Past Simple" | "Do · Does";

const KIT_OPTIONS: readonly Kind[] = ["Present Simple", "Past Simple", "Do · Does"];

const KIND_TRAP: Readonly<Record<Kind, Bilingual>> = {
  "Present Simple": {
    en: "Present Simple: habits and facts. Plain Verb, or -s for one person: play, plays.",
    bn: "Present Simple: অভ্যাস আর সত্য। সাধারণ Verb, বা একজনের জন্য -s: play, plays।",
  },
  "Past Simple": {
    en: "Past Simple: finished time. Played, went, ate, was, were.",
    bn: "Past Simple: শেষ হওয়া সময়। Played, went, ate, was, were।",
  },
  "Do · Does": {
    en: "Do · Does: the helper for questions and for no: do, does, don't, doesn't.",
    bn: "Do · Does: প্রশ্ন আর না-এর সাহায্যকারী শব্দ: do, does, don't, doesn't।",
  },
};

const KIND_WHY: Readonly<Record<Kind, (word: string) => Bilingual>> = {
  "Present Simple": (word) => ({
    en: `${word} is a Present Simple Verb: a habit or a fact.`,
    bn: `${word} একটি Present Simple Verb: অভ্যাস বা সত্য।`,
  }),
  "Past Simple": (word) => ({
    en: `${word} is a Past Simple Verb: the action is finished.`,
    bn: `${word} একটি Past Simple Verb: কাজটি শেষ হয়ে গেছে।`,
  }),
  "Do · Does": (word) => ({
    en: `${word} is a helper for a question or a no-sentence.`,
    bn: `${word} প্রশ্ন বা না-বাক্যের সাহায্যকারী শব্দ।`,
  }),
};

function sort(id: string, words: readonly string[], focus: number, answer: Kind, bn: string): NameSwapItem {
  const word = (words[focus] ?? "").replace(/[.,!?]+$/, "");
  return { id, words, focus, options: KIT_OPTIONS, answer, bn, why: KIND_WHY[answer](word), trap: KIND_TRAP[answer], mode: "label" };
}

const KIT_SORT: NameSwapItem[] = [
  sort("rafi-plays", ["Rafi", "plays", "cricket", "every", "Friday."], 1, "Present Simple", "রাফি প্রতি শুক্রবার ক্রিকেট খেলে।"),
  sort("we-went", ["We", "went", "to", "the", "bazar", "yesterday."], 1, "Past Simple", "আমরা গতকাল বাজারে গিয়েছিলাম।"),
  sort("does-study", ["Does", "Mina", "study", "English", "every", "night?"], 0, "Do · Does", "মিনা কি প্রতি রাতে ইংরেজি পড়ে?"),
  sort("they-watch", ["They", "watch", "TV", "in", "the", "evening."], 1, "Present Simple", "তারা সন্ধ্যায় টিভি দেখে।"),
  sort("rafi-ate", ["Rafi", "ate", "rice", "last", "night."], 1, "Past Simple", "রাফি গত রাতে ভাত খেয়েছিল।"),
  sort("he-doesnt", ["He", "doesn't", "eat", "fish."], 1, "Do · Does", "সে মাছ খায় না।"),
  sort("mina-was", ["Mina", "was", "at", "home", "yesterday."], 1, "Past Simple", "মিনা গতকাল বাসায় ছিল।"),
  sort("do-you-play", ["Do", "you", "play", "cricket", "on", "Fridays?"], 0, "Do · Does", "তুমি কি শুক্রবারে ক্রিকেট খেলো?"),
  sort("mother-cooks", ["My", "mother", "cooks", "rice", "every", "day."], 2, "Present Simple", "আমার মা প্রতিদিন ভাত রান্না করেন।"),
  sort("they-dont", ["They", "don't", "drink", "tea."], 1, "Do · Does", "তারা চা খায় না।"),
  sort("i-saw", ["I", "saw", "Mina", "at", "the", "bazar."], 1, "Past Simple", "আমি বাজারে মিনাকে দেখেছিলাম।"),
  sort("we-eat", ["We", "eat", "rice", "every", "day."], 1, "Present Simple", "আমরা প্রতিদিন ভাত খাই।"),
  sort("rafi-played", ["Rafi", "played", "cricket", "yesterday."], 1, "Past Simple", "রাফি গতকাল ক্রিকেট খেলেছিল।"),
  sort("does-he-play", ["Does", "he", "play", "cricket?"], 0, "Do · Does", "সে কি ক্রিকেট খেলে?"),
];

const KIT_FIX: DoctorItem[] = [
  doctor("rafi-play", "রাফি প্রতি শুক্রবার ক্রিকেট খেলে।", "Rafi play cricket every Friday.", [
    "Rafi plays cricket every Friday.",
    "Rafi played cricket every Friday.",
    "Rafi playing cricket every Friday.",
  ], { en: "One person in Present Simple takes -s: plays.", bn: "Present Simple-এ একজনের সঙ্গে -s: plays।" }),
  doctor("does-goes", "মিনা কি স্কুলে যায়?", "Does Mina goes to school?", [
    "Does Mina go to school?",
    "Do Mina go to school?",
    "Does Mina went to school?",
  ], { en: "After Does the Verb stays plain: go.", bn: "Does-এর পরে Verb সাধারণ থাকে: go।" }),
  doctor("we-goed", "আমরা গতকাল বাজারে গিয়েছিলাম।", "We goed to the bazar yesterday.", [
    "We went to the bazar yesterday.",
    "We go to the bazar yesterday.",
    "We gone to the bazar yesterday.",
  ], { en: "Go is irregular. The Past is went.", bn: "Go অনিয়মিত। Past হলো went।" }),
  doctor("she-dont", "সে চা পছন্দ করে না।", "She don't like tea.", [
    "She doesn't like tea.",
    "She don't likes tea.",
    "She doesn't likes tea.",
  ], { en: "One person takes doesn't, and the Verb stays plain.", bn: "একজনের সঙ্গে doesn't, আর Verb সাধারণ থাকে।" }),
  doctor("they-eats", "তারা প্রতিদিন ভাত খায়।", "They eats rice every day.", [
    "They eat rice every day.",
    "They ate rice every day.",
    "They eating rice every day.",
  ], { en: "They is many: the plain Verb eat.", bn: "They অনেকজন: সাধারণ Verb eat।" }),
  doctor("do-he", "সে কি ক্রিকেট খেলে?", "Do he play cricket?", [
    "Does he play cricket?",
    "Do he plays cricket?",
    "Does he plays cricket?",
  ], { en: "He is one person: Does he play?", bn: "He একজন: Does he play?" }),
  doctor("mina-watch", "মিনা গতকাল টিভি দেখেছিল।", "Mina watch TV yesterday.", [
    "Mina watched TV yesterday.",
    "Mina watches TV yesterday.",
    "Mina watchd TV yesterday.",
  ], { en: "Yesterday is finished: watched.", bn: "Yesterday শেষ হয়ে গেছে: watched।" }),
  doctor("i-plays", "আমি শুক্রবারে ক্রিকেট খেলি।", "I plays cricket on Fridays.", [
    "I play cricket on Fridays.",
    "I played cricket on Fridays.",
    "I playing cricket on Fridays.",
  ], { en: "I keeps the plain Verb: I play.", bn: "I সাধারণ Verb রাখে: I play।" }),
  doctor("father-go", "আমার বাবা প্রতিদিন অফিসে যান।", "My father go to the office every day.", [
    "My father goes to the office every day.",
    "My father gos to the office every day.",
    "My father went to the office every day.",
  ], { en: "One person takes -es with go: goes.", bn: "একজনের সঙ্গে go-তে -es: goes।" }),
  doctor("we-was", "আমরা গত রাতে বাসায় ছিলাম।", "We was at home last night.", [
    "We were at home last night.",
    "We are at home last night.",
    "We be at home last night.",
  ], { en: "We takes were in the Past.", bn: "We-এর Past-এ were।" }),
  doctor("he-likes", "সে মাছ পছন্দ করে না।", "He doesn't likes fish.", [
    "He doesn't like fish.",
    "He don't like fish.",
    "He don't likes fish.",
  ], { en: "After doesn't the Verb stays plain: like.", bn: "doesn't-এর পরে Verb সাধারণ থাকে: like।" }),
  doctor("rafi-eat", "রাফি গতকাল দুপুরে ভাত খেয়েছিল।", "Yesterday Rafi eat rice at noon.", [
    "Yesterday Rafi ate rice at noon.",
    "Yesterday Rafi eats rice at noon.",
    "Yesterday Rafi eated rice at noon.",
  ], { en: "Yesterday is finished. The Past of eat is ate.", bn: "Yesterday শেষ হয়ে গেছে। eat-এর Past হলো ate।" }),
];

const HOME: Bilingual = { en: "Home", bn: "বাসা" };
const CLASS: Bilingual = { en: "Class", bn: "ক্লাস" };
const ROAD: Bilingual = { en: "Road", bn: "রাস্তা" };
const BAZAR: Bilingual = { en: "Bazar", bn: "বাজার" };

const KIT_WRITE: DiaryItem[] = [
  {
    id: "go-school",
    time: ROAD,
    bangla: "আমি প্রতিদিন স্কুলে যাই।",
    accepted: ["I go to school every day.", "Every day I go to school."],
    hint: { en: "I + go + to school + every day. I keeps the plain Verb.", bn: "I + go + to school + every day। I সাধারণ Verb রাখে।" },
  },
  {
    id: "rafi-cricket",
    time: HOME,
    bangla: "রাফি প্রতি শুক্রবার ক্রিকেট খেলে।",
    accepted: ["Rafi plays cricket every Friday.", "Every Friday Rafi plays cricket."],
    hint: { en: "Rafi + plays + cricket + every Friday. One person takes -s.", bn: "Rafi + plays + cricket + every Friday। একজনের সঙ্গে -s।" },
  },
  {
    id: "mina-study",
    time: CLASS,
    bangla: "মিনা প্রতি রাতে ইংরেজি পড়ে।",
    accepted: ["Mina studies English every night.", "Every night Mina studies English."],
    hint: { en: "Mina + studies + English + every night. Study becomes studies.", bn: "Mina + studies + English + every night। Study হয় studies।" },
  },
  {
    id: "rafi-fish",
    time: HOME,
    bangla: "রাফি কি মাছ খায়?",
    accepted: ["Does Rafi eat fish?"],
    hint: { en: "Does + Rafi + eat + fish. After Does the Verb stays plain.", bn: "Does + Rafi + eat + fish। Does-এর পরে Verb সাধারণ থাকে।" },
  },
  {
    id: "mina-tea",
    time: HOME,
    bangla: "মিনা চা পছন্দ করে না।",
    accepted: ["Mina doesn't like tea.", "Mina does not like tea."],
    hint: { en: "Mina + doesn't + like + tea. The Verb stays plain.", bn: "Mina + doesn't + like + tea। Verb সাধারণ থাকে।" },
  },
  {
    id: "you-rickshaw",
    time: ROAD,
    bangla: "তুমি কি রিকশায় স্কুলে যাও?",
    accepted: ["Do you go to school by rickshaw?"],
    hint: { en: "Do + you + go + to school + by rickshaw.", bn: "Do + you + go + to school + by rickshaw।" },
  },
  {
    id: "went-bazar",
    time: BAZAR,
    bangla: "আমরা গতকাল বাজারে গিয়েছিলাম।",
    accepted: ["We went to the bazar yesterday.", "Yesterday we went to the bazar."],
    hint: { en: "We + went + to the bazar + yesterday. The Past of go is went.", bn: "We + went + to the bazar + yesterday। go-এর Past হলো went।" },
  },
  {
    id: "rafi-ate",
    time: HOME,
    bangla: "রাফি গতকাল ভাত খেয়েছিল।",
    accepted: ["Rafi ate rice yesterday.", "Yesterday Rafi ate rice."],
    hint: { en: "Rafi + ate + rice + yesterday. The Past of eat is ate.", bn: "Rafi + ate + rice + yesterday। eat-এর Past হলো ate।" },
  },
  {
    id: "they-home",
    time: HOME,
    bangla: "তারা গতকাল বাসায় ছিল।",
    accepted: ["They were at home yesterday.", "Yesterday they were at home."],
    hint: { en: "They + were + at home + yesterday. They takes were.", bn: "They + were + at home + yesterday। They-এর সঙ্গে were।" },
  },
  {
    id: "mina-tv",
    time: CLASS,
    bangla: "মিনা গতকাল টিভি দেখেছিল।",
    accepted: ["Mina watched TV yesterday.", "Yesterday Mina watched TV."],
    hint: { en: "Mina + watched + TV + yesterday. Regular Verbs add -ed.", bn: "Mina + watched + TV + yesterday। নিয়মিত Verb-এ -ed।" },
  },
  {
    id: "father-office",
    time: ROAD,
    bangla: "আমার বাবা প্রতিদিন অফিসে যান।",
    accepted: ["My father goes to the office every day.", "My father goes to office every day.", "Every day my father goes to the office."],
    hint: { en: "My father + goes + to the office + every day. One person: goes.", bn: "My father + goes + to the office + every day। একজন: goes।" },
  },
];

export const TENSE_KIT_PLAYGROUND: Playground = {
  id: TENSE_KIT_PLAYGROUND_ID,
  afterStepId: "level-5-step-past",
  title: { en: "Tense Kit", bn: "Tense কিট" },
  topic: { en: "Tense Kit", bn: "Tense কিট" },
  rounds: [
    {
      id: "kit-sort",
      kind: "name-swap",
      title: { en: "Kit Sort", bn: "কিট সাজান" },
      goal: {
        en: "Your Tense Kit has three parts: Present Simple, Past Simple, and Do · Does. Sort the coloured word.",
        bn: "আপনার Tense কিটে তিনটি অংশ: Present Simple, Past Simple, আর Do · Does। রঙিন শব্দটি সাজান।",
      },
      instruction: { en: "Which part of the kit is this word?", bn: "এই শব্দটি কিটের কোন অংশ?" },
      rule: {
        text: {
          en: "Present: play, plays. Past: played, went, ate. Do · Does: do, does, don't, doesn't.",
          bn: "Present: play, plays। Past: played, went, ate। Do · Does: do, does, don't, doesn't।",
        },
        example: "We went to the bazar yesterday.",
        mark: "went",
      },
      pick: 8,
      items: KIT_SORT,
    },
    {
      id: "kit-fix",
      kind: "sentence-doctor",
      title: { en: "Kit Fix", bn: "কিট ঠিক করুন" },
      goal: {
        en: "Mixed slips: Rafi play, Does Mina goes, We goed, She don't. Cure each one.",
        bn: "মিশ্র ভুল: Rafi play, Does Mina goes, We goed, She don't। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "Check the tense: habit, finished time, or a helper with a plain Verb.",
          bn: "Tense দেখুন: অভ্যাস, শেষ হওয়া সময়, বা সাধারণ Verb-সহ সাহায্যকারী শব্দ।",
        },
        example: "Rafi plays cricket every Friday.",
        mark: "plays",
      },
      pick: 8,
      items: KIT_FIX,
    },
    {
      id: "kit-write",
      kind: "my-diary",
      title: { en: "Kit Write", bn: "কিট দিয়ে লিখুন" },
      goal: {
        en: "{name}, build the whole sentence yourself with the right tense.",
        bn: "{name}, সঠিক tense দিয়ে পুরো বাক্যটি নিজে বানান।",
      },
      instruction: { en: "Tap the words in English order.", bn: "শব্দগুলো ইংরেজি ক্রমে ট্যাপ করুন।" },
      rule: {
        text: {
          en: "Habit: play, plays. Question and no: do, does, don't, doesn't + plain Verb. Finished: played, went, ate.",
          bn: "অভ্যাস: play, plays। প্রশ্ন আর না: do, does, don't, doesn't + সাধারণ Verb। শেষ: played, went, ate।",
        },
        example: "Rafi plays cricket every Friday.",
        mark: "plays",
      },
      pick: 5,
      items: KIT_WRITE,
    },
  ],
  learned: [
    { en: "Present Simple: habits and facts. I, you, we, they plain. He, she, it add -s.", bn: "Present Simple: অভ্যাস আর সত্য। I, you, we, they সাধারণ। He, she, it-এ -s।" },
    { en: "Do · Does: questions and no. The main Verb stays plain after them.", bn: "Do · Does: প্রশ্ন আর না। এদের পরে মূল Verb সাধারণ থাকে।" },
    { en: "Past Simple: finished time. played, went, ate, saw, had, was, were.", bn: "Past Simple: শেষ হওয়া সময়। played, went, ate, saw, had, was, were।" },
    { en: "Bangla traps: He play, Does he plays, We goed, They was.", bn: "বাংলা ফাঁদ: He play, Does he plays, We goed, They was।" },
  ],
  realLifeTip: {
    en: "{name}, write three lines about your week. One habit, one question to a friend, one thing you did yesterday.",
    bn: "{name}, আজ নিজের সপ্তাহ নিয়ে তিনটি লাইন লিখুন। একটি অভ্যাস, বন্ধুকে একটি প্রশ্ন, আর গতকাল করা একটি কাজ।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Tense Sentences", bn: "আমার Tense বাক্য" },
    sub: { en: "Sentences you built yourself, {name}!", bn: "{name}, নিজের বানানো বাক্য!" },
  },
};
