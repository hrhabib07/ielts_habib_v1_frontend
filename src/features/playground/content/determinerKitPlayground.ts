import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DiaryItem, DoctorItem, NameSwapItem, Playground } from "@/src/features/playground/types";

/** Playground-only map stop: it has no lesson of its own, so it hangs off the last topic lesson. */
export const DETERMINER_KIT_PLAYGROUND_ID = "level-3-playground-word-kit";

type Kind = "Article" | "Demonstrative" | "Possessive";

const KIT_OPTIONS: readonly Kind[] = ["Article", "Demonstrative", "Possessive"];

const KIND_TRAP: Readonly<Record<Kind, Bilingual>> = {
  Article: {
    en: "Articles are only a, an and the. They say one, or this exact one.",
    bn: "Article মাত্র a, an, the। এরা বলে একটি, বা এই নির্দিষ্টটি।",
  },
  Demonstrative: {
    en: "Demonstratives point: this, that, these, those. Near or far, one or many.",
    bn: "Demonstrative দেখায়: this, that, these, those। কাছে না দূরে, একটি না অনেক।",
  },
  Possessive: {
    en: "Possessives show whose: my, your, his, her, its, our, their.",
    bn: "Possessive দেখায় কার: my, your, his, her, its, our, their।",
  },
};

const KIND_WHY: Readonly<Record<Kind, (word: string) => Bilingual>> = {
  Article: (word) => ({
    en: `${word} is an Article: a, an or the before a Noun.`,
    bn: `${word} একটি Article: Noun-এর আগে a, an বা the।`,
  }),
  Demonstrative: (word) => ({
    en: `${word} points at something near or far: a Demonstrative.`,
    bn: `${word} কাছের বা দূরের কিছু দেখায়: একটি Demonstrative।`,
  }),
  Possessive: (word) => ({
    en: `${word} shows whose it is: a Possessive.`,
    bn: `${word} দেখায় এটি কার: একটি Possessive।`,
  }),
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
  sort("a-bike", ["I", "have", "a", "bike."], 2, "Article", "আমার একটি বাইক আছে।"),
  sort("this-phone", ["This", "phone", "is", "new."], 0, "Demonstrative", "এই ফোনটি নতুন।"),
  sort("my-mother", ["My", "mother", "is", "kind."], 0, "Possessive", "আমার মা দয়ালু।"),
  sort("the-moon", ["The", "moon", "is", "bright."], 0, "Article", "চাঁদ উজ্জ্বল।"),
  sort("those-boys", ["Those", "boys", "play", "cricket."], 0, "Demonstrative", "ওই ছেলেরা ক্রিকেট খেলে।"),
  sort("his-sister", ["Abdullah", "loves", "his", "sister."], 2, "Possessive", "আবদুল্লাহ তার বোনকে ভালোবাসে।"),
  sort("an-engineer", ["She", "is", "an", "engineer."], 2, "Article", "সে একজন প্রকৌশলী।"),
  sort("these-mangoes", ["Aisha", "likes", "these", "mangoes."], 2, "Demonstrative", "আয়শা এই আমগুলো পছন্দ করে।"),
  sort("their-teacher", ["They", "love", "their", "teacher."], 2, "Possessive", "তারা তাদের শিক্ষককে ভালোবাসে।"),
  sort("that-bus", ["That", "bus", "is", "late."], 0, "Demonstrative", "ওই বাসটি দেরি করছে।"),
  sort("our-classroom", ["Our", "classroom", "is", "big."], 0, "Possessive", "আমাদের শ্রেণিকক্ষ বড়।"),
  sort("the-padma", ["We", "cross", "the", "Padma", "by", "ferry."], 2, "Article", "আমরা ফেরিতে পদ্মা পার হই।"),
  sort("that-boy", ["Look", "at", "that", "boy."], 2, "Demonstrative", "ওই ছেলেটিকে দেখো।"),
  sort("its-tail", ["The", "dog", "wags", "its", "tail."], 3, "Possessive", "কুকুরটি লেজ নাড়ছে।"),
];

/** `[cure, wrongA, wrongB]`: the cure is moved to a slot taken from the id so it is not always first. */
function doctor(
  id: string,
  bangla: string,
  sick: string,
  diagnosis: Extract<DoctorItem["diagnosis"], "form" | "extra">,
  [cure, wrongA, wrongB]: readonly [string, string, string],
  why: Bilingual,
): DoctorItem {
  const cures = [wrongA, wrongB];
  cures.splice(id.length % 3, 0, cure);
  return { id, bangla, sick, diagnosis, cures, cure, why };
}

const KIT_FIX: DoctorItem[] = [
  doctor("job-student", "আমি একজন ছাত্র।", "I am student.", "form", [
    "I am a student.",
    "I am an student.",
    "I a student am.",
  ], {
    en: "A job needs a / an. Never drop it: I am a student.",
    bn: "পেশার আগে a / an লাগে। কখনো বাদ দেবেন না: I am a student।",
  }),
  doctor("me-books", "আমার বইগুলো নতুন।", "Me books are new.", "form", [
    "My books are new.",
    "Mine books are new.",
    "My books is new.",
  ], {
    en: "Before a Noun use my, not me.",
    bn: "Noun-এর আগে my, me নয়।",
  }),
  doctor("the-dhaka", "ঢাকা বড় শহর।", "The Dhaka is big.", "extra", [
    "Dhaka is big.",
    "A Dhaka is big.",
    "Dhaka are big.",
  ], {
    en: "City names take no the. Remove it.",
    bn: "শহরের নামে the নেই। এটি সরিয়ে ফেলুন।",
  }),
  doctor("those-boys", "ওই ছেলেরা আমার বন্ধু।", "That boys are my friends.", "form", [
    "Those boys are my friends.",
    "Those boy are my friends.",
    "These boys are my friends.",
  ], {
    en: "Boys is many and ওই is far: those boys.",
    bn: "Boys অনেক আর ওই দূরে: those boys।",
  }),
  doctor("umbrella-an", "আয়শা একটি ছাতা নিয়েছে।", "Aisha took a umbrella.", "form", [
    "Aisha took an umbrella.",
    "Aisha took umbrella.",
    "Aisha took an umbrellas.",
  ], {
    en: "Umbrella starts with a vowel sound: an umbrella.",
    bn: "Umbrella শুরু হয় vowel sound দিয়ে: an umbrella।",
  }),
  doctor("like-tea", "আমি চা পছন্দ করি।", "I like the tea.", "extra", [
    "I like tea.",
    "I like a tea.",
    "I likes tea.",
  ], {
    en: "Tea in general takes no the. Remove it.",
    bn: "সাধারণ অর্থে tea-তে the নেই। এটি সরিয়ে ফেলুন।",
  }),
  doctor("lost-phone", "আবদুল্লাহ তার ফোন হারিয়েছে।", "Abdullah lost he phone.", "form", [
    "Abdullah lost his phone.",
    "Abdullah lost him phone.",
    "Abdullah loses his phone.",
  ], {
    en: "Before a Noun use his, not he or him.",
    bn: "Noun-এর আগে his, he বা him নয়।",
  }),
  doctor("moon-today", "চাঁদ আজ উজ্জ্বল।", "Moon is bright today.", "form", [
    "The moon is bright today.",
    "A moon is bright today.",
    "Moon are bright today.",
  ], {
    en: "One of a kind needs the: the moon.",
    bn: "একমাত্র জিনিসে the লাগে: the moon।",
  }),
  doctor("these-oranges", "এই কমলাগুলো মিষ্টি।", "This oranges are sweet.", "form", [
    "These oranges are sweet.",
    "These orange is sweet.",
    "This oranges is sweet.",
  ], {
    en: "Oranges is many and এই is near: these oranges.",
    bn: "Oranges অনেক আর এই কাছে: these oranges।",
  }),
  doctor("their-teacher", "তাদের শিক্ষক দয়ালু।", "They teacher is kind.", "form", [
    "Their teacher is kind.",
    "Them teacher is kind.",
    "Their teacher are kind.",
  ], {
    en: "Before a Noun use their, not they or them.",
    bn: "Noun-এর আগে their, they বা them নয়।",
  }),
  doctor("apple-an", "মা একটি আপেল কিনলেন।", "Mother bought a apple.", "form", [
    "Mother bought an apple.",
    "Mother bought a apples.",
    "Mother bought an apples.",
  ], {
    en: "Apple starts with a vowel sound: an apple.",
    bn: "Apple শুরু হয় vowel sound দিয়ে: an apple।",
  }),
];

const FAMILY: Bilingual = { en: "Family", bn: "পরিবার" };
const FRIENDS: Bilingual = { en: "Friends", bn: "বন্ধু" };
const HOME: Bilingual = { en: "Home", bn: "বাসা" };
const CLASS: Bilingual = { en: "Class", bn: "ক্লাস" };

const KIT_WRITE: DiaryItem[] = [
  {
    id: "this-my-book",
    time: CLASS,
    bangla: "এটি আমার বই।",
    accepted: ["This is my book."],
    hint: { en: "This + is + my + book. Near and one: this. Owner of the book: my.", bn: "This + is + my + book। কাছে আর একটি: this। বইয়ের মালিক: my।" },
  },
  {
    id: "she-engineer",
    time: FAMILY,
    bangla: "সে একজন প্রকৌশলী।",
    accepted: ["She is an engineer."],
    hint: { en: "She + is + an + engineer. Engineer starts with a vowel sound.", bn: "She + is + an + engineer। Engineer শুরু হয় vowel sound দিয়ে।" },
  },
  {
    id: "boys-ready",
    time: CLASS,
    bangla: "ছেলেরা প্রস্তুত।",
    accepted: ["The boys are ready."],
    hint: { en: "The + boys + are + ready. Many boys take are.", bn: "The + boys + are + ready। অনেক ছেলের সঙ্গে are।" },
  },
  {
    id: "that-uncle-bus",
    time: FAMILY,
    bangla: "ওই বাসটি আমার চাচার।",
    accepted: ["That bus is my uncle's."],
    hint: { en: "That + bus + is + my uncle's. ওই is far, and the bus is one.", bn: "That + bus + is + my uncle's। ওই দূরে, আর বাসটি একটি।" },
  },
  {
    id: "father-driver",
    time: FAMILY,
    bangla: "আমার বাবা একজন ড্রাইভার।",
    accepted: ["My father is a driver."],
    hint: { en: "My + father + is + a + driver. Do not drop a before a job.", bn: "My + father + is + a + driver। পেশার আগে a বাদ দেবেন না।" },
  },
  {
    id: "these-mangoes",
    time: HOME,
    bangla: "এই আমগুলো মিষ্টি।",
    accepted: ["These mangoes are sweet."],
    hint: { en: "These + mangoes + are + sweet. Near and many: these.", bn: "These + mangoes + are + sweet। কাছে আর অনেক: these।" },
  },
  {
    id: "Abdullah-bike",
    time: FRIENDS,
    bangla: "আবদুল্লাহর একটি বাইক আছে।",
    accepted: ["Abdullah has a bike."],
    hint: { en: "Abdullah + has + a + bike. Bike starts with a consonant sound.", bn: "Abdullah + has + a + bike। Bike শুরু হয় consonant sound দিয়ে।" },
  },
  {
    id: "sky-blue",
    time: HOME,
    bangla: "আকাশটি নীল।",
    accepted: ["The sky is blue."],
    hint: { en: "The + sky + is + blue. There is only one sky: the.", bn: "The + sky + is + blue। আকাশ একটিই: the।" },
  },
  {
    id: "their-house",
    time: FRIENDS,
    bangla: "তাদের বাড়ি বড়।",
    accepted: ["Their house is big."],
    hint: { en: "Their + house + is + big. They becomes their before a Noun.", bn: "Their + house + is + big। Noun-এর আগে they হয় their।" },
  },
  {
    id: "Aisha-apple",
    time: HOME,
    bangla: "আয়শা একটি আপেল খায়।",
    accepted: ["Aisha eats an apple."],
    hint: { en: "Aisha + eats + an + apple. Apple starts with a vowel sound.", bn: "Aisha + eats + an + apple। Apple শুরু হয় vowel sound দিয়ে।" },
  },
  {
    id: "our-teacher",
    time: CLASS,
    bangla: "আমাদের শিক্ষক দয়ালু।",
    accepted: ["Our teacher is kind."],
    hint: { en: "Our + teacher + is + kind. We becomes our before a Noun.", bn: "Our + teacher + is + kind। Noun-এর আগে we হয় our।" },
  },
];

export const DETERMINER_KIT_PLAYGROUND: Playground = {
  id: DETERMINER_KIT_PLAYGROUND_ID,
  afterStepId: "level-3-step-possessives",
  title: { en: "Determiner Kit", bn: "Determiner কিট" },
  topic: { en: "Determiner Kit", bn: "Determiner কিট" },
  rounds: [
    {
      id: "kit-sort",
      kind: "name-swap",
      title: { en: "Kit Sort", bn: "কিট সাজান" },
      goal: {
        en: "Your Determiner Kit has three parts: Articles, Demonstratives and Possessives. Sort the coloured word.",
        bn: "আপনার Determiner কিটে তিনটি অংশ: Article, Demonstrative আর Possessive। রঙিন শব্দটি সাজান।",
      },
      instruction: { en: "Article, Demonstrative or Possessive?", bn: "Article, Demonstrative নাকি Possessive?" },
      rule: {
        text: { en: "Article: a, an, the. Demonstrative: this, that. Possessive: my, his, their.", bn: "Article: a, an, the। Demonstrative: this, that। Possessive: my, his, their।" },
        example: "This is my book.",
        mark: "my",
      },
      pick: 5,
      items: KIT_SORT,
    },
    {
      id: "kit-fix",
      kind: "sentence-doctor",
      title: { en: "Kit Fix", bn: "কিট ঠিক করুন" },
      goal: {
        en: "Mixed errors: a missing a / an, a wrong an, an extra the, this books, me book. Cure each one.",
        bn: "মিশ্র ভুল: a / an বাদ, ভুল an, বাড়তি the, this books, me book। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: { en: "Check the small word before the Noun: article, this / that, or owner word.", bn: "Noun-এর আগের ছোট শব্দটি দেখুন: article, this / that, বা মালিকানার শব্দ।" },
        example: "I am a student.",
        mark: "a",
      },
      pick: 5,
      items: KIT_FIX,
    },
    {
      id: "kit-write",
      kind: "my-diary",
      title: { en: "Kit Write", bn: "কিট দিয়ে লিখুন" },
      goal: {
        en: "{name}, build the whole sentence yourself with the right small word before each Noun.",
        bn: "{name}, প্রতিটি Noun-এর আগে সঠিক ছোট শব্দ বসিয়ে পুরো বাক্যটি নিজে বানান।",
      },
      instruction: { en: "Tap the words in English order.", bn: "শব্দগুলো ইংরেজি ক্রমে ট্যাপ করুন।" },
      rule: {
        text: { en: "Small word + Noun: a book, the boys, this phone, my mother.", bn: "ছোট শব্দ + Noun: a book, the boys, this phone, my mother।" },
        example: "She is an engineer.",
        mark: "an engineer",
      },
      pick: 4,
      items: KIT_WRITE,
    },
  ],
  learned: [
    { en: "Articles, Demonstratives and Possessives all sit before a Noun.", bn: "Article, Demonstrative আর Possessive সবাই Noun-এর আগে বসে।" },
    { en: "a / an by sound, the for known things, this / that for near or far, my / his / their for owners.", bn: "a / an উচ্চারণ দেখে, the জানা জিনিসে, this / that কাছে বা দূরে, my / his / their মালিকে।" },
    { en: "Bangla traps: I am student, this books, me book, the Dhaka.", bn: "বাংলা ফাঁদ: I am student, this books, me book, the Dhaka।" },
  ],
  realLifeTip: {
    en: "{name}, describe your room in English today. Use a, the, this, and my at least once each.",
    bn: "{name}, আজ নিজের ঘরের বর্ণনা ইংরেজিতে দিন। a, the, this আর my অন্তত একবার করে ব্যবহার করুন।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Determiner Sentences", bn: "আমার Determiner বাক্য" },
    sub: { en: "Sentences you built yourself, {name}!", bn: "{name}, নিজের বানানো বাক্য!" },
  },
};
