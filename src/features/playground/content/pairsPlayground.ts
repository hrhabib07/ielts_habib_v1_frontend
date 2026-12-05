import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";

type Pair = "by" | "with" | "for";

const PAIR_OPTIONS: readonly Pair[] = ["by", "with", "for"];

const PAIR_TRAP: Readonly<Record<Pair, Bilingual>> = {
  by: {
    en: "Is it a way of travel, like a bus, train or rickshaw? Then by.",
    bn: "এটি কি যাতায়াতের মাধ্যম, যেমন বাস, ট্রেন বা রিকশা? তাহলে by।",
  },
  with: {
    en: "Is it a tool you use, or a person you are together with? Then with.",
    bn: "এটি কি ব্যবহার করা হাতিয়ার, বা যার সঙ্গে আছেন সেই মানুষ? তাহলে with।",
  },
  for: {
    en: "Is it the person it is meant for, or the reason or purpose? Then for.",
    bn: "এটি কি যার উদ্দেশে সেই মানুষ, বা কারণ বা উদ্দেশ্য? তাহলে for।",
  },
};

function pick(id: string, before: string, answer: Pair, after: string, bn: string, why: Bilingual): NameSwapItem {
  return {
    id,
    words: [before, "___", after],
    focus: 1,
    options: PAIR_OPTIONS,
    answer,
    bn,
    why,
    trap: PAIR_TRAP[answer],
  };
}

const PAIR_PICK: NameSwapItem[] = [
  pick("rickshaw-school", "Aisha goes to school", "by", "rickshaw.", "আয়শা রিকশায় স্কুলে যায়।", {
    en: "A vehicle takes by: by rickshaw.",
    bn: "যানবাহনের সঙ্গে by: by rickshaw।",
  }),
  pick("pen", "Abdullah writes", "with", "a pen.", "আবদুল্লাহ কলম দিয়ে লেখে।", {
    en: "A tool takes with: with a pen.",
    bn: "হাতিয়ারের সঙ্গে with: with a pen।",
  }),
  pick("gift-mother", "This gift is", "for", "my mother.", "এই উপহার আমার মায়ের জন্য।", {
    en: "The person it is meant for takes for: for my mother.",
    bn: "যার উদ্দেশে তার সঙ্গে for: for my mother।",
  }),
  pick("train-sylhet", "We go to Sylhet", "by", "train.", "আমরা ট্রেনে সিলেট যাই।", {
    en: "A vehicle takes by: by train.",
    bn: "যানবাহনের সঙ্গে by: by train।",
  }),
  pick("friends-cricket", "Aisha plays cricket", "with", "her friends.", "আয়শা বন্ধুদের সঙ্গে ক্রিকেট খেলে।", {
    en: "Together with people takes with: with her friends.",
    bn: "মানুষের সঙ্গে থাকলে with: with her friends।",
  }),
  pick("exam", "Abdullah studies hard", "for", "the exam.", "আবদুল্লাহ পরীক্ষার জন্য কঠিন পড়াশোনা করে।", {
    en: "A purpose takes for: for the exam.",
    bn: "উদ্দেশ্যের সঙ্গে for: for the exam।",
  }),
  pick("bus-dhaka", "My uncle comes to Dhaka", "by", "bus.", "আমার চাচা বাসে ঢাকায় আসেন।", {
    en: "A vehicle takes by: by bus.",
    bn: "যানবাহনের সঙ্গে by: by bus।",
  }),
  pick("knife", "Aisha cuts the mango", "with", "a knife.", "আয়শা ছুরি দিয়ে আম কাটে।", {
    en: "A tool takes with: with a knife.",
    bn: "হাতিয়ারের সঙ্গে with: with a knife।",
  }),
  pick("book-sister", "Abdullah bought a book", "for", "his sister.", "আবদুল্লাহ তার বোনের জন্য একটি বই কিনল।", {
    en: "The person it is meant for takes for: for his sister.",
    bn: "যার উদ্দেশে তার সঙ্গে for: for his sister।",
  }),
  pick("boat", "We cross the river", "by", "boat.", "আমরা নৌকায় নদী পার হই।", {
    en: "A vehicle takes by: by boat.",
    bn: "যানবাহনের সঙ্গে by: by boat।",
  }),
  pick("lunch", "Aisha eats lunch", "with", "her classmates.", "আয়শা সহপাঠীদের সঙ্গে দুপুরের খাবার খায়।", {
    en: "Together with people takes with: with her classmates.",
    bn: "মানুষের সঙ্গে থাকলে with: with her classmates।",
  }),
  pick("tea", "Yusuf makes tea", "for", "the customers.", "ইউসুফ ক্রেতাদের জন্য চা বানায়।", {
    en: "The people it is meant for take for: for the customers.",
    bn: "যাদের উদ্দেশে তাদের সঙ্গে for: for the customers।",
  }),
];

type FixedPair = { id: string; before: string; after: string; answer: string; others: readonly [string, string]; bn: string; why: Bilingual };

const PAIR_USE_TRAP: Bilingual = {
  en: "These words travel in fixed pairs. Do not translate the Bangla ending. Memorise the whole chunk.",
  bn: "এই শব্দগুলো স্থির জোড়ায় চলে। বাংলা প্রত্যয় অনুবাদ করবেন না। পুরো chunk-টি মুখস্থ রাখুন।",
};

/** The cure is moved to a slot taken from the id so the answer is not always first. */
function fixed({ id, before, after, answer, others, bn, why }: FixedPair): NameSwapItem {
  const options = [...others];
  options.splice(id.length % 3, 0, answer);
  return { id, words: [before, "___", after], focus: 1, options, answer, bn, why, trap: PAIR_USE_TRAP };
}

const PAIR_USE: NameSwapItem[] = [
  fixed({
    id: "good-english",
    before: "Aisha is good",
    after: "English.",
    answer: "at",
    others: ["in", "on"],
    bn: "আয়শা ইংরেজিতে ভালো।",
    why: { en: "The pair is good at.", bn: "জোড়াটি good at।" },
  }),
  fixed({
    id: "interested-cricket",
    before: "Abdullah is interested",
    after: "cricket.",
    answer: "in",
    others: ["at", "on"],
    bn: "আবদুল্লাহ ক্রিকেটে আগ্রহী।",
    why: { en: "The pair is interested in.", bn: "জোড়াটি interested in।" },
  }),
  fixed({
    id: "depend-parents",
    before: "Children depend",
    after: "their parents.",
    answer: "on",
    others: ["of", "at"],
    bn: "শিশুরা বাবা-মায়ের ওপর নির্ভর করে।",
    why: { en: "The pair is depend on.", bn: "জোড়াটি depend on।" },
  }),
  fixed({
    id: "afraid-dogs",
    before: "Aisha is afraid",
    after: "dogs.",
    answer: "of",
    others: ["from", "at"],
    bn: "আয়শা কুকুরকে ভয় পায়।",
    why: { en: "The pair is afraid of.", bn: "জোড়াটি afraid of।" },
  }),
  fixed({
    id: "wait-bus",
    before: "We wait",
    after: "the bus.",
    answer: "for",
    others: ["to", "at"],
    bn: "আমরা বাসের জন্য অপেক্ষা করি।",
    why: { en: "The pair is wait for.", bn: "জোড়াটি wait for।" },
  }),
  fixed({
    id: "listen-music",
    before: "Abdullah listens",
    after: "music every evening.",
    answer: "to",
    others: ["for", "at"],
    bn: "আবদুল্লাহ প্রতি সন্ধ্যায় গান শোনে।",
    why: { en: "The pair is listen to.", bn: "জোড়াটি listen to।" },
  }),
  fixed({
    id: "good-maths",
    before: "Abdullah is good",
    after: "maths.",
    answer: "at",
    others: ["on", "for"],
    bn: "আবদুল্লাহ অঙ্কে ভালো।",
    why: { en: "The pair is good at.", bn: "জোড়াটি good at।" },
  }),
  fixed({
    id: "interested-english",
    before: "Aisha is interested",
    after: "learning English.",
    answer: "in",
    others: ["of", "to"],
    bn: "আয়শা ইংরেজি শিখতে আগ্রহী।",
    why: { en: "The pair is interested in.", bn: "জোড়াটি interested in।" },
  }),
  fixed({
    id: "depend-weather",
    before: "Farmers depend",
    after: "the weather.",
    answer: "on",
    others: ["in", "for"],
    bn: "কৃষকরা আবহাওয়ার ওপর নির্ভর করে।",
    why: { en: "The pair is depend on.", bn: "জোড়াটি depend on।" },
  }),
  fixed({
    id: "afraid-dark",
    before: "My little sister is afraid",
    after: "the dark.",
    answer: "of",
    others: ["at", "from"],
    bn: "আমার ছোট বোন অন্ধকারকে ভয় পায়।",
    why: { en: "The pair is afraid of.", bn: "জোড়াটি afraid of।" },
  }),
  fixed({
    id: "wait-friend",
    before: "Aisha waits",
    after: "her friend at the gate.",
    answer: "for",
    others: ["to", "on"],
    bn: "আয়শা গেটে তার বন্ধুর জন্য অপেক্ষা করে।",
    why: { en: "The pair is wait for.", bn: "জোড়াটি wait for।" },
  }),
];

const NOT_A_WAY: Bilingual = {
  en: "Start with by, with or for, then the word. For example: by rickshaw.",
  bn: "by, with বা for দিয়ে শুরু করুন, তারপর শব্দটি। যেমন: by rickshaw।",
};

const BY_NO_ARTICLE: Bilingual = {
  en: "By + vehicle takes no a / an. Say by rickshaw.",
  bn: "By + যানবাহনে a / an বসে না। বলুন by rickshaw।",
};

function talk(
  id: string,
  question: Bilingual,
  after: string,
  cards: readonly string[],
  wrong: readonly { text: string; hint: Bilingual }[],
): TalkItem {
  return { id, question, frame: { after }, accepts: "any", allowSelf: false, selfHint: NOT_A_WAY, cards, traps: wrong };
}

const PAIR_TALK: TalkItem[] = [
  talk(
    "go-school",
    { en: "How do you go to school? Type by + a vehicle.", bn: "আপনি কীভাবে স্কুলে যান? by + একটি যানবাহন লিখুন।" },
    "I go to school.",
    ["By rickshaw", "By bus", "By train", "On foot"],
    [
      { text: "with rickshaw", hint: PAIR_TRAP.by },
      { text: "in rickshaw", hint: PAIR_TRAP.by },
      { text: "by a rickshaw", hint: BY_NO_ARTICLE },
    ],
  ),
  talk(
    "Aisha-bazar",
    { en: "How does Aisha go to the bazar? Type by + a vehicle.", bn: "আয়শা কীভাবে বাজারে যায়? by + একটি যানবাহন লিখুন।" },
    "Aisha goes to the bazar.",
    ["By CNG", "By rickshaw", "By bus", "On foot"],
    [
      { text: "with cng", hint: PAIR_TRAP.by },
      { text: "by a cng", hint: BY_NO_ARTICLE },
    ],
  ),
  talk(
    "cut-vegetables",
    { en: "What does Aisha cut vegetables with? Type with + a tool.", bn: "আয়শা কী দিয়ে সবজি কাটে? with + একটি হাতিয়ার লিখুন।" },
    "Aisha cuts vegetables.",
    ["With a knife", "With a kitchen knife", "With a cutter", "With a blade"],
    [
      { text: "by a knife", hint: PAIR_TRAP.with },
      { text: "for a knife", hint: PAIR_TRAP.with },
    ],
  ),
  talk(
    "play-with",
    { en: "Who does Abdullah play cricket with? Type with + the people.", bn: "আবদুল্লাহ কাদের সঙ্গে ক্রিকেট খেলে? with + মানুষগুলো লিখুন।" },
    "Abdullah plays cricket.",
    ["With his friends", "With his brother", "With his cousins", "With his classmates"],
    [
      { text: "by his friends", hint: PAIR_TRAP.with },
      { text: "for his friends", hint: PAIR_TRAP.with },
    ],
  ),
  talk(
    "gift-who",
    { en: "Who is this gift for? Type for + the person.", bn: "এই উপহার কার জন্য? for + মানুষটি লিখুন।" },
    "I bought this gift.",
    ["For my mother", "For my sister", "For my teacher", "For my friend"],
    [
      { text: "with my mother", hint: PAIR_TRAP.for },
      { text: "by my mother", hint: PAIR_TRAP.for },
    ],
  ),
  talk(
    "study-hard",
    { en: "What does Aisha study hard for? Type for + the reason.", bn: "আয়শা কীসের জন্য কঠিন পড়াশোনা করে? for + কারণটি লিখুন।" },
    "Aisha studies hard.",
    ["For the IELTS exam", "For her exam", "For the test", "For her future"],
    [
      { text: "with the exam", hint: PAIR_TRAP.for },
      { text: "by the exam", hint: PAIR_TRAP.for },
    ],
  ),
];

export const PAIRS_PLAYGROUND: Playground = {
  id: "level-4-playground-pairs",
  afterStepId: "level-4-step-pairs",
  title: { en: "By · With · For Playground", bn: "By · With · For প্লেগ্রাউন্ড" },
  topic: { en: "By · With · For", bn: "By · With · For" },
  rounds: [
    {
      id: "pair-pick",
      kind: "name-swap",
      title: { en: "By, With or For?", bn: "By, With নাকি For?" },
      goal: {
        en: "Is it a way of travel, a tool or company, or a reason? Pick the small word.",
        bn: "এটি কি যাতায়াতের মাধ্যম, হাতিয়ার বা সঙ্গী, নাকি কারণ? ছোট শব্দটি বেছে নিন।",
      },
      instruction: { en: "Pick by, with or for.", bn: "by, with নাকি for বেছে নিন।" },
      rule: {
        text: {
          en: "by = vehicle · with = tool or company · for = person or purpose.",
          bn: "by = যানবাহন · with = হাতিয়ার বা সঙ্গী · for = ব্যক্তি বা উদ্দেশ্য।",
        },
        example: "Aisha goes to school by rickshaw.",
        mark: "by",
      },
      pick: 6,
      items: PAIR_PICK,
    },
    {
      id: "pair-use",
      kind: "name-swap",
      title: { en: "Fixed Pairs", bn: "স্থির জোড়া" },
      goal: {
        en: "Some words come with one fixed small word. Pick the partner.",
        bn: "কিছু শব্দ একটি নির্দিষ্ট ছোট শব্দের সঙ্গে আসে। সঙ্গীটি বেছে নিন।",
      },
      instruction: { en: "Pick the small word that goes with it.", bn: "যে ছোট শব্দটি এর সঙ্গে যায় সেটি বেছে নিন।" },
      rule: {
        text: {
          en: "good at · interested in · depend on · afraid of · wait for · listen to.",
          bn: "good at · interested in · depend on · afraid of · wait for · listen to।",
        },
        example: "Aisha is good at English.",
        mark: "at",
      },
      pick: 6,
      items: PAIR_USE,
    },
    {
      id: "pair-talk",
      kind: "talk",
      title: { en: "By · With · For Talk", bn: "By · With · For নিয়ে কথা" },
      goal: {
        en: "Answer with the small word and the thing or person. Say it out loud.",
        bn: "ছোট শব্দ আর জিনিস বা মানুষ দিয়ে উত্তর দিন। জোরে বলুন।",
      },
      instruction: { en: "Type by / with / for + the word.", bn: "by / with / for + শব্দ লিখুন।" },
      rule: {
        text: {
          en: "Type the small word and the word after it. The rest of the sentence is ready.",
          bn: "ছোট শব্দ আর এর পরের শব্দ লিখুন। বাক্যের বাকিটা তৈরি আছে।",
        },
        example: "By rickshaw I go to school.",
        mark: "By rickshaw",
      },
      pick: 4,
      items: PAIR_TALK,
    },
  ],
  learned: [
    { en: "by + vehicle: by bus, by rickshaw, by train. Walking is on foot.", bn: "by + যানবাহন: by bus, by rickshaw, by train। হেঁটে মানে on foot।" },
    { en: "with = a tool or company. for = a person or a purpose.", bn: "with = হাতিয়ার বা সঙ্গী। for = ব্যক্তি বা উদ্দেশ্য।" },
    { en: "Fixed pairs: good at, interested in, depend on, afraid of, wait for, listen to.", bn: "স্থির জোড়া: good at, interested in, depend on, afraid of, wait for, listen to।" },
    { en: "Learn each pair as one chunk, not word by word.", bn: "প্রতিটি জোড়া একসঙ্গে শিখুন, শব্দে শব্দে নয়।" },
  ],
  realLifeTip: {
    en: "{name}, tell a friend today: I go to school by rickshaw. I am good at English. I wait for my bus.",
    bn: "{name}, আজ একজন বন্ধুকে বলুন: I go to school by rickshaw. I am good at English. I wait for my bus।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Pair Sentences", bn: "আমার জোড়া বাক্য" },
    sub: { en: "Pairs from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার জোড়া!" },
  },
};
