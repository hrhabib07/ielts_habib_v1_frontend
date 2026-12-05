import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";
import { fix, helperTalk } from "./continuousHelpers.ts";
import { pastSimpleSlips, presentPerfSlips } from "./perfectHelpers.ts";
import { swapItem } from "./tenseHelpers.ts";

type PickKind = "past" | "perfect";

const PICK_TRAP: Readonly<Record<PickKind, Bilingual>> = {
  past: {
    en: "Yesterday, last week, ago, in 2019, when I was a child are finished times. Use Past Simple, never have or has.",
    bn: "yesterday, last week, ago, in 2019, when I was a child শেষ হওয়া সময়। Past Simple ব্যবহার করুন, have বা has কখনো নয়।",
  },
  perfect: {
    en: "Since, for, ever, never, already, yet, just, so far, this week keep the time open. Use have or has + V3.",
    bn: "since, for, ever, never, already, yet, just, so far, this week সময় খোলা রাখে। have বা has + V3 ব্যবহার করুন।",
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
    kind === "past"
      ? { en: `A finished time takes Past Simple: ${answer}.`, bn: `শেষ হওয়া সময়ে Past Simple: ${answer}।` }
      : { en: `An open time or life so far takes Present Perfect: ${answer}.`, bn: `খোলা সময় বা জীবনের এখন পর্যন্ত সময়ে Present Perfect: ${answer}।` };
  return swapItem(id, before, answer, wrong, after, bn, why, PICK_TRAP[kind]);
}

const PICK_ROWS: readonly PickRow[] = [
  { id: "Abdullah-finished", before: "Abdullah", answer: "finished", wrong: ["has finished", "finishes"], after: "his homework yesterday.", kind: "past", bn: "আবদুল্লাহ গতকাল তার হোমওয়ার্ক শেষ করেছে।" },
  { id: "we-visited", before: "We", answer: "visited", wrong: ["have visited", "visit"], after: "Cox's Bazar last year.", kind: "past", bn: "আমরা গত বছর কক্সবাজার গিয়েছিলাম।" },
  { id: "Aisha-wrote", before: "Aisha", answer: "wrote", wrong: ["has written", "writes"], after: "a letter two days ago.", kind: "past", bn: "আয়শা দুই দিন আগে একটি চিঠি লিখেছিল।" },
  { id: "i-saw", before: "I", answer: "saw", wrong: ["have seen", "see"], after: "that film last week.", kind: "past", bn: "আমি গত সপ্তাহে সিনেমাটি দেখেছিলাম।" },
  { id: "they-went", before: "They", answer: "went", wrong: ["have gone", "go"], after: "to Sylhet in 2019.", kind: "past", bn: "তারা ২০১৯ সালে সিলেটে গিয়েছিল।" },
  { id: "Abdullah-ate", before: "Abdullah", answer: "ate", wrong: ["has eaten", "eats"], after: "biryani last night.", kind: "past", bn: "আবদুল্লাহ গত রাতে বিরিয়ানি খেয়েছিল।" },
  { id: "father-bought", before: "My father", answer: "bought", wrong: ["has bought", "buys"], after: "a new phone yesterday.", kind: "past", bn: "আমার বাবা গতকাল একটি নতুন ফোন কিনেছিলেন।" },
  { id: "we-played", before: "We", answer: "played", wrong: ["have played", "play"], after: "cricket when we were children.", kind: "past", bn: "ছোটবেলায় আমরা ক্রিকেট খেলতাম।" },
  { id: "i-lived", before: "I", answer: "have lived", wrong: ["lived", "live"], after: "in Dhaka since 2019.", kind: "perfect", bn: "আমি ২০১৯ সাল থেকে ঢাকায় আছি।" },
  { id: "Abdullah-never", before: "Abdullah", answer: "has never seen", wrong: ["has never saw", "have never seen"], after: "snow.", kind: "perfect", bn: "আবদুল্লাহ কখনো তুষার দেখেনি।" },
  { id: "you-ever", before: "Have you", answer: "ever been", wrong: ["ever went", "ever were"], after: "to Sylhet?", kind: "perfect", bn: "তুমি কি কখনো সিলেটে গিয়েছ?" },
  { id: "we-known", before: "We", answer: "have known", wrong: ["knew", "know"], after: "Aisha for ten years.", kind: "perfect", bn: "আমরা দশ বছর ধরে আয়েশাকে চিনি।" },
  { id: "Aisha-already", before: "Aisha", answer: "has already eaten", wrong: ["ate already", "has already ate"], after: "lunch.", kind: "perfect", bn: "আয়শা ইতিমধ্যে দুপুরের খাবার খেয়েছে।" },
  { id: "they-yet", before: "They", answer: "have not finished", wrong: ["did not finished", "has not finished"], after: "the exam yet.", kind: "perfect", bn: "তারা এখনো পরীক্ষা শেষ করেনি।" },
  { id: "so-far", before: "So far, I", answer: "have written", wrong: ["wrote", "writes"], after: "five pages.", kind: "perfect", bn: "এখন পর্যন্ত আমি পাঁচ পৃষ্ঠা লিখেছি।" },
  { id: "Abdullah-lived", before: "Abdullah", answer: "has lived", wrong: ["lived", "live"], after: "in Dhaka for five years.", kind: "perfect", bn: "আবদুল্লাহ পাঁচ বছর ধরে ঢাকায় আছে।" },
  { id: "this-week", before: "This week, we", answer: "have played", wrong: ["played", "play"], after: "cricket three times.", kind: "perfect", bn: "এই সপ্তাহে আমরা তিনবার ক্রিকেট খেলেছি।" },
];

const VS_PICK: NameSwapItem[] = PICK_ROWS.map(pick);

const VS_FIX: DoctorItem[] = [
  fix("finished-yesterday", "আমি এটি গতকাল শেষ করেছি।", "I have finished it yesterday.", [
    "I finished it yesterday.",
    "I have finish it yesterday.",
    "I had finished it yesterday.",
  ], { en: "Yesterday is a finished time. Use Past Simple: I finished.", bn: "Yesterday শেষ হওয়া সময়। Past Simple: I finished।" }),
  fix("live-since", "আমি ২০১৯ সাল থেকে এখানে আছি।", "I live here since 2019.", [
    "I have lived here since 2019.",
    "I lived here since 2019.",
    "I am live here since 2019.",
  ], { en: "Since links the past to now: I have lived.", bn: "Since অতীতকে এখনের সঙ্গে জোড়ে: I have lived।" }),
  fix("have-went", "আমি সিলেটে গিয়েছি।", "I have went to Sylhet.", [
    "I have gone to Sylhet.",
    "I has gone to Sylhet.",
    "I have go to Sylhet.",
  ], { en: "After have use V3: gone, not went.", bn: "have-এর পরে V3: gone, went নয়।" }),
  fix("she-finished-already", "সে ইতিমধ্যে শেষ করেছে।", "She finished already.", [
    "She has finished already.",
    "She have finished already.",
    "She had finish already.",
  ], { en: "Already points to a result now. Do not drop has: She has finished.", bn: "Already এখনকার ফলাফল দেখায়। has বাদ দেবেন না: She has finished।" }, "verb"),
  fix("he-have-completed", "সে কাজটি শেষ করেছে।", "He have completed the work.", [
    "He has completed the work.",
    "He had complete the work.",
    "He has complete the work.",
  ], { en: "He takes has: He has completed.", bn: "He-এর সঙ্গে has: He has completed।" }),
  fix("seen-last-week", "আমরা গত সপ্তাহে সিনেমাটি দেখেছিলাম।", "We have seen that film last week.", [
    "We saw that film last week.",
    "We have saw that film last week.",
    "We had seen that film last week.",
  ], { en: "Last week is a finished time. Use Past Simple: We saw.", bn: "Last week শেষ হওয়া সময়। Past Simple: We saw।" }),
  fix("been-in-2019", "আবদুল্লাহ ২০১৯ সালে কক্সবাজারে গিয়েছিল।", "Abdullah has been to Cox's Bazar in 2019.", [
    "Abdullah went to Cox's Bazar in 2019.",
    "Abdullah has went to Cox's Bazar in 2019.",
    "Abdullah had been to Cox's Bazar in 2019.",
  ], { en: "In 2019 is a finished time. Use Past Simple: Abdullah went.", bn: "In 2019 শেষ হওয়া সময়। Past Simple: Abdullah went।" }),
  fix("Aisha-working", "আয়শা তিন বছর ধরে এখানে কাজ করছে।", "Aisha is working here for three years.", [
    "Aisha has worked here for three years.",
    "Aisha worked here for three years.",
    "Aisha have worked here for three years.",
  ], { en: "For three years links the past to now: has worked.", bn: "For three years অতীতকে এখনের সঙ্গে জোড়ে: has worked।" }),
  fix("did-you-ever", "তুমি কি কখনো সিলেটে গিয়েছ?", "Did you ever been to Sylhet?", [
    "Have you ever been to Sylhet?",
    "Have you ever went to Sylhet?",
    "Has you ever been to Sylhet?",
  ], { en: "Ever asks about life so far: Have you ever been?", bn: "Ever জীবনের এখন পর্যন্ত সময় নিয়ে জিজ্ঞেস করে: Have you ever been?" }),
  fix("did-not-yet", "আমি এখনো হোমওয়ার্ক শেষ করিনি।", "I did not finish my homework yet.", [
    "I have not finished my homework yet.",
    "I have not finish my homework yet.",
    "I has not finished my homework yet.",
  ], { en: "Yet points to now: I have not finished.", bn: "Yet এখনকার সময় দেখায়: I have not finished।" }),
  fix("have-came-yesterday", "তারা গতকাল এসেছিল।", "They have came yesterday.", [
    "They came yesterday.",
    "They have come yesterday.",
    "They had come yesterday.",
  ], { en: "Yesterday is a finished time. Use Past Simple: They came.", bn: "Yesterday শেষ হওয়া সময়। Past Simple: They came।" }),
  fix("when-have-you", "তুমি কখন পরীক্ষা শেষ করলে?", "When have you finished the exam?", [
    "When did you finish the exam?",
    "When did you finished the exam?",
    "When had you finished the exam?",
  ], { en: "A question about one finished moment takes did: When did you finish?", bn: "একটি শেষ হওয়া মুহূর্তের প্রশ্নে did: When did you finish?" }),
];

const VS_TALK: TalkItem[] = [
  helperTalk(
    "homework-night",
    { en: "When did Abdullah finish his homework? Type He / Abdullah + finished.", bn: "আবদুল্লাহ কখন হোমওয়ার্ক শেষ করেছিল? He / Abdullah + finished লিখুন।" },
    "his homework last night.",
    [["He", "finished"], ["Abdullah", "finished"], ["I", "finished"], ["We", "finished"]],
    pastSimpleSlips,
  ),
  helperTalk(
    "dhaka-since",
    { en: "How long have you lived in Dhaka? Type I / We + have.", bn: "আপনি কতদিন ধরে ঢাকায় আছেন? I / We + have লিখুন।" },
    "lived in Dhaka since 2019.",
    [["I", "have"], ["We", "have"], ["Abdullah", "has"], ["They", "have"]],
    presentPerfSlips,
  ),
  helperTalk(
    "coxs-last-year",
    { en: "When did you visit Cox's Bazar? Type I / We + visited.", bn: "আপনি কখন কক্সবাজার গিয়েছিলেন? I / We + visited লিখুন।" },
    "Cox's Bazar last year.",
    [["I", "visited"], ["We", "visited"], ["Aisha", "visited"], ["They", "visited"]],
    pastSimpleSlips,
  ),
  helperTalk(
    "sylhet-ever",
    { en: "Have you ever been to Sylhet? Type I / We + have.", bn: "আপনি কি কখনো সিলেটে গিয়েছেন? I / We + have লিখুন।" },
    "been to Sylhet twice.",
    [["I", "have"], ["We", "have"], ["Aisha", "has"], ["They", "have"]],
    presentPerfSlips,
  ),
  helperTalk(
    "rice-morning",
    { en: "When did Aisha cook the rice? Type She / Aisha + cooked.", bn: "আয়শা কখন ভাত রান্না করেছিল? She / Aisha + cooked লিখুন।" },
    "the rice at six this morning.",
    [["She", "cooked"], ["Aisha", "cooked"], ["I", "cooked"], ["We", "cooked"]],
    pastSimpleSlips,
  ),
  helperTalk(
    "exam-already",
    { en: "Has Aisha finished her exam yet? Type She / Aisha + has.", bn: "আয়শা কি এখনো পরীক্ষা শেষ করেছে? She / Aisha + has লিখুন।" },
    "finished the exam already.",
    [["She", "has"], ["Aisha", "has"], ["I", "have"], ["We", "have"]],
    presentPerfSlips,
  ),
  helperTalk(
    "went-last-week",
    { en: "Where did you go last week? Type I / We + went.", bn: "গত সপ্তাহে আপনি কোথায় গিয়েছিলেন? I / We + went লিখুন।" },
    "to Sylhet last week.",
    [["I", "went"], ["We", "went"], ["Abdullah", "went"], ["They", "went"]],
    pastSimpleSlips,
  ),
  helperTalk(
    "lunch-yet",
    { en: "Have they eaten yet? Type They / We + have.", bn: "তারা কি এখনো খেয়েছে? They / We + have লিখুন।" },
    "eaten lunch already.",
    [["They", "have"], ["We", "have"], ["Abdullah", "has"], ["I", "have"]],
    presentPerfSlips,
  ),
];

export const VS_PAST_PLAYGROUND: Playground = {
  id: "level-7-playground-vs-past",
  afterStepId: "level-7-step-vs-past",
  title: { en: "Perfect vs Past Playground", bn: "Perfect vs Past প্লেগ্রাউন্ড" },
  topic: { en: "Perfect · vs Past", bn: "Perfect · vs Past" },
  rounds: [
    {
      id: "vs-pick",
      kind: "name-swap",
      title: { en: "Past Simple or Perfect?", bn: "Past Simple না Perfect?" },
      goal: {
        en: "Look for the time word. A finished time takes Past Simple. Life so far, since, for, already, yet take Present Perfect.",
        bn: "সময়ের শব্দটি খুঁজুন। শেষ হওয়া সময়ে Past Simple। জীবনের এখন পর্যন্ত, since, for, already, yet-এ Present Perfect।",
      },
      instruction: { en: "Pick the right form.", bn: "সঠিক রূপ বেছে নিন।" },
      rule: {
        text: {
          en: "Finished time (yesterday, last week, ago) = Past Simple. Open time (ever, never, already, yet, since, for) = have, has + V3.",
          bn: "শেষ হওয়া সময় (yesterday, last week, ago) = Past Simple। খোলা সময় (ever, never, already, yet, since, for) = have, has + V3।",
        },
        example: "Abdullah finished his homework yesterday.",
        mark: "finished",
      },
      pick: 8,
      items: VS_PICK,
    },
    {
      id: "vs-trap",
      kind: "sentence-doctor",
      title: { en: "Bangla Trap Doctor", bn: "বাংলা ফাঁদ ডাক্তার" },
      goal: {
        en: "Bangla traps: I have finished yesterday, I live here since 2019, I have went, She finished already, He have completed. Cure each one.",
        bn: "বাংলা ফাঁদ: I have finished yesterday, I live here since 2019, I have went, She finished already, He have completed। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "Finished time: Past Simple. Since, for, already, yet: have or has + V3. Match have to the Subject and use V3.",
          bn: "শেষ হওয়া সময়: Past Simple। Since, for, already, yet: have বা has + V3। Subject-এর সঙ্গে have মেলান আর V3 ব্যবহার করুন।",
        },
        example: "I have lived here since 2019.",
        mark: "have lived",
      },
      pick: 8,
      items: VS_FIX,
    },
    {
      id: "vs-talk",
      kind: "talk",
      title: { en: "Perfect vs Past Talk", bn: "Perfect vs Past নিয়ে কথা" },
      goal: {
        en: "Read the question. A finished time needs the Past Simple Verb. Life so far needs have or has. Tap a card if you need help.",
        bn: "প্রশ্নটি পড়ুন। শেষ হওয়া সময়ে Past Simple Verb। জীবনের এখন পর্যন্ত সময়ে have বা has। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + the right word.", bn: "Subject + সঠিক শব্দ লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and the helper or Past Simple Verb the question asks for. The rest of the sentence is ready.",
          bn: "Subject আর প্রশ্ন অনুযায়ী সাহায্যকারী শব্দ বা Past Simple Verb লিখুন। বাক্যের বাকি অংশ তৈরি আছে।",
        },
        example: "We have been to Sylhet twice.",
        mark: "We have",
      },
      pick: 5,
      items: VS_TALK,
    },
  ],
  learned: [
    { en: "Finished time (yesterday, last week, ago, in 2019) takes Past Simple. Never: I have finished it yesterday.", bn: "শেষ হওয়া সময় (yesterday, last week, ago, in 2019) Past Simple নেয়। কখনো নয়: I have finished it yesterday।" },
    { en: "Life so far, ever, never, already, yet, just, so far, since, for take Present Perfect.", bn: "জীবনের এখন পর্যন্ত, ever, never, already, yet, just, so far, since, for Present Perfect নেয়।" },
    { en: "Ask about a finished time with did: When did you finish?", bn: "শেষ হওয়া সময়ের প্রশ্নে did: When did you finish?" },
    { en: "Bangla traps: I live here since 2019, I have went, She finished already, He have completed.", bn: "বাংলা ফাঁদ: I live here since 2019, I have went, She finished already, He have completed।" },
  ],
  realLifeTip: {
    en: "{name}, write two pairs today. One finished: I visited Sylhet last year. One life so far: I have been to Sylhet twice.",
    bn: "{name}, আজ দুই জোড়া বাক্য লিখুন। একটি শেষ হওয়া সময়ের: I visited Sylhet last year। একটি জীবনের এখন পর্যন্ত: I have been to Sylhet twice।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Perfect vs Past Sentences", bn: "আমার Perfect vs Past বাক্য" },
    sub: { en: "Choices from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার বেছে নেওয়া বাক্য!" },
  },
};
