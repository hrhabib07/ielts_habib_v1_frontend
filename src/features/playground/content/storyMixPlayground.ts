import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";
import { fix } from "./continuousHelpers.ts";
import { MIX_HINTS, mixTalk, type PickGuide, type PickRow, pickBuilder, slip } from "./mixHelpers.ts";

type StoryKind = "event" | "background" | "earlier" | "link" | "now" | "future";

const guide = (why: Bilingual, trap: Bilingual = why): PickGuide => ({ why, trap });

const GUIDES: Readonly<Record<StoryKind, PickGuide>> = {
  event: guide({
    en: "A story event with a finished time or a then step takes Past Simple.",
    bn: "শেষ হওয়া সময় বা then ধাপের গল্পের ঘটনায় Past Simple।",
  }),
  background: guide({
    en: "Background in progress in the past takes was or were + V-ing.",
    bn: "অতীতের চলমান পটভূমিতে was বা were + V-ing।",
  }),
  earlier: guide({
    en: "Something earlier than the story takes had + V3.",
    bn: "গল্পের আগের কিছুতে had + V3।",
  }),
  link: guide({
    en: "A link from the story to now takes have or has + V3 with since, so far or a count.",
    bn: "গল্প থেকে এখন পর্যন্ত যোগে since, so far বা সংখ্যার সঙ্গে have বা has + V3।",
  }),
  now: guide({
    en: "Your opinion or feeling today takes the Present Simple.",
    bn: "আজকের মত বা অনুভূতিতে Present Simple।",
  }),
  future: guide({
    en: "A later plan takes will or going to.",
    bn: "পরের পরিকল্পনায় will বা going to।",
  }),
};

const pick = pickBuilder<StoryKind>(GUIDES);

const PICK_ROWS: readonly PickRow<StoryKind>[] = [
  { id: "went-last-year", before: "Last year, I", answer: "went", wrong: ["have gone", "go"], after: "to Cox's Bazar with my family.", kind: "event", bn: "গত বছর আমি পরিবারের সঙ্গে কক্সবাজার গিয়েছিলাম।" },
  { id: "was-raining", before: "When we arrived, it", answer: "was raining", wrong: ["is raining", "has rained"], after: "heavily.", kind: "background", bn: "আমরা পৌঁছালে তখন ভারি বৃষ্টি হচ্ছিল।" },
  { id: "never-seen", before: "I was nervous because I", answer: "had never seen", wrong: ["have never seen", "never see"], after: "the sea before.", kind: "earlier", bn: "আমি নার্ভাস ছিলাম কারণ আগে কখনো সমুদ্র দেখিনি।" },
  { id: "have-visited", before: "I", answer: "have visited", wrong: ["visited", "am visiting"], after: "Cox's Bazar three times since then.", kind: "link", bn: "তারপর থেকে আমি তিনবার কক্সবাজার গিয়েছি।" },
  { id: "think-best", before: "Now I", answer: "think", wrong: ["thought", "have thought"], after: "the sea is the best place to relax.", kind: "now", bn: "এখন আমি মনে করি সমুদ্র আরাম করার সেরা জায়গা।" },
  { id: "will-go", before: "Next year, I", answer: "will", wrong: ["did", "have"], after: "go again with my friends.", kind: "future", bn: "পরের বছর আমি বন্ধুদের সঙ্গে আবার যাব।" },
  { id: "was-playing", before: "My brother", answer: "was playing", wrong: ["is playing", "has played"], after: "football when it started to rain.", kind: "background", bn: "বৃষ্টি শুরু হলে আমার ভাই ফুটবল খেলছিল।" },
  { id: "had-been-waiting", before: "We", answer: "had been waiting", wrong: ["have been waiting", "were waited"], after: "for two hours before the bus finally came.", kind: "earlier", bn: "বাস শেষ পর্যন্ত আসার আগে আমরা দুই ঘণ্টা ধরে অপেক্ষা করছিলাম।" },
  { id: "then-gave", before: "Then Aisha", answer: "gave", wrong: ["gives", "has given"], after: "me a cold drink.", kind: "event", bn: "তারপর আয়শা আমাকে একটি ঠান্ডা পানীয় দিল।" },
  { id: "took-photo", before: "Yesterday I", answer: "took", wrong: ["take", "have taken"], after: "a photo of the sunrise.", kind: "event", bn: "গতকাল আমি সূর্যোদয়ের একটি ছবি তুলেছিলাম।" },
  { id: "sun-had-set", before: "The sun", answer: "had set", wrong: ["has set", "was setting"], after: "before we reached the hotel.", kind: "earlier", bn: "আমরা হোটেলে পৌঁছানোর আগেই সূর্য ডুবে গিয়েছিল।" },
  { id: "have-never-forgotten", before: "I", answer: "have never forgotten", wrong: ["never forgot", "had never forgotten"], after: "that trip so far.", kind: "link", bn: "এ পর্যন্ত আমি ওই ভ্রমণ কখনো ভুলিনি।" },
  { id: "feel-happy", before: "Whenever I remember it, I", answer: "feel", wrong: ["felt", "will feel"], after: "happy.", kind: "now", bn: "যখনই মনে পড়ে, আমি খুশি হই।" },
  { id: "am-going", before: "Next summer, we", answer: "are going to visit", wrong: ["visited", "have visited"], after: "Saint Martin.", kind: "future", bn: "আগামী গ্রীষ্মে আমরা সেন্ট মার্টিন যাব।" },
];

const STORY_PICK: NameSwapItem[] = PICK_ROWS.map(pick);

const STORY_TRAP: DoctorItem[] = [
  fix("last-year-go", "গত বছর আমি কক্সবাজারে গিয়েছিলাম।", "Last year I go to Cox's Bazar.", [
    "Last year I went to Cox's Bazar.",
    "Last year I have gone to Cox's Bazar.",
    "Last year I goes to Cox's Bazar.",
  ], { en: "Last year is finished: Past Simple, went.", bn: "Last year শেষ: Past Simple, went।" }),
  fix("arrived-rains", "আমরা যখন পৌঁছালাম তখন বৃষ্টি হচ্ছিল।", "When we arrived, it rains.", [
    "When we arrived, it was raining.",
    "When we arrived, it is raining.",
    "When we arrived, it has rained.",
  ], { en: "Background in progress in the past: was raining.", bn: "অতীতের চলমান পটভূমি: was raining।" }),
  fix("live-since", "আমি ২০১৯ সাল থেকে এখানে থাকি।", "I live here since 2019.", [
    "I have lived here since 2019.",
    "I lived here since 2019.",
    "I am living here since 2019.",
  ], { en: "Since links the past to now: have lived.", bn: "Since অতীতকে এখনের সঙ্গে জোড়ে: have lived।" }),
  fix("called-happy", "গত সপ্তাহে আবদুল্লাহ আমাকে ফোন করল, আর আমি খুশি হলাম।", "Last week Abdullah called me and I am happy.", [
    "Last week Abdullah called me and I was happy.",
    "Last week Abdullah called me and I have been happy.",
    "Last week Abdullah called me and I will be happy.",
  ], { en: "Keep the story in the past: I was happy.", bn: "গল্প অতীতে রাখুন: I was happy।" }),
  fix("finished-before", "আয়শা আসার আগে আমি রান্না শেষ করেছিলাম।", "I have finished cooking before Aisha came.", [
    "I had finished cooking before Aisha came.",
    "I finish cooking before Aisha came.",
    "I had finish cooking before Aisha came.",
  ], { en: "The earlier past action takes had + V3: had finished.", bn: "আগের অতীত কাজে had + V3: had finished।" }),
  fix("since-trip", "ওই ভ্রমণের পর থেকে আমি প্রতি বছর সমুদ্রে গিয়েছি।", "Since that trip, I went to the beach every year.", [
    "Since that trip, I have gone to the beach every year.",
    "Since that trip, I go to the beach every year.",
    "Since that trip, I was going to the beach every year.",
  ], { en: "Since that trip reaches now: have gone.", bn: "Since that trip এখন পর্যন্ত আসে: have gone।" }),
  fix("next-month-went", "আমি আগামী মাসে আবার যাব।", "I went again next month.", [
    "I will go again next month.",
    "I would went again next month.",
    "I going again next month.",
  ], { en: "Next month is later: will go.", bn: "Next month পরের সময়: will go।" }),
  fix("rain-run", "বৃষ্টি শুরু হলো, আর আমরা দৌড়ে একটি দোকানে ঢুকলাম।", "Then it started to rain and we run into a shop.", [
    "Then it started to rain and we ran into a shop.",
    "Then it starts to rain and we ran into a shop.",
    "Then it started to rain and we running into a shop.",
  ], { en: "Both story events are past: started, ran.", bn: "দুটি গল্পের ঘটনাই অতীত: started, ran।" }),
  fix("opened-enters", "আবদুল্লাহ দরজা খুলল, তারপর ঘরে ঢুকল।", "Abdullah opened the door and then he enters the room.", [
    "Abdullah opened the door and then he entered the room.",
    "Abdullah opened the door and then he has entered the room.",
    "Abdullah opened the door and then he will enter the room.",
  ], { en: "Opened is past, so keep the thread: entered.", bn: "Opened অতীত, তাই সুতো ধরে রাখুন: entered।" }),
  fix("think-was", "আমি এখন মনে করি এটি চমৎকার ছিল।", "Now I thought it was wonderful.", [
    "Now I think it was wonderful.",
    "Now I have thought it was wonderful.",
    "Now I will think it was wonderful.",
  ], { en: "Now is the present anchor: I think.", bn: "Now বর্তমান অ্যাঙ্কর: I think।" }),
];

const STORY_TALK: TalkItem[] = [
  mixTalk(
    "where-went",
    { en: "Where did you go last year? Type I / We + went.", bn: "আপনি গত বছর কোথায় গিয়েছিলেন? I / We + went লিখুন।" },
    "to Cox's Bazar last year.",
    ["I went", "We went"],
    [slip(MIX_HINTS.finishedTime, "i go", "we go", "i have gone", "we have gone", "i will go", "we will go")],
  ),
  mixTalk(
    "weather-arrived",
    { en: "What was the weather like when you arrived? Type It + was.", bn: "আপনি পৌঁছালে আবহাওয়া কেমন ছিল? It + was লিখুন।" },
    "raining when we arrived.",
    ["It was"],
    [slip(MIX_HINTS.background, "it is", "it has been", "it were", "it rains")],
  ),
  mixTalk(
    "before-trip",
    { en: "What had you done before the trip? Type I / We + had.", bn: "ভ্রমণের আগে আপনি কী করেছিলেন? I / We + had লিখুন।" },
    "packed our bags before the trip.",
    ["I had", "We had"],
    [slip(MIX_HINTS.earlier, "i have", "we have", "i was", "we were", "i packed", "we packed")],
  ),
  mixTalk(
    "since-then",
    { en: "How often have you gone back since then? Type I / We + have.", bn: "তারপর থেকে আপনি কতবার ফিরে গিয়েছেন? I / We + have লিখুন।" },
    "gone back three times since then.",
    ["I have", "We have"],
    [slip(MIX_HINTS.linkToNow, "i went", "we went", "i had", "we had", "i go", "we go")],
  ),
  mixTalk(
    "feel-now",
    { en: "How do you feel about it now? Type I / We + think or feel.", bn: "এখন আপনার কেমন লাগে? I / We + think বা feel লিখুন।" },
    "it was the best trip.",
    ["I think", "We think", "I feel", "We feel"],
    [slip(MIX_HINTS.opinionNow, "i thought", "we thought", "i felt", "we felt", "i will think", "we will think")],
  ),
  mixTalk(
    "next-plan",
    { en: "What will you do next? Type I / We + will or am, are going to.", bn: "এরপর আপনি কী করবেন? I / We + will বা am, are going to লিখুন।" },
    "go again next year.",
    ["I will", "We will", "I am going to", "We are going to"],
    [slip(MIX_HINTS.futurePlan, "i went", "we went", "i have", "we have", "i go", "we go")],
  ),
  mixTalk(
    "Abdullah-raining",
    { en: "What was Abdullah doing when it rained? Type He / Abdullah + was.", bn: "বৃষ্টি হলে আবদুল্লাহ কী করছিল? He / Abdullah + was লিখুন।" },
    "playing cricket.",
    ["He was", "Abdullah was"],
    [
      slip(MIX_HINTS.agreeBe, "he were", "Abdullah were"),
      slip(MIX_HINTS.background, "he is", "Abdullah is", "he has been", "Abdullah has been"),
    ],
  ),
];

export const STORY_MIX_PLAYGROUND: Playground = {
  id: "level-9-playground-story-mix",
  afterStepId: "level-9-step-story-mix",
  title: { en: "Story Mix Playground", bn: "Story Mix প্লেগ্রাউন্ড" },
  topic: { en: "Story Mix", bn: "Story Mix" },
  rounds: [
    {
      id: "story-pick",
      kind: "name-swap",
      title: { en: "Pick the Story Step", bn: "গল্পের ধাপ বাছুন" },
      goal: {
        en: "Follow the Part 2 timeline: event, background, earlier, link to now, opinion, plan. Pick the form for each step.",
        bn: "Part 2 সময়রেখা ধরে চলুন: ঘটনা, পটভূমি, আগের ঘটনা, এখনের যোগ, মত, পরিকল্পনা। প্রতিটি ধাপের রূপ বাছুন।",
      },
      instruction: { en: "Pick the right form.", bn: "সঠিক রূপ বেছে নিন।" },
      rule: {
        text: {
          en: "Event: Past Simple. Background: was raining. Earlier: had seen. Link: have gone. Opinion: think. Plan: will.",
          bn: "ঘটনা: Past Simple। পটভূমি: was raining। আগের ঘটনা: had seen। যোগ: have gone। মত: think। পরিকল্পনা: will।",
        },
        example: "When we arrived, it was raining heavily.",
        mark: "was raining",
      },
      pick: 8,
      items: STORY_PICK,
    },
    {
      id: "story-trap",
      kind: "sentence-doctor",
      title: { en: "Story Slip Doctor", bn: "Story Slip ডাক্তার" },
      goal: {
        en: "Stories slip into the present. Bangla habits also hide: I live since 2019, I have finished before Aisha came. Cure each one.",
        bn: "গল্প present-এ পিছলে যায়। বাংলার অভ্যাসও লুকিয়ে থাকে: I live since 2019, I have finished before Aisha came। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "Keep a past story past. Earlier past: had + V3. Since reaching now: have, has + V3. Later: will.",
          bn: "অতীতের গল্প অতীত রাখুন। আগের অতীত: had + V3। Since দিয়ে এখন পর্যন্ত: have, has + V3। পরে: will।",
        },
        example: "Abdullah opened the door and then he entered the room.",
        mark: "entered",
      },
      pick: 8,
      items: STORY_TRAP,
    },
    {
      id: "story-talk",
      kind: "talk",
      title: { en: "Story Mix Talk", bn: "Story Mix নিয়ে কথা" },
      goal: {
        en: "Answer like a Part 2 speaker. Read the question, find the step of the story, and type the Subject and the right form. Tap a card if you need help.",
        bn: "Part 2 বক্তার মতো উত্তর দিন। প্রশ্ন পড়ে গল্পের ধাপ চিনুন, আর Subject ও সঠিক রূপ লিখুন। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + the right form.", bn: "Subject + সঠিক রূপ লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and the form the question asks for. The rest of the sentence is ready.",
          bn: "Subject আর প্রশ্ন অনুযায়ী রূপ লিখুন। বাক্যের বাকি অংশ তৈরি আছে।",
        },
        example: "I went to Cox's Bazar last year.",
        mark: "I went",
      },
      pick: 5,
      items: STORY_TALK,
    },
  ],
  learned: [
    { en: "Part 2 timeline: Past Simple story, was or had for background, have for the link to now, then opinion and plan.", bn: "Part 2 সময়রেখা: Past Simple গল্প, পটভূমিতে was বা had, এখনের যোগে have, তারপর মত আর পরিকল্পনা।" },
    { en: "Keep a past story in the past until the time truly changes.", bn: "সময় সত্যিই না বদলানো পর্যন্ত অতীতের গল্প অতীতে রাখুন।" },
    { en: "Since then, so far and a count link the story to now: have gone, have visited.", bn: "Since then, so far আর সংখ্যা গল্পকে এখনের সঙ্গে জোড়ে: have gone, have visited।" },
    { en: "Bangla traps: Last year I go, I live since 2019, then he enters (in a past story).", bn: "বাংলা ফাঁদ: Last year I go, I live since 2019, then he enters (অতীতের গল্পে)।" },
  ],
  realLifeTip: {
    en: "{name}, record a 1 minute Part 2 answer today. Use one past event, one background line, one link to now and one plan.",
    bn: "{name}, আজ ১ মিনিটের একটি Part 2 উত্তর রেকর্ড করুন। একটি অতীতের ঘটনা, একটি পটভূমির লাইন, এখনের একটি যোগ আর একটি পরিকল্পনা ব্যবহার করুন।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Story Sentences", bn: "আমার Story বাক্য" },
    sub: { en: "Choices from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার বেছে নেওয়া বাক্য!" },
  },
};
