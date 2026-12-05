import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";
import { fix, helperTalk, stativeSlips } from "./continuousHelpers.ts";
import { swapItem } from "./tenseHelpers.ts";

type PickKind = "state" | "now";

const PICK_TRAP: Readonly<Record<PickKind, Bilingual>> = {
  state: {
    en: "Know, want, like, need, believe, own, prefer, love show a state. Keep them Simple: no be, no -ing. One person (he, she, Aisha) still adds -s.",
    bn: "know, want, like, need, believe, own, prefer, love অবস্থা দেখায়। এগুলো Simple রাখুন: be নেই, -ing নেই। একজনের (he, she, Aisha) জন্য তবু -s।",
  },
  now: {
    en: "Right now, at the moment, Look! point to an action in progress: be + -ing.",
    bn: "right now, at the moment, Look! চলমান কাজ দেখায়: be + -ing।",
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
    kind === "state"
      ? { en: `${answer} is a state Verb. Keep it Simple.`, bn: `${answer} একটি অবস্থার Verb। এটি Simple রাখুন।` }
      : { en: `Right now means in progress: ${answer}.`, bn: `Right now মানে চলমান: ${answer}।` };
  return swapItem(id, before, answer, wrong, after, bn, why, PICK_TRAP[kind]);
}

const PICK_ROWS: readonly PickRow[] = [
  { id: "i-know", before: "I", answer: "know", wrong: ["am knowing", "knowing"], after: "the answer.", kind: "state", bn: "আমি উত্তরটা জানি।" },
  { id: "Aisha-wants", before: "Aisha", answer: "wants", wrong: ["is wanting", "want"], after: "a new phone.", kind: "state", bn: "আয়শা একটি নতুন ফোন চায়।" },
  { id: "we-like", before: "We", answer: "like", wrong: ["are liking", "likes"], after: "English.", kind: "state", bn: "আমরা ইংরেজি পছন্দ করি।" },
  { id: "they-need", before: "They", answer: "need", wrong: ["are needing", "needs"], after: "more time.", kind: "state", bn: "তাদের আরও সময় দরকার।" },
  { id: "i-understand", before: "I", answer: "understand", wrong: ["am understanding", "understands"], after: "the lesson.", kind: "state", bn: "আমি পাঠটা বুঝি।" },
  { id: "Abdullah-believes", before: "Abdullah", answer: "believes", wrong: ["is believing", "believe"], after: "in hard work.", kind: "state", bn: "আবদুল্লাহ পরিশ্রমে বিশ্বাস করে।" },
  { id: "father-owns", before: "My father", answer: "owns", wrong: ["is owning", "own"], after: "a small shop.", kind: "state", bn: "আমার বাবার একটি ছোট দোকান আছে।" },
  { id: "i-prefer", before: "I", answer: "prefer", wrong: ["am preferring", "prefers"], after: "tea to coffee.", kind: "state", bn: "আমি কফির চেয়ে চা বেশি পছন্দ করি।" },
  { id: "Aisha-loves", before: "Aisha", answer: "loves", wrong: ["is loving", "love"], after: "her little brother.", kind: "state", bn: "আয়শা তার ছোট ভাইকে ভালোবাসে।" },
  { id: "Abdullah-drinking", before: "Abdullah", answer: "is drinking", wrong: ["drinks", "drink"], after: "tea right now.", kind: "now", bn: "আবদুল্লাহ এখন চা খাচ্ছে।" },
  { id: "boys-playing", before: "Look! The boys", answer: "are playing", wrong: ["play", "plays"], after: "cricket.", kind: "now", bn: "দেখো! ছেলেরা ক্রিকেট খেলছে।" },
  { id: "Aisha-studying", before: "Aisha", answer: "is studying", wrong: ["studies", "study"], after: "English at the moment.", kind: "now", bn: "আয়শা এই মুহূর্তে ইংরেজি পড়ছে।" },
  { id: "i-doing", before: "I", answer: "am doing", wrong: ["do", "does"], after: "my homework now.", kind: "now", bn: "আমি এখন আমার হোমওয়ার্ক করছি।" },
  { id: "we-waiting", before: "We", answer: "are waiting", wrong: ["wait", "waits"], after: "for the bus now.", kind: "now", bn: "আমরা এখন বাসের জন্য অপেক্ষা করছি।" },
];

const STATIVE_PICK: NameSwapItem[] = PICK_ROWS.map(pick);

const STATIVE_FIX: DoctorItem[] = [
  fix("i-knowing", "আমি উত্তরটা জানি।", "I am knowing the answer.", [
    "I know the answer.",
    "I knowing the answer.",
    "I am know the answer.",
  ], { en: "Know is a state Verb. Keep it Simple: I know.", bn: "Know একটি অবস্থার Verb। Simple রাখুন: I know।" }),
  fix("she-wanting", "সে একটি নতুন ফোন চায়।", "She is wanting a new phone.", [
    "She wants a new phone.",
    "She want a new phone.",
    "She is want a new phone.",
  ], { en: "Want is a state Verb. Keep it Simple, and add -s for one person: wants.", bn: "Want একটি অবস্থার Verb। Simple রাখুন, একজনের জন্য -s: wants।" }),
  fix("i-going-daily", "আমি প্রতিদিন স্কুলে যাই।", "I am going to school every day.", [
    "I go to school every day.",
    "I going to school every day.",
    "I am go to school every day.",
  ], { en: "Every day shows a habit. A habit stays Simple: I go.", bn: "Every day অভ্যাস দেখায়। অভ্যাস Simple থাকে: I go।" }),
  fix("he-going-now", "সে এখন বাজারে যাচ্ছে।", "He going to the bazar now.", [
    "He is going to the bazar now.",
    "He go to the bazar now.",
    "He are going to the bazar now.",
  ], { en: "Now means in progress. Never drop be: He is going.", bn: "Now মানে চলমান। be বাদ দেবেন না: He is going।" }, "verb"),
  fix("we-needing", "আমাদের পানি দরকার।", "We are needing water.", [
    "We need water.",
    "We needs water.",
    "We are need water.",
  ], { en: "Need is a state Verb. Keep it Simple: we need.", bn: "Need একটি অবস্থার Verb। Simple রাখুন: we need।" }),
  fix("Abdullah-liking", "আবদুল্লাহ ক্রিকেট পছন্দ করে।", "Abdullah is liking cricket.", [
    "Abdullah likes cricket.",
    "Abdullah like cricket.",
    "Abdullah is like cricket.",
  ], { en: "Like is a state Verb. Keep it Simple, and add -s for one person: likes.", bn: "Like একটি অবস্থার Verb। Simple রাখুন, একজনের জন্য -s: likes।" }),
  fix("they-eating-daily", "তারা প্রতিদিন ভাত খায়।", "They are eating rice every day.", [
    "They eat rice every day.",
    "They eats rice every day.",
    "They are eat rice every day.",
  ], { en: "Every day shows a habit. A habit stays Simple: they eat.", bn: "Every day অভ্যাস দেখায়। অভ্যাস Simple থাকে: they eat।" }),
  fix("i-understanding", "আমি পাঠটা বুঝি।", "I am understanding the lesson.", [
    "I understand the lesson.",
    "I understands the lesson.",
    "I am understand the lesson.",
  ], { en: "Understand is a state Verb. Keep it Simple: I understand.", bn: "Understand একটি অবস্থার Verb। Simple রাখুন: I understand।" }),
  fix("people-waiting", "লোকজন এখন বাসের জন্য অপেক্ষা করছে।", "People is waiting for the bus now.", [
    "People are waiting for the bus now.",
    "People is wait for the bus now.",
    "People waiting for the bus now.",
  ], { en: "People is many: are waiting.", bn: "People অনেকজন: are waiting।" }),
  fix("mother-cooking", "আমার মা এখন ভাত রান্না করছেন।", "My mother cooking rice now.", [
    "My mother is cooking rice now.",
    "My mother cook rice now.",
    "My mother are cooking rice now.",
  ], { en: "Now means in progress. Never drop be: is cooking.", bn: "Now মানে চলমান। be বাদ দেবেন না: is cooking।" }, "verb"),
  fix("i-believing", "আমি তোমাকে বিশ্বাস করি।", "I am believing you.", [
    "I believe you.",
    "I believes you.",
    "I am believe you.",
  ], { en: "Believe is a state Verb. Keep it Simple: I believe.", bn: "Believe একটি অবস্থার Verb। Simple রাখুন: I believe।" }),
  fix("Aisha-drinking-daily", "আয়শা প্রতি সকালে চা খায়।", "Aisha is drinking tea every morning.", [
    "Aisha drinks tea every morning.",
    "Aisha drink tea every morning.",
    "Aisha is drink tea every morning.",
  ], { en: "Every morning shows a habit. A habit stays Simple: Aisha drinks.", bn: "Every morning অভ্যাস দেখায়। অভ্যাস Simple থাকে: Aisha drinks।" }),
];

const STATIVE_TALK: TalkItem[] = [
  helperTalk(
    "know",
    { en: "Do you know the answer? Type I / We + know.", bn: "আপনি কি উত্তরটা জানেন? I / We + know লিখুন।" },
    "the answer.",
    [["I", "know"], ["We", "know"], ["Abdullah", "knows"], ["They", "know"]],
    stativeSlips("knowing"),
  ),
  helperTalk(
    "want",
    { en: "What does Aisha want for her birthday? Type She / Aisha + wants.", bn: "আয়শা জন্মদিনে কী চায়? She / Aisha + wants লিখুন।" },
    "a new phone for her birthday.",
    [["She", "wants"], ["Aisha", "wants"], ["I", "want"], ["We", "want"]],
    stativeSlips("wanting"),
  ),
  helperTalk(
    "like",
    { en: "Do you like cricket? Type I / We + like.", bn: "আপনি কি ক্রিকেট পছন্দ করেন? I / We + like লিখুন।" },
    "cricket very much.",
    [["I", "like"], ["We", "like"], ["Abdullah", "likes"], ["They", "like"]],
    stativeSlips("liking"),
  ),
  helperTalk(
    "need",
    { en: "What do you need for the exam? Type I / We + need.", bn: "পরীক্ষার জন্য আপনার কী দরকার? I / We + need লিখুন।" },
    "more time for practice.",
    [["I", "need"], ["We", "need"], ["Aisha", "needs"], ["They", "need"]],
    stativeSlips("needing"),
  ),
  helperTalk(
    "believe",
    { en: "Does Abdullah believe in hard work? Type He / Abdullah + believes.", bn: "আবদুল্লাহ কি পরিশ্রমে বিশ্বাস করে? He / Abdullah + believes লিখুন।" },
    "in hard work.",
    [["He", "believes"], ["Abdullah", "believes"], ["I", "believe"], ["We", "believe"]],
    stativeSlips("believing"),
  ),
  helperTalk(
    "understand",
    { en: "Do Abdullah and Aisha understand English? Type They / We + understand.", bn: "আবদুল্লাহ আর আয়শা কি ইংরেজি বোঝে? They / We + understand লিখুন।" },
    "English well.",
    [["They", "understand"], ["We", "understand"], ["Aisha", "understands"], ["I", "understand"]],
    stativeSlips("understanding"),
  ),
  helperTalk(
    "prefer",
    { en: "Which do you prefer, tea or coffee? Type I / We + prefer.", bn: "চা না কফি, কোনটি বেশি পছন্দ? I / We + prefer লিখুন।" },
    "tea to coffee.",
    [["I", "prefer"], ["We", "prefer"], ["My father", "prefers"], ["They", "prefer"]],
    stativeSlips("preferring"),
  ),
];

export const STATIVE_PLAYGROUND: Playground = {
  id: "level-6-playground-stative",
  afterStepId: "level-6-step-stative",
  title: { en: "Stative Playground", bn: "Stative প্লেগ্রাউন্ড" },
  topic: { en: "Stative · No -ing", bn: "Stative · No -ing" },
  rounds: [
    {
      id: "stative-pick",
      kind: "name-swap",
      title: { en: "Simple or -ing?", bn: "Simple না -ing?" },
      goal: {
        en: "State Verbs like know and want stay Simple. Right now actions take be + -ing.",
        bn: "know আর want-এর মতো অবস্থার Verb Simple থাকে। এই মুহূর্তের কাজে be + -ing।",
      },
      instruction: { en: "Pick the right form.", bn: "সঠিক রূপ বেছে নিন।" },
      rule: {
        text: {
          en: "State Verbs (know, want, like, need, believe) stay Simple. An action right now takes be + -ing.",
          bn: "অবস্থার Verb (know, want, like, need, believe) Simple থাকে। এখনকার কাজে be + -ing।",
        },
        example: "I know the answer.",
        mark: "know",
      },
      pick: 8,
      items: STATIVE_PICK,
    },
    {
      id: "stative-trap",
      kind: "sentence-doctor",
      title: { en: "Stative Doctor", bn: "Stative ডাক্তার" },
      goal: {
        en: "Mixed slips: I am knowing, I am going every day, He going. Cure each one.",
        bn: "মিশ্র ভুল: I am knowing, I am going every day, He going। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "State Verbs and habits stay Simple. Now needs be + -ing, and be is never dropped.",
          bn: "অবস্থার Verb আর অভ্যাস Simple থাকে। Now-তে be + -ing, আর be কখনো বাদ যায় না।",
        },
        example: "I go to school every day.",
        mark: "go",
      },
      pick: 8,
      items: STATIVE_FIX,
    },
    {
      id: "stative-talk",
      kind: "talk",
      title: { en: "Stative Talk", bn: "Stative নিয়ে কথা" },
      goal: {
        en: "Answer with the Subject and the Simple Verb. Tap a card if you need help.",
        bn: "Subject আর Simple Verb দিয়ে উত্তর দিন। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + Simple Verb.", bn: "Subject + Simple Verb লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and the Simple Verb. No be and no -ing for state Verbs.",
          bn: "Subject আর Simple Verb লিখুন। অবস্থার Verb-এ be আর -ing নেই।",
        },
        example: "We need more time for practice.",
        mark: "We need",
      },
      pick: 5,
      items: STATIVE_TALK,
    },
  ],
  learned: [
    { en: "State Verbs show thoughts, feelings, wants, and having: know, understand, believe, like, love, want, need, own.", bn: "অবস্থার Verb চিন্তা, অনুভূতি, চাওয়া আর থাকা দেখায়: know, understand, believe, like, love, want, need, own।" },
    { en: "State Verbs stay Simple: I know, not I am knowing.", bn: "অবস্থার Verb Simple থাকে: I know, I am knowing নয়।" },
    { en: "Habits stay Simple: I go to school every day. Continuous is for now and for a short time.", bn: "অভ্যাস Simple থাকে: I go to school every day। Continuous এখন আর অল্প সময়ের জন্য।" },
    { en: "Bangla traps: I am knowing, I am going every day, He going.", bn: "বাংলা ফাঁদ: I am knowing, I am going every day, He going।" },
  ],
  realLifeTip: {
    en: "{name}, say three state sentences today: I know the answer. I need more time. I like English.",
    bn: "{name}, আজ তিনটি অবস্থার বাক্য বলুন: I know the answer. I need more time. I like English।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Stative Sentences", bn: "আমার Stative বাক্য" },
    sub: { en: "Thoughts and feelings from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার চিন্তা আর অনুভূতি!" },
  },
};
