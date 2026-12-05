import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { NameSwapItem, Playground, SpotlightItem, TalkItem, WordTrap } from "@/src/features/playground/types";
import { helperTalk, presentSlips } from "./continuousHelpers.ts";
import { swapItem } from "./tenseHelpers.ts";

const BE_HINT: Bilingual = {
  en: "That is the helper be (am, is, are). Tap the action word with -ing.",
  bn: "এটি সাহায্যকারী be (am, is, are)। -ing যুক্ত কাজের শব্দটিতে ট্যাপ করুন।",
};

const SUBJECT_HINT: Bilingual = {
  en: "That is the Subject, the one who does the action. Find the word with -ing.",
  bn: "এটি Subject, যে কাজটি করে। -ing যুক্ত শব্দটি খুঁজুন।",
};

const WHEN_HINT: Bilingual = {
  en: "That tells when. Find the action word with -ing.",
  bn: "এটি কখন তা বলে। -ing যুক্ত কাজের শব্দটি খুঁজুন।",
};

const REST_HINT: Bilingual = {
  en: "That tells what or where. The action is the word with -ing.",
  bn: "এটি কী বা কোথায় বলে। কাজ হলো -ing যুক্ত শব্দটি।",
};

type Gloss = { text: string; bn: string };

/** `be` is the helper tile, `subject` and `when` list the tempting tiles; any other wrong tile gets the what-or-where hint. */
function spot(
  id: string,
  words: readonly string[],
  verb: number,
  be: number,
  subject: readonly number[],
  when: readonly number[],
  bn: string,
  why: Bilingual,
  glosses: readonly Gloss[],
): SpotlightItem {
  const traps: WordTrap[] = words.flatMap((_, index) => {
    if (index === verb) return [];
    const hint = index === be ? BE_HINT : subject.includes(index) ? SUBJECT_HINT : when.includes(index) ? WHEN_HINT : REST_HINT;
    return [{ index, hint }];
  });
  return { id, words, verb, bn, why, traps, glosses, role: "Verb" };
}

const PRESENT_CONT_SPOT: SpotlightItem[] = [
  spot("Abdullah-playing", ["Abdullah", "is", "playing", "cricket", "now."], 2, 1, [0], [4], "আবদুল্লাহ এখন ক্রিকেট খেলছে।", {
    en: "Playing is the action in progress. Is only helps.",
    bn: "Playing হলো চলমান কাজ। Is শুধু সাহায্য করে।",
  }, [{ text: "playing", bn: "খেলছে" }, { text: "now", bn: "এখন" }]),
  spot("we-waiting", ["We", "are", "waiting", "for", "the", "bus."], 2, 1, [0], [], "আমরা বাসের জন্য অপেক্ষা করছি।", {
    en: "Waiting is the action in progress. Are only helps.",
    bn: "Waiting হলো চলমান কাজ। Are শুধু সাহায্য করে।",
  }, [{ text: "waiting", bn: "অপেক্ষা করছি" }, { text: "bus", bn: "বাস" }]),
  spot("i-studying", ["I", "am", "studying", "English", "at", "the", "moment."], 2, 1, [0], [4, 5, 6], "আমি এই মুহূর্তে ইংরেজি পড়ছি।", {
    en: "Studying is the action in progress. Am only helps.",
    bn: "Studying হলো চলমান কাজ। Am শুধু সাহায্য করে।",
  }, [{ text: "studying", bn: "পড়ছি" }, { text: "moment", bn: "মুহূর্ত" }]),
  spot("Aisha-cooking", ["Aisha", "is", "cooking", "rice", "right", "now."], 2, 1, [0], [4, 5], "আয়শা এখন ভাত রান্না করছে।", {
    en: "Cooking is the action in progress. Is only helps.",
    bn: "Cooking হলো চলমান কাজ। Is শুধু সাহায্য করে।",
  }, [{ text: "cooking", bn: "রান্না করছে" }, { text: "rice", bn: "ভাত" }, { text: "right", bn: "ঠিক" }]),
  spot("they-walking", ["They", "are", "walking", "to", "school", "today."], 2, 1, [0], [5], "তারা আজ হেঁটে স্কুলে যাচ্ছে।", {
    en: "Walking is the action in progress. Are only helps.",
    bn: "Walking হলো চলমান কাজ। Are শুধু সাহায্য করে।",
  }, [{ text: "walking", bn: "হাঁটছে" }, { text: "today", bn: "আজ" }]),
  spot("rickshaw-moving", ["The", "rickshaw", "is", "moving", "slowly."], 3, 2, [0, 1], [], "রিকশাটি ধীরে চলছে।", {
    en: "Moving is the action in progress. Is only helps.",
    bn: "Moving হলো চলমান কাজ। Is শুধু সাহায্য করে।",
  }, [{ text: "moving", bn: "চলছে" }, { text: "slowly", bn: "ধীরে" }]),
  spot("friends-drinking", ["Abdullah", "and", "Aisha", "are", "drinking", "tea."], 4, 3, [0, 1, 2], [], "আবদুল্লাহ আর আয়শা চা খাচ্ছে।", {
    en: "Drinking is the action in progress. Are only helps.",
    bn: "Drinking হলো চলমান কাজ। Are শুধু সাহায্য করে।",
  }, [{ text: "drinking", bn: "খাচ্ছে" }, { text: "tea", bn: "চা" }]),
  spot("it-raining", ["It", "is", "raining", "in", "Dhaka", "now."], 2, 1, [0], [5], "ঢাকায় এখন বৃষ্টি হচ্ছে।", {
    en: "Raining is the action in progress. Is only helps.",
    bn: "Raining হলো চলমান কাজ। Is শুধু সাহায্য করে।",
  }, [{ text: "raining", bn: "বৃষ্টি হচ্ছে" }, { text: "now", bn: "এখন" }]),
  spot("you-reading", ["You", "are", "reading", "the", "news."], 2, 1, [0], [], "তুমি খবর পড়ছ।", {
    en: "Reading is the action in progress. Are only helps.",
    bn: "Reading হলো চলমান কাজ। Are শুধু সাহায্য করে।",
  }, [{ text: "reading", bn: "পড়ছ" }, { text: "news", bn: "খবর" }]),
  spot("i-learning", ["I", "am", "learning", "English", "these", "days."], 2, 1, [0], [4, 5], "আমি আজকাল ইংরেজি শিখছি।", {
    en: "Learning is the action in progress these days. Am only helps.",
    bn: "Learning আজকাল চলমান কাজ। Am শুধু সাহায্য করে।",
  }, [{ text: "learning", bn: "শিখছি" }, { text: "these days", bn: "আজকাল" }]),
  spot("father-working", ["My", "father", "is", "working", "in", "the", "office."], 3, 2, [0, 1], [], "আমার বাবা অফিসে কাজ করছেন।", {
    en: "Working is the action in progress. Is only helps.",
    bn: "Working হলো চলমান কাজ। Is শুধু সাহায্য করে।",
  }, [{ text: "working", bn: "কাজ করছেন" }, { text: "office", bn: "অফিস" }]),
  spot("boys-playing", ["The", "boys", "are", "playing", "cricket", "in", "the", "field."], 3, 2, [0, 1], [], "ছেলেরা মাঠে ক্রিকেট খেলছে।", {
    en: "Playing is the action in progress. Are only helps.",
    bn: "Playing হলো চলমান কাজ। Are শুধু সাহায্য করে।",
  }, [{ text: "playing", bn: "খেলছে" }, { text: "field", bn: "মাঠ" }]),
];

type PickKind = "be" | "form" | "spell";

const PICK_TRAP: Readonly<Record<PickKind, Bilingual>> = {
  be: {
    en: "Match be to the Subject: I am, he · she · it is, you · we · they are.",
    bn: "be-কে Subject-এর সঙ্গে মেলান: I am, he · she · it is, you · we · they are।",
  },
  form: {
    en: "After am, is or are the Verb takes -ing: cooking, watching, reading.",
    bn: "am, is বা are-এর পরে Verb-এ -ing: cooking, watching, reading।",
  },
  spell: {
    en: "Check the -ing spelling: drop the e (make → making), double the last letter (run → running).",
    bn: "-ing বানান দেখুন: e বাদ (make → making), শেষ অক্ষর দ্বিগুণ (run → running)।",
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
    kind === "be"
      ? { en: `${before} goes with ${answer}: ${before} ${answer} + -ing.`, bn: `${before}-এর সঙ্গে ${answer}: ${before} ${answer} + -ing।` }
      : { en: `After be the Verb takes -ing: ${answer}.`, bn: `be-এর পরে Verb-এ -ing: ${answer}।` };
  return swapItem(id, before, answer, wrong, after, bn, why, PICK_TRAP[kind]);
}

const PICK_ROWS: readonly PickRow[] = [
  { id: "Abdullah-is", before: "Abdullah", answer: "is", wrong: ["am", "are"], after: "playing cricket now.", kind: "be", bn: "আবদুল্লাহ এখন ক্রিকেট খেলছে।" },
  { id: "we-are", before: "We", answer: "are", wrong: ["am", "is"], after: "waiting for the bus now.", kind: "be", bn: "আমরা এখন বাসের জন্য অপেক্ষা করছি।" },
  { id: "i-am", before: "I", answer: "am", wrong: ["is", "are"], after: "studying English at the moment.", kind: "be", bn: "আমি এই মুহূর্তে ইংরেজি পড়ছি।" },
  { id: "they-are", before: "They", answer: "are", wrong: ["is", "am"], after: "walking to school today.", kind: "be", bn: "তারা আজ হেঁটে স্কুলে যাচ্ছে।" },
  { id: "Aisha-is", before: "Aisha", answer: "is", wrong: ["are", "am"], after: "cooking rice right now.", kind: "be", bn: "আয়শা এখন ভাত রান্না করছে।" },
  { id: "friends-are", before: "Abdullah and Aisha", answer: "are", wrong: ["is", "am"], after: "drinking tea now.", kind: "be", bn: "আবদুল্লাহ আর আয়শা এখন চা খাচ্ছে।" },
  { id: "people-are", before: "The people", answer: "are", wrong: ["is", "am"], after: "waiting for the bus.", kind: "be", bn: "লোকজন বাসের জন্য অপেক্ষা করছে।" },
  { id: "Aisha-cooking", before: "Aisha is", answer: "cooking", wrong: ["cook", "cooks"], after: "rice right now.", kind: "form", bn: "আয়শা এখন ভাত রান্না করছে।" },
  { id: "we-watching", before: "We are", answer: "watching", wrong: ["watch", "watched"], after: "TV at the moment.", kind: "form", bn: "আমরা এই মুহূর্তে টিভি দেখছি।" },
  { id: "Abdullah-reading", before: "Abdullah is", answer: "reading", wrong: ["read", "reads"], after: "a book now.", kind: "form", bn: "আবদুল্লাহ এখন একটি বই পড়ছে।" },
  { id: "boys-running", before: "The boys are", answer: "running", wrong: ["runing", "runs"], after: "in the field now.", kind: "spell", bn: "ছেলেরা এখন মাঠে দৌড়াচ্ছে।" },
  { id: "i-writing", before: "I am", answer: "writing", wrong: ["writeing", "writes"], after: "a letter at the moment.", kind: "spell", bn: "আমি এই মুহূর্তে একটি চিঠি লিখছি।" },
  { id: "Aisha-studying", before: "Aisha is", answer: "studying", wrong: ["studing", "studys"], after: "English right now.", kind: "spell", bn: "আয়শা এখন ইংরেজি পড়ছে।" },
  { id: "he-making", before: "He is", answer: "making", wrong: ["makeing", "makes"], after: "tea now.", kind: "spell", bn: "সে এখন চা বানাচ্ছে।" },
  { id: "they-sitting", before: "They are", answer: "sitting", wrong: ["siting", "sits"], after: "in the rickshaw.", kind: "spell", bn: "তারা রিকশায় বসে আছে।" },
];

const PRESENT_CONT_PICK: NameSwapItem[] = PICK_ROWS.map(pick);

const PRESENT_CONT_TALK: TalkItem[] = [
  helperTalk(
    "park",
    { en: "What are Abdullah and Aisha doing in the park? Type They + are.", bn: "আবদুল্লাহ আর আয়শা পার্কে কী করছে? They + are লিখুন।" },
    "playing cricket in the park.",
    [["They", "are"], ["We", "are"], ["Abdullah and Aisha", "are"], ["You", "are"]],
    presentSlips,
  ),
  helperTalk(
    "bus-stop",
    { en: "What are you doing at the bus stop? Type I / We + am, are.", bn: "বাস স্টপে আপনি কী করছেন? I / We + am, are লিখুন।" },
    "waiting for the bus.",
    [["I", "am"], ["We", "are"], ["Abdullah", "is"], ["They", "are"]],
    presentSlips,
  ),
  helperTalk(
    "english",
    { en: "What is Aisha doing at the moment? Type She / Aisha + is.", bn: "আয়শা এই মুহূর্তে কী করছে? She / Aisha + is লিখুন।" },
    "studying English.",
    [["She", "is"], ["Aisha", "is"], ["I", "am"], ["We", "are"]],
    presentSlips,
  ),
  helperTalk(
    "tea",
    { en: "What are you doing now? Type I / We + am, are.", bn: "আপনি এখন কী করছেন? I / We + am, are লিখুন।" },
    "drinking tea now.",
    [["I", "am"], ["We", "are"], ["He", "is"], ["They", "are"]],
    presentSlips,
  ),
  helperTalk(
    "kitchen",
    { en: "Who is cooking rice in the kitchen? Type My mother / She + is.", bn: "রান্নাঘরে কে ভাত রান্না করছে? My mother / She + is লিখুন।" },
    "cooking rice in the kitchen.",
    [["My mother", "is"], ["She", "is"], ["I", "am"], ["We", "are"]],
    presentSlips,
  ),
  helperTalk(
    "office",
    { en: "What is your father doing right now? Type He / My father + is.", bn: "আপনার বাবা এখন কী করছেন? He / My father + is লিখুন।" },
    "working in the office.",
    [["He", "is"], ["My father", "is"], ["We", "are"], ["They", "are"]],
    presentSlips,
  ),
  helperTalk(
    "tv",
    { en: "What are you and your brother doing this evening? Type We + are.", bn: "আজ সন্ধ্যায় আপনি আর আপনার ভাই কী করছেন? We + are লিখুন।" },
    "watching TV this evening.",
    [["We", "are"], ["I", "am"], ["They", "are"], ["Aisha", "is"]],
    presentSlips,
  ),
  helperTalk(
    "school",
    { en: "Where are the students going? Type They / The students + are.", bn: "ছাত্রছাত্রীরা কোথায় যাচ্ছে? They / The students + are লিখুন।" },
    "walking to school today.",
    [["They", "are"], ["The students", "are"], ["We", "are"], ["I", "am"]],
    presentSlips,
  ),
];

export const PRESENT_CONT_PLAYGROUND: Playground = {
  id: "level-6-playground-present-cont",
  afterStepId: "level-6-step-present-cont",
  title: { en: "Present Continuous Playground", bn: "Present Continuous প্লেগ্রাউন্ড" },
  topic: { en: "Present Continuous", bn: "Present Continuous" },
  rounds: [
    {
      id: "pc-spot",
      kind: "verb-spotlight",
      title: { en: "Spot the -ing Verb", bn: "-ing Verb খুঁজুন" },
      goal: {
        en: "Every sentence shows an action in progress. Find the word with -ing, not the helper be.",
        bn: "প্রতিটি বাক্যে একটি চলমান কাজ আছে। -ing যুক্ত শব্দটি খুঁজুন, সাহায্যকারী be নয়।",
      },
      instruction: { en: "Tap the -ing Verb.", bn: "-ing Verb-এ ট্যাপ করুন।" },
      rule: {
        text: {
          en: "Present Continuous = am, is, are + Verb-ing. The -ing word is the action in progress.",
          bn: "Present Continuous = am, is, are + Verb-ing। -ing শব্দটি চলমান কাজ।",
        },
        example: "Abdullah is playing cricket now.",
        mark: "playing",
      },
      pick: 8,
      items: PRESENT_CONT_SPOT,
    },
    {
      id: "pc-pick",
      kind: "name-swap",
      title: { en: "Pick am, is, are", bn: "am, is, are বেছে নিন" },
      goal: {
        en: "Match be to the Subject, then add -ing. Never drop be.",
        bn: "Subject-এর সঙ্গে be মেলান, তারপর -ing দিন। কখনো be বাদ দেবেন না।",
      },
      instruction: { en: "Pick the missing word.", bn: "বাদ পড়া শব্দটি বেছে নিন।" },
      rule: {
        text: {
          en: "I am · he, she, it is · you, we, they are. Then the Verb takes -ing: make → making, run → running.",
          bn: "I am · he, she, it is · you, we, they are। তারপর Verb-এ -ing: make → making, run → running।",
        },
        example: "They are walking to school today.",
        mark: "are",
      },
      pick: 8,
      items: PRESENT_CONT_PICK,
    },
    {
      id: "pc-talk",
      kind: "talk",
      title: { en: "Present Continuous Talk", bn: "Present Continuous নিয়ে কথা" },
      goal: {
        en: "Answer with the Subject and am, is or are. Tap a card if you need help.",
        bn: "Subject আর am, is বা are দিয়ে উত্তর দিন। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + am, is or are.", bn: "Subject + am, is বা are লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and the right be. The -ing part of the sentence is ready.",
          bn: "Subject আর সঠিক be লিখুন। বাক্যের -ing অংশ তৈরি আছে।",
        },
        example: "We are waiting for the bus.",
        mark: "We are",
      },
      pick: 5,
      items: PRESENT_CONT_TALK,
    },
  ],
  learned: [
    { en: "Present Continuous shows an action in progress now, at the moment, today, these days.", bn: "Present Continuous এখন, এই মুহূর্তে, আজ, আজকাল চলমান কাজ দেখায়।" },
    { en: "Form: am, is, are + Verb-ing. I am · he, she, it is · you, we, they are.", bn: "রূপ: am, is, are + Verb-ing। I am · he, she, it is · you, we, they are।" },
    { en: "Never drop be: He is going, not He going.", bn: "কখনো be বাদ দেবেন না: He is going, He going নয়।" },
    { en: "Spelling: make → making, run → running, study → studying.", bn: "বানান: make → making, run → running, study → studying।" },
  ],
  realLifeTip: {
    en: "{name}, look around you and say three live sentences: I am sitting at my desk. My mother is cooking. The rickshaws are moving.",
    bn: "{name}, চারপাশে তাকিয়ে তিনটি চলমান বাক্য বলুন: I am sitting at my desk. My mother is cooking. The rickshaws are moving।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Present Continuous Sentences", bn: "আমার Present Continuous বাক্য" },
    sub: { en: "Live moments from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার চলমান মুহূর্ত!" },
  },
};
