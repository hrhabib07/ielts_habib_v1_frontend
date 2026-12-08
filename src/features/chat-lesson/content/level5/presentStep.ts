import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const PRESENT_STEP: ChatLessonStep = {
  id: "level-5-step-present",
  missionLabel: "Level 5",
  stepLabel: "Lesson 2",
  title: { en: "Present Simple", bn: "Present Simple" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why Present Simple first?", bn: "প্রথমে Present Simple কেন?" },
    text: {
      en: "Most daily talk is about habits and facts: I go to school, we eat rice, birds fly. This lesson covers I, you, we and they. The Verb stays in its plain form. After the notes, play the Present Playground.",
      bn: "প্রতিদিনের বেশিরভাগ কথা অভ্যাস আর সত্য নিয়ে: আমি স্কুলে যাই, আমরা ভাত খাই, পাখি ওড়ে। এই পাঠে I, you, we আর they। Verb তার সাধারণ রূপে থাকে। নোট পড়ে Present Playground খেলুন।",
    },
  },
  chunks: [
    {
      id: "what-is-present",
      title: { en: "What is Present Simple?", bn: "Present Simple কী?" },
      messages: [
        {
          en: "Abdullah texts Yusuf: “I play cricket every Friday.” Aisha: “Every Friday? So it is your habit! 😄”",
          bn: "Abdullah আয়েশাকে লিখল: “I play cricket every Friday।” আয়শা: “প্রতি শুক্রবার? তাহলে এটা তোমার অভ্যাস! 😄”",
        },
        {
          en: "**Present Simple** talks about **habits**, **routines**, and **facts**. It is not only for \"now\". It is for what is usually true.",
          bn: "**Present Simple** বলে **অভ্যাস**, **রুটিন** আর **সত্য** নিয়ে। এটি শুধু \"এখন\"-এর জন্য নয়। যা সাধারণত সত্য, তার জন্য।",
        },
        {
          variant: "example",
          en: "I play cricket every Friday.\nWe eat rice every day.\nRickshaws run on the road.",
          bn: "আমি প্রতি শুক্রবার ক্রিকেট খেলি।\nআমরা প্রতিদিন ভাত খাই।\nরিকশা রাস্তায় চলে।",
          glosses: [
            { text: "play", bn: "খেলি", focus: true },
            { text: "eat", bn: "খাই", focus: true },
            { text: "run", bn: "চলে", focus: true },
            { text: "every", bn: "প্রতি" },
          ],
        },
        {
          en: "The first two are **habits**. The third is a **fact**. All three use the plain Verb.",
          bn: "প্রথম দুটি **অভ্যাস**। তৃতীয়টি **সত্য**। তিনটিতেই Verb সাধারণ রূপে।",
        },
        {
          variant: "remember",
          en: "Present Simple = habits, routines, facts.",
          bn: "Present Simple = অভ্যাস, রুটিন, সত্য।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-prs-1",
          prompt: { en: "When do we use Present Simple?", bn: "কখন Present Simple ব্যবহার করি?" },
          options: options(
            ["For habits and facts", "অভ্যাস আর সত্যের জন্য"],
            ["Only for actions that finished yesterday", "শুধু গতকাল শেষ হওয়া কাজের জন্য"],
            ["Only for one action at this exact second", "শুধু ঠিক এই মুহূর্তের একটি কাজের জন্য"],
          ),
          correctOptionId: "a",
          hint: {
            en: "Think of every Friday and every day.",
            bn: "every Friday আর every day ভাবুন।",
          },
          explanation: {
            en: "Present Simple is for habits, routines, and facts.",
            bn: "Present Simple অভ্যাস, রুটিন আর সত্যের জন্য।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-prs-2",
          prompt: { en: "Which sentence is a habit?", bn: "কোন বাক্যটি অভ্যাস?" },
          options: options(
            ["Abdullah played cricket yesterday."],
            ["We eat rice every day."],
            ["Aisha went to the bazar last night."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "A habit repeats. Look for every day.",
            bn: "অভ্যাস বারবার ঘটে। every day খুঁজুন।",
          },
          explanation: {
            en: "We eat rice every day repeats again and again. It is a habit.",
            bn: "We eat rice every day বারবার ঘটে। এটি অভ্যাস।",
          },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "habits-facts",
      title: { en: "Habit words", bn: "অভ্যাসের শব্দ" },
      messages: [
        {
          en: "Some small words tell you it is a habit. Watch for them.",
          bn: "কিছু ছোট শব্দ বলে দেয় এটি অভ্যাস। এগুলোর দিকে খেয়াল রাখুন।",
        },
        {
          variant: "example",
          en: "Habit words",
          bn: "অভ্যাসের শব্দ",
          table: table(
            [
              { en: "Word", bn: "শব্দ" },
              { en: "Meaning", bn: "অর্থ" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              ["every day", { en: "each day", bn: "প্রতিদিন" }, "We eat rice every day."],
              ["always", { en: "100 percent", bn: "সবসময়" }, "I always drink tea."],
              ["usually", { en: "most days", bn: "সাধারণত" }, "They usually walk to school."],
              ["never", { en: "0 percent", bn: "কখনো না" }, "We never eat fish for breakfast."],
            ],
          ),
        },
        {
          en: "Facts need no habit word: **Birds fly. Fish live in water.**",
          bn: "সত্যের জন্য অভ্যাসের শব্দ লাগে না: **Birds fly. Fish live in water.**",
        },
        {
          variant: "remember",
          en: "every day · always · usually · never = Present Simple clues.",
          bn: "every day · always · usually · never = Present Simple-এর সংকেত।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-hf-1",
          prompt: { en: "Which word is a habit clue?", bn: "কোন শব্দটি অভ্যাসের সংকেত?" },
          options: options(["yesterday"], ["usually"], ["last week"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Which word means most days, again and again?",
            bn: "কোন শব্দের অর্থ বেশিরভাগ দিন, বারবার?",
          },
          explanation: {
            en: "Usually means most days. It signals a habit. Yesterday and last week are finished times.",
            bn: "Usually মানে সাধারণত। এটি অভ্যাসের সংকেত। Yesterday আর last week শেষ হয়ে যাওয়া সময়।",
          },
          praise: PRAISE.wellDone,
        },
        {
          id: "q-hf-2",
          prompt: { en: "We always ___ tea in the evening.", bn: "আমরা সবসময় সন্ধ্যায় চা খাই: We always ___ tea." },
          options: options(["drink"], ["drank"], ["drinking"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Always means a habit. Pick the plain Verb.",
            bn: "Always মানে অভ্যাস। সাধারণ Verb বেছে নিন।",
          },
          explanation: {
            en: "A habit with we takes the plain Verb: we drink.",
            bn: "we-এর সঙ্গে অভ্যাসে সাধারণ Verb: we drink।",
          },
          praise: PRAISE.great,
        },
      ],
    },
    {
      id: "i-you-we-they",
      title: { en: "I · you · we · they", bn: "I · you · we · they" },
      messages: [
        {
          en: "Good news: with **I, you, we, they** the Verb stays plain. No change at all.",
          bn: "সুখবর: **I, you, we, they**-এর সঙ্গে Verb সাধারণ রূপেই থাকে। কোনো বদল নেই।",
        },
        {
          variant: "example",
          en: "Plain Verb with four Subjects",
          bn: "চার Subject-এ সাধারণ Verb",
          table: table(
            [
              { en: "Subject", bn: "Subject" },
              { en: "Verb", bn: "Verb" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              ["I", "play", "I play cricket."],
              ["you", "go", "You go to school."],
              ["we", "eat", "We eat rice."],
              ["they", "live", "They live in Dhaka."],
            ],
          ),
        },
        {
          en: "A plural name works the same: **Rickshaws run. Abdullah and Aisha play.**",
          bn: "বহুবচন নামেও একই: **Rickshaws run. Abdullah and Aisha play.**",
        },
        {
          en: "Bangla changes the Verb for each person: খেলি, খেলো, খেলে. English keeps **one plain Verb** for I, you, we, they.",
          bn: "বাংলায় প্রতিটি পুরুষে Verb বদলায়: খেলি, খেলো, খেলে। ইংরেজিতে I, you, we, they-এর জন্য **একটাই সাধারণ Verb**।",
        },
        {
          variant: "remember",
          en: "I · you · we · they + plain Verb: play, go, eat.",
          bn: "I · you · we · they + সাধারণ Verb: play, go, eat।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-iywt-1",
          prompt: { en: "They ___ cricket every Friday.", bn: "তারা প্রতি শুক্রবার ক্রিকেট খেলে: They ___ cricket." },
          options: options(["play"], ["plays"], ["played"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "They is plural and it is a habit. Pick the plain Verb.",
            bn: "They বহুবচন, আর এটি অভ্যাস। সাধারণ Verb বেছে নিন।",
          },
          explanation: {
            en: "I, you, we, they take the plain Verb: they play.",
            bn: "I, you, we, they সাধারণ Verb নেয়: they play।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-iywt-2",
          prompt: { en: "We ___ to school by rickshaw.", bn: "আমরা রিকশায় স্কুলে যাই: We ___ to school by rickshaw." },
          options: options(["goes"], ["went"], ["go"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: {
            en: "We is a plural Subject. Choose the plain Verb.",
            bn: "We বহুবচন Subject। সাধারণ Verb বেছে নিন।",
          },
          explanation: {
            en: "With we, the plain Verb is go: we go.",
            bn: "we-এর সঙ্গে সাধারণ Verb go: we go।",
          },
          praise: PRAISE.great,
        },
      ],
    },
    {
      id: "present-review",
      title: { en: "Present review", bn: "Present রিভিউ" },
      messages: [
        {
          en: "One Bangla trap: Bangla ends the Verb differently for each person. English **does not**.",
          bn: "একটি বাংলা ফাঁদ: বাংলায় প্রতিটি পুরুষে Verb-এর শেষ আলাদা। ইংরেজিতে **তা নয়**।",
        },
        {
          variant: "example",
          en: "আমি খাই → I eat\nতুমি খাও → you eat\nআমরা খাই → we eat\nতারা খায় → they eat",
          bn: "আমি খাই → I eat\nতুমি খাও → you eat\nআমরা খাই → we eat\nতারা খায় → they eat",
        },
        {
          en: "Four different Bangla endings, one English Verb: **eat**.",
          bn: "চারটি আলাদা বাংলা শেষ, একটাই ইংরেজি Verb: **eat**।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-prr-1",
          prompt: { en: "Pick the English for: আমি প্রতিদিন ভাত খাই।", bn: "ইংরেজি বেছে নিন: আমি প্রতিদিন ভাত খাই।" },
          options: options(["I eats rice every day."], ["I ate rice every day."], ["I eat rice every day."]),
          englishOptions: true,
          correctOptionId: "c",
          hint: {
            en: "It is a habit with I. Which Verb is plain?",
            bn: "I-এর সঙ্গে অভ্যাস। কোন Verb সাধারণ রূপে?",
          },
          explanation: {
            en: "I takes the plain Verb: I eat.",
            bn: "I সাধারণ Verb নেয়: I eat।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-prr-2",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(
            ["You study English every night."],
            ["We plays cricket on Friday."],
            ["They live in Dhaka."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Check the Verb after each Subject. Does we need an -s?",
            bn: "প্রতিটি Subject-এর পরের Verb দেখুন। we-এর কি -s লাগে?",
          },
          explanation: {
            en: "We is plural. It takes the plain Verb: we play.",
            bn: "We বহুবচন। এটি সাধারণ Verb নেয়: we play।",
          },
          praise: PRAISE.exactly,
        },
        {
          id: "q-prr-3",
          prompt: { en: "Which word shows Present Simple?", bn: "কোন শব্দ Present Simple বোঝায়?" },
          sentence: "Abdullah and Aisha usually walk to school.",
          options: options(["usually"], ["school"], ["and"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Find the word that tells how often.",
            bn: "কত ঘন ঘন তা বলা শব্দটি খুঁজুন।",
          },
          explanation: {
            en: "Usually is a habit clue. It points to Present Simple.",
            bn: "Usually অভ্যাসের সংকেত। এটি Present Simple দেখায়।",
          },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
