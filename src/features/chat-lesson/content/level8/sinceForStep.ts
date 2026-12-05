import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const SINCE_FOR_STEP: ChatLessonStep = {
  id: "level-8-step-since-for",
  missionLabel: "Level 8",
  stepLabel: "Lesson 3",
  title: { en: "Since · For", bn: "Since · For" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why since and for?", bn: "since আর for কেন?" },
    text: {
      en: "Duration needs a clock word. Bangla says সকাল থেকে and দুই ঘণ্টা ধরে. English says since morning and for two hours. Since gives the starting point. For gives the length. Learn the difference, then play the Since · For Playground.",
      bn: "কতক্ষণ বোঝাতে সময়ের শব্দ লাগে। বাংলায় বলি সকাল থেকে আর দুই ঘণ্টা ধরে। ইংরেজিতে since morning আর for two hours। Since দেয় শুরুর সময়। For দেয় দৈর্ঘ্য। পার্থক্য শিখুন, তারপর Since · For Playground খেলুন।",
    },
  },
  chunks: [
    {
      id: "what-is-since",
      title: { en: "since = starting point", bn: "since = শুরুর সময়" },
      messages: [
        {
          en: "Aisha says: “I have been learning English since 2022.” **2022** is the **starting point**. Since names the moment the action began.",
          bn: "আয়শা বলল: “I have been learning English since 2022।” **২০২২** হলো **শুরুর সময়**। Since সেই মুহূর্তটির নাম বলে যখন কাজ শুরু হয়েছিল।",
        },
        {
          en: "Starting points: **since 2022, since morning, since Monday, since nine o'clock, since Eid, since I was a child**.",
          bn: "শুরুর সময়: **since 2022, since morning, since Monday, since nine o'clock, since Eid, since I was a child**।",
        },
        {
          variant: "example",
          en: "Abdullah has been playing since morning.\nWe have been waiting since nine o'clock.\nMina has lived in Dhaka since 2019.",
          bn: "আবদুল্লাহ সকাল থেকে খেলছে।\nআমরা নয়টা থেকে অপেক্ষা করছি।\nআয়শা ২০১৯ সাল থেকে ঢাকায় আছে।",
          glosses: [
            { text: "since morning", bn: "সকাল থেকে", focus: true },
            { text: "since nine o'clock", bn: "নয়টা থেকে", focus: true },
            { text: "since 2019", bn: "২০১৯ সাল থেকে", focus: true },
            { text: "has been playing", bn: "খেলছে" },
            { text: "have been waiting", bn: "অপেক্ষা করছি" },
          ],
        },
        {
          variant: "remember",
          en: "since + a point in time: since 2022, since morning, since Monday.",
          bn: "since + সময়ের একটি বিন্দু: since 2022, since morning, since Monday।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-sfs-1",
          prompt: { en: "Which one is a starting point?", bn: "কোনটি শুরুর সময়?" },
          options: options(["two hours"], ["nine o'clock"], ["a long time"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "A starting point is a moment on the clock or calendar, not a length.",
            bn: "শুরুর সময় ঘড়ি বা ক্যালেন্ডারের একটি মুহূর্ত, দৈর্ঘ্য নয়।",
          },
          explanation: {
            en: "Nine o'clock is a moment: since nine o'clock. Two hours is a length.",
            bn: "Nine o'clock একটি মুহূর্ত: since nine o'clock। Two hours একটি দৈর্ঘ্য।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-sfs-2",
          prompt: { en: "Abdullah has been waiting ___ morning.", bn: "আবদুল্লাহ সকাল থেকে অপেক্ষা করছে: Abdullah has been waiting ___ morning." },
          options: options(["since"], ["for"], ["ago"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Morning is a point in the day, not a length.",
            bn: "Morning দিনের একটি বিন্দু, দৈর্ঘ্য নয়।",
          },
          explanation: {
            en: "Since goes with a starting point: since morning.",
            bn: "Since শুরুর সময়ের সঙ্গে: since morning।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-sfs-3",
          prompt: { en: "She has been learning English ___ January.", bn: "সে জানুয়ারি থেকে ইংরেজি শিখছে: She has been learning English ___ January." },
          options: options(["for"], ["since"], ["during"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "January is the month it began.",
            bn: "জানুয়ারি হলো যে মাসে শুরু হয়েছিল।",
          },
          explanation: {
            en: "January is a starting point: since January.",
            bn: "January একটি শুরুর সময়: since January।",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "what-is-for",
      title: { en: "for = length of time", bn: "for = সময়ের দৈর্ঘ্য" },
      messages: [
        {
          en: "Abdullah says: “I have been waiting for two hours.” **Two hours** is a **length**. For measures how long the action has lasted.",
          bn: "আবদুল্লাহ বলল: “I have been waiting for two hours।” **দুই ঘণ্টা** একটি **দৈর্ঘ্য**। For মাপে কাজটি কতক্ষণ চলেছে।",
        },
        {
          en: "Lengths: **for two hours, for three years, for a week, for ten minutes, for a long time**.",
          bn: "দৈর্ঘ্য: **for two hours, for three years, for a week, for ten minutes, for a long time**।",
        },
        {
          variant: "example",
          en: "Aisha has been cooking for an hour.\nWe have been studying for three years.\nRafi has been sleeping for ten hours.",
          bn: "আয়শা এক ঘণ্টা ধরে রান্না করছে।\nআমরা তিন বছর ধরে পড়ছি।\nআবদুল্লাহ দশ ঘণ্টা ধরে ঘুমাচ্ছে।",
          glosses: [
            { text: "for an hour", bn: "এক ঘণ্টা ধরে", focus: true },
            { text: "for three years", bn: "তিন বছর ধরে", focus: true },
            { text: "for ten hours", bn: "দশ ঘণ্টা ধরে", focus: true },
            { text: "has been cooking", bn: "রান্না করছে" },
          ],
        },
        {
          en: "Compare the two side by side",
          bn: "দুটিকে পাশাপাশি দেখুন",
          variant: "example",
          table: table(
            [
              { en: "Word", bn: "শব্দ" },
              { en: "Gives", bn: "দেয়" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              ["since", { en: "starting point", bn: "শুরুর সময়" }, "since 2020"],
              ["for", { en: "length of time", bn: "সময়ের দৈর্ঘ্য" }, "for two hours"],
            ],
          ),
        },
        {
          variant: "remember",
          en: "for + a length of time: for two hours, for three years, for a week.",
          bn: "for + সময়ের দৈর্ঘ্য: for two hours, for three years, for a week।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-sff-1",
          prompt: { en: "Which one is a length of time?", bn: "কোনটি সময়ের দৈর্ঘ্য?" },
          options: options(["Monday"], ["three days"], ["2020"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "A length answers: how long?",
            bn: "দৈর্ঘ্য উত্তর দেয়: কতক্ষণ?",
          },
          explanation: {
            en: "Three days is a length: for three days. Monday and 2020 are points.",
            bn: "Three days একটি দৈর্ঘ্য: for three days। Monday আর 2020 হলো বিন্দু।",
          },
          praise: PRAISE.right,
        },
        {
          id: "q-sff-2",
          prompt: { en: "I have been waiting ___ two hours.", bn: "আমি দুই ঘণ্টা ধরে অপেক্ষা করছি: I have been waiting ___ two hours." },
          options: options(["since"], ["for"], ["ago"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Two hours is a length.",
            bn: "Two hours একটি দৈর্ঘ্য।",
          },
          explanation: {
            en: "For goes with a length: for two hours.",
            bn: "For দৈর্ঘ্যের সঙ্গে: for two hours।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-sff-3",
          prompt: { en: "Aisha has been cooking ___ an hour.", bn: "আয়শা এক ঘণ্টা ধরে রান্না করছে: Aisha has been cooking ___ an hour." },
          options: options(["since"], ["for"], ["from"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "An hour is how long, not when it began.",
            bn: "এক ঘণ্টা হলো কতক্ষণ, কখন শুরু তা নয়।",
          },
          explanation: {
            en: "An hour is a length: for an hour.",
            bn: "An hour একটি দৈর্ঘ্য: for an hour।",
          },
          praise: PRAISE.exactly,
        },
      ],
    },
    {
      id: "swap-traps",
      title: { en: "Swap traps", bn: "অদলবদলের ফাঁদ" },
      messages: [
        {
          en: "Bangla learners often swap the two. **since three years** is wrong: three years is a length, so say **for three years**. **for 2020** is wrong: 2020 is a point, so say **since 2020**.",
          bn: "বাংলাভাষীরা প্রায়ই দুটিকে অদলবদল করে ফেলে। **since three years** ভুল: তিন বছর একটি দৈর্ঘ্য, তাই বলুন **for three years**। **for 2020** ভুল: ২০২০ একটি বিন্দু, তাই বলুন **since 2020**।",
        },
        {
          variant: "example",
          en: "Wrong and right",
          bn: "ভুল আর সঠিক",
          table: table(
            [
              { en: "Wrong", bn: "ভুল" },
              { en: "Right", bn: "সঠিক" },
            ],
            [
              ["since three years", "for three years"],
              ["for 2020", "since 2020"],
              ["for morning", "since morning"],
              ["since two hours", "for two hours"],
            ],
            [0],
          ),
        },
        {
          en: "Quick test: ask **point or length?** A point on the clock or calendar takes **since**. A length that answers how long takes **for**.",
          bn: "দ্রুত পরীক্ষা: জিজ্ঞেস করুন **বিন্দু না দৈর্ঘ্য?** ঘড়ি বা ক্যালেন্ডারের বিন্দুতে **since**। কতক্ষণ-এর উত্তর হলে **for**।",
        },
        {
          variant: "remember",
          en: "Point = since (2020, morning, Monday). Length = for (three years, two hours, a week).",
          bn: "বিন্দু = since (2020, morning, Monday)। দৈর্ঘ্য = for (three years, two hours, a week)।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-sfsw-1",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["He has been working since three years."],
            ["He has been working for three years."],
            ["He has been working for 2020."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Is three years a point or a length?",
            bn: "তিন বছর বিন্দু না দৈর্ঘ্য?",
          },
          explanation: {
            en: "Three years is a length: for three years.",
            bn: "Three years একটি দৈর্ঘ্য: for three years।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-sfsw-2",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(
            ["She has waited since nine."],
            ["We have played for an hour."],
            ["I have studied for Monday."],
          ),
          englishOptions: true,
          correctOptionId: "c",
          hint: {
            en: "Look at the word after for or since. Is it a point or a length?",
            bn: "for বা since-এর পরের শব্দ দেখুন। এটি বিন্দু না দৈর্ঘ্য?",
          },
          explanation: {
            en: "Monday is a point, so say since Monday, not for Monday.",
            bn: "Monday একটি বিন্দু, তাই since Monday বলুন, for Monday নয়।",
          },
          praise: PRAISE.exactly,
        },
        {
          id: "q-sfsw-3",
          prompt: { en: "Fix the trap: I have been waiting since two hours.", bn: "ফাঁদ ঠিক করুন: I have been waiting since two hours." },
          options: options(
            ["I have been waiting for two hours."],
            ["I have been waiting since two hour."],
            ["I am waiting since two hours."],
          ),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Two hours is a length, and the verb part is already right.",
            bn: "Two hours একটি দৈর্ঘ্য, আর verb অংশ ইতিমধ্যে ঠিক।",
          },
          explanation: {
            en: "Change since to for: for two hours.",
            bn: "since বদলে for করুন: for two hours।",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "sf-review",
      title: { en: "Since · For review", bn: "Since · For রিভিউ" },
      messages: [
        {
          en: "Both words work with **have been + V-ing** and with **have + V3**. Same idea, two ways to say it: **since 2022** or **for three years**.",
          bn: "দুটি শব্দই **have been + V-ing** আর **have + V3**-এর সঙ্গে চলে। একই ধারণা, বলার দুটি উপায়: **since 2022** বা **for three years**।",
        },
        {
          en: "Do not use **ago** with have or has. **Two hours ago** is a finished time, so use Past Simple: **I waited two hours ago**.",
          bn: "have বা has-এর সঙ্গে **ago** নয়। **Two hours ago** শেষ হওয়া সময়, তাই Past Simple: **I waited two hours ago**।",
        },
        {
          variant: "example",
          en: "I have been learning English since 2022.\nI have been learning English for three years.\nRafi has been working here for a week.",
          bn: "আমি ২০২২ সাল থেকে ইংরেজি শিখছি।\nআমি তিন বছর ধরে ইংরেজি শিখছি।\nআবদুল্লাহ এক সপ্তাহ ধরে এখানে কাজ করছে।",
          glosses: [
            { text: "since 2022", bn: "২০২২ সাল থেকে", focus: true },
            { text: "for three years", bn: "তিন বছর ধরে", focus: true },
            { text: "for a week", bn: "এক সপ্তাহ ধরে", focus: true },
            { text: "learning", bn: "শিখছি" },
          ],
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-sfr-1",
          prompt: { en: "Pick the English for: আমি দুই ঘণ্টা ধরে অপেক্ষা করছি।", bn: "ইংরেজি বেছে নিন: আমি দুই ঘণ্টা ধরে অপেক্ষা করছি।" },
          options: options(
            ["I am waiting for two hours."],
            ["I have been waiting for two hours."],
            ["I have been waiting since two hours."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "One keeps the present form. One swaps since and for.",
            bn: "একটিতে present রূপ থেকে গেছে। আরেকটিতে since আর for অদলবদল।",
          },
          explanation: {
            en: "A length up to now takes have been + -ing and for: I have been waiting for two hours.",
            bn: "এখন পর্যন্ত দৈর্ঘ্যে have been + -ing আর for: I have been waiting for two hours।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-sfr-2",
          prompt: { en: "She has been teaching ___ 2018.", bn: "সে ২০১৮ সাল থেকে পড়াচ্ছে: She has been teaching ___ 2018." },
          options: options(["for"], ["since"], ["ago"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "2018 is a year on the calendar.",
            bn: "২০১৮ ক্যালেন্ডারের একটি বছর।",
          },
          explanation: {
            en: "A year is a starting point: since 2018.",
            bn: "একটি বছর শুরুর সময়: since 2018।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-sfr-3",
          prompt: { en: "Abdullah has been playing ___ three hours.", bn: "আবদুল্লাহ তিন ঘণ্টা ধরে খেলছে: Abdullah has been playing ___ three hours." },
          options: options(["for"], ["since"], ["at"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Three hours answers how long.",
            bn: "Three hours উত্তর দেয় কতক্ষণ।",
          },
          explanation: {
            en: "Three hours is a length: for three hours.",
            bn: "Three hours একটি দৈর্ঘ্য: for three hours।",
          },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
