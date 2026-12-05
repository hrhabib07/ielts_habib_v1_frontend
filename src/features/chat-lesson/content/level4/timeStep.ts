import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const TIME_STEP: ChatLessonStep = {
  id: "level-4-step-time",
  missionLabel: "Level 4",
  stepLabel: "Lesson 3",
  title: { en: "Time · in on at", bn: "সময় · in on at" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Same words, new job", bn: "একই শব্দ, নতুন কাজ" },
    text: {
      en: "You already know in, on, at for places. They also work for time. The picture changes: long time, one day, one exact moment.",
      bn: "স্থানের জন্য in, on, at আপনি আগেই শিখেছেন। সময়ের জন্যও এরাই কাজ করে। শুধু ছবি বদলায়: লম্বা সময়, একটি দিন, একটি নির্দিষ্ট মুহূর্ত।",
    },
  },
  chunks: [
    {
      id: "time-map",
      title: { en: "Time map", bn: "সময়ের মানচিত্র" },
      messages: [
        {
          en: "Abdullah: “When is the match?” Aisha: “On Friday, at 4 o'clock, in December!” Three small words, three sizes of time.",
          bn: "Abdullah: “ম্যাচ কখন?” আয়শা: “On Friday, at 4 o'clock, in December!” তিনটি ছোট শব্দ, সময়ের তিনটি মাপ।",
        },
        {
          variant: "example",
          en: "Time map",
          bn: "সময়ের ছক",
          table: table(
            [
              { en: "Word", bn: "শব্দ" },
              { en: "Use for", bn: "কখন লাগে" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              ["in", { en: "months, years, seasons", bn: "মাস, বছর, ঋতু" }, "in May, in 2026, in winter"],
              ["on", { en: "days and dates", bn: "বার আর তারিখ" }, "on Friday, on 16 December"],
              ["at", { en: "clock time", bn: "ঘড়ির সময়" }, "at 5 o'clock, at noon"],
            ],
          ),
        },
        {
          variant: "remember",
          en: "in = long time · on = one day · at = exact time.",
          bn: "in = লম্বা সময় · on = একটি দিন · at = নির্দিষ্ট সময়।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-tm-1",
          prompt: { en: "Victory Day is ___ 16 December.", bn: "বিজয় দিবস ১৬ ডিসেম্বর: Victory Day is ___ 16 December।" },
          options: options(["in"], ["on"], ["at"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "It is one exact date. Dates behave like days.", bn: "এটি একটি নির্দিষ্ট তারিখ। তারিখ আর বার একই নিয়মে চলে।" },
          explanation: { en: "Days and dates take on: on 16 December.", bn: "বার আর তারিখের সঙ্গে on: on 16 December।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-tm-2",
          prompt: { en: "Aisha's class starts ___ 9 o'clock.", bn: "আয়েশার ক্লাস ৯টায় শুরু হয়: Aisha's class starts ___ 9 o'clock।" },
          options: options(["at"], ["in"], ["on"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "A clock time is one exact moment.", bn: "ঘড়ির সময় একটি নির্দিষ্ট মুহূর্ত।" },
          explanation: { en: "Clock time takes at: at 9 o'clock.", bn: "ঘড়ির সময়ের সঙ্গে at: at 9 o'clock।" },
          praise: PRAISE.great,
        },
      ],
    },
    {
      id: "bangla-time-trap",
      title: { en: "Bangla time trap", bn: "বাংলা সময়ের ফাঁদ" },
      messages: [
        {
          en: "Abdullah texts: “See you in Friday!” Aisha: “On Friday! 😄”",
          bn: "Abdullah লিখল: “See you in Friday!” আয়শা: “On Friday! 😄”",
        },
        {
          en: "Bangla uses **-এ** for every time: শুক্রবারে, জুনে, ৬টায়. So learners pick one English word for all. But English has three.",
          bn: "বাংলায় সব সময়ের জন্য **-এ**: শুক্রবারে, জুনে, ৬টায়। তাই অনেকে ইংরেজিতেও একটি শব্দই বসায়। কিন্তু ইংরেজিতে তিনটি।",
        },
        {
          variant: "example",
          en: "Fix the trap",
          bn: "ফাঁদ ঠিক করুন",
          table: table(
            [
              { en: "Bangla", bn: "বাংলা" },
              { en: "Wrong", bn: "ভুল" },
              { en: "Right", bn: "ঠিক" },
            ],
            [
              ["শুক্রবারে", "in Friday", "on Friday"],
              ["জুনে", "on June", "in June"],
              ["৬টায়", "in 6 o'clock", "at 6 o'clock"],
            ],
            [1],
          ),
        },
        {
          variant: "remember",
          en: "শুক্রবারে → on Friday. Never in Friday.",
          bn: "শুক্রবারে → on Friday। কখনো in Friday নয়।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-btt-1",
          prompt: { en: "Pick the English for: আমরা শুক্রবারে ক্রিকেট খেলি।", bn: "ইংরেজি বেছে নিন: আমরা শুক্রবারে ক্রিকেট খেলি।" },
          options: options(
            ["We play cricket in Friday."],
            ["We play cricket on Friday."],
            ["We play cricket at Friday."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Friday is a day of the week. Which word do days take?", bn: "শুক্রবার সপ্তাহের একটি বার। বারের সঙ্গে কোন শব্দ বসে?" },
          explanation: { en: "A day takes on: on Friday.", bn: "বারের সঙ্গে on: on Friday।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-btt-2",
          prompt: { en: "Mangoes are sweet ___ June.", bn: "জুনে আম মিষ্টি হয়: Mangoes are sweet ___ June।" },
          options: options(["on"], ["in"], ["at"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "June is a whole month, a long stretch of time.", bn: "জুন একটি পুরো মাস, লম্বা সময়।" },
          explanation: { en: "Months take in: in June.", bn: "মাসের সঙ্গে in: in June।" },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "parts-of-day",
      title: { en: "Parts of the day", bn: "দিনের অংশ" },
      messages: [
        {
          en: "A day has parts. Most parts take **in**: **in the morning**, **in the afternoon**, **in the evening**.",
          bn: "দিনের কয়েকটি অংশ আছে। বেশিরভাগ অংশের সঙ্গে **in**: **in the morning**, **in the afternoon**, **in the evening**।",
        },
        {
          variant: "example",
          en: "Abdullah studies in the morning.\nMina plays cricket in the evening.\nThe stars shine at night.",
          bn: "আবদুল্লাহ সকালে পড়ে।\nআয়শা সন্ধ্যায় ক্রিকেট খেলে।\nরাতে তারা জ্বলে।",
          glosses: [
            { text: "morning", bn: "সকাল" },
            { text: "evening", bn: "সন্ধ্যা" },
            { text: "night", bn: "রাত" },
            { text: "stars", bn: "তারা" },
          ],
        },
        {
          en: "One exception: **at night**. And when a day joins the part, **on** wins: **on Friday morning**.",
          bn: "একটি ব্যতিক্রম: **at night**। আর বারের সঙ্গে অংশ জুড়লে **on** জেতে: **on Friday morning**।",
        },
        {
          variant: "remember",
          en: "in the morning · in the afternoon · in the evening · at night · on Friday morning.",
          bn: "in the morning · in the afternoon · in the evening · at night · on Friday morning।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pod-1",
          prompt: { en: "Abdullah goes for a walk ___ the evening.", bn: "আবদুল্লাহ সন্ধ্যায় হাঁটতে যায়: Abdullah goes for a walk ___ the evening।" },
          options: options(["on"], ["at"], ["in"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "Evening is a part of the day, and the has already come before it.", bn: "সন্ধ্যা দিনের একটি অংশ, আর এর আগে the বসে গেছে।" },
          explanation: { en: "Parts of the day take in: in the evening.", bn: "দিনের অংশের সঙ্গে in: in the evening।" },
          praise: PRAISE.wellDone,
        },
        {
          id: "q-pod-2",
          prompt: { en: "Pick the correct phrase.", bn: "সঠিক phrase-টি বেছে নিন।" },
          options: options(["in night"], ["at night"], ["on night"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Night is the one part of the day that breaks the pattern.", bn: "রাত হলো দিনের একমাত্র অংশ, যা নিয়ম ভাঙে।" },
          explanation: { en: "We say at night, as a fixed chunk.", bn: "আমরা একসঙ্গে বলি at night।" },
          praise: PRAISE.exactly,
        },
      ],
    },
    {
      id: "time-review",
      title: { en: "Time review", bn: "সময় রিভিউ" },
      messages: [
        {
          en: "Last mix before the game. Ask one question: **long time, one day, or exact moment?**",
          bn: "গেইমের আগে শেষ মিশ্রণ। একটি প্রশ্ন করুন: **লম্বা সময়, একটি দিন, নাকি নির্দিষ্ট মুহূর্ত?**",
        },
        {
          variant: "remember",
          en: "in 2026 · in winter · on Sunday · on 21 February · at 7:30 · at noon.",
          bn: "in 2026 · in winter · on Sunday · on 21 February · at 7:30 · at noon।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-tr-1",
          prompt: { en: "Aisha was born ___ 2008.", bn: "আয়শা ২০০৮ সালে জন্মেছে: Aisha was born ___ 2008।" },
          options: options(["in"], ["on"], ["at"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "A year is a long stretch of time.", bn: "বছর একটি লম্বা সময়।" },
          explanation: { en: "Years take in: in 2008.", bn: "বছরের সঙ্গে in: in 2008।" },
          praise: PRAISE.great,
        },
        {
          id: "q-tr-2",
          prompt: { en: "We have English class ___ Sunday.", bn: "আমাদের রবিবারে ইংরেজি ক্লাস আছে: We have English class ___ Sunday।" },
          options: options(["at"], ["on"], ["in"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Sunday is a day of the week.", bn: "রবিবার সপ্তাহের একটি বার।" },
          explanation: { en: "A day takes on: on Sunday.", bn: "বারের সঙ্গে on: on Sunday।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-tr-3",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(
            ["Abdullah wakes up at 6 o'clock."],
            ["Eid is in Friday this year."],
            ["It is cold in winter."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Check the day of the week. Which word does it need?", bn: "সপ্তাহের বারটি দেখুন। এর জন্য কোন শব্দ লাগে?" },
          explanation: { en: "A day takes on: on Friday.", bn: "বারের সঙ্গে on: on Friday।" },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
