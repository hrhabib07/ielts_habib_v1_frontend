import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const PAIRS_STEP: ChatLessonStep = {
  id: "level-4-step-pairs",
  missionLabel: "Level 4",
  stepLabel: "Lesson 5",
  title: { en: "By · With · For", bn: "By · With · For" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Small words with a job", bn: "কাজের ছোট শব্দ" },
    text: {
      en: "Some small words do not show place or time. They show how you travel (by), what you use (with), and why or for whom (for). A few words also come in fixed pairs: good at, interested in.",
      bn: "কিছু ছোট শব্দ স্থান বা সময় দেখায় না। এরা দেখায় কীভাবে যান (by), কী দিয়ে করেন (with), আর কেন বা কার জন্য (for)। কিছু শব্দ আবার স্থির জোড়ায় আসে: good at, interested in।",
    },
  },
  chunks: [
    {
      id: "by-travel",
      title: { en: "By + travel", bn: "By + যাতায়াত" },
      messages: [
        {
          en: "Aisha: “How do you go to school?” Abdullah: “By rickshaw!”",
          bn: "আয়শা: “তুমি কীভাবে স্কুলে যাও?” Abdullah: “By rickshaw!”",
        },
        {
          en: "For a way of travel, use **by + vehicle**. Bangla says রিকশায়, বাসে, ট্রেনে. English says **by**.",
          bn: "যাতায়াতের মাধ্যমের জন্য **by + যানবাহন**। বাংলায় রিকশায়, বাসে, ট্রেনে। ইংরেজিতে **by**।",
        },
        {
          variant: "example",
          en: "Abdullah goes to school by rickshaw.\nMina comes by bus.\nWe go to Sylhet by train.\nAbdur Rahman goes to the bazar on foot.",
          bn: "আবদুল্লাহ রিকশায় স্কুলে যায়।\nআয়শা বাসে আসে।\nআমরা ট্রেনে সিলেট যাই।\nইউসুফ হেঁটে বাজারে যায়।",
          glosses: [
            { text: "by", bn: "-এ করে (যানবাহনে)", focus: true },
            { text: "on foot", bn: "হেঁটে", focus: true },
            { text: "rickshaw", bn: "রিকশা" },
            { text: "train", bn: "ট্রেন" },
          ],
        },
        {
          en: "Notice: **by rickshaw**, not by a rickshaw. No a / an and no the. The one exception is **on foot**.",
          bn: "খেয়াল করুন: **by rickshaw**, by a rickshaw নয়। a / an বা the বসে না। একমাত্র ব্যতিক্রম **on foot**।",
        },
        {
          variant: "remember",
          en: "by bus · by rickshaw · by train · by boat · on foot.",
          bn: "by bus · by rickshaw · by train · by boat · on foot।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-bt-1",
          prompt: { en: "Aisha goes to school ___ rickshaw.", bn: "আয়শা রিকশায় স্কুলে যায়: Aisha goes to school ___ rickshaw।" },
          options: options(["with"], ["by"], ["for"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Which small word shows the way of travel?", bn: "যাতায়াতের মাধ্যম বোঝাতে কোন ছোট শব্দ?" },
          explanation: { en: "A vehicle takes by: by rickshaw.", bn: "যানবাহনের সঙ্গে by: by rickshaw।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-bt-2",
          prompt: { en: "Pick the correct phrase.", bn: "সঠিক phrase-টি বেছে নিন।" },
          options: options(["by foot"], ["on foot"], ["by a foot"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Walking is the one way of travel that breaks the by pattern.", bn: "হাঁটা হলো যাতায়াতের একমাত্র উপায়, যা by-এর নিয়ম ভাঙে।" },
          explanation: { en: "We say on foot, as a fixed chunk.", bn: "আমরা একসঙ্গে বলি on foot।" },
          praise: PRAISE.great,
        },
      ],
    },
    {
      id: "with-for",
      title: { en: "With and for", bn: "With আর for" },
      messages: [
        {
          en: "Abdullah writes **with** a pen. Abdullah studies **for** the exam. Two small words, two jobs.",
          bn: "Abdullah কলম **দিয়ে** (**with**) লেখে। Abdullah পরীক্ষার **জন্য** (**for**) পড়ে। দুটি ছোট শব্দ, দুটি কাজ।",
        },
        {
          variant: "example",
          en: "Abdullah writes with a pen.\nMina plays cricket with her friends.\nThis gift is for my mother.\nMina studies for the exam.",
          bn: "আবদুল্লাহ কলম দিয়ে লেখে।\nআয়শা বন্ধুদের সঙ্গে ক্রিকেট খেলে।\nএই উপহার আমার মায়ের জন্য।\nআয়শা পরীক্ষার জন্য পড়ে।",
          glosses: [
            { text: "with", bn: "দিয়ে / সঙ্গে", focus: true },
            { text: "for", bn: "জন্য", focus: true },
            { text: "gift", bn: "উপহার" },
            { text: "exam", bn: "পরীক্ষা" },
          ],
        },
        {
          en: "**With** = using a thing, or together with a person. **For** = for a person, or for a purpose.",
          bn: "**With** = কোনো জিনিস দিয়ে, বা কারও সঙ্গে। **For** = কারও জন্য, বা কোনো উদ্দেশ্যে।",
        },
        {
          variant: "remember",
          en: "with a pen · with my friend · for my mother · for study.",
          bn: "with a pen · with my friend · for my mother · for study।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-wf-1",
          prompt: { en: "Abdullah cuts the mango ___ a knife.", bn: "আবদুল্লাহ ছুরি দিয়ে আম কাটে: Abdullah cuts the mango ___ a knife।" },
          options: options(["for"], ["by"], ["with"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "The knife is the tool Abdullah uses.", bn: "ছুরি হলো সেই হাতিয়ার, যা আবদুল্লাহ ব্যবহার করে।" },
          explanation: { en: "A tool you use takes with: with a knife.", bn: "ব্যবহার করা হাতিয়ারের সঙ্গে with: with a knife।" },
          praise: PRAISE.right,
        },
        {
          id: "q-wf-2",
          prompt: { en: "Aisha bought a book ___ her sister.", bn: "আয়শা তার বোনের জন্য একটি বই কিনল: Aisha bought a book ___ her sister।" },
          options: options(["for"], ["with"], ["by"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "Her sister receives the book. Who is it meant for?", bn: "বইটি পাবে তার বোন। এটি কার উদ্দেশে?" },
          explanation: { en: "The person it is meant for takes for: for her sister.", bn: "যার উদ্দেশে, তার সঙ্গে for: for her sister।" },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "fixed-pairs",
      title: { en: "Fixed pairs", bn: "স্থির জোড়া" },
      messages: [
        {
          en: "Some words always travel with one small word. Learn them as **one chunk**, do not translate word by word.",
          bn: "কিছু শব্দ সবসময় একটি নির্দিষ্ট ছোট শব্দের সঙ্গে চলে। এদের **একসঙ্গে** শিখুন, শব্দে শব্দে অনুবাদ করবেন না।",
        },
        {
          variant: "example",
          en: "Fixed pairs",
          bn: "স্থির জোড়া",
          table: table(
            [
              { en: "Pair", bn: "জোড়া" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              ["good at", "Aisha is good at English."],
              ["interested in", "Abdullah is interested in cricket."],
              ["depend on", "Children depend on their parents."],
              ["afraid of", "She is afraid of snakes."],
              ["wait for", "We wait for the bus."],
            ],
          ),
        },
        {
          variant: "remember",
          en: "good at · interested in · depend on · afraid of · wait for.",
          bn: "good at · interested in · depend on · afraid of · wait for।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-fp-1",
          prompt: { en: "Aisha is good ___ English.", bn: "আয়শা ইংরেজিতে ভালো: Aisha is good ___ English।" },
          options: options(["in"], ["at"], ["on"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Bangla says ইংরেজিতে, but English has one fixed partner for good.", bn: "বাংলায় ইংরেজিতে, কিন্তু ইংরেজিতে good-এর একটি স্থির সঙ্গী আছে।" },
          explanation: { en: "The pair is good at.", bn: "জোড়াটি good at।" },
          praise: PRAISE.excellent,
        },
        {
          id: "q-fp-2",
          prompt: { en: "Children depend ___ their parents.", bn: "শিশুরা বাবা-মায়ের ওপর নির্ভর করে: Children depend ___ their parents।" },
          options: options(["on"], ["of"], ["at"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "Bangla says ওপর. Think of leaning on something.", bn: "বাংলায় ওপর। কিছুর ওপর ভর দেওয়ার কথা ভাবুন।" },
          explanation: { en: "The pair is depend on.", bn: "জোড়াটি depend on।" },
          praise: PRAISE.great,
        },
      ],
    },
    {
      id: "pairs-review",
      title: { en: "Pairs review", bn: "জোড়া রিভিউ" },
      messages: [
        {
          en: "Last mix before the game. **By** = vehicle. **With** = tool or company. **For** = person or purpose. Then the fixed pairs.",
          bn: "গেইমের আগে শেষ মিশ্রণ। **By** = যানবাহন। **With** = হাতিয়ার বা সঙ্গী। **For** = ব্যক্তি বা উদ্দেশ্য। তারপর স্থির জোড়া।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pr-1",
          prompt: { en: "We go to Sylhet ___ train.", bn: "আমরা ট্রেনে সিলেট যাই: We go to Sylhet ___ train।" },
          options: options(["by"], ["with"], ["for"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "A train is a way of travel.", bn: "ট্রেন যাতায়াতের একটি মাধ্যম।" },
          explanation: { en: "A vehicle takes by: by train.", bn: "যানবাহনের সঙ্গে by: by train।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-pr-2",
          prompt: { en: "Abdullah is interested ___ cricket.", bn: "আবদুল্লাহ ক্রিকেটে আগ্রহী: Abdullah is interested ___ cricket।" },
          options: options(["on"], ["at"], ["in"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "Interested has one fixed partner. Think of being inside a topic.", bn: "Interested-এর একটি স্থির সঙ্গী আছে। কোনো বিষয়ের ভেতরে থাকার কথা ভাবুন।" },
          explanation: { en: "The pair is interested in.", bn: "জোড়াটি interested in।" },
          praise: PRAISE.great,
        },
        {
          id: "q-pr-3",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(
            ["Aisha plays with her friends."],
            ["Abdullah goes to school by a rickshaw."],
            ["This gift is for my mother."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Check the vehicle phrase. Does it want a small word like a?", bn: "যানবাহনের phrase দেখুন। এতে কি a-এর মতো ছোট শব্দ লাগে?" },
          explanation: { en: "By + vehicle has no a / an: by rickshaw.", bn: "By + যানবাহনে a / an বসে না: by rickshaw।" },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
