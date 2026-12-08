import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE } from "../helpers.ts";

export const LEVEL3_INTRO_STEP: ChatLessonStep = {
  id: "level-3-step-intro",
  missionLabel: "Level 3",
  stepLabel: "Lesson 1",
  title: { en: "Start Here", bn: "এখান থেকে শুরু" },
  guideName: "Gamlish Guide",
  chunks: [
    {
      id: "welcome-level-3",
      title: { en: "Welcome to Level 3", bn: "Level 3-এ স্বাগতম" },
      messages: [
        {
          en: "Welcome back, {name}! In Level 2 you met **Nouns**, **Pronouns**, and **am / is / are**.",
          bn: "স্বাগতম, {name}! Level 2-এ আপনি চিনেছেন **Noun**, **Pronoun**, আর **am / is / are**।",
        },
        {
          en: "Level 3 is about the **tiny words that stand before a Noun**. Bangla barely has them. English uses them all day.",
          bn: "Level 3 হলো Noun-এর আগে বসা **ছোট ছোট শব্দ** নিয়ে। বাংলায় এগুলো প্রায় নেই। ইংরেজিতে সারাক্ষণ লাগে।",
        },
        {
          variant: "example",
          en: "Abdullah has a bike.\nThe bike is red.\nThis bike is fast.\nMy bike is old.",
          bn: "আবদুল্লাহর একটি বাইক আছে।\nসেই বাইকটি লাল।\nএই বাইকটি দ্রুত।\nআমার বাইকটি পুরনো।",
          glosses: [
            { text: "a", bn: "একটি", focus: true },
            { text: "The", bn: "সেই / ওই (জানা)", focus: true },
            { text: "This", bn: "এই", focus: true },
            { text: "My", bn: "আমার", focus: true },
          ],
        },
        {
          en: "Today you will lock **a / an / the**, then **this / that / these / those**, then **my / his / their**. No fear. Short chats, quick games.",
          bn: "আজ আপনি লক করবেন **a / an / the**, তারপর **this / that / these / those**, তারপর **my / his / their**। ভয় নেই। ছোট চ্যাট, ছোট গেইম।",
        },
        {
          variant: "remember",
          en: "Level 3 goal: put the right small word before a Noun. Say I am a student, not I am student. Say my book, not me book.",
          bn: "Level 3-এর লক্ষ্য: Noun-এর আগে সঠিক ছোট শব্দটি বসানো। I am a student বলুন, I am student নয়। my book বলুন, me book নয়।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-l3-goal",
          prompt: { en: "What will Level 3 mainly teach?", bn: "Level 3 প্রধানত কী শেখাবে?" },
          options: options(
            [
              "All English tenses, from Past to Future Perfect",
              "Past থেকে Future Perfect পর্যন্ত সব tense",
            ],
            [
              "Small words before Nouns: a / an / the, this / that, my / his / their",
              "Noun-এর আগের ছোট শব্দ: a / an / the, this / that, my / his / their",
            ],
            [
              "Only IELTS Listening spelling tricks",
              "শুধু IELTS Listening-এর বানান কৌশল",
            ],
          ),
          correctOptionId: "b",
          hint: {
            en: "Look at the words that stand right in front of a Noun, like the Noun in “a bike”.",
            bn: "Noun-এর ঠিক সামনে বসা শব্দগুলো দেখুন, যেমন “a bike”-এ bike-এর সামনের শব্দ।",
          },
          explanation: {
            en: "Level 3 trains the small words in front of Nouns. Full tenses come much later.",
            bn: "Level 3 Noun-এর সামনের ছোট শব্দ নিয়ে। পুরো tense অনেক পরে আসবে।",
          },
          praise: PRAISE.great,
        },
      ],
    },
  ],
};
