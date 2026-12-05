import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground } from "@/src/features/playground/types";

type Demonstrative = "this" | "that" | "these" | "those";

const NEAR_FAR_ONE_MANY: Bilingual = {
  en: "Ask two questions: Is it near or far? Is it one or many? Then pick.",
  bn: "দুটি প্রশ্ন করুন: কাছে না দূরে? একটি না অনেক? তারপর বেছে নিন।",
};

const ALL_FOUR: readonly Demonstrative[] = ["this", "that", "these", "those"];

const capital = (word: string): string => `${word.charAt(0).toUpperCase()}${word.slice(1)}`;

/** The blank starts a new sentence when `before` ends with a full stop, so options and answer are capitalised. */
function nearFar(
  id: string,
  before: string,
  answer: Demonstrative,
  after: string,
  bn: string,
  why: Bilingual,
): NameSwapItem {
  const atStart = /[.!?]$/.test(before);
  const show = (word: Demonstrative): string => (atStart ? capital(word) : word);
  return {
    id,
    words: [before, "___", after],
    focus: 1,
    options: ALL_FOUR.map(show),
    answer: show(answer),
    bn,
    why,
    trap: NEAR_FAR_ONE_MANY,
  };
}

const DEMO_PICK: NameSwapItem[] = [
  nearFar("mango-hand", "Abdullah holds a mango in his hand.", "this", "mango is sweet.", "আবদুল্লাহ হাতে একটি আম ধরে আছে। এই আমটি মিষ্টি।", {
    en: "One thing, near him: this mango.",
    bn: "একটি জিনিস, তার কাছে: this mango।",
  }),
  nearFar("bus-road", "Aisha points at a bus across the road.", "that", "bus is late.", "আয়শা রাস্তার ওপারের একটি বাস দেখাচ্ছে। ওই বাসটি দেরি করছে।", {
    en: "One thing, far away: that bus.",
    bn: "একটি জিনিস, দূরে: that bus।",
  }),
  nearFar("mangoes-two", "Abdullah holds two mangoes.", "these", "mangoes are sweet.", "আবদুল্লাহ দুটি আম ধরে আছে। এই আমগুলো মিষ্টি।", {
    en: "More than one, near him: these mangoes.",
    bn: "একাধিক, তার কাছে: these mangoes।",
  }),
  nearFar("rickshaws-far", "Aisha sees two rickshaws far away.", "those", "rickshaws are red.", "আয়শা দূরে দুটি রিকশা দেখছে। ওই রিকশাগুলো লাল।", {
    en: "More than one, far away: those rickshaws.",
    bn: "একাধিক, দূরে: those rickshaws।",
  }),
  nearFar("book-desk", "Aisha touches the book on her desk.", "this", "book is new.", "আয়শা তার ডেস্কের বইটি ছুঁয়ে আছে। এই বইটি নতুন।", {
    en: "One thing she can touch: this book.",
    bn: "একটি জিনিস যা সে ছুঁতে পারে: this book।",
  }),
  nearFar("boy-field", "Look at the boy on the far side of the field.", "that", "boy is my cousin.", "মাঠের ওপাশের ছেলেটিকে দেখো। ওই ছেলেটি আমার কাজিন।", {
    en: "One boy, far away: that boy.",
    bn: "একটি ছেলে, দূরে: that boy।",
  }),
  nearFar("shoes-new", "Abdullah shows his new shoes.", "these", "shoes are comfortable.", "আবদুল্লাহ তার নতুন জুতো দেখাচ্ছে। এই জুতোগুলো আরামদায়ক।", {
    en: "More than one, right here: these shoes.",
    bn: "একাধিক, এখানেই: these shoes।",
  }),
  nearFar("stars-sky", "Aisha points at the stars in the sky.", "those", "stars are bright.", "আয়শা আকাশের তারাগুলো দেখাচ্ছে। ওই তারাগুলো উজ্জ্বল।", {
    en: "More than one, far away: those stars.",
    bn: "একাধিক, দূরে: those stars।",
  }),
  nearFar("tea-cup", "Maryam holds a cup of tea.", "this", "tea is hot.", "মারিয়াম এক কাপ চা ধরে আছে। এই চা গরম।", {
    en: "One thing, in her hand: this tea.",
    bn: "একটি জিনিস, তার হাতে: this tea।",
  }),
  nearFar("house-hill", "Abdullah points at a house on the hill.", "that", "house is my uncle's.", "আবদুল্লাহ পাহাড়ের একটি বাড়ি দেখাচ্ছে। ওই বাড়িটি আমার চাচার।", {
    en: "One house, far away: that house.",
    bn: "একটি বাড়ি, দূরে: that house।",
  }),
  nearFar("pens-three", "Aisha holds three pens.", "these", "pens are mine.", "আয়শা তিনটি কলম ধরে আছে। এই কলমগুলো আমার।", {
    en: "Three things, in her hand: these pens.",
    bn: "তিনটি জিনিস, তার হাতে: these pens।",
  }),
  nearFar("boys-field", "Yusuf waves at the boys on the far field.", "those", "boys play cricket.", "ইউসুফ দূরের মাঠের ছেলেদের হাত নাড়াচ্ছে। ওই ছেলেরা ক্রিকেট খেলে।", {
    en: "More than one, far away: those boys.",
    bn: "একাধিক, দূরে: those boys।",
  }),
];

const COUNT_FIRST: Bilingual = {
  en: "Count the Noun. One takes this or that. More than one takes these or those.",
  bn: "Noun গুনুন। একটির সঙ্গে this বা that। একাধিকের সঙ্গে these বা those।",
};

/** The Noun and the near/far word are in the sentence; only the number is left to decide. */
function countItem(
  id: string,
  rest: string,
  answer: Demonstrative,
  bn: string,
  why: Bilingual,
): NameSwapItem {
  const near = answer === "this" || answer === "these";
  const options: readonly Demonstrative[] = near ? ["this", "these"] : ["that", "those"];
  return {
    id,
    words: ["___", rest],
    focus: 0,
    options: options.map(capital),
    answer: capital(answer),
    bn,
    why,
    trap: COUNT_FIRST,
  };
}

const DEMO_NUMBER: NameSwapItem[] = [
  countItem("pens-here", "pens here are mine.", "these", "এখানকার এই কলমগুলো আমার।", {
    en: "Pens is more than one, and here means near: these pens.",
    bn: "Pens একাধিক, আর here মানে কাছে: these pens।",
  }),
  countItem("boy-there", "boy over there is Abdullah.", "that", "ওই যে ছেলেটি, সে আবদুল্লাহ।", {
    en: "Boy is one, and over there means far: that boy.",
    bn: "Boy একটি, আর over there মানে দূরে: that boy।",
  }),
  countItem("mango-here", "mango here is sweet.", "this", "এখানের এই আমটি মিষ্টি।", {
    en: "Mango is one, and here means near: this mango.",
    bn: "Mango একটি, আর here মানে কাছে: this mango।",
  }),
  countItem("rickshaws-there", "rickshaws over there are red.", "those", "ওই যে রিকশাগুলো লাল।", {
    en: "Rickshaws is more than one, and over there means far: those rickshaws.",
    bn: "Rickshaws একাধিক, আর over there মানে দূরে: those rickshaws।",
  }),
  countItem("girl-here", "girl here is my sister.", "this", "এই মেয়েটি আমার বোন।", {
    en: "Girl is one, and here means near: this girl.",
    bn: "Girl একটি, আর here মানে কাছে: this girl।",
  }),
  countItem("students-there", "students over there are in Class 7.", "those", "ওই যে শিক্ষার্থীরা সপ্তম শ্রেণিতে পড়ে।", {
    en: "Students is more than one, and over there means far: those students.",
    bn: "Students একাধিক, আর over there মানে দূরে: those students।",
  }),
  countItem("shoes-here", "shoes here are new.", "these", "এখানকার এই জুতোগুলো নতুন।", {
    en: "Shoes is more than one, and here means near: these shoes.",
    bn: "Shoes একাধিক, আর here মানে কাছে: these shoes।",
  }),
  countItem("bus-there", "bus over there is late.", "that", "ওই যে বাসটি দেরি করছে।", {
    en: "Bus is one, and over there means far: that bus.",
    bn: "Bus একটি, আর over there মানে দূরে: that bus।",
  }),
  countItem("books-here", "books here are heavy.", "these", "এখানকার এই বইগুলো ভারী।", {
    en: "Books is more than one, and here means near: these books.",
    bn: "Books একাধিক, আর here মানে কাছে: these books।",
  }),
  countItem("teacher-there", "teacher over there is kind.", "that", "ওই যে শিক্ষক দয়ালু।", {
    en: "Teacher is one, and over there means far: that teacher.",
    bn: "Teacher একজন, আর over there মানে দূরে: that teacher।",
  }),
];

/** `[cure, wrongA, wrongB]`: the cure is moved to a slot taken from the id so it is not always first. */
function doctor(id: string, bangla: string, sick: string, [cure, wrongA, wrongB]: readonly [string, string, string]): DoctorItem {
  const cures = [wrongA, wrongB];
  cures.splice(id.length % 3, 0, cure);
  return {
    id,
    bangla,
    sick,
    diagnosis: "form",
    cures,
    cure,
    why: {
      en: "Bangla এই and ওই never change for many. English does: this → these, that → those. Match near or far, then one or many.",
      bn: "বাংলায় অনেক বোঝাতে এই আর ওই বদলায় না। ইংরেজিতে বদলায়: this → these, that → those। কাছে না দূরে, তারপর একটি না অনেক মেলান।",
    },
  };
}

const DEMO_TRAP: DoctorItem[] = [
  doctor("books-mine", "এই বইগুলো আমার।", "This books are mine.", [
    "These books are mine.",
    "This book are mine.",
    "These book is mine.",
  ]),
  doctor("boys-cricket", "ওই ছেলেরা ক্রিকেট খেলে।", "That boys play cricket.", [
    "Those boys play cricket.",
    "Those boy plays cricket.",
    "These boys play cricket.",
  ]),
  doctor("rickshaw-red", "ওই রিকশাটি লাল।", "Those rickshaw is red.", [
    "That rickshaw is red.",
    "That rickshaw are red.",
    "This rickshaw is red.",
  ]),
  doctor("fruits-fresh", "এই ফলগুলো তাজা।", "This fruits are fresh.", [
    "These fruits are fresh.",
    "These fruits is fresh.",
    "That fruits are fresh.",
  ]),
  doctor("boy-brother", "এই ছেলেটি আমার ভাই।", "These boy is my brother.", [
    "This boy is my brother.",
    "This boy are my brother.",
    "That boy is my brother.",
  ]),
  doctor("girls-friends", "ওই মেয়েরা আমার বন্ধু।", "That girls are my friends.", [
    "Those girls are my friends.",
    "Those girl are my friends.",
    "These girls are my friends.",
  ]),
  doctor("tea-hot", "এই চা-টা গরম।", "These tea is hot.", [
    "This tea is hot.",
    "This tea are hot.",
    "That tea is hot.",
  ]),
  doctor("houses-old", "ওই বাড়িগুলো পুরনো।", "That houses are old.", [
    "Those houses are old.",
    "Those houses is old.",
    "These houses are old.",
  ]),
  doctor("students-hard", "এই ছাত্ররা পরিশ্রমী।", "This students are hardworking.", [
    "These students are hardworking.",
    "These student are hardworking.",
    "This student are hardworking.",
  ]),
  doctor("bus-late", "ওই বাসটি দেরি করছে।", "Those bus is late.", [
    "That bus is late.",
    "That bus are late.",
    "This bus is late.",
  ]),
];

export const DEMONSTRATIVES_PLAYGROUND: Playground = {
  id: "level-3-playground-demonstratives",
  afterStepId: "level-3-step-demonstratives",
  title: { en: "This · That Playground", bn: "This · That প্লেগ্রাউন্ড" },
  topic: { en: "This · That · These · Those", bn: "This · That · These · Those" },
  rounds: [
    {
      id: "demo-pick",
      kind: "name-swap",
      title: { en: "Near or Far?", bn: "কাছে নাকি দূরে?" },
      goal: {
        en: "Read the scene. Is the thing near or far? One or many? Pick the word.",
        bn: "দৃশ্যটি পড়ুন। জিনিসটি কাছে না দূরে? একটি না অনেক? শব্দটি বেছে নিন।",
      },
      instruction: { en: "Pick this, that, these or those.", bn: "this, that, these নাকি those বেছে নিন।" },
      rule: {
        text: { en: "Near: this, these. Far: that, those. One: this, that. Many: these, those.", bn: "কাছে: this, these। দূরে: that, those। একটি: this, that। অনেক: these, those।" },
        example: "These mangoes are sweet.",
        mark: "These",
      },
      pick: 6,
      items: DEMO_PICK,
    },
    {
      id: "demo-number",
      kind: "name-swap",
      title: { en: "One or Many?", bn: "একটি নাকি অনেক?" },
      goal: {
        en: "The sentence already tells you near or far. Match the word to the Noun: one or many.",
        bn: "বাক্যটি আগেই বলে দিচ্ছে কাছে না দূরে। Noun-এর সঙ্গে শব্দটি মেলান: একটি না অনেক।",
      },
      instruction: { en: "Pick the word that matches the Noun.", bn: "Noun-এর সঙ্গে মেলে এমন শব্দটি বেছে নিন।" },
      rule: {
        text: { en: "this, that + one Noun. these, those + many Nouns.", bn: "this, that + একটি Noun। these, those + একাধিক Noun।" },
        example: "Those rickshaws are red.",
        mark: "Those",
      },
      pick: 5,
      items: DEMO_NUMBER,
    },
    {
      id: "demo-trap",
      kind: "sentence-doctor",
      title: { en: "এই · ওই Doctor", bn: "এই · ওই ডাক্তার" },
      goal: {
        en: "Bangla এই and ওই never change. English must. Cure the sick sentence.",
        bn: "বাংলার এই আর ওই বদলায় না। ইংরেজিতে বদলাতে হয়। অসুস্থ বাক্যটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: { en: "এই → this / these. ওই → that / those. Check one or many.", bn: "এই → this / these। ওই → that / those। একটি না অনেক দেখুন।" },
        example: "These books are mine.",
        mark: "These",
      },
      pick: 5,
      items: DEMO_TRAP,
    },
  ],
  learned: [
    { en: "This and these are near. That and those are far.", bn: "This আর these কাছের। That আর those দূরের।" },
    { en: "This and that go with one Noun. These and those go with many.", bn: "This আর that একটি Noun-এর সঙ্গে। These আর those অনেকের সঙ্গে।" },
    { en: "Bangla এই maps to this or these. ওই maps to that or those.", bn: "বাংলা এই মেলে this বা these-এর সঙ্গে। ওই মেলে that বা those-এর সঙ্গে।" },
    { en: "Never say this books. Say these books.", bn: "this books কখনো বলবেন না। বলুন these books।" },
  ],
  realLifeTip: {
    en: "{name}, point at things around you today. Say: This is my phone. Those are the clouds.",
    bn: "{name}, আজ আশেপাশের জিনিস দেখিয়ে বলুন: This is my phone. Those are the clouds।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My This · That Sentences", bn: "আমার This · That বাক্য" },
    sub: { en: "Sentences you fixed yourself, {name}!", bn: "{name}, নিজের হাতে ঠিক করা বাক্য!" },
  },
};
