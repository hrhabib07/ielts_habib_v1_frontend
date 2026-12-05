import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground, TalkItem } from "@/src/features/playground/types";
import { fix } from "./continuousHelpers.ts";
import { MIX_HINTS, mixTalk, type PickGuide, type PickRow, pickBuilder, slip } from "./mixHelpers.ts";

type EssayKind = "truth" | "change" | "result" | "closed" | "trend";

const guide = (why: Bilingual): PickGuide => ({ why, trap: why });

const GUIDES: Readonly<Record<EssayKind, PickGuide>> = {
  truth: guide({
    en: "An opinion or general truth takes the Present Simple.",
    bn: "মত বা সাধারণ সত্যে Present Simple।",
  }),
  change: guide({
    en: "A change that reaches now (in recent years, since 2010) takes have or has + V3.",
    bn: "এখন পর্যন্ত আসা পরিবর্তনে (in recent years, since 2010) have বা has + V3।",
  }),
  result: guide({
    en: "A result or prediction takes will. After if, the other part stays in the present.",
    bn: "ফলাফল বা ভবিষ্যদ্বাণীতে will। if-এর পরের অংশ present থাকে।",
  }),
  closed: guide({
    en: "A closed example with a date or a finished time takes Past Simple.",
    bn: "তারিখ বা শেষ হওয়া সময়সহ বন্ধ উদাহরণে Past Simple।",
  }),
  trend: guide({
    en: "A trend happening these days takes am, is or are + V-ing.",
    bn: "আজকাল চলমান প্রবণতায় am, is বা are + V-ing।",
  }),
};

const pick = pickBuilder<EssayKind>(GUIDES);

const PICK_ROWS: readonly PickRow<EssayKind>[] = [
  { id: "people-believe", before: "Many people", answer: "believe", wrong: ["believed", "are believing"], after: "that homework is useful.", kind: "truth", bn: "অনেকে বিশ্বাস করে যে হোমওয়ার্ক উপকারী।" },
  { id: "classes-grown", before: "In recent years, the number of online classes", answer: "has grown", wrong: ["grew", "grows"], after: "rapidly.", kind: "change", bn: "সাম্প্রতিক বছরে অনলাইন ক্লাসের সংখ্যা দ্রুত বেড়েছে।" },
  { id: "students-fall", before: "If schools do not act, students", answer: "will fall", wrong: ["fell", "have fallen"], after: "behind.", kind: "result", bn: "স্কুল ব্যবস্থা না নিলে শিক্ষার্থীরা পিছিয়ে পড়বে।" },
  { id: "schools-moved", before: "In 2020, many schools", answer: "moved", wrong: ["have moved", "move"], after: "online because of the pandemic.", kind: "closed", bn: "২০২০ সালে মহামারির কারণে অনেক স্কুল অনলাইনে গিয়েছিল।" },
  { id: "youth-choosing", before: "More young people", answer: "are choosing", wrong: ["chose", "will choose"], after: "to study abroad these days.", kind: "trend", bn: "আজকাল আরও বেশি তরুণ বিদেশে পড়তে বেছে নিচ্ছে।" },
  { id: "transport-reduces", before: "Public transport", answer: "reduces", wrong: ["reduced", "reduce"], after: "pollution in big cities.", kind: "truth", bn: "গণপরিবহন বড় শহরে দূষণ কমায়।" },
  { id: "phones-changed", before: "Smartphones", answer: "have changed", wrong: ["changed", "change"], after: "the way people communicate since 2010.", kind: "change", bn: "২০১০ সাল থেকে স্মার্টফোন মানুষের যোগাযোগের ধরন বদলে দিয়েছে।" },
  { id: "study-found", before: "A study in 2022", answer: "found", wrong: ["finds", "has found"], after: "that teenagers sleep less.", kind: "closed", bn: "২০২২ সালের একটি গবেষণায় দেখা গেছে কিশোররা কম ঘুমায়।" },
  { id: "robots-will", before: "In the future, robots", answer: "will do", wrong: ["did", "have done"], after: "many boring jobs.", kind: "result", bn: "ভবিষ্যতে রোবট অনেক একঘেয়ে কাজ করবে।" },
  { id: "economy-become", before: "If governments invest in schools, the economy", answer: "will become", wrong: ["became", "has become"], after: "stronger.", kind: "result", bn: "সরকার স্কুলে বিনিয়োগ করলে অর্থনীতি আরও শক্তিশালী হবে।" },
  { id: "education-become", before: "Education", answer: "has become", wrong: ["became", "becomes"], after: "more important than ever.", kind: "change", bn: "শিক্ষা আগের চেয়ে বেশি গুরুত্বপূর্ণ হয়েছে।" },
  { id: "century-lived", before: "A hundred years ago, most people", answer: "lived", wrong: ["live", "have lived"], after: "in villages.", kind: "closed", bn: "একশো বছর আগে বেশিরভাগ মানুষ গ্রামে থাকত।" },
  { id: "firms-hiring", before: "Many firms", answer: "are hiring", wrong: ["hired", "will have hired"], after: "remote workers at the moment.", kind: "trend", bn: "এই মুহূর্তে অনেক প্রতিষ্ঠান দূর থেকে কাজ করা কর্মী নিচ্ছে।" },
  { id: "internet-helps", before: "The internet", answer: "helps", wrong: ["helped", "will helped"], after: "students find information quickly.", kind: "truth", bn: "ইন্টারনেট শিক্ষার্থীদের দ্রুত তথ্য খুঁজতে সাহায্য করে।" },
];

const ESSAY_PICK: NameSwapItem[] = PICK_ROWS.map(pick);

const ESSAY_TRAP: DoctorItem[] = [
  fix("am-believing", "আমি বিশ্বাস করি প্রযুক্তি জীবনকে সহজ করে।", "I am believing that technology makes life easier.", [
    "I believe that technology makes life easier.",
    "I believes that technology makes life easier.",
    "I will believe that technology makes life easier.",
  ], { en: "Believe is a state Verb and an opinion: Present Simple, I believe.", bn: "Believe অবস্থার Verb আর মত: Present Simple, I believe।" }),
  fix("internet-increased", "গত দশ বছরে ইন্টারনেট ব্যবহার অনেক বেড়েছে।", "In the last ten years, internet use increased a lot.", [
    "In the last ten years, internet use has increased a lot.",
    "In the last ten years, internet use will increase a lot.",
    "In the last ten years, internet use increases a lot.",
  ], { en: "A change up to now takes have or has + V3: has increased.", bn: "এখন পর্যন্ত পরিবর্তনে have বা has + V3: has increased।" }),
  fix("schools-have-started", "২০১০ সালে অনেক স্কুল অনলাইন ক্লাস শুরু করেছিল।", "In 2010, many schools have started online classes.", [
    "In 2010, many schools started online classes.",
    "In 2010, many schools start online classes.",
    "In 2010, many schools are starting online classes.",
  ], { en: "2010 is a closed year: Past Simple, started.", bn: "২০১০ একটি শেষ হওয়া বছর: Past Simple, started।" }),
  fix("if-will-not", "সরকার ব্যবস্থা না নিলে দূষণ বাড়বে।", "If the government will not act, pollution will increase.", [
    "If the government does not act, pollution will increase.",
    "If the government will not act, pollution increases.",
    "If the government not acts, pollution will increase.",
  ], { en: "After if, use the present: does not act. The result takes will.", bn: "if-এর পরে present: does not act। ফলাফলে will।" }),
  fix("technology-changes", "প্রযুক্তি সাম্প্রতিক বছরে মানুষের যোগাযোগের ধরন বদলে দিয়েছে।", "Technology changes the way people communicate in recent years.", [
    "Technology has changed the way people communicate in recent years.",
    "Technology will change the way people communicate in recent years.",
    "Technology had changed the way people communicate in recent years.",
  ], { en: "In recent years reaches now: has changed.", bn: "In recent years এখন পর্যন্ত আসে: has changed।" }),
  fix("next-year-shopped", "আগামী বছর আরও মানুষ অনলাইনে কেনাকাটা করবে।", "Next year, more people shopped online.", [
    "Next year, more people will shop online.",
    "Next year, more people have shopped online.",
    "Next year, more people shopping online.",
  ], { en: "Next year is later: will shop.", bn: "Next year পরের সময়: will shop।" }),
  fix("hundred-years-travelled", "একশো বছর আগে মানুষ কম ভ্রমণ করত।", "A hundred years ago, people have travelled less.", [
    "A hundred years ago, people travelled less.",
    "A hundred years ago, people travel less.",
    "A hundred years ago, people will travel less.",
  ], { en: "A hundred years ago is closed: Past Simple.", bn: "A hundred years ago বন্ধ সময়: Past Simple।" }),
  fix("am-thinking", "আমি মনে করি শিক্ষা সবার অধিকার।", "I am thinking that education is a right for everyone.", [
    "I think that education is a right for everyone.",
    "I thought that education is a right for everyone.",
    "I have thought that education is a right for everyone.",
  ], { en: "An opinion in a Task 2 essay takes the Present Simple: I think.", bn: "Task 2-এর মতে Present Simple: I think।" }),
  fix("am-agree", "আমি একমত যে ইন্টারনেট শিক্ষার্থীদের সাহায্য করে।", "I am agree that the internet helps students.", [
    "I agree that the internet helps students.",
    "I agreed that the internet helps students.",
    "I will agree that the internet helps students.",
  ], { en: "Agree is a Verb. No am: I agree.", bn: "Agree একটি Verb। am নয়: I agree।" }),
];

const ESSAY_TALK: TalkItem[] = [
  mixTalk(
    "think-classes",
    { en: "What do you think about online classes? Type I / We + think or believe.", bn: "অনলাইন ক্লাস নিয়ে আপনি কী মনে করেন? I / We + think বা believe লিখুন।" },
    "online classes are useful.",
    ["I think", "We think", "I believe", "We believe"],
    [slip(MIX_HINTS.opinionNow, "i thought", "we thought", "i am thinking", "we are thinking", "i am believing", "we are believing")],
  ),
  mixTalk(
    "changed-ten-years",
    { en: "What has changed in the last ten years? Type Technology / Phones + has or have.", bn: "গত দশ বছরে কী বদলেছে? Technology / Phones + has বা have লিখুন।" },
    "changed our lives.",
    ["Technology has", "Phones have", "The internet has"],
    [
      slip(MIX_HINTS.agreeHave, "technology have", "the internet have", "phones has"),
      slip(MIX_HINTS.linkToNow, "technology had", "phones had", "technology will", "phones will"),
    ],
  ),
  mixTalk(
    "schools-ignore",
    { en: "What will happen if schools ignore the problem? Type Students + will.", bn: "স্কুল সমস্যাটি অগ্রাহ্য করলে কী হবে? Students + will লিখুন।" },
    "fall behind.",
    ["Students will", "They will"],
    [slip(MIX_HINTS.futurePlan, "students fall", "they fall", "students fell", "they fell", "students have", "they have")],
  ),
  mixTalk(
    "what-2020",
    { en: "What happened in 2020? Type Schools / Many schools + the past form.", bn: "২০২০ সালে কী হয়েছিল? Schools / Many schools + অতীতের রূপ লিখুন।" },
    "online classes in 2020.",
    ["Many schools started", "Schools started"],
    [slip(MIX_HINTS.finishedTime, "many schools have started", "schools have started", "many schools start", "schools start")],
  ),
  mixTalk(
    "jobs-these-days",
    { en: "What is happening to jobs these days? Type More people + are.", bn: "আজকাল চাকরির ক্ষেত্রে কী ঘটছে? More people + are লিখুন।" },
    "working from home.",
    ["More people are", "Many people are"],
    [
      slip(MIX_HINTS.agreeBe, "more people is", "many people is"),
      slip(MIX_HINTS.nowInProgress, "more people have", "many people have", "more people were", "many people were"),
    ],
  ),
  mixTalk(
    "english-important",
    { en: "How long has English been important? Type It / English + has been.", bn: "ইংরেজি কতদিন ধরে গুরুত্বপূর্ণ? It / English + has been লিখুন।" },
    "important for decades.",
    ["It has been", "English has been"],
    [slip(MIX_HINTS.linkToNow, "it is", "english is", "it was", "english was")],
  ),
];

export const ESSAY_MIX_PLAYGROUND: Playground = {
  id: "level-9-playground-essay-mix",
  afterStepId: "level-9-step-essay-mix",
  title: { en: "Essay Mix Playground", bn: "Essay Mix প্লেগ্রাউন্ড" },
  topic: { en: "Essay Mix", bn: "Essay Mix" },
  rounds: [
    {
      id: "essay-pick",
      kind: "name-swap",
      title: { en: "Pick the Essay Tool", bn: "Essay হাতিয়ার বাছুন" },
      goal: {
        en: "Task 2 uses four tools: present for truth, have or has + V3 for change, will for results, and past for closed examples. Pick the right one.",
        bn: "Task 2-এ চারটি হাতিয়ার: সত্যে present, পরিবর্তনে have বা has + V3, ফলাফলে will, আর শেষ উদাহরণে past। সঠিকটি বাছুন।",
      },
      instruction: { en: "Pick the right form.", bn: "সঠিক রূপ বেছে নিন।" },
      rule: {
        text: {
          en: "Truth: reduces. Change: has grown. Result: will fall. Closed example in 2020: moved. Trend these days: are choosing.",
          bn: "সত্য: reduces। পরিবর্তন: has grown। ফলাফল: will fall। ২০২০-এর শেষ উদাহরণ: moved। আজকালের প্রবণতা: are choosing।",
        },
        example: "In recent years, the number of online classes has grown rapidly.",
        mark: "has grown",
      },
      pick: 8,
      items: ESSAY_PICK,
    },
    {
      id: "essay-trap",
      kind: "sentence-doctor",
      title: { en: "Essay Slip Doctor", bn: "Essay Slip ডাক্তার" },
      goal: {
        en: "Essay traps: I am agree, if will, in 2010 have started, in recent years without have. Cure each one.",
        bn: "Essay ফাঁদ: I am agree, if will, in 2010 have started, in recent years-এ have না থাকা। প্রতিটি সারান।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: {
          en: "Closed year: Past Simple. Change up to now: have, has + V3. If + present, will. Opinion: I think, I agree.",
          bn: "শেষ বছর: Past Simple। এখন পর্যন্ত পরিবর্তন: have, has + V3। If + present, will। মত: I think, I agree।",
        },
        example: "If schools adapt, students will learn faster.",
        mark: "will learn",
      },
      pick: 8,
      items: ESSAY_TRAP,
    },
    {
      id: "essay-talk",
      kind: "talk",
      title: { en: "Essay Mix Talk", bn: "Essay Mix নিয়ে কথা" },
      goal: {
        en: "Say the line like a Task 2 writer. Read the question, find the job (truth, change, result, closed example), and type the Subject and the right form. Tap a card if you need help.",
        bn: "Task 2 লেখকের মতো লাইনটি বলুন। প্রশ্ন পড়ে কাজটি (সত্য, পরিবর্তন, ফলাফল, শেষ উদাহরণ) চিনুন, আর Subject ও সঠিক রূপ লিখুন। সাহায্য লাগলে কার্ডে ট্যাপ করুন।",
      },
      instruction: { en: "Type Subject + the right form.", bn: "Subject + সঠিক রূপ লিখুন।" },
      rule: {
        text: {
          en: "Type the Subject and the form the question asks for. The rest of the sentence is ready.",
          bn: "Subject আর প্রশ্ন অনুযায়ী রূপ লিখুন। বাক্যের বাকি অংশ তৈরি আছে।",
        },
        example: "Technology has changed our lives.",
        mark: "Technology has",
      },
      pick: 5,
      items: ESSAY_TALK,
    },
  ],
  learned: [
    { en: "Task 2 tools: Present for truth, have or has + V3 for change, will for results, Past Simple for closed examples.", bn: "Task 2 হাতিয়ার: সত্যে Present, পরিবর্তনে have বা has + V3, ফলাফলে will, শেষ উদাহরণে Past Simple।" },
    { en: "After if, use the present: If schools adapt, students will learn faster.", bn: "if-এর পরে present: If schools adapt, students will learn faster।" },
    { en: "Keep each idea stable. Do not jump between past and present without a time change.", bn: "প্রতিটি ধারণা স্থির রাখুন। সময় না বদলালে অতীত আর বর্তমানে লাফাবেন না।" },
    { en: "Bangla traps: I am agree, if it will, in 2010 have started, in recent years without have.", bn: "বাংলা ফাঁদ: I am agree, if it will, in 2010 have started, in recent years-এ have না থাকা।" },
  ],
  realLifeTip: {
    en: "{name}, write one Task 2 paragraph today in three lines: one truth, one change up to now, one result with if and will.",
    bn: "{name}, আজ তিন লাইনে একটি Task 2 অনুচ্ছেদ লিখুন: একটি সত্য, এখন পর্যন্ত একটি পরিবর্তন, আর if ও will দিয়ে একটি ফলাফল।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Essay Sentences", bn: "আমার Essay বাক্য" },
    sub: { en: "Choices from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার বেছে নেওয়া বাক্য!" },
  },
};
