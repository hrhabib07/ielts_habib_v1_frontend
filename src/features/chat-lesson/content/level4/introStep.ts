import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE } from "../helpers.ts";

export const LEVEL4_INTRO_STEP: ChatLessonStep = {
  id: "level-4-step-intro",
  missionLabel: "Level 4",
  stepLabel: "Lesson 1",
  title: { en: "Start Here", bn: "এখান থেকে শুরু" },
  guideName: "Gamlish Guide",
  chunks: [
    {
      id: "welcome-level-4",
      title: { en: "Welcome to Level 4", bn: "Level 4-এ স্বাগতম" },
      messages: [
        {
          en: "Welcome back, {name}! In Level 3 you locked **a / an / the**, **this / that**, and **my / his / their**.",
          bn: "স্বাগতম, {name}! Level 3-এ আপনি লক করেছেন **a / an / the**, **this / that**, আর **my / his / their**।",
        },
        {
          en: "Level 4 is about the **small words of place, time, and direction**. Bangla puts them at the end of a word: ঢাকায়, শুক্রবারে, স্কুলে. English puts a separate word **before** the Noun.",
          bn: "Level 4 হলো **স্থান, সময় আর দিকের ছোট শব্দ** নিয়ে। বাংলায় এগুলো শব্দের শেষে বসে: ঢাকায়, শুক্রবারে, স্কুলে। ইংরেজিতে আলাদা একটি শব্দ Noun-এর **আগে** বসে।",
        },
        {
          variant: "example",
          en: "Abdullah lives in Dhaka.\nHe goes to school on Friday.\nMina waits at the bus stop.",
          bn: "Abdullah lives in Dhaka.\nHe goes to school on Friday.\nMina waits at the bus stop.",
          glosses: [
            { text: "in", bn: "-এ / -য় (ভেতরে)", focus: true },
            { text: "to", bn: "-এ / -র দিকে", focus: true },
            { text: "on", bn: "-এ (দিন বা ওপরে)", focus: true },
            { text: "at", bn: "-এ (নির্দিষ্ট জায়গা)", focus: true },
          ],
        },
        {
          en: "Today you will stop guessing **in Friday** or **on Friday**. Short chats, quick games: **in / on / at**, then **to / from**, then **by / with / for**.",
          bn: "আজ থেকে **in Friday** নাকি **on Friday** আন্দাজ করা বন্ধ। ছোট চ্যাট, ছোট গেইম: **in / on / at**, তারপর **to / from**, তারপর **by / with / for**।",
        },
        {
          variant: "remember",
          en: "Level 4 goal: pick the right small word for place, time, and direction. Say in Dhaka, on Friday, go to school.",
          bn: "Level 4-এর লক্ষ্য: স্থান, সময় আর দিকের জন্য সঠিক ছোট শব্দ বেছে নেওয়া। in Dhaka, on Friday, go to school বলুন।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-l4-goal",
          prompt: { en: "What will Level 4 mainly teach?", bn: "Level 4 প্রধানত কী শেখাবে?" },
          options: options(
            [
              "Small words of place, time, and direction: in / on / at, to / from, by / with / for",
              "স্থান, সময় আর দিকের ছোট শব্দ: in / on / at, to / from, by / with / for",
            ],
            [
              "Only long IELTS Writing essays",
              "শুধু লম্বা IELTS Writing essay",
            ],
            [
              "All the tenses, from Past to Future Perfect",
              "Past থেকে Future Perfect পর্যন্ত সব tense",
            ],
          ),
          correctOptionId: "a",
          hint: {
            en: "Look at the tiny words in the example: in Dhaka, on Friday, at the bus stop.",
            bn: "উদাহরণের ছোট শব্দগুলো দেখুন: in Dhaka, on Friday, at the bus stop।",
          },
          explanation: {
            en: "Level 4 trains prepositions: the small words that show where, when, and which way. Tenses come later.",
            bn: "Level 4-এ preposition শেখানো হয়: কোথায়, কখন আর কোন দিকে তা বোঝানোর ছোট শব্দ। Tense আসবে পরে।",
          },
          praise: PRAISE.great,
        },
      ],
    },
  ],
};
