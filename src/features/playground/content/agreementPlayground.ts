import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { BeVerb, BridgeItem, Playground, TalkItem } from "@/src/features/playground/types";

type Trap = { pick: BeVerb; hint: Bilingual };

function bridge(
  id: string,
  bangla: string,
  before: string,
  after: string,
  answer: BeVerb,
  why: Bilingual,
  trap?: Trap,
): BridgeItem {
  return trap ? { id, bangla, before, after, answer, why, trap } : { id, bangla, before, after, answer, why };
}

const IS_ONE: Bilingual = { en: "One person or thing → is.", bn: "একজন বা একটি → is।" };
const ARE_MANY: Bilingual = { en: "More than one → are.", bn: "একাধিক → are।" };

const COUNT_IT: Trap = {
  pick: "is",
  hint: { en: "Count the Subject. More than one takes “are”.", bn: "Subject গুনুন। একাধিক হলে “are”।" },
};

const AGREE_PICK: BridgeItem[] = [
  bridge("boy-ready", "ছেলেটি প্রস্তুত।", "The boy", "ready.", "is", IS_ONE),
  bridge("girls-ready", "মেয়েরা প্রস্তুত।", "The girls", "ready.", "are", ARE_MANY, COUNT_IT),
  bridge(
    "Abdullah-karim",
    "আবদুল্লাহ আর ইউসুফ ভাই।",
    "Abdullah and Yusuf",
    "brothers.",
    "are",
    { en: "Two names joined with and → are.", bn: "and দিয়ে জোড়া দুটি নাম → are।" },
    { pick: "is", hint: { en: "And joins two people, so it is more than one.", bn: "and দুজনকে জোড়া দেয়, তাই একাধিক।" } },
  ),
  bridge(
    "mother-father-home",
    "আমার মা আর বাবা বাসায়।",
    "My mother and father",
    "at home.",
    "are",
    { en: "Two people joined with and → are.", bn: "and দিয়ে জোড়া দুজন → are।" },
    { pick: "is", hint: { en: "Mother and father are two people.", bn: "মা আর বাবা দুজন মানুষ।" } },
  ),
  bridge("she-sister", "সে আমার বোন।", "She", "my sister.", "is", { en: "She → is.", bn: "She → is।" }),
  bridge("they-late", "ওরা দেরি করেছে।", "They", "late.", "are", { en: "They → are.", bn: "They → are।" }, COUNT_IT),
  bridge("bag-heavy", "ব্যাগটি ভারী।", "The bag", "heavy.", "is", IS_ONE),
  bridge("bags-heavy", "ব্যাগগুলো ভারী।", "The bags", "heavy.", "are", ARE_MANY, COUNT_IT),
  bridge(
    "you-teacher",
    "আপনি আমার শিক্ষক।",
    "You",
    "my teacher.",
    "are",
    { en: "You → are, even for one person.", bn: "You → are, একজন হলেও।" },
    { pick: "is", hint: { en: "“You” always takes “are”.", bn: "“You”-এর সঙ্গে সবসময় “are”।" } },
  ),
  bridge(
    "you-and-i",
    "তুমি আর আমি বন্ধু।",
    "You and I",
    "friends.",
    "are",
    { en: "Two people → are.", bn: "দুজন → are।" },
    { pick: "am", hint: { en: "The Subject is two people, not just I.", bn: "Subject দুজন, শুধু I নয়।" } },
  ),
  bridge(
    "boys-in-class",
    "আমার ক্লাসের ছেলেরা খুশি।",
    "The boys in my class",
    "happy.",
    "are",
    { en: "The Subject is boys, not class. Boys → are.", bn: "Subject হলো boys, class নয়। Boys → are।" },
    { pick: "is", hint: { en: "“class” only tells which boys. The Subject is boys.", bn: "“class” শুধু বলে কোন ছেলেরা। Subject হলো boys।" } },
  ),
  bridge(
    "brothers-books",
    "আমার ভাইয়ের বইগুলো টেবিলে।",
    "My brother's books",
    "on the table.",
    "are",
    { en: "The Subject is books, not brother. Books → are.", bn: "Subject হলো books, brother নয়। Books → are।" },
    { pick: "is", hint: { en: "“brother's” only tells whose. The Subject is books.", bn: "“brother's” শুধু বলে কার। Subject হলো books।" } },
  ),
  bridge(
    "book-shelves",
    "তাকের ওপরের বইটি নতুন।",
    "The book on the shelves",
    "new.",
    "is",
    { en: "The Subject is book, not shelves. One book → is.", bn: "Subject হলো book, shelves নয়। একটি book → is।" },
    { pick: "are", hint: { en: "“shelves” only tells where. The Subject is book.", bn: "“shelves” শুধু বলে কোথায়। Subject হলো book।" } },
  ),
  bridge("it-cold", "আজ ঠান্ডা।", "It", "cold today.", "is", { en: "It → is.", bn: "It → is।" }),
];

function flipOne(id: string, bangla: string, before: string, after: string, noun: string, many: string): BridgeItem {
  return bridge(
    id,
    bangla,
    before,
    after,
    "is",
    {
      en: `One ${noun} → is. The Plural “${many}” flips it to are.`,
      bn: `একটি ${noun} → is। Plural “${many}” হলে are হয়ে যায়।`,
    },
    {
      pick: "are",
      hint: { en: `Count it: one ${noun}. One takes “is”.`, bn: `গুনুন: একটি ${noun}। একটির সঙ্গে “is”।` },
    },
  );
}

function flipMany(
  id: string,
  bangla: string,
  before: string,
  after: string,
  noun: string,
  many: string,
  hint?: Bilingual,
): BridgeItem {
  return bridge(
    id,
    bangla,
    before,
    after,
    "are",
    {
      en: `More than one ${noun}: “${many}” → are. One ${noun} would take is.`,
      bn: `একাধিক ${noun}: “${many}” → are। একটি ${noun} হলে is হতো।`,
    },
    {
      pick: "is",
      hint: hint ?? { en: `“${many}” is more than one. More than one takes “are”.`, bn: `“${many}” একাধিক। একাধিকের সঙ্গে “are”।` },
    },
  );
}

const AGREE_FLIP: BridgeItem[] = [
  flipOne("baby-asleep", "বাচ্চাটি ঘুমাচ্ছে।", "The baby", "asleep.", "baby", "babies"),
  flipMany("babies-asleep", "বাচ্চারা ঘুমাচ্ছে।", "The babies", "asleep.", "baby", "babies"),
  flipOne("man-rickshaw", "লোকটি রিকশায়।", "The man", "in the rickshaw.", "man", "men"),
  flipMany("men-rickshaw", "লোকেরা রিকশায়।", "The men", "in the rickshaw.", "man", "men", {
    en: "“men” is the Plural of man. More than one takes “are”.",
    bn: "“men” হলো man-এর Plural। একাধিকের সঙ্গে “are”।",
  }),
  flipOne("child-school", "শিশুটি স্কুলে।", "The child", "at school.", "child", "children"),
  flipMany("children-school", "শিশুরা স্কুলে।", "The children", "at school.", "child", "children", {
    en: "“children” is already Plural. More than one takes “are”.",
    bn: "“children” আগে থেকেই Plural। একাধিকের সঙ্গে “are”।",
  }),
  flipOne("mango-sweet", "আমটি মিষ্টি।", "The mango", "sweet.", "mango", "mangoes"),
  flipMany("mangoes-sweet", "আমগুলো মিষ্টি।", "The mangoes", "sweet.", "mango", "mangoes"),
  flipOne("woman-doctor", "মহিলাটি একজন ডাক্তার।", "The woman", "a doctor.", "woman", "women"),
  flipMany("women-doctors", "মহিলারা ডাক্তার।", "The women", "doctors.", "woman", "women", {
    en: "“women” is the Plural of woman. More than one takes “are”.",
    bn: "“women” হলো woman-এর Plural। একাধিকের সঙ্গে “are”।",
  }),
  flipOne("tree-tall", "গাছটি লম্বা।", "The tree", "tall.", "tree", "trees"),
  flipMany("trees-tall", "গাছগুলো লম্বা।", "The trees", "tall.", "tree", "trees"),
  flipOne("bird-roof", "পাখিটি ছাদে।", "The bird", "on the roof.", "bird", "birds"),
  flipMany("birds-roof", "পাখিরা ছাদে।", "The birds", "on the roof.", "bird", "birds"),
  bridge(
    "people-waiting",
    "লোকজন অপেক্ষা করছে।",
    "The people",
    "waiting.",
    "are",
    { en: "“people” means more than one → are.", bn: "“people” মানে একাধিক → are।" },
    { pick: "is", hint: { en: "“people” looks short, but it means many persons.", bn: "“people” ছোট দেখালেও এর মানে অনেক মানুষ।" } },
  ),
];

const NOT_I: Bilingual = {
  en: "Use a name or a person word this time, not I or We. The sentence must match the Subject.",
  bn: "এবার I বা We নয়, একটি নাম বা মানুষের শব্দ লিখুন। বাক্যটি Subject-এর সঙ্গে মিলতে হবে।",
};

const IS_ARE = { one: "is", many: "are" } as const;

const AGREE_BUILD: TalkItem[] = [
  {
    id: "who-ready",
    question: { en: "Who is ready for the cricket match?", bn: "ক্রিকেট ম্যাচের জন্য কে প্রস্তুত?" },
    frame: { verb: IS_ARE, after: "ready for the match." },
    accepts: "person",
    allowSelf: false,
    selfHint: NOT_I,
    cards: ["My brother", "My friends", "Abdullah and Aisha", "She"],
  },
  {
    id: "who-at-home",
    question: { en: "Who is at home right now?", bn: "এখন বাসায় কে আছে?" },
    frame: { verb: IS_ARE, after: "at home now." },
    accepts: "person",
    allowSelf: false,
    selfHint: NOT_I,
    cards: ["My mother", "My parents", "My sister", "He"],
  },
  {
    id: "who-busy",
    question: { en: "Who is very busy in your family?", bn: "আপনার পরিবারে কে খুব ব্যস্ত?" },
    frame: { verb: IS_ARE, after: "very busy these days." },
    accepts: "person",
    allowSelf: false,
    selfHint: NOT_I,
    cards: ["My father", "My parents", "My uncle", "She"],
  },
  {
    id: "who-in-class",
    question: { en: "Who is in your class? Name one person or two.", bn: "আপনার ক্লাসে কে আছে? একজন বা দুজনের নাম লিখুন।" },
    frame: { verb: IS_ARE, after: "in my class." },
    accepts: "person",
    allowSelf: false,
    selfHint: NOT_I,
    cards: ["Abdullah", "Aisha and Maryam", "Tanvir and Abdullah", "My best friend"],
  },
  {
    id: "who-tired",
    question: { en: "Who is tired after school?", bn: "স্কুলের পর কে ক্লান্ত থাকে?" },
    frame: { verb: IS_ARE, after: "tired after school." },
    accepts: "person",
    allowSelf: false,
    selfHint: NOT_I,
    cards: ["My little brother", "My cousins", "Maryam", "They"],
  },
  {
    id: "who-stadium",
    question: { en: "Who is at the stadium on match day?", bn: "ম্যাচের দিন স্টেডিয়ামে কে থাকে?" },
    frame: { verb: IS_ARE, after: "at the stadium on match day." },
    accepts: "person",
    allowSelf: false,
    selfHint: NOT_I,
    cards: ["My uncle", "Abdullah and Fahim", "The fans", "He"],
  },
  {
    id: "on-my-table",
    question: { en: "What is on the table in your room?", bn: "আপনার ঘরের টেবিলে কী আছে?" },
    frame: { verb: IS_ARE, after: "on my table." },
    accepts: "thing",
    allowSelf: false,
    selfHint: NOT_I,
    cards: ["My phone", "My books", "My lamp", "The notebooks"],
  },
  {
    id: "who-kind",
    question: { en: "Who is kind in your neighbourhood?", bn: "আপনার পাড়ায় কে দয়ালু?" },
    frame: { verb: IS_ARE, after: "kind to everyone." },
    accepts: "person",
    allowSelf: false,
    selfHint: NOT_I,
    cards: ["The tea seller", "My neighbours", "Aisha and her mother", "She"],
  },
];

export const AGREEMENT_PLAYGROUND: Playground = {
  id: "level-2-playground-agreement",
  afterStepId: "level-2-step-agreement",
  title: { en: "Agreement Playground", bn: "Agreement প্লেগ্রাউন্ড" },
  topic: { en: "Agreement", bn: "Agreement" },
  rounds: [
    {
      id: "agree-pick",
      kind: "fix-bridge",
      title: { en: "Agree and Pick", bn: "মিলিয়ে বেছে নিন" },
      goal: {
        en: "The Subject and the be Verb must match. Find the real Subject, then pick the word.",
        bn: "Subject আর be Verb মিলতে হবে। আসল Subject খুঁজুন, তারপর শব্দটি বেছে নিন।",
      },
      instruction: { en: "Pick am, is or are.", bn: "am, is নাকি are বেছে নিন।" },
      rule: {
        text: { en: "One takes is. More than one takes are. I takes am. You always takes are.", bn: "একটির সঙ্গে is। একাধিকের সঙ্গে are। I-এর সঙ্গে am। You-এর সঙ্গে সবসময় are।" },
        example: "Abdullah and Yusuf are brothers.",
        mark: "are",
      },
      pick: 5,
      items: AGREE_PICK,
    },
    {
      id: "agree-flip",
      kind: "fix-bridge",
      title: { en: "Flip It", bn: "উল্টে দিন" },
      goal: {
        en: "Add an -s or change the word, and the be Verb flips. One is, many are.",
        bn: "-s যোগ করুন বা শব্দ বদলান, be Verb-ও বদলে যায়। একটি is, অনেক are।",
      },
      instruction: { en: "Is it one or many? Pick is or are.", bn: "একটি নাকি অনেক? is বা are বেছে নিন।" },
      rule: {
        text: { en: "The boy is. The boys are. The man is. The men are.", bn: "The boy is। The boys are। The man is। The men are।" },
        example: "The boys are ready.",
        mark: "are",
      },
      pick: 5,
      items: AGREE_FLIP,
    },
    {
      id: "agree-build",
      kind: "talk",
      title: { en: "Build It", bn: "নিজে বানান" },
      goal: {
        en: "Type your own Subject. Watch the be Verb change to match it.",
        bn: "নিজের Subject লিখুন। দেখুন be Verb কীভাবে বদলে মিলে যায়।",
      },
      instruction: { en: "Type only the Subject.", bn: "শুধু Subject লিখুন।" },
      rule: {
        text: { en: "Subject + be + information. The be Verb follows the Subject.", bn: "Subject + be + তথ্য। be Verb Subject-কে অনুসরণ করে।" },
        example: "My brother is at home now.",
        mark: "My brother",
      },
      pick: 4,
      items: AGREE_BUILD,
    },
  ],
  learned: [
    { en: "The Subject and the be Verb must match: one is, many are.", bn: "Subject আর be Verb মিলতে হবে: একটি is, অনেক are।" },
    { en: "A and B means more than one: Abdullah and Yusuf are.", bn: "A and B মানে একাধিক: Abdullah and Yusuf are।" },
    { en: "Find the real Subject: the boys in my class are, not is.", bn: "আসল Subject খুঁজুন: the boys in my class are, is নয়।" },
    { en: "Men, women, children and people are Plural: use are.", bn: "Men, women, children আর people হলো Plural: are ব্যবহার করুন।" },
  ],
  realLifeTip: {
    en: "{name}, before you say is or are, count the Subject first: one, or more than one?",
    bn: "{name}, is বা are বলার আগে আগে Subject গুনুন: একটি, নাকি একাধিক?",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Agreement Sentences", bn: "আমার Agreement বাক্য" },
    sub: { en: "Subjects and Verbs that match, {name}!", bn: "{name}, মিলে যাওয়া Subject আর Verb!" },
  },
};
