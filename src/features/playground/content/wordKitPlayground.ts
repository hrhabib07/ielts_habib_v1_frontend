import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DiaryItem, NameSwapItem, Playground } from "@/src/features/playground/types";

/** Playground-only map stop: it has no lesson of its own, so it hangs off the last topic lesson. */
export const WORD_KIT_PLAYGROUND_ID = "level-2-playground-word-kit";

type Kind = "Noun" | "Pronoun" | "Be word";

const KIT_OPTIONS: readonly Kind[] = ["Noun", "Pronoun", "Be word"];

const KIND_TRAP: Readonly<Record<Kind, Bilingual>> = {
  Noun: {
    en: "A Noun names a person, a place or a thing: Abdullah, Dhaka, tea.",
    bn: "Noun মানুষ, জায়গা বা জিনিসের নাম বলে: Abdullah, Dhaka, tea।",
  },
  Pronoun: {
    en: "A Pronoun is a small word that takes the place of a Noun: he, she, it, they, we.",
    bn: "Pronoun একটি ছোট শব্দ, যা Noun-এর জায়গা নেয়: he, she, it, they, we।",
  },
  "Be word": {
    en: "The be words are only am, is and are.",
    bn: "be শব্দ মাত্র তিনটি: am, is, are।",
  },
};

const KIND_WHY: Readonly<Record<Kind, (word: string) => Bilingual>> = {
  Noun: (word) => ({ en: `${word} names a person, a place or a thing: a Noun.`, bn: `${word} মানুষ, জায়গা বা জিনিসের নাম: একটি Noun।` }),
  Pronoun: (word) => ({ en: `${word} takes the place of a Noun: a Pronoun.`, bn: `${word} একটি Noun-এর জায়গা নেয়: একটি Pronoun।` }),
  "Be word": (word) => ({ en: `${word} is a form of be: am, is or are.`, bn: `${word} হলো be-এর একটি রূপ: am, is বা are।` }),
};

function sort(id: string, words: readonly string[], focus: number, answer: Kind, bn: string): NameSwapItem {
  const word = (words[focus] ?? "").replace(/[.,!?]+$/, "");
  return {
    id,
    words,
    focus,
    options: KIT_OPTIONS,
    answer,
    bn,
    why: KIND_WHY[answer](word),
    trap: KIND_TRAP[answer],
    mode: "label",
  };
}

const KIT_SORT: NameSwapItem[] = [
  sort("Aisha-cousin", ["Aisha", "is", "my", "cousin."], 0, "Noun", "আয়শা আমার কাজিন।"),
  sort("they-dhaka", ["They", "are", "in", "Dhaka."], 0, "Pronoun", "তারা ঢাকায় আছে।"),
  sort("i-am-tired", ["I", "am", "tired."], 1, "Be word", "আমি ক্লান্ত।"),
  sort("bus-late", ["The", "bus", "is", "late."], 1, "Noun", "বাসটি দেরিতে।"),
  sort("she-doctor", ["She", "is", "a", "doctor."], 0, "Pronoun", "সে একজন ডাক্তার।"),
  sort("we-are-ready", ["We", "are", "ready."], 1, "Be word", "আমরা প্রস্তুত।"),
  sort("father-home", ["My", "father", "is", "at", "home."], 2, "Be word", "আমার বাবা বাসায় আছেন।"),
  sort("it-hot", ["It", "is", "hot."], 0, "Pronoun", "আজ গরম।"),
  sort("Abdullah-Aisha-are", ["Abdullah", "and", "Aisha", "are", "friends."], 3, "Be word", "আবদুল্লাহ আর আয়শা বন্ধু।"),
  sort("tea-hot", ["The", "tea", "is", "hot."], 1, "Noun", "চা গরম।"),
  sort("he-cricket", ["He", "plays", "cricket."], 2, "Noun", "সে ক্রিকেট খেলে।"),
  sort("dhaka-big", ["Dhaka", "is", "big."], 0, "Noun", "ঢাকা বড়।"),
  sort("he-plays", ["He", "plays", "cricket."], 0, "Pronoun", "সে ক্রিকেট খেলে।"),
  sort("you-are-kind", ["You", "are", "kind."], 1, "Be word", "তুমি দয়ালু।"),
];

const PAIR_TRAP: Bilingual = {
  en: "Check two things: the Pronoun for the Subject, then the be that goes with it.",
  bn: "দুটি জিনিস দেখুন: Subject-এর Pronoun, তারপর তার সঙ্গে যাওয়া be।",
};

/** The highlighted chunk is the Subject plus its be; the answer is the Pronoun plus the same be. */
function replace(
  id: string,
  chunk: string,
  rest: string,
  answer: string,
  others: readonly string[],
  bn: string,
  why: Bilingual,
): NameSwapItem {
  return { id, words: [chunk, rest], focus: 0, options: [answer, ...others], answer, bn, why, trap: PAIR_TRAP };
}

const KIT_REPLACE: NameSwapItem[] = [
  replace("brothers-home", "My brothers are", "at home.", "They are", ["They is", "He is", "We are"], "আমার ভাইয়েরা বাসায়।", {
    en: "More than one: They are.",
    bn: "একাধিক: They are।",
  }),
  replace("Aisha-cousin", "Aisha is", "my cousin.", "She is", ["She are", "He is", "They are"], "সে আমার কাজিন।", {
    en: "Aisha is a girl: She is.",
    bn: "আয়শা একটি মেয়ে: She is।",
  }),
  replace("bus-late", "The bus is", "late.", "It is", ["It are", "They are", "He is"], "বাসটি দেরিতে।", {
    en: "One thing: It is.",
    bn: "একটি জিনিস: It is।",
  }),
  replace("Abdullah-Aisha-classmates", "Abdullah and Aisha are", "classmates.", "They are", ["They is", "We are", "She is"], "তারা সহপাঠী।", {
    en: "Two people, not including you: They are.",
    bn: "দুজন মানুষ, আপনি নেই: They are।",
  }),
  replace("father-farmer", "My father is", "a farmer.", "He is", ["He are", "She is", "It is"], "সে একজন কৃষক।", {
    en: "A father is a man: He is.",
    bn: "বাবা একজন পুরুষ: He is।",
  }),
  replace("books-table", "The books are", "on the table.", "They are", ["They is", "It is", "We are"], "ওগুলো টেবিলের ওপর।", {
    en: "More than one thing: They are.",
    bn: "একাধিক জিনিস: They are।",
  }),
  replace("sister-and-i", "My sister and I are", "at home.", "We are", ["We is", "They are", "I am"], "আমরা বাসায় আছি।", {
    en: "“I” is inside the group: We are.",
    bn: "দলের ভেতরে “I” আছে: We are।",
  }),
  replace("tea-hot", "The tea is", "hot.", "It is", ["It are", "He is", "They are"], "এটা গরম।", {
    en: "One thing: It is.",
    bn: "একটি জিনিস: It is।",
  }),
  replace("ayesha-doctor", "Ayesha is", "a doctor.", "She is", ["She are", "He is", "It is"], "সে একজন ডাক্তার।", {
    en: "Ayesha is a girl: She is.",
    bn: "আয়েশা একটি মেয়ে: She is।",
  }),
  replace("students-class", "The students are", "in class.", "They are", ["They is", "We are", "It is"], "তারা ক্লাসে আছে।", {
    en: "More than one student: They are.",
    bn: "একাধিক শিক্ষার্থী: They are।",
  }),
  replace("karim-neighbour", "Yusuf is", "my neighbour.", "He is", ["He are", "She is", "They are"], "সে আমার প্রতিবেশী।", {
    en: "Yusuf is a boy: He is.",
    bn: "ইউসুফ একটি ছেলে: He is।",
  }),
  replace("parents-bazar", "My mother and father are", "at the bazar.", "They are", ["They is", "We are", "He is"], "তাঁরা বাজারে আছেন।", {
    en: "Two people: They are.",
    bn: "দুজন মানুষ: They are।",
  }),
];

const FAMILY = { en: "Family", bn: "পরিবার" };
const FRIENDS = { en: "Friends", bn: "বন্ধু" };
const HOME = { en: "Home", bn: "বাসা" };
const CLASS = { en: "Class", bn: "ক্লাস" };

const SUBJECT_BE_HINT = (subject: string, be: string): Bilingual => ({
  en: `${subject} + ${be} + information. Do not skip be.`,
  bn: `${subject} + ${be} + তথ্য। be বাদ দেবেন না।`,
});

const KIT_WRITE: DiaryItem[] = [
  {
    id: "brother-teacher",
    time: FAMILY,
    bangla: "আমার ভাই একজন শিক্ষক।",
    accepted: ["My brother is a teacher."],
    hint: SUBJECT_BE_HINT("My brother", "is"),
  },
  {
    id: "they-happy",
    time: FRIENDS,
    bangla: "তারা খুশি।",
    accepted: ["They are happy.", "They're happy."],
    hint: SUBJECT_BE_HINT("They", "are"),
  },
  {
    id: "sister-doctor",
    time: FAMILY,
    bangla: "আমার বোন একজন ডাক্তার।",
    accepted: ["My sister is a doctor."],
    hint: SUBJECT_BE_HINT("My sister", "is"),
  },
  {
    id: "we-home",
    time: HOME,
    bangla: "আমরা বাসায় আছি।",
    accepted: ["We are at home.", "We're at home."],
    hint: SUBJECT_BE_HINT("We", "are"),
  },
  {
    id: "Abdullah-friend",
    time: FRIENDS,
    bangla: "আবদুল্লাহ আমার বন্ধু।",
    accepted: ["Abdullah is my friend."],
    hint: SUBJECT_BE_HINT("Abdullah", "is"),
  },
  {
    id: "tea-hot",
    time: HOME,
    bangla: "চা গরম।",
    accepted: ["The tea is hot.", "The tea is very hot."],
    hint: SUBJECT_BE_HINT("The tea", "is"),
  },
  {
    id: "Aisha-sadia",
    time: CLASS,
    bangla: "আয়শা আর মারিয়াম সহপাঠী।",
    accepted: ["Aisha and Maryam are classmates."],
    hint: { en: "Aisha and Maryam + are + classmates. Two names with and take are.", bn: "Aisha and Maryam + are + classmates। and দিয়ে জোড়া দুটি নামের সঙ্গে are।" },
  },
  {
    id: "i-tired",
    time: HOME,
    bangla: "আমি ক্লান্ত।",
    accepted: ["I am tired.", "I'm tired."],
    hint: SUBJECT_BE_HINT("I", "am"),
  },
  {
    id: "father-dhaka",
    time: FAMILY,
    bangla: "আমার বাবা ঢাকায় আছেন।",
    accepted: ["My father is in Dhaka."],
    hint: SUBJECT_BE_HINT("My father", "is"),
  },
  {
    id: "you-friend",
    time: FRIENDS,
    bangla: "তুমি আমার ভালো বন্ধু।",
    accepted: ["You are my good friend.", "You're my good friend."],
    hint: { en: "You + are + my good friend. You always takes are.", bn: "You + are + my good friend। You-এর সঙ্গে সবসময় are।" },
  },
  {
    id: "boys-field",
    time: CLASS,
    bangla: "ছেলেরা মাঠে।",
    accepted: ["The boys are in the field."],
    hint: { en: "The boys + are + in the field. Boys is more than one.", bn: "The boys + are + in the field। Boys একাধিক।" },
  },
];

export const WORD_KIT_PLAYGROUND: Playground = {
  id: WORD_KIT_PLAYGROUND_ID,
  afterStepId: "level-2-step-agreement",
  title: { en: "Word Kit", bn: "ওয়ার্ড কিট" },
  topic: { en: "Word Kit", bn: "ওয়ার্ড কিট" },
  rounds: [
    {
      id: "kit-sort",
      kind: "name-swap",
      title: { en: "Kit Sort", bn: "কিট সাজান" },
      goal: {
        en: "Your Word Kit has three parts: Nouns, Pronouns and be words. Sort the coloured word.",
        bn: "আপনার ওয়ার্ড কিটে তিনটি অংশ: Noun, Pronoun আর be শব্দ। রঙিন শব্দটি সাজান।",
      },
      instruction: { en: "Noun, Pronoun or be word?", bn: "Noun, Pronoun নাকি be শব্দ?" },
      rule: {
        text: { en: "Noun: Abdullah. Pronoun: he. Be word: is.", bn: "Noun: Abdullah। Pronoun: he। be শব্দ: is।" },
        example: "Abdullah is happy. He is happy.",
        mark: "He",
      },
      pick: 5,
      items: KIT_SORT,
    },
    {
      id: "kit-replace",
      kind: "name-swap",
      title: { en: "Kit Replace", bn: "কিট বদলান" },
      goal: {
        en: "Swap the Noun for a Pronoun, and keep the be word that matches it.",
        bn: "Noun-এর বদলে Pronoun বসান, আর তার সঙ্গে মেলে এমন be শব্দ রাখুন।",
      },
      instruction: { en: "Pick the Pronoun and the right be.", bn: "সঠিক Pronoun আর সঠিক be বেছে নিন।" },
      rule: {
        text: { en: "He, she, it take is. They, we, you take are. I takes am.", bn: "He, she, it-এর সঙ্গে is। They, we, you-এর সঙ্গে are। I-এর সঙ্গে am।" },
        example: "My brothers are ready. They are ready.",
        mark: "They are",
      },
      pick: 5,
      items: KIT_REPLACE,
    },
    {
      id: "kit-write",
      kind: "my-diary",
      title: { en: "Kit Write", bn: "কিট দিয়ে লিখুন" },
      goal: {
        en: "{name}, build the whole sentence yourself: Subject + be + information.",
        bn: "{name}, পুরো বাক্যটি নিজে বানান: Subject + be + তথ্য।",
      },
      instruction: { en: "Tap the words in English order.", bn: "শব্দগুলো ইংরেজি ক্রমে ট্যাপ করুন।" },
      rule: {
        text: { en: "Subject + be + information.", bn: "Subject + be + তথ্য।" },
        example: "My brother is a teacher.",
        mark: "is",
      },
      pick: 4,
      items: KIT_WRITE,
    },
  ],
  learned: [
    { en: "Nouns name things. Pronouns replace them. Be words link the Subject to information.", bn: "Noun নাম বলে। Pronoun তার জায়গা নেয়। be শব্দ Subject-কে তথ্যের সঙ্গে জোড়ে।" },
    { en: "When the Noun becomes a Pronoun, check the be: they are, she is.", bn: "Noun যখন Pronoun হয়, be-ও মিলিয়ে দেখুন: they are, she is।" },
    { en: "You can build real sentences: My brother is a teacher.", bn: "আপনি নিজেই সত্যিকারের বাক্য বানাতে পারেন: My brother is a teacher।" },
  ],
  realLifeTip: {
    en: "{name}, describe three people you know in English today. Use a Noun once, then a Pronoun, then the right be.",
    bn: "{name}, আজ চেনা তিনজনকে ইংরেজিতে বর্ণনা করুন। একবার Noun, তারপর Pronoun, তারপর সঠিক be ব্যবহার করুন।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Word Kit Sentences", bn: "আমার ওয়ার্ড কিট বাক্য" },
    sub: { en: "Sentences you built yourself, {name}!", bn: "{name}, নিজের বানানো বাক্য!" },
  },
};
