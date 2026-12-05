import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE } from "../helpers.ts";

export const LEVEL7_INTRO_STEP: ChatLessonStep = {
  id: "level-7-step-intro",
  missionLabel: "Level 7",
  stepLabel: "Lesson 1",
  title: { en: "Start Here", bn: "এখান থেকে শুরু" },
  guideName: "Gamlish Guide",
  chunks: [
    {
      id: "welcome-level-7",
      title: { en: "Welcome to Level 7", bn: "Level 7-এ স্বাগতম" },
      messages: [
        {
          en: "Welcome back, {name}! In Level 6 you learned the **Continuous Tenses**: **is playing, was playing, will be playing**. Actions in progress.",
          bn: "স্বাগতম, {name}! Level 6-এ আপনি **Continuous Tense** শিখেছেন: **is playing, was playing, will be playing**। চলমান কাজ।",
        },
        {
          en: "Level 7 is the **Perfect Engine**. Perfect links two times. Bangla does this with ছি, ছিলাম and ফেলব: করেছি, করেছিলাম, করে ফেলব. English uses **have, has, had, will have + the past participle (V3)**.",
          bn: "Level 7 হলো **Perfect Engine**। Perfect দুটি সময়কে জোড়া লাগায়। বাংলায় ছি, ছিলাম আর ফেলব দিয়ে এটি হয়: করেছি, করেছিলাম, করে ফেলব। ইংরেজিতে **have, has, had, will have + past participle (V3)**।",
        },
        {
          variant: "example",
          en: "I have finished my homework.\nI had finished before Abdullah came.\nI will have finished by nine.",
          bn: "আমি আমার হোমওয়ার্ক শেষ করেছি।\nআবদুল্লাহ আসার আগেই আমি শেষ করেছিলাম।\nনয়টার মধ্যে আমি শেষ করে ফেলব।",
          glosses: [
            { text: "have finished", bn: "শেষ করেছি (এখন পর্যন্ত)", focus: true },
            { text: "had finished", bn: "শেষ করেছিলাম (আগের অতীত)", focus: true },
            { text: "will have finished", bn: "শেষ করে ফেলব (ভবিষ্যতের সময়ের মধ্যে)", focus: true },
            { text: "homework", bn: "হোমওয়ার্ক" },
          ],
        },
        {
          en: "Today you learn four ideas: **Present Perfect** (life so far), **Past Perfect** (before another past), **Future Perfect** (done by a future point), and the big trap: **Perfect vs Past Simple**. Short chats, quick games.",
          bn: "আজ চারটি ধারণা শিখবেন: **Present Perfect** (এখন পর্যন্ত জীবন), **Past Perfect** (আরেকটি অতীতের আগে), **Future Perfect** (ভবিষ্যতের একটি সময়ের মধ্যে শেষ), আর বড় ফাঁদ: **Perfect vs Past Simple**। ছোট চ্যাট, ছোট গেইম।",
        },
        {
          variant: "remember",
          en: "Level 7 goal: have, has, had, will have + V3. Perfect connects times. With a finished time like yesterday, use Past Simple instead.",
          bn: "Level 7-এর লক্ষ্য: have, has, had, will have + V3। Perfect সময়কে জোড়া লাগায়। yesterday-র মতো শেষ হওয়া সময় থাকলে Past Simple ব্যবহার করুন।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-l7-goal",
          prompt: { en: "What will Level 7 mainly teach?", bn: "Level 7 প্রধানত কী শেখাবে?" },
          options: options(
            [
              "Perfect tenses: have, has, had, will have + the past participle",
              "Perfect tense: have, has, had, will have + past participle (V3)",
            ],
            [
              "Continuous tenses: be + -ing only",
              "শুধু Continuous tense: be + -ing",
            ],
            [
              "Only the small words in, on, at, to, from",
              "শুধু in, on, at, to, from-এর মতো ছোট শব্দ",
            ],
          ),
          correctOptionId: "a",
          hint: {
            en: "Look at the examples: have finished, had finished, will have finished. What follows the helper?",
            bn: "উদাহরণ দেখুন: have finished, had finished, will have finished। সাহায্যকারী শব্দের পরে কী আসে?",
          },
          explanation: {
            en: "Level 7 teaches Perfect: a helper (have, has, had, will have) + V3. Continuous was Level 6.",
            bn: "Level 7-এ Perfect শেখানো হয়: সাহায্যকারী শব্দ (have, has, had, will have) + V3। Continuous ছিল Level 6-এ।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-l7-form",
          prompt: { en: "Which sentence uses a Perfect tense?", bn: "কোন বাক্যে Perfect tense আছে?" },
          options: options(
            ["Abdullah is playing cricket now."],
            ["Abdullah has played cricket many times."],
            ["Abdullah plays cricket every Friday."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Find have or has followed by a V3 word.",
            bn: "have বা has-এর পরে V3 শব্দ খুঁজুন।",
          },
          explanation: {
            en: "Has played is has + V3: Present Perfect. Is playing is Continuous and plays is Simple.",
            bn: "Has played মানে has + V3: Present Perfect। Is playing Continuous আর plays Simple।",
          },
          praise: PRAISE.correct,
        },
      ],
    },
  ],
};
