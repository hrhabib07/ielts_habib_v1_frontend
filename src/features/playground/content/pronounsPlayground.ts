import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";

type Pronoun = "He" | "She" | "It" | "They" | "We" | "You";

const GENDER_TRAP: Readonly<Record<"He" | "She", Bilingual>> = {
  He: {
    en: "Bangla সে can be a boy or a girl. English must choose: a boy is He.",
    bn: "বাংলায় সে ছেলে বা মেয়ে দুটোই হতে পারে। ইংরেজিতে বেছে নিতে হয়: ছেলে হলে He।",
  },
  She: {
    en: "Bangla সে can be a boy or a girl. English must choose: a girl or a woman is She.",
    bn: "বাংলায় সে ছেলে বা মেয়ে দুটোই হতে পারে। ইংরেজিতে বেছে নিতে হয়: মেয়ে বা মহিলা হলে She।",
  },
};

const THING_TRAP: Bilingual = {
  en: "One thing, place or animal is It. Not He or She.",
  bn: "একটি জিনিস, জায়গা বা প্রাণী হলে It। He বা She নয়।",
};

const MANY_TRAP: Bilingual = {
  en: "More than one person or thing, and not including you: They.",
  bn: "একাধিক মানুষ বা জিনিস, আর আপনি নেই: They।",
};

const WE_TRAP: Bilingual = {
  en: "Is “I” inside the group? Then the speaker is in it: We.",
  bn: "দলের মধ্যে কি “I” আছে? তাহলে বক্তা দলে আছে: We।",
};

function trapFor(answer: Pronoun): Bilingual {
  switch (answer) {
    case "He":
    case "She":
      return GENDER_TRAP[answer];
    case "It":
      return THING_TRAP;
    case "They":
      return MANY_TRAP;
    case "We":
      return WE_TRAP;
    case "You":
      return MANY_TRAP;
  }
}

/** One highlighted Subject chunk becomes `answer`; the rest of the sentence already fits it. */
function swap(
  id: string,
  subject: string,
  rest: string,
  answer: Pronoun,
  others: readonly Pronoun[],
  bn: string,
  why: Bilingual,
): NameSwapItem {
  return { id, words: [subject, rest], focus: 0, options: [answer, ...others], answer, bn, why, trap: trapFor(answer) };
}

const REPLACE_IT: NameSwapItem[] = [
  swap("Abdullah-friend", "Abdullah", "is my friend.", "He", ["She", "It", "They"], "আবদুল্লাহ আমার বন্ধু।", {
    en: "Abdullah is one boy: He.",
    bn: "আবদুল্লাহ একজন ছেলে: He।",
  }),
  swap("mother-cooks", "My mother", "cooks rice.", "She", ["He", "It", "They"], "আমার মা ভাত রান্না করেন।", {
    en: "A mother is a woman: She.",
    bn: "মা একজন মহিলা: She।",
  }),
  swap("bus-late", "The bus", "is late.", "It", ["He", "She", "They"], "বাসটি দেরি করছে।", {
    en: "One thing: It.",
    bn: "একটি জিনিস: It।",
  }),
  swap("Abdullah-Aisha", "Abdullah and Aisha", "are classmates.", "They", ["He", "She", "We"], "আবদুল্লাহ আর আয়শা সহপাঠী।", {
    en: "Two people, and you are not one of them: They.",
    bn: "দুজন মানুষ, আর আপনি তাদের একজন নন: They।",
  }),
  swap("tea-hot", "The tea", "is hot.", "It", ["He", "She", "They"], "চা-টা গরম।", {
    en: "One thing: It.",
    bn: "একটি জিনিস: It।",
  }),
  swap("brothers-cricket", "My brothers", "play cricket.", "They", ["He", "It", "We"], "আমার ভাইয়েরা ক্রিকেট খেলে।", {
    en: "More than one brother: They.",
    bn: "একাধিক ভাই: They।",
  }),
  swap("Aisha-reads", "Aisha", "reads a book.", "She", ["He", "It", "They"], "আয়শা একটি বই পড়ে।", {
    en: "Aisha is a girl: She.",
    bn: "আয়শা একটি মেয়ে: She।",
  }),
  swap("father-dhaka", "My father", "works in Dhaka.", "He", ["She", "It", "They"], "আমার বাবা ঢাকায় কাজ করেন।", {
    en: "A father is a man: He.",
    bn: "বাবা একজন পুরুষ: He।",
  }),
  swap("books-table", "The books", "are on the table.", "They", ["It", "He", "We"], "বইগুলো টেবিলের ওপর।", {
    en: "More than one thing: They.",
    bn: "একাধিক জিনিস: They।",
  }),
  swap("friends-and-i", "My friends and I", "play football.", "We", ["They", "You", "He"], "আমার বন্ধুরা আর আমি ফুটবল খেলি।", {
    en: "“I” is inside the group: We.",
    bn: "দলের ভেতরে “I” আছে: We।",
  }),
  swap("phone-desk", "The phone", "is on my desk.", "It", ["He", "She", "They"], "ফোনটি আমার ডেস্কে।", {
    en: "One thing: It.",
    bn: "একটি জিনিস: It।",
  }),
  swap("karim-head", "Mr. Yusuf", "is our head teacher.", "He", ["She", "It", "They"], "ইউসুফ স্যার আমাদের প্রধান শিক্ষক।", {
    en: "Mr. Yusuf is a man: He.",
    bn: "ইউসুফ স্যার একজন পুরুষ: He।",
  }),
  swap("rickshaw-waits", "The rickshaw", "waits outside.", "It", ["He", "She", "They"], "রিকশাটি বাইরে অপেক্ষা করছে।", {
    en: "One thing: It.",
    bn: "একটি জিনিস: It।",
  }),
  swap("Aisha-and-i", "Aisha and I", "study together.", "We", ["They", "She", "You"], "আয়শা আর আমি একসঙ্গে পড়ি।", {
    en: "“I” is inside the group: We.",
    bn: "দলের ভেতরে “I” আছে: We।",
  }),
];

const BOY_GIRL_WHY = (name: string, answer: "He" | "She"): Bilingual =>
  answer === "He"
    ? { en: `${name} is a boy or a man: He.`, bn: `${name} একজন ছেলে বা পুরুষ: He।` }
    : { en: `${name} is a girl or a woman: She.`, bn: `${name} একজন মেয়ে বা মহিলা: She।` };

/** Mostly he/she (Bangla সে), plus it/they already taught in the chart note. */
const NAME_TO_PRONOUN: NameSwapItem[] = [
  swap("Aisha-bus", "Aisha", "goes to school by bus.", "She", ["He", "It", "They"], "আয়শা বাসে স্কুলে যায়।", BOY_GIRL_WHY("Aisha", "She")),
  swap("Abdullah-cricket", "Abdullah", "plays cricket every evening.", "He", ["She", "It", "They"], "আবদুল্লাহ প্রতি সন্ধ্যায় ক্রিকেট খেলে।", BOY_GIRL_WHY("Abdullah", "He")),
  swap("sadia-class", "Maryam", "is in Class 7.", "She", ["He", "It", "They"], "মারিয়াম সপ্তম শ্রেণিতে পড়ে।", BOY_GIRL_WHY("Maryam", "She")),
  swap("tanvir-tea", "Tanvir", "likes tea.", "He", ["She", "It", "They"], "তানভির চা পছন্দ করে।", BOY_GIRL_WHY("Tanvir", "He")),
  swap("nadia-mother", "Fatima", "helps her mother.", "She", ["He", "It", "They"], "ফাতিমা তার মাকে সাহায্য করে।", BOY_GIRL_WHY("Fatima", "She")),
  swap("fahim-cousin", "Fahim", "is my cousin.", "He", ["She", "It", "They"], "ফাহিম আমার কাজিন।", BOY_GIRL_WHY("Fahim", "He")),
  swap("ayesha-doctor", "Ayesha", "is a doctor.", "She", ["He", "It", "They"], "আয়েশা একজন ডাক্তার।", BOY_GIRL_WHY("Ayesha", "She")),
  swap("karim-cng", "Yusuf", "drives a CNG.", "He", ["She", "It", "They"], "ইউসুফ সিএনজি চালায়।", BOY_GIRL_WHY("Yusuf", "He")),
  swap("sister-english", "My sister", "teaches English.", "She", ["He", "It", "They"], "আমার বোন ইংরেজি পড়ায়।", BOY_GIRL_WHY("My sister", "She")),
  swap("phone-desk", "The phone", "is on my desk.", "It", ["He", "She", "They"], "ফোনটি আমার ডেস্কে।", {
    en: "One thing → It.",
    bn: "একটি জিনিস → It।",
  }),
  swap("Abdullah-Aisha-walk", "Abdullah and Aisha", "walk to school.", "They", ["He", "She", "We"], "আবদুল্লাহ আর আয়শা হেঁটে স্কুলে যায়।", {
    en: "Two people, not including you: They.",
    bn: "দুজন মানুষ, আপনি নেই: They।",
  }),
];

const NOT_THIS_TIME: Bilingual = {
  en: "Not you this time! Which pronoun takes the place of that person or thing?",
  bn: "এবার নিজেকে নয়! সেই মানুষ বা জিনিসের জায়গায় কোন Pronoun বসবে?",
};

const IS_ARE = { one: "is", many: "are" } as const;

const PRONOUN_TALK: TalkItem[] = [
  {
    id: "my-mother",
    question: { en: "Think of your mother. Which word takes her place?", bn: "আপনার মায়ের কথা ভাবুন। তাঁর জায়গায় কোন শব্দ বসবে?" },
    frame: { verb: { one: "cooks", many: "cook" }, after: "dinner at home." },
    accepts: "person",
    allowSelf: false,
    selfHint: NOT_THIS_TIME,
    cards: ["She"],
  },
  {
    id: "my-father",
    question: { en: "Think of your father. Which word takes his place?", bn: "আপনার বাবার কথা ভাবুন। তাঁর জায়গায় কোন শব্দ বসবে?" },
    frame: { verb: { one: "works", many: "work" }, after: "hard every day." },
    accepts: "person",
    allowSelf: false,
    selfHint: NOT_THIS_TIME,
    cards: ["He"],
  },
  {
    id: "Abdullah-and-Aisha",
    question: { en: "Think of Abdullah and Aisha. One word for both of them?", bn: "আবদুল্লাহ আর আয়েশার কথা ভাবুন। দুজনের জন্য এক শব্দ কী?" },
    frame: { verb: IS_ARE, after: "in my class." },
    accepts: "person",
    allowSelf: false,
    selfHint: NOT_THIS_TIME,
    cards: ["They"],
  },
  {
    // Default Apu form; Bhaiya personalizeDeep → a boy / his / He.
    id: "best-friend-girl",
    question: { en: "Think of your best friend, a girl. Which word takes her place?", bn: "আপনার সবচেয়ে কাছের বন্ধুর কথা ভাবুন, একটি মেয়ে। তার জায়গায় কোন শব্দ বসবে?" },
    frame: { verb: IS_ARE, after: "very kind." },
    accepts: "person",
    allowSelf: false,
    selfHint: NOT_THIS_TIME,
    cards: ["She"],
  },
  {
    id: "me-and-friends",
    question: { en: "Think of you and your friends. One word for all of you?", bn: "আপনি আর আপনার বন্ধুদের কথা ভাবুন। সবার জন্য এক শব্দ কী?" },
    frame: { verb: { one: "plays", many: "play" }, after: "cricket on Fridays." },
    accepts: "person",
    allowSelf: true,
    cards: ["We"],
  },
  {
    id: "my-phone",
    question: { en: "Think of your phone. Which word takes its place?", bn: "আপনার ফোনের কথা ভাবুন। তার জায়গায় কোন শব্দ বসবে?" },
    frame: { verb: IS_ARE, after: "on my desk." },
    accepts: "thing",
    allowSelf: false,
    selfHint: NOT_THIS_TIME,
    cards: ["It"],
  },
  {
    id: "my-brothers",
    question: { en: "Think of your brothers. One word for all of them?", bn: "আপনার ভাইদের কথা ভাবুন। সবার জন্য এক শব্দ কী?" },
    frame: { verb: IS_ARE, after: "at home now." },
    accepts: "person",
    allowSelf: false,
    selfHint: NOT_THIS_TIME,
    cards: ["They"],
  },
  {
    id: "my-teacher",
    question: { en: "Think of your English teacher. Which word takes the teacher's place?", bn: "আপনার ইংরেজি শিক্ষকের কথা ভাবুন। তাঁর জায়গায় কোন শব্দ বসবে?" },
    frame: { verb: { one: "teaches", many: "teach" }, after: "us English." },
    accepts: "person",
    allowSelf: false,
    selfHint: NOT_THIS_TIME,
    cards: ["She", "He"],
  },
  {
    id: "myself",
    question: { en: "Think of yourself. Which word is you?", bn: "নিজের কথা ভাবুন। আপনার জন্য কোন শব্দ?" },
    frame: { verb: { one: "studies", many: "study" }, after: "English every day." },
    accepts: "person",
    allowSelf: true,
    cards: ["I"],
  },
];

export const PRONOUNS_PLAYGROUND: Playground = {
  id: "level-2-playground-pronouns",
  afterStepId: "level-2-step-pronouns",
  title: { en: "Pronoun Playground", bn: "Pronoun প্লেগ্রাউন্ড" },
  topic: { en: "Pronouns", bn: "Pronoun" },
  rounds: [
    {
      id: "replace-it",
      kind: "name-swap",
      title: { en: "Replace It", bn: "বদলে দিন" },
      goal: {
        en: "Use the chart you just learned: he, she, it, they, we.",
        bn: "এইমাত্র শেখা ছক ব্যবহার করুন: he, she, it, they, we।",
      },
      instruction: { en: "Pick the Pronoun for the coloured part.", bn: "রঙিন অংশের জন্য সঠিক Pronoun বেছে নিন।" },
      rule: {
        text: {
          en: "he/she = one person. it = one thing. they = more than one. we = I + others.",
          bn: "he/she = একজন মানুষ। it = একটি জিনিস। they = একাধিক। we = আমি + অন্যরা।",
        },
        example: "Abdullah is my friend. → He is my friend.",
        mark: "He",
      },
      pick: 4,
      items: REPLACE_IT,
    },
    {
      id: "name-to-pronoun",
      kind: "name-swap",
      title: { en: "Name to Pronoun", bn: "নাম থেকে Pronoun" },
      goal: {
        en: "Bangla সে needs he or she. Things use it. Many people use they.",
        bn: "বাংলা সে-এর জন্য he বা she লাগে। জিনিসে it। অনেক মানুষে they।",
      },
      instruction: { en: "Pick the Pronoun for this name.", bn: "এই নামের জন্য সঠিক Pronoun বেছে নিন।" },
      rule: {
        text: {
          en: "Boy → He. Girl → She. Thing → It. Many people → They.",
          bn: "ছেলে → He। মেয়ে → She। জিনিস → It। অনেক মানুষ → They।",
        },
        example: "Aisha is my friend. → She is my friend.",
        mark: "She",
      },
      pick: 4,
      items: NAME_TO_PRONOUN,
    },
    {
      id: "pronoun-talk",
      kind: "talk",
      title: { en: "Pronoun Talk", bn: "Pronoun নিয়ে কথা" },
      goal: {
        en: "Same rules: type he, she, it, they, we, or I for a real person or thing.",
        bn: "একই নিয়ম: সত্যিকারের মানুষ বা জিনিসের জন্য he, she, it, they, we বা I লিখুন।",
      },
      instruction: { en: "Type only the Pronoun.", bn: "শুধু Pronoun লিখুন।" },
      rule: {
        text: {
          en: "he/she = one person. it = one thing. they = more than one. we = I + others. I = yourself.",
          bn: "he/she = একজন মানুষ। it = একটি জিনিস। they = একাধিক। we = আমি + অন্যরা। I = নিজে।",
        },
        example: "She cooks dinner at home.",
        mark: "She",
      },
      pick: 4,
      items: PRONOUN_TALK,
    },
  ],
  learned: [
    { en: "A Pronoun takes the place of a Noun: He, She, It, They, We.", bn: "Pronoun একটি Noun-এর জায়গা নেয়: He, She, It, They, We।" },
    { en: "Bangla সে becomes He for a boy and She for a girl.", bn: "বাংলা সে হয় ছেলের জন্য He, মেয়ের জন্য She।" },
    { en: "Things and animals are It. Many people or things are They.", bn: "জিনিস ও প্রাণী হলো It। অনেক মানুষ বা জিনিস হলো They।" },
  ],
  realLifeTip: {
    en: "{name}, when you text a friend about someone, pick He or She on purpose. Bangla lets you skip the choice, English does not.",
    bn: "{name}, বন্ধুকে কারও কথা লেখার সময় ইচ্ছে করে He বা She বেছে নিন। বাংলায় এই বাছাই লাগে না, ইংরেজিতে লাগে।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Pronoun Sentences", bn: "আমার Pronoun বাক্য" },
    sub: { en: "Real sentences about real people, {name}!", bn: "{name}, সত্যিকারের মানুষ নিয়ে সত্যিকারের বাক্য!" },
  },
};
