import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE } from "../helpers.ts";

export const LEVEL8_INTRO_STEP: ChatLessonStep = {
  id: "level-8-step-intro",
  missionLabel: "Level 8",
  stepLabel: "Lesson 1",
  title: { en: "Start Here", bn: "এখান থেকে শুরু" },
  guideName: "Gamlish Guide",
  chunks: [
    {
      id: "welcome-level-8",
      title: { en: "Welcome to Level 8", bn: "Level 8-এ স্বাগতম" },
      messages: [
        {
          en: "Welcome back, {name}! In Level 7 you learned the **Perfect Tenses**: **have, has, had + V3**. Results and links between times.",
          bn: "স্বাগতম, {name}! Level 7-এ আপনি **Perfect Tense** শিখেছেন: **have, has, had + V3**। ফলাফল আর সময়ের সংযোগ।",
        },
        {
          en: "Level 8 is the **Perfect Continuous Engine**. It adds **duration**: how long. Bangla says আমি দুই ঘণ্টা ধরে অপেক্ষা করছি and সকাল থেকে খেলছে. English uses **have, has, had + been + V-ing**.",
          bn: "Level 8 হলো **Perfect Continuous Engine**। এটি যোগ করে **সময়ের দৈর্ঘ্য**: কতক্ষণ ধরে। বাংলায় বলি আমি দুই ঘণ্টা ধরে অপেক্ষা করছি আর সকাল থেকে খেলছে। ইংরেজিতে **have, has, had + been + V-ing**।",
        },
        {
          variant: "example",
          en: "I have been waiting for two hours.\nRafi has been playing cricket since morning.\nWe had been studying before the power went off.",
          bn: "আমি দুই ঘণ্টা ধরে অপেক্ষা করছি।\nআবদুল্লাহ সকাল থেকে ক্রিকেট খেলছে।\nবিদ্যুৎ যাওয়ার আগে আমরা পড়ছিলাম।",
          glosses: [
            { text: "have been waiting", bn: "অপেক্ষা করছি (এখন পর্যন্ত)", focus: true },
            { text: "has been playing", bn: "খেলছে (সকাল থেকে)", focus: true },
            { text: "had been studying", bn: "পড়ছিলাম (আগের অতীতে)", focus: true },
            { text: "for two hours", bn: "দুই ঘণ্টা ধরে" },
            { text: "since morning", bn: "সকাল থেকে" },
          ],
        },
        {
          en: "Today you learn four ideas: **Present Perfect Continuous** (how long up to now), **since and for** (point or length), **Past Perfect Continuous** (how long before a past moment), and the big trap: **duration vs Perfect Simple**. Short chats, quick games.",
          bn: "আজ চারটি ধারণা শিখবেন: **Present Perfect Continuous** (এখন পর্যন্ত কতক্ষণ), **since আর for** (শুরুর সময় বা দৈর্ঘ্য), **Past Perfect Continuous** (অতীতের একটি মুহূর্ত পর্যন্ত কতক্ষণ), আর বড় ফাঁদ: **duration vs Perfect Simple**। ছোট চ্যাট, ছোট গেইম।",
        },
        {
          variant: "remember",
          en: "Level 8 goal: have, has, had + been + V-ing. Perfect Continuous shows how long. Better: I have been waiting for two hours.",
          bn: "Level 8-এর লক্ষ্য: have, has, had + been + V-ing। Perfect Continuous দেখায় কতক্ষণ ধরে। ভালো রূপ: I have been waiting for two hours।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-l8-goal",
          prompt: { en: "What will Level 8 mainly teach?", bn: "Level 8 প্রধানত কী শেখাবে?" },
          options: options(
            [
              "Perfect Continuous: have, has, had + been + V-ing for duration",
              "Perfect Continuous: have, has, had + been + V-ing (কতক্ষণ ধরে)",
            ],
            [
              "Only the small words in, on, at, to, from",
              "শুধু in, on, at, to, from-এর মতো ছোট শব্দ",
            ],
            [
              "Only the Simple tense: plays, played",
              "শুধু Simple tense: plays, played",
            ],
          ),
          correctOptionId: "a",
          hint: {
            en: "Look at the examples: have been waiting, has been playing, had been studying. What do all three share?",
            bn: "উদাহরণ দেখুন: have been waiting, has been playing, had been studying। তিনটিতে কোন অংশ এক?",
          },
          explanation: {
            en: "Level 8 teaches Perfect Continuous: a helper (have, has, had) + been + V-ing, to show how long.",
            bn: "Level 8-এ Perfect Continuous শেখানো হয়: সাহায্যকারী শব্দ (have, has, had) + been + V-ing, কতক্ষণ ধরে বোঝাতে।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-l8-form",
          prompt: { en: "Which sentence shows duration with Perfect Continuous?", bn: "কোন বাক্যে Perfect Continuous দিয়ে কতক্ষণ ধরে বোঝানো হয়েছে?" },
          options: options(
            ["Abdullah plays cricket every Friday."],
            ["Abdullah has been playing cricket since morning."],
            ["Abdullah played cricket yesterday."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Find have or has, then been, then a word ending in -ing.",
            bn: "have বা has খুঁজুন, তারপর been, তারপর -ing দিয়ে শেষ হওয়া শব্দ।",
          },
          explanation: {
            en: "Has been playing is has + been + V-ing. Plays is Simple and played is Past Simple.",
            bn: "Has been playing মানে has + been + V-ing। Plays Simple আর played Past Simple।",
          },
          praise: PRAISE.correct,
        },
      ],
    },
  ],
};
