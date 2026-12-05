import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const VS_SIMPLE_STEP: ChatLessonStep = {
  id: "level-8-step-vs-simple",
  missionLabel: "Level 8",
  stepLabel: "Lesson 5",
  title: { en: "Duration · vs Perfect", bn: "Duration · vs Perfect" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why duration vs Perfect?", bn: "Duration vs Perfect কেন?" },
    text: {
      en: "Bangla uses the present for duration: আমি দুই ঘণ্টা ধরে অপেক্ষা করছি. Better English: I have been waiting for two hours. Also choose between have been + V-ing (how long) and have + V3 (result, count, state). This is the biggest trap in Level 8. Learn the rule, then play the Duration vs Perfect Playground.",
      bn: "বাংলায় কতক্ষণ বোঝাতে present ব্যবহার হয়: আমি দুই ঘণ্টা ধরে অপেক্ষা করছি। ভালো ইংরেজি: I have been waiting for two hours। আবার have been + V-ing (কতক্ষণ) আর have + V3 (ফলাফল, সংখ্যা, অবস্থা) থেকে বেছে নিতে হয়। এটি Level 8-এর সবচেয়ে বড় ফাঁদ। নিয়মটি শিখুন, তারপর Duration vs Perfect Playground খেলুন।",
    },
  },
  chunks: [
    {
      id: "duration-vs-result",
      title: { en: "Duration or result?", bn: "কতক্ষণ না ফলাফল?" },
      messages: [
        {
          en: "Abdullah says: “I have been writing emails all morning.” That is about the **activity** and **how long**. Then: “I have written five emails.” That is about the **result** and **how many**.",
          bn: "আবদুল্লাহ বলল: “I have been writing emails all morning।” এটি **কাজ** আর **কতক্ষণ** নিয়ে। তারপর: “I have written five emails।” এটি **ফলাফল** আর **কতগুলো** নিয়ে।",
        },
        {
          variant: "example",
          en: "Ask the question first",
          bn: "আগে প্রশ্নটি ভাবুন",
          table: table(
            [
              { en: "Question", bn: "প্রশ্ন" },
              { en: "Use", bn: "ব্যবহার" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              [{ en: "How long? (activity)", bn: "কতক্ষণ? (কাজ)" }, "have been + V-ing", "She has been cooking since ten."],
              [{ en: "How many? How much? Done? (result)", bn: "কতগুলো? কতটা? শেষ? (ফলাফল)" }, "have + V3", "She has cooked three dishes."],
            ],
          ),
        },
        {
          variant: "example",
          en: "I have been cleaning the kitchen. (the activity)\nI have cleaned the kitchen. (it is clean now)\nMina has read three chapters. (a count)",
          bn: "আমি রান্নাঘর পরিষ্কার করছি। (কাজটি)\nআমি রান্নাঘর পরিষ্কার করে ফেলেছি। (এখন পরিষ্কার)\nআয়শা তিনটি অধ্যায় পড়েছে। (সংখ্যা)",
          glosses: [
            { text: "have been cleaning", bn: "পরিষ্কার করছি (কাজ)", focus: true },
            { text: "have cleaned", bn: "পরিষ্কার করে ফেলেছি (ফলাফল)", focus: true },
            { text: "has read", bn: "পড়েছে (সংখ্যা)", focus: true },
            { text: "three chapters", bn: "তিনটি অধ্যায়" },
          ],
        },
        {
          variant: "remember",
          en: "How long = have been + V-ing. How many, how much, done = have + V3.",
          bn: "কতক্ষণ = have been + V-ing। কতগুলো, কতটা, শেষ = have + V3।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-vsd-1",
          prompt: { en: "Which sentence gives a count?", bn: "কোন বাক্যে সংখ্যা বলা হয়েছে?" },
          options: options(
            ["Aisha has written three letters."],
            ["Aisha has been writing letters."],
            ["Aisha is writing letters."],
          ),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Look for a number.",
            bn: "একটি সংখ্যা খুঁজুন।",
          },
          explanation: {
            en: "A count takes have + V3: has written three letters.",
            bn: "সংখ্যায় have + V3: has written three letters।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-vsd-2",
          prompt: { en: "How long has Abdullah ___ cricket?", bn: "আবদুল্লাহ কতক্ষণ ধরে ক্রিকেট খেলছে: How long has Abdullah ___ cricket?" },
          options: options(["been playing"], ["played"], ["playing"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "How long asks about the activity up to now.",
            bn: "How long এখন পর্যন্ত কাজটি নিয়ে জানতে চায়।",
          },
          explanation: {
            en: "How long takes has been playing: How long has Abdullah been playing cricket?",
            bn: "How long-এ has been playing: How long has Abdullah been playing cricket?",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-vsd-3",
          prompt: { en: "Which sentence stresses a finished result?", bn: "কোন বাক্যে শেষ হওয়া ফলাফলের উপর জোর?" },
          options: options(
            ["I have been cleaning the kitchen."],
            ["I have cleaned the kitchen."],
            ["I am cleaning the kitchen."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Which one says the kitchen is clean now?",
            bn: "কোনটি বলে রান্নাঘর এখন পরিষ্কার?",
          },
          explanation: {
            en: "Have cleaned shows the result: the kitchen is clean now.",
            bn: "Have cleaned ফলাফল দেখায়: রান্নাঘর এখন পরিষ্কার।",
          },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "stative-no-ing",
      title: { en: "State Verbs: no -ing", bn: "অবস্থার Verb: -ing নয়" },
      messages: [
        {
          en: "Remember the **stative Verbs** from Level 6? **know, like, love, want, need, believe, own, understand**. They show a state, not an action. They never take -ing, so they never take **been + V-ing**.",
          bn: "Level 6-এর **stative Verb** মনে আছে? **know, like, love, want, need, believe, own, understand**। এরা অবস্থা দেখায়, কাজ নয়। এদের সঙ্গে -ing হয় না, তাই **been + V-ing**-ও হয় না।",
        },
        {
          en: "Use **have + V3** with them. **I have known Abdullah for ten years.** Never **I have been knowing Abdullah**.",
          bn: "এদের সঙ্গে **have + V3** ব্যবহার করুন। **I have known Abdullah for ten years.** কখনো **I have been knowing Abdullah** নয়।",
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
              ["I have been knowing Abdullah.", "I have known Abdullah."],
              ["I have been liking tea.", "I have liked tea for years."],
              ["He has been owning a shop.", "He has owned a shop for ten years."],
              ["She has been wanting a phone.", "She has wanted a phone for months."],
            ],
            [0],
          ),
        },
        {
          en: "Action Verbs like **wait, learn, study, work, play, cook** love **been + V-ing**. Stative Verbs use Perfect Simple.",
          bn: "**wait, learn, study, work, play, cook**-এর মতো কাজের Verb **been + V-ing** নেয়। Stative Verb Perfect Simple নেয়।",
        },
        {
          variant: "remember",
          en: "Stative Verbs: have + V3, never been + V-ing. I have known him, not I have been knowing him.",
          bn: "Stative Verb: have + V3, been + V-ing কখনো নয়। I have known him, I have been knowing him নয়।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-vss-1",
          prompt: { en: "I have ___ Abdullah for ten years.", bn: "আমি দশ বছর ধরে আবদুল্লাহকে চিনি: I have ___ Abdullah for ten years. (know)" },
          options: options(["known"], ["been knowing"], ["knowing"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Know is a state Verb. No been, no -ing.",
            bn: "Know একটি অবস্থার Verb। been নয়, -ing নয়।",
          },
          explanation: {
            en: "A state Verb takes have + V3: I have known Abdullah.",
            bn: "অবস্থার Verb-এ have + V3: I have known Abdullah।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-vss-2",
          prompt: { en: "Which Verb is stative?", bn: "কোন Verb টি stative?" },
          options: options(["play"], ["love"], ["cook"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Which one shows a feeling, not an action?",
            bn: "কোনটি অনুভূতি দেখায়, কাজ নয়?",
          },
          explanation: {
            en: "Love is a feeling, a state: I have loved cricket since I was a child.",
            bn: "Love একটি অনুভূতি, অবস্থা: I have loved cricket since I was a child।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-vss-3",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["She has been wanting a new phone."],
            ["She has wanted a new phone for months."],
            ["She is wanting a new phone for months."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Want is a state Verb. Look for the one without -ing.",
            bn: "Want একটি অবস্থার Verb। -ing ছাড়া বাক্যটি খুঁজুন।",
          },
          explanation: {
            en: "A state Verb takes have + V3: She has wanted a new phone for months.",
            bn: "অবস্থার Verb-এ have + V3: She has wanted a new phone for months।",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "bangla-traps",
      title: { en: "Bangla duration traps", bn: "বাংলা সময়ের ফাঁদ" },
      messages: [
        {
          en: "Bangla uses the present for something that began in the past: **আমি দুই ঘণ্টা ধরে অপেক্ষা করছি**. Word by word you get **I am waiting for two hours**. Better: **I have been waiting for two hours**.",
          bn: "বাংলায় অতীতে শুরু হওয়া কাজের জন্য present ব্যবহার হয়: **আমি দুই ঘণ্টা ধরে অপেক্ষা করছি**। শব্দে শব্দে অনুবাদ করলে হয় **I am waiting for two hours**। ভালো রূপ: **I have been waiting for two hours**।",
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
              ["I am waiting for two hours.", "I have been waiting for two hours."],
              ["I am learning English since 2020.", "I have been learning English since 2020."],
              ["I know him since 2015.", "I have known him since 2015."],
              ["I have been knowing him.", "I have known him."],
            ],
            [0],
          ),
        },
        {
          en: "Rule: **for** or **since** with a duration means look back to the past. Use **have been + V-ing** for actions and **have + V3** for state Verbs.",
          bn: "নিয়ম: **for** বা **since**-এর সঙ্গে সময়ের দৈর্ঘ্য মানে অতীতের দিকে তাকানো। কাজের জন্য **have been + V-ing** আর অবস্থার Verb-এর জন্য **have + V3**।",
        },
        {
          variant: "remember",
          en: "for or since + a duration: not am, is, are. Say have been + V-ing, or have + V3 for state Verbs.",
          bn: "for বা since + সময়ের দৈর্ঘ্য: am, is, are নয়। have been + V-ing বলুন, অবস্থার Verb-এ have + V3।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-vsb-1",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["I am waiting for two hours."],
            ["I have been waiting for two hours."],
            ["I waiting for two hours."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Two hours looks back to the past. Which verb part does that?",
            bn: "Two hours অতীতের দিকে তাকায়। কোন verb অংশ সেটি করে?",
          },
          explanation: {
            en: "For two hours needs have been waiting, not am waiting.",
            bn: "For two hours-এ have been waiting লাগে, am waiting নয়।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-vsb-2",
          prompt: { en: "What is wrong with this sentence?", bn: "এই বাক্যে কী ভুল?" },
          sentence: "I am learning English since 2020.",
          options: options(
            ["“am learning” should be “have been learning”", "“am learning”-এর বদলে “have been learning” হবে"],
            ["“since” should be “ago”", "“since”-এর বদলে “ago” হবে"],
            ["“English” should be “Bangla”", "“English”-এর বদলে “Bangla” হবে"],
          ),
          correctOptionId: "a",
          hint: {
            en: "Since 2020 looks back to the past.",
            bn: "Since 2020 অতীতের দিকে তাকায়।",
          },
          explanation: {
            en: "Since links the past to now: I have been learning English since 2020.",
            bn: "Since অতীতকে এখনের সঙ্গে জোড়ে: I have been learning English since 2020।",
          },
          praise: PRAISE.exactly,
        },
        {
          id: "q-vsb-3",
          prompt: { en: "Fix the trap: I have been knowing him for years.", bn: "ফাঁদ ঠিক করুন: I have been knowing him for years." },
          options: options(
            ["I have known him for years."],
            ["I am knowing him for years."],
            ["I know him for years."],
          ),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Know is a state Verb. Use have + V3.",
            bn: "Know একটি অবস্থার Verb। have + V3 ব্যবহার করুন।",
          },
          explanation: {
            en: "A state Verb with for years takes have + V3: I have known him.",
            bn: "for years-এর সঙ্গে অবস্থার Verb-এ have + V3: I have known him।",
          },
          praise: PRAISE.amazing,
        },
      ],
    },
    {
      id: "vs-review",
      title: { en: "Duration vs Perfect review", bn: "Duration vs Perfect রিভিউ" },
      messages: [
        {
          en: "Three quick checks. **How long?** Choose **have been + V-ing**. **How many or done?** Choose **have + V3**. **State Verb?** Choose **have + V3**.",
          bn: "তিনটি দ্রুত পরীক্ষা। **কতক্ষণ?** **have been + V-ing**। **কতগুলো বা শেষ?** **have + V3**। **অবস্থার Verb?** **have + V3**।",
        },
        {
          variant: "example",
          en: "Abdullah has been waiting for an hour.\nMina has cooked three dishes.\nWe have known Aisha since 2019.",
          bn: "আবদুল্লাহ এক ঘণ্টা ধরে অপেক্ষা করছে।\nআয়শা তিনটি পদ রান্না করেছে।\nআমরা ২০১৯ সাল থেকে আয়েশাকে চিনি।",
          glosses: [
            { text: "has been waiting", bn: "অপেক্ষা করছে (কতক্ষণ)", focus: true },
            { text: "has cooked", bn: "রান্না করেছে (সংখ্যা)", focus: true },
            { text: "have known", bn: "চিনি (অবস্থা)", focus: true },
            { text: "dishes", bn: "পদ, খাবার" },
          ],
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-vsr-1",
          prompt: { en: "She has been teaching since 2018. What does it stress?", bn: "She has been teaching since 2018। এটি কীসের উপর জোর দেয়?" },
          options: options(
            ["How long", "কতক্ষণ ধরে"],
            ["How many", "কতগুলো"],
            ["A plan", "একটি পরিকল্পনা"],
          ),
          correctOptionId: "a",
          hint: {
            en: "Look at since 2018 and been teaching.",
            bn: "since 2018 আর been teaching দেখুন।",
          },
          explanation: {
            en: "Have been + -ing with since stresses how long.",
            bn: "since-এর সঙ্গে have been + -ing জোর দেয় কতক্ষণ ধরে।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-vsr-2",
          prompt: { en: "I ___ three chapters today.", bn: "আজ আমি তিনটি অধ্যায় পড়েছি: I ___ three chapters today. (read)" },
          options: options(["have read"], ["have been reading"], ["am reading"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Three chapters is a count.",
            bn: "Three chapters একটি সংখ্যা।",
          },
          explanation: {
            en: "A count takes have + V3: I have read three chapters.",
            bn: "সংখ্যায় have + V3: I have read three chapters।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-vsr-3",
          prompt: { en: "Abdullah ___ for the bus for an hour.", bn: "আবদুল্লাহ এক ঘণ্টা ধরে বাসের জন্য অপেক্ষা করছে: Abdullah ___ for the bus for an hour." },
          options: options(["has been waiting"], ["is waiting"], ["waits"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "For an hour looks back to the past and stays up to now.",
            bn: "For an hour অতীতের দিকে তাকায় আর এখন পর্যন্ত আসে।",
          },
          explanation: {
            en: "Duration up to now takes has been waiting.",
            bn: "এখন পর্যন্ত সময়ের দৈর্ঘ্যে has been waiting।",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
  ],
};
