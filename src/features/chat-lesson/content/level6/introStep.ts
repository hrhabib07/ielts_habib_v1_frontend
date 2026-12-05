import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE } from "../helpers.ts";

export const LEVEL6_INTRO_STEP: ChatLessonStep = {
  id: "level-6-step-intro",
  missionLabel: "Level 6",
  stepLabel: "Lesson 1",
  title: { en: "Start Here", bn: "এখান থেকে শুরু" },
  guideName: "Gamlish Guide",
  chunks: [
    {
      id: "welcome-level-6",
      title: { en: "Welcome to Level 6", bn: "Level 6-এ স্বাগতম" },
      messages: [
        {
          en: "Welcome back, {name}! In Level 5 you learned the **Simple Tenses**: **play, plays, played**. Habits, facts, and finished actions.",
          bn: "স্বাগতম, {name}! Level 5-এ আপনি **Simple Tense** শিখেছেন: **play, plays, played**। অভ্যাস, সত্য আর শেষ হওয়া কাজ।",
        },
        {
          en: "Level 6 is the **Continuous Engine**. Continuous shows an action **in progress**. Bangla does this with ছে and ছিল: খেলছে, খেলছিল. English uses **be + Verb-ing**: **is playing, was playing**.",
          bn: "Level 6 হলো **Continuous Engine**। Continuous দেখায় একটি **চলমান** কাজ। বাংলায় ছে আর ছিল দিয়ে এটি হয়: খেলছে, খেলছিল। ইংরেজিতে **be + Verb-ing**: **is playing, was playing**।",
        },
        {
          variant: "example",
          en: "Abdullah plays cricket every Friday.\nRafi is playing cricket now.",
          bn: "আবদুল্লাহ প্রতি শুক্রবার ক্রিকেট খেলে।\nআবদুল্লাহ এখন ক্রিকেট খেলছে।",
          glosses: [
            { text: "plays", bn: "খেলে (অভ্যাস)", focus: true },
            { text: "is playing", bn: "খেলছে (এখন চলছে)", focus: true },
            { text: "every", bn: "প্রতি" },
            { text: "now", bn: "এখন" },
          ],
        },
        {
          en: "Today you learn four ideas: **Present Continuous** (now), **Past Continuous** (then), **Future Continuous** (later), and **Stative Verbs** that never take -ing, like know, want, need. Short chats, quick games.",
          bn: "আজ চারটি ধারণা শিখবেন: **Present Continuous** (এখন), **Past Continuous** (তখন), **Future Continuous** (পরে), আর **Stative Verb** যা কখনো -ing নেয় না, যেমন know, want, need। ছোট চ্যাট, ছোট গেইম।",
        },
        {
          variant: "remember",
          en: "Level 6 goal: Simple is for habits, facts, and finished actions. Continuous is for actions in progress. Always keep be, and never use -ing with know, want, need.",
          bn: "Level 6-এর লক্ষ্য: Simple অভ্যাস, সত্য আর শেষ কাজের জন্য। Continuous চলমান কাজের জন্য। সবসময় be রাখুন, আর know, want, need-এর সঙ্গে কখনো -ing নয়।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-l6-goal",
          prompt: { en: "What will Level 6 mainly teach?", bn: "Level 6 প্রধানত কী শেখাবে?" },
          options: options(
            [
              "Continuous tenses: be + -ing for actions in progress now, then, and later",
              "Continuous tense: এখন, তখন আর পরে চলমান কাজের জন্য be + -ing",
            ],
            [
              "Simple tenses: habits and finished actions only",
              "শুধু Simple tense: অভ্যাস আর শেষ হওয়া কাজ",
            ],
            [
              "Only the small words in, on, at, to, from",
              "শুধু in, on, at, to, from-এর মতো ছোট শব্দ",
            ],
          ),
          correctOptionId: "a",
          hint: {
            en: "Look at the example: is playing for now. Which pattern has -ing?",
            bn: "উদাহরণ দেখুন: now-র জন্য is playing। কোন প্যাটার্নে -ing আছে?",
          },
          explanation: {
            en: "Level 6 teaches Continuous: be + Verb-ing for an action in progress. Simple tenses were Level 5.",
            bn: "Level 6-এ Continuous শেখানো হয়: চলমান কাজের জন্য be + Verb-ing। Simple tense ছিল Level 5-এ।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-l6-progress",
          prompt: { en: "Which sentence shows an action in progress?", bn: "কোন বাক্যটি চলমান কাজ দেখায়?" },
          options: options(
            ["Abdullah plays cricket every Friday."],
            ["Abdullah is playing cricket now."],
            ["Abdullah played cricket yesterday."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Find be + Verb-ing and the word now.",
            bn: "be + Verb-ing আর now শব্দটি খুঁজুন।",
          },
          explanation: {
            en: "Is playing with now shows an action in progress. Plays is a habit and played is finished.",
            bn: "now-সহ is playing চলমান কাজ দেখায়। Plays অভ্যাস আর played শেষ হওয়া কাজ।",
          },
          praise: PRAISE.correct,
        },
      ],
    },
  ],
};
