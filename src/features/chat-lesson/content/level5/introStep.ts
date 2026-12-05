import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE } from "../helpers.ts";

export const LEVEL5_INTRO_STEP: ChatLessonStep = {
  id: "level-5-step-intro",
  missionLabel: "Level 5",
  stepLabel: "Lesson 1",
  title: { en: "Start Here", bn: "এখান থেকে শুরু" },
  guideName: "Gamlish Guide",
  chunks: [
    {
      id: "welcome-level-5",
      title: { en: "Welcome to Level 5", bn: "Level 5-এ স্বাগতম" },
      messages: [
        {
          en: "Welcome back, {name}! In Level 4 you learned the small words: **in / on / at**, **to / from**, **by / with / for**.",
          bn: "স্বাগতম, {name}! Level 4-এ আপনি ছোট শব্দগুলো শিখেছেন: **in / on / at**, **to / from**, **by / with / for**।",
        },
        {
          en: "Level 5 is about the **Simple Tenses**. A tense shows **when** something happens. Bangla changes the Verb ending: খেলে, খেলল. English changes the Verb too: **play, plays, played**.",
          bn: "Level 5 হলো **Simple Tense** নিয়ে। Tense দেখায় কাজটি **কখন** ঘটে। বাংলায় Verb-এর শেষ বদলায়: খেলে, খেলল। ইংরেজিতেও Verb বদলায়: **play, plays, played**।",
        },
        {
          variant: "example",
          en: "Abdullah plays cricket every Friday.\nRafi played cricket yesterday.",
          bn: "আবদুল্লাহ প্রতি শুক্রবার ক্রিকেট খেলে।\nআবদুল্লাহ গতকাল ক্রিকেট খেলেছিল।",
          glosses: [
            { text: "plays", bn: "খেলে (অভ্যাস)", focus: true },
            { text: "played", bn: "খেলেছিল (শেষ হয়ে গেছে)", focus: true },
            { text: "every", bn: "প্রতি" },
            { text: "yesterday", bn: "গতকাল" },
          ],
        },
        {
          en: "Today you learn two simple ideas: **habits and facts** (Present Simple) and **finished actions** (Past Simple). Short chats, quick games: Present, then **he / she + s**, then **do / does**, then Past.",
          bn: "আজ দুটি সহজ ধারণা শিখবেন: **অভ্যাস আর সত্য** (Present Simple) এবং **শেষ হয়ে যাওয়া কাজ** (Past Simple)। ছোট চ্যাট, ছোট গেইম: Present, তারপর **he / she + s**, তারপর **do / does**, তারপর Past।",
        },
        {
          variant: "remember",
          en: "Level 5 goal: say habits in the Present (I play, he plays) and finished actions in the Past (he played, we went).",
          bn: "Level 5-এর লক্ষ্য: অভ্যাস Present-এ বলা (I play, he plays) আর শেষ হওয়া কাজ Past-এ বলা (he played, we went)।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-l5-goal",
          prompt: { en: "What will Level 5 mainly teach?", bn: "Level 5 প্রধানত কী শেখাবে?" },
          options: options(
            [
              "Simple tenses: habits and facts in the Present, finished actions in the Past",
              "Simple tense: Present-এর অভ্যাস আর সত্য, Past-এর শেষ হওয়া কাজ",
            ],
            [
              "Continuous tenses: actions happening right now with -ing",
              "Continuous tense: এখন ঘটছে এমন কাজ, -ing দিয়ে",
            ],
            [
              "Only the small words in, on, at, to, from",
              "শুধু in, on, at, to, from-এর মতো ছোট শব্দ",
            ],
          ),
          correctOptionId: "a",
          hint: {
            en: "Look at the example: plays for every Friday, played for yesterday. Is there any -ing word?",
            bn: "উদাহরণ দেখুন: every Friday-র জন্য plays, yesterday-র জন্য played। কোনো -ing শব্দ আছে কি?",
          },
          explanation: {
            en: "Level 5 teaches the simple Present and the simple Past. Continuous tenses with -ing come later.",
            bn: "Level 5-এ সহজ Present আর সহজ Past শেখানো হয়। -ing দিয়ে Continuous tense আসবে পরে।",
          },
          praise: PRAISE.great,
        },
      ],
    },
  ],
};
