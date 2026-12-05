import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";
import { type LabelGuide, labelBuilder, MIX_HINTS, mixTalk, type PickGuide, type PickRow, pickBuilder, slip } from "./mixHelpers.ts";

type Anchor = "Now" | "Around now" | "Before now" | "Finished past" | "Future";

const ANCHORS: readonly Anchor[] = ["Now", "Around now", "Before now", "Finished past", "Future"];

const ANCHOR_TRAP: Readonly<Record<Anchor, Bilingual>> = {
  Now: {
    en: "Now: Present Simple. A habit, a fact or a feeling that is true now. Signals: every day, always, usually.",
    bn: "Now: Present Simple। অভ্যাস, সত্য বা এখনকার অনুভূতি। সংকেত: every day, always, usually।",
  },
  "Around now": {
    en: "Around now: am, is, are + V-ing. Happening now or in this period. Signals: now, at the moment, these days, this month.",
    bn: "Around now: am, is, are + V-ing। এখন বা এই সময়ে চলছে। সংকেত: now, at the moment, these days, this month।",
  },
  "Before now": {
    en: "Before now, linked: have, has + V3 or been + V-ing. The past reaches now. Signals: since, for, so far, already, yet, just.",
    bn: "Before now, linked: have, has + V3 বা been + V-ing। অতীত এখন পর্যন্ত আসে। সংকেত: since, for, so far, already, yet, just।",
  },
  "Finished past": {
    en: "Finished past: Past Simple (V2), or had + V3 for an earlier past. Signals: yesterday, last year, in 2022, ago.",
    bn: "Finished past: Past Simple (V2), বা আগের অতীতে had + V3। সংকেত: yesterday, last year, in 2022, ago।",
  },
  Future: {
    en: "Future: will or going to. A plan, a promise or a result later. Signals: tomorrow, next month, soon, in June.",
    bn: "Future: will বা going to। পরিকল্পনা, প্রতিশ্রুতি বা পরের ফলাফল। সংকেত: tomorrow, next month, soon, in June।",
  },
};

const ANCHOR_WHY: Readonly<Record<Anchor, (word: string) => Bilingual>> = {
  Now: (word) => ({
    en: `${word} is the Now anchor: Present Simple, true now.`,
    bn: `${word} Now অ্যাঙ্কর: Present Simple, এখন সত্য।`,
  }),
  "Around now": (word) => ({
    en: `${word} is the Around now anchor: am, is, are + V-ing.`,
    bn: `${word} Around now অ্যাঙ্কর: am, is, are + V-ing।`,
  }),
  "Before now": (word) => ({
    en: `${word} is the Before now anchor: the past reaches now.`,
    bn: `${word} Before now অ্যাঙ্কর: অতীত এখন পর্যন্ত আসে।`,
  }),
  "Finished past": (word) => ({
    en: `${word} is the Finished past anchor: a closed time.`,
    bn: `${word} Finished past অ্যাঙ্কর: বন্ধ হওয়া সময়।`,
  }),
  Future: (word) => ({
    en: `${word} is the Future anchor: will or going to.`,
    bn: `${word} Future অ্যাঙ্কর: will বা going to।`,
  }),
};

const SPOT_GUIDES: Readonly<Record<Anchor, LabelGuide>> = {
  Now: { trap: ANCHOR_TRAP.Now, why: ANCHOR_WHY.Now },
  "Around now": { trap: ANCHOR_TRAP["Around now"], why: ANCHOR_WHY["Around now"] },
  "Before now": { trap: ANCHOR_TRAP["Before now"], why: ANCHOR_WHY["Before now"] },
  "Finished past": { trap: ANCHOR_TRAP["Finished past"], why: ANCHOR_WHY["Finished past"] },
  Future: { trap: ANCHOR_TRAP.Future, why: ANCHOR_WHY.Future },
};

const spot = labelBuilder(ANCHORS, SPOT_GUIDES);

const ANC_SPOT: NameSwapItem[] = [
  spot("Abdullah-friday", ["Abdullah", "plays", "cricket", "every", "Friday."], 1, "Now", "আবদুল্লাহ প্রতি শুক্রবার ক্রিকেট খেলে।"),
  spot("Aisha-month", ["Aisha", "is studying", "for", "IELTS", "this", "month."], 1, "Around now", "আয়শা এই মাসে IELTS-এর জন্য পড়ছে।"),
  spot("lived-since", ["I", "have lived", "in", "Chattogram", "since", "2019."], 1, "Before now", "আমি ২০১৯ সাল থেকে চট্টগ্রামে থাকি।"),
  spot("visited-last", ["We", "visited", "Cox's", "Bazar", "last", "year."], 1, "Finished past", "আমরা গত বছর কক্সবাজার গিয়েছিলাম।"),
  spot("test-next", ["I", "will take", "the", "test", "next", "month."], 1, "Future", "আমি পরের মাসে পরীক্ষা দেব।"),
  spot("sun-east", ["The", "sun", "rises", "in", "the", "east."], 2, "Now", "সূর্য পূর্ব দিকে ওঠে।"),
  spot("look-raining", ["Look!", "It", "is raining", "in", "Dhaka."], 2, "Around now", "দেখো! ঢাকায় বৃষ্টি হচ্ছে।"),
  spot("Aisha-waiting", ["Aisha", "has been waiting", "for", "an", "hour."], 1, "Before now", "আয়শা এক ঘণ্টা ধরে অপেক্ষা করছে।"),
  spot("watched-yesterday", ["They", "watched", "the", "match", "yesterday."], 1, "Finished past", "তারা গতকাল ম্যাচ দেখেছিল।"),
  spot("going-tomorrow", ["We", "are going to", "play", "cricket", "tomorrow."], 1, "Future", "আমরা আগামীকাল ক্রিকেট খেলব।"),
  spot("father-bank", ["My", "father", "works", "in", "a", "bank."], 2, "Now", "আমার বাবা ব্যাংকে কাজ করেন।"),
  spot("Abdullah-homework", ["Abdullah", "is doing", "his", "homework", "right", "now."], 1, "Around now", "আবদুল্লাহ এখন তার হোমওয়ার্ক করছে।"),
  spot("read-so-far", ["I", "have read", "three", "chapters", "so", "far."], 1, "Before now", "এ পর্যন্ত আমি তিনটি অধ্যায় পড়েছি।"),
  spot("Abdullah-met", ["Abdullah", "met", "his", "friend", "two", "days", "ago."], 1, "Finished past", "আবদুল্লাহ দুই দিন আগে তার বন্ধুর সঙ্গে দেখা করেছিল।"),
  spot("she-call", ["She", "will call", "you", "tonight."], 1, "Future", "সে আজ রাতে তোমাকে ফোন করবে।"),
  spot("learning-two-years", ["We", "have been learning", "English", "for", "two", "years."], 1, "Before now", "আমরা দুই বছর ধরে ইংরেজি শিখছি।"),
];

const guide = (anchor: Anchor): PickGuide => ({
  why: { en: `${anchor} anchor. ${ANCHOR_TRAP[anchor].en}`, bn: `${anchor} অ্যাঙ্কর। ${ANCHOR_TRAP[anchor].bn}` },
  trap: ANCHOR_TRAP[anchor],
});

const PICK_GUIDES: Readonly<Record<Anchor, PickGuide>> = {
  Now: guide("Now"),
  "Around now": guide("Around now"),
  "Before now": guide("Before now"),
  "Finished past": guide("Finished past"),
  Future: guide("Future"),
};
const pick = pickBuilder<Anchor>(PICK_GUIDES);

const PICK_ROWS: readonly PickRow<Anchor>[] = [
  { id: "Abdullah-plays", before: "Abdullah", answer: "plays", wrong: ["is playing", "played"], after: "cricket every Friday.", kind: "Now", bn: "আবদুল্লাহ প্রতি শুক্রবার ক্রিকেট খেলে।" },
  { id: "Aisha-preparing", before: "Aisha", answer: "is preparing", wrong: ["prepares", "prepared"], after: "for IELTS at the moment.", kind: "Around now", bn: "আয়শা এখন IELTS-এর জন্য প্রস্তুতি নিচ্ছে।" },
  { id: "we-lived", before: "We", answer: "have lived", wrong: ["live", "are living"], after: "in Dhaka since 2019.", kind: "Before now", bn: "আমরা ২০১৯ সাল থেকে ঢাকায় থাকি।" },
  { id: "Aisha-went", before: "Aisha", answer: "went", wrong: ["has gone", "goes"], after: "to Cox's Bazar last year.", kind: "Finished past", bn: "আয়শা গত বছর কক্সবাজার গিয়েছিল।" },
  { id: "i-take", before: "I", answer: "will take", wrong: ["took", "have taken"], after: "the test next month.", kind: "Future", bn: "আমি পরের মাসে পরীক্ষা দেব।" },
  { id: "she-waiting", before: "She", answer: "has been waiting", wrong: ["is waiting", "waited"], after: "for an hour.", kind: "Before now", bn: "সে এক ঘণ্টা ধরে অপেক্ষা করছে।" },
  { id: "they-watched", before: "They", answer: "watched", wrong: ["have watched", "watch"], after: "the match yesterday.", kind: "Finished past", bn: "তারা গতকাল ম্যাচ দেখেছিল।" },
  { id: "it-raining", before: "It", answer: "is raining", wrong: ["rains", "has rained"], after: "now in Chattogram.", kind: "Around now", bn: "এখন চট্টগ্রামে বৃষ্টি হচ্ছে।" },
  { id: "sun-rises", before: "The sun", answer: "rises", wrong: ["is rising", "rose"], after: "in the east.", kind: "Now", bn: "সূর্য পূর্ব দিকে ওঠে।" },
  { id: "we-going", before: "We", answer: "are going to play", wrong: ["played", "have played"], after: "cricket tomorrow.", kind: "Future", bn: "আমরা আগামীকাল ক্রিকেট খেলব।" },
  { id: "i-read", before: "I", answer: "have read", wrong: ["am reading", "read"], after: "three chapters so far.", kind: "Before now", bn: "এ পর্যন্ত আমি তিনটি অধ্যায় পড়েছি।" },
  { id: "Abdullah-met", before: "Abdullah", answer: "met", wrong: ["has met", "meets"], after: "his friend two days ago.", kind: "Finished past", bn: "আবদুল্লাহ দুই দিন আগে তার বন্ধুর সঙ্গে দেখা করেছিল।" },
  { id: "father-works", before: "My father usually", answer: "works", wrong: ["worked", "has worked"], after: "in a bank.", kind: "Now", bn: "আমার বাবা সাধারণত ব্যাংকে কাজ করেন।" },
  { id: "Abdullah-doing", before: "Abdullah", answer: "is doing", wrong: ["does", "did"], after: "his homework right now.", kind: "Around now", bn: "আবদুল্লাহ এখন তার হোমওয়ার্ক করছে।" },
  { id: "we-learning", before: "We", answer: "have been learning", wrong: ["are learning", "learned"], after: "English for two years.", kind: "Before now", bn: "আমরা দুই বছর ধরে ইংরেজি শিখছি।" },
  { id: "she-call", before: "She", answer: "will call", wrong: ["called", "has called"], after: "you tonight.", kind: "Future", bn: "সে আজ রাতে তোমাকে ফোন করবে।" },
];

const ANC_PICK: NameSwapItem[] = PICK_ROWS.map(pick);

const ANC_TALK: TalkItem[] = [
  mixTalk(
    "live-now",
    { en: "Where do you live now? Type I / We + the right Verb.", bn: "আপনি এখন কোথায় থাকেন? I / We + সঠিক Verb লিখুন।" },
    "in Dhaka.",
    ["I live", "We live"],
    [slip(MIX_HINTS.opinionNow, "i lived", "we lived", "i have lived", "we have lived", "i will live", "we will live")],
  ),
  mixTalk(
    "learning-years",
    { en: "How long have you been learning English? Type I / We + have been.", bn: "আপনি কতদিন ধরে ইংরেজি শিখছেন? I / We + have been লিখুন।" },
    "learning English for two years.",
    ["I have been", "We have been"],
    [slip(MIX_HINTS.linkToNow, "i am", "we are", "i was", "we were", "i learned", "we learned")],
  ),
  mixTalk(
    "did-yesterday",
    { en: "What did you do yesterday? Type I / We + the past form.", bn: "আপনি গতকাল কী করেছিলেন? I / We + অতীতের রূপ লিখুন।" },
    "cricket yesterday evening.",
    ["I played", "We played"],
    [slip(MIX_HINTS.finishedTime, "i have played", "we have played", "i play", "we play", "i will play", "we will play")],
  ),
  mixTalk(
    "plan-tomorrow",
    { en: "What will you do tomorrow? Type I / We + will or am, are going to.", bn: "আপনি আগামীকাল কী করবেন? I / We + will বা am, are going to লিখুন।" },
    "study for IELTS tomorrow.",
    ["I will", "We will", "I am going to", "We are going to"],
    [slip(MIX_HINTS.futurePlan, "i studied", "we studied", "i have", "we have", "i study", "we study")],
  ),
  mixTalk(
    "doing-now",
    { en: "What are you doing right now? Type I / We + am, are.", bn: "আপনি এখন কী করছেন? I / We + am, are লিখুন।" },
    "doing a Gamlish game.",
    ["I am", "We are"],
    [
      slip(MIX_HINTS.agreeBe, "i is", "i are", "we am", "we is"),
      slip(MIX_HINTS.nowInProgress, "i have", "we have", "i did", "we did"),
    ],
  ),
  mixTalk(
    "Abdullah-today",
    { en: "What has Abdullah done today? Type He / Abdullah + has.", bn: "আবদুল্লাহ আজ কী করেছে? He / Abdullah + has লিখুন।" },
    "finished his homework.",
    ["He has", "Abdullah has"],
    [
      slip(MIX_HINTS.agreeHave, "he have", "Abdullah have"),
      slip(MIX_HINTS.linkToNow, "he is", "Abdullah is", "he was", "Abdullah was"),
    ],
  ),
  mixTalk(
    "father-bank",
    { en: "Where does your father work? Type He / My father + works.", bn: "আপনার বাবা কোথায় কাজ করেন? He / My father + works লিখুন।" },
    "in a bank.",
    ["He works", "My father works"],
    [
      slip(MIX_HINTS.agreeS, "he work", "my father work"),
      slip(MIX_HINTS.opinionNow, "he worked", "my father worked", "he will work", "my father will work"),
    ],
  ),
  mixTalk(
    "Aisha-waiting",
    { en: "How long has Aisha been waiting? Type She / Aisha + has been.", bn: "আয়শা কতক্ষণ ধরে অপেক্ষা করছে? She / Aisha + has been লিখুন।" },
    "waiting since nine.",
    ["She has been", "Aisha has been"],
    [slip(MIX_HINTS.linkToNow, "she is", "Aisha is", "she was", "Aisha was", "she waited", "Aisha waited")],
  ),
];

export const ANCHORS_PLAYGROUND: Playground = {
  id: "level-9-playground-anchors",
  afterStepId: "level-9-step-anchors",
  title: { en: "Five Anchors Playground", bn: "Five Anchors প্লেগ্রাউন্ড" },
  topic: { en: "Five Anchors", bn: "পাঁচটি অ্যাঙ্কর" },
  rounds: [
    {
      id: "anc-spot",
      kind: "name-swap",
      title: { en: "Spot the Anchor", bn: "অ্যাঙ্কর চিনুন" },
      goal: {
        en: "Every sentence has a time anchor: Now, Around now, Before now, Finished past or Future. Name the anchor of the coloured words.",
        bn: "প্রতিটি বাক্যে একটি সময়ের অ্যাঙ্কর আছে: Now, Around now, Before now, Finished past বা Future। রঙিন শব্দের অ্যাঙ্কর বলুন।",
      },
      instruction: { en: "Which anchor is this?", bn: "এটি কোন অ্যাঙ্কর?" },
      rule: {
        text: {
          en: "Find the signal word first. Now: every day. Around now: at the moment. Before now: since, for. Finished past: yesterday, ago. Future: tomorrow, will.",
          bn: "আগে সংকেত শব্দ খুঁজুন। Now: every day। Around now: at the moment। Before now: since, for। Finished past: yesterday, ago। Future: tomorrow, will।",
        },
        example: "I have lived in Chattogram since 2019.",
        mark: "have lived",
      },
      pick: 8,
      items: ANC_SPOT,
    },
    {
      id: "anc-pick",
      kind: "name-swap",
      title: { en: "Pick by Anchor", bn: "অ্যাঙ্কর দেখে বাছুন" },
      goal: {
        en: "Read the time clue, name the anchor in your head, then pick the form that fits it.",
        bn: "সময়ের সংকেত পড়ুন, মনে মনে অ্যাঙ্কর বলুন, তারপর যে রূপ মেলে সেটি বাছুন।",
      },
      instruction: { en: "Pick the right form.", bn: "সঠিক রূপ বেছে নিন।" },
      rule: {
        text: {
          en: "Now: plays. Around now: is playing. Before now: has played, has been playing. Finished past: played. Future: will play.",
          bn: "Now: plays। Around now: is playing। Before now: has played, has been playing। Finished past: played। Future: will play।",
        },
        example: "Aisha has been waiting for an hour.",
        mark: "has been waiting",
      },
      pick: 8,
      items: ANC_PICK,
    },
    {
      id: "anc-talk",
      kind: "talk",
      title: { en: "Anchor Talk", bn: "অ্যাঙ্কর নিয়ে কথা" },
      goal: {
        en: "Read the question and find its time anchor. Type the Subject and the right helper. Tap a card if you need help.",
        bn: "প্রশ্ন পড়ে সময়ের অ্যাঙ্কর খুঁজুন। Subject আর সঠিক সাহায্যকারী শব্দ লিখুন। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + the right form.", bn: "Subject + সঠিক রূপ লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and the form the question asks for. The rest of the sentence is ready.",
          bn: "Subject আর প্রশ্ন অনুযায়ী রূপ লিখুন। বাক্যের বাকি অংশ তৈরি আছে।",
        },
        example: "We have been learning English for two years.",
        mark: "We have been",
      },
      pick: 5,
      items: ANC_TALK,
    },
  ],
  learned: [
    { en: "Find the time anchor first, then choose the form.", bn: "আগে সময়ের অ্যাঙ্কর খুঁজুন, তারপর রূপ বাছুন।" },
    { en: "Five anchors: Now, Around now, Before now (linked), Finished past, Future.", bn: "পাঁচটি অ্যাঙ্কর: Now, Around now, Before now (যুক্ত), Finished past, Future।" },
    { en: "Since, for, so far take have, has. Yesterday, ago, in 2022 take Past Simple.", bn: "Since, for, so far-এ have, has। Yesterday, ago, in 2022-এ Past Simple।" },
    { en: "A planned mix follows a real change of time. An accidental mix is a mistake.", bn: "পরিকল্পিত মিশ্রণ সময়ের সত্যিকার বদল অনুসরণ করে। ভুল মিশ্রণ একটি ভুল।" },
  ],
  realLifeTip: {
    en: "{name}, write five lines about your week today, one for each anchor: what you do, what you are doing, what you have done, what you did yesterday, what you will do tomorrow.",
    bn: "{name}, আজ আপনার সপ্তাহ নিয়ে পাঁচটি লাইন লিখুন, প্রতিটি অ্যাঙ্কর থেকে একটি: কী করেন, এখন কী করছেন, কী করেছেন, গতকাল কী করেছিলেন, আগামীকাল কী করবেন।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Anchor Sentences", bn: "আমার Anchor বাক্য" },
    sub: { en: "Choices from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার বেছে নেওয়া বাক্য!" },
  },
};
