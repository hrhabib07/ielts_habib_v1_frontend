import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const VS_PAST_STEP: ChatLessonStep = {
  id: "level-7-step-vs-past",
  missionLabel: "Level 7",
  stepLabel: "Lesson 5",
  title: { en: "Perfect · vs Past", bn: "Perfect · vs Past" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why Perfect vs Past?", bn: "Perfect vs Past কেন?" },
    text: {
      en: "Bangla uses one form for both: করেছি. English must choose. A finished time (yesterday, last week, ago) needs Past Simple. Life so far, since, for, already, yet need Present Perfect. This is the biggest trap in Level 7. Learn the rule, then play the Perfect vs Past Playground.",
      bn: "বাংলায় দুটির জন্য একই রূপ: করেছি। ইংরেজিকে বেছে নিতে হয়। শেষ হওয়া সময় (yesterday, last week, ago) থাকলে Past Simple। জীবনের এখন পর্যন্ত, since, for, already, yet থাকলে Present Perfect। এটি Level 7-এর সবচেয়ে বড় ফাঁদ। নিয়মটি শিখুন, তারপর Perfect vs Past Playground খেলুন।",
    },
  },
  chunks: [
    {
      id: "finished-time",
      title: { en: "Finished time: Past Simple", bn: "শেষ হওয়া সময়: Past Simple" },
      messages: [
        {
          en: "Abdullah says: “I finished my homework yesterday.” Yesterday is a **finished time**. The time is closed, so English uses **Past Simple**.",
          bn: "আবদুল্লাহ বলল: “I finished my homework yesterday।” Yesterday একটি **শেষ হওয়া সময়**। সময় বন্ধ, তাই ইংরেজিতে **Past Simple**।",
        },
        {
          en: "Finished time words: **yesterday, last week, last year, two days ago, in 2019, when I was a child**. With these, never use have or has.",
          bn: "শেষ হওয়া সময়ের শব্দ: **yesterday, last week, last year, two days ago, in 2019, when I was a child**। এগুলোর সঙ্গে কখনো have বা has নয়।",
        },
        {
          variant: "example",
          en: "I finished it yesterday.\nWe visited Cox's Bazar last year.\nMina saw that book two days ago.",
          bn: "আমি এটি গতকাল শেষ করেছি।\nআমরা গত বছর কক্সবাজার গিয়েছিলাম।\nআয়শা দুই দিন আগে লাইব্রেরিটি দেখেছে।",
          glosses: [
            { text: "finished", bn: "শেষ করেছি", focus: true },
            { text: "visited", bn: "গিয়েছিলাম", focus: true },
            { text: "saw", bn: "দেখেছে", focus: true },
            { text: "yesterday", bn: "গতকাল" },
            { text: "last year", bn: "গত বছর" },
            { text: "ago", bn: "আগে" },
          ],
        },
        {
          variant: "remember",
          en: "Finished time (yesterday, last week, ago, in 2019) = Past Simple. Never: I have finished it yesterday.",
          bn: "শেষ হওয়া সময় (yesterday, last week, ago, in 2019) = Past Simple। কখনো নয়: I have finished it yesterday।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-vsf-1",
          prompt: { en: "Which time word needs Past Simple?", bn: "কোন সময়ের শব্দের সঙ্গে Past Simple লাগে?" },
          options: options(["two days ago"], ["already"], ["so far"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Which one points to a finished moment in the past?",
            bn: "কোনটি অতীতের একটি শেষ হওয়া মুহূর্ত দেখায়?",
          },
          explanation: {
            en: "Ago closes the time: Past Simple. Already and so far keep the time open.",
            bn: "Ago সময় বন্ধ করে: Past Simple। Already আর so far সময় খোলা রাখে।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-vsf-2",
          prompt: { en: "Abdullah ___ his homework yesterday.", bn: "আবদুল্লাহ গতকাল হোমওয়ার্ক শেষ করেছে: Abdullah ___ his homework yesterday." },
          options: options(["has finished"], ["finished"], ["have finished"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Yesterday is a finished time.",
            bn: "Yesterday একটি শেষ হওয়া সময়।",
          },
          explanation: {
            en: "A finished time takes Past Simple: Abdullah finished.",
            bn: "শেষ হওয়া সময়ে Past Simple: Abdullah finished।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-vsf-3",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["We have seen that book last week."],
            ["We saw that book last week."],
            ["We have saw that book last week."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Last week closes the time. Which tense fits?",
            bn: "Last week সময় বন্ধ করে। কোন tense মানায়?",
          },
          explanation: {
            en: "Last week is a finished time: We saw that book.",
            bn: "Last week শেষ হওয়া সময়: We saw that book।",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "life-so-far",
      title: { en: "Life so far: Present Perfect", bn: "জীবনের এখন পর্যন্ত: Present Perfect" },
      messages: [
        {
          en: "No finished time? Or a word that keeps time **open** (ever, never, already, yet, just, so far, this week, since, for)? Use **Present Perfect**.",
          bn: "শেষ হওয়া সময় নেই? বা সময় **খোলা** রাখে এমন শব্দ (ever, never, already, yet, just, so far, this week, since, for)? তাহলে **Present Perfect**।",
        },
        {
          variant: "example",
          en: "Have you ever been to Sylhet?\nMina has already eaten lunch.\nI have lived in Dhaka since 2019.",
          bn: "তুমি কি কখনো সিলেটে গিয়েছ?\nআয়শা ইতিমধ্যে দুপুরের খাবার খেয়েছে।\nআমি ২০১৯ সাল থেকে ঢাকায় আছি।",
          glosses: [
            { text: "ever", bn: "কখনো", focus: true },
            { text: "already", bn: "ইতিমধ্যে", focus: true },
            { text: "since 2019", bn: "২০১৯ সাল থেকে", focus: true },
            { text: "been", bn: "গিয়েছ" },
            { text: "lived", bn: "আছি, বাস করছি" },
          ],
        },
        {
          en: "Bangla trap: **I live here since 2019** uses Present Simple. In English, since and for with an action that started in the past need **have lived**: **I have lived here since 2019**.",
          bn: "বাংলা ফাঁদ: **I live here since 2019**-এ Present Simple। ইংরেজিতে অতীতে শুরু হওয়া কাজের সঙ্গে since আর for-এ **have lived** লাগে: **I have lived here since 2019**।",
        },
        {
          variant: "remember",
          en: "ever, never, already, yet, just, so far, since, for, this week = Present Perfect (have, has + V3).",
          bn: "ever, never, already, yet, just, so far, since, for, this week = Present Perfect (have, has + V3)।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-vsl-1",
          prompt: { en: "I ___ in Dhaka since 2019.", bn: "আমি ২০১৯ সাল থেকে ঢাকায় আছি: I ___ in Dhaka since 2019. (live)" },
          options: options(["live"], ["have lived"], ["lived"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Since 2019 starts in the past and reaches now.",
            bn: "Since 2019 অতীতে শুরু হয়ে এখন পর্যন্ত আসে।",
          },
          explanation: {
            en: "Since links the past to now: I have lived.",
            bn: "Since অতীতকে এখনের সঙ্গে জোড়ে: I have lived।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-vsl-2",
          prompt: { en: "___ you ever been to Sylhet?", bn: "তুমি কি কখনো সিলেটে গিয়েছ? ___ you ever been to Sylhet?" },
          options: options(["Did"], ["Have"], ["Were"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Ever asks about life so far.",
            bn: "Ever জীবনের এখন পর্যন্ত সময় নিয়ে জিজ্ঞেস করে।",
          },
          explanation: {
            en: "Life so far takes Present Perfect: Have you ever been?",
            bn: "জীবনের এখন পর্যন্ত সময়ে Present Perfect: Have you ever been?",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-vsl-3",
          prompt: { en: "We have known Aisha ___ ten years.", bn: "আমরা দশ বছর ধরে আয়েশাকে চিনি: We have known Aisha ___ ten years." },
          options: options(["since"], ["for"], ["ago"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Ten years is a length of time.",
            bn: "দশ বছর সময়ের দৈর্ঘ্য।",
          },
          explanation: {
            en: "For goes with a length of time: for ten years.",
            bn: "For সময়ের দৈর্ঘ্যের সঙ্গে: for ten years।",
          },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "bangla-traps",
      title: { en: "Bangla traps", bn: "বাংলা ফাঁদ" },
      messages: [
        {
          en: "Five traps catch almost every Bangla speaker. Spot the wrong sentence on the left, then say the right one.",
          bn: "পাঁচটি ফাঁদ প্রায় প্রতিটি বাংলাভাষীকে ধরে। বাঁ দিকে ভুল বাক্যটি চিনুন, তারপর ডানের সঠিক বাক্যটি বলুন।",
        },
        {
          variant: "example",
          en: "Wrong → Right",
          bn: "ভুল → সঠিক",
          table: table(
            [
              { en: "Wrong", bn: "ভুল" },
              { en: "Right", bn: "সঠিক" },
              { en: "Why", bn: "কেন" },
            ],
            [
              ["I have finished yesterday.", "I finished yesterday.", { en: "Yesterday closes the time", bn: "Yesterday সময় বন্ধ করে" }],
              ["I live here since 2019.", "I have lived here since 2019.", { en: "Since needs Perfect", bn: "Since-এ Perfect লাগে" }],
              ["I have went.", "I have gone.", { en: "After have use V3", bn: "have-এর পরে V3" }],
              ["She finished already.", "She has finished already.", { en: "Better in IELTS: keep has", bn: "IELTS-এ ভালো: has রাখুন" }],
              ["He have completed.", "He has completed.", { en: "He takes has", bn: "He-এর সঙ্গে has" }],
            ],
            [0],
          ),
        },
        {
          variant: "remember",
          en: "Finished time: Past Simple. Since, for, already, yet: have or has + V3. Match have to the Subject. Use V3 after have.",
          bn: "শেষ হওয়া সময়: Past Simple। Since, for, already, yet: have বা has + V3। Subject-এর সঙ্গে have মেলান। have-এর পরে V3।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-vsb-1",
          prompt: { en: "What is wrong with this sentence?", bn: "এই বাক্যে কী ভুল?" },
          sentence: "I have finished it yesterday.",
          options: options(
            ["“have finished” should be “finished”", "“have finished” হবে “finished”"],
            ["“yesterday” should be “now”", "“yesterday” হবে “now”"],
            ["Nothing is wrong", "কিছু ভুল নেই"],
          ),
          correctOptionId: "a",
          hint: {
            en: "Yesterday is a finished time. Which tense does it need?",
            bn: "Yesterday শেষ হওয়া সময়। কোন tense লাগে?",
          },
          explanation: {
            en: "Yesterday closes the time: I finished it yesterday.",
            bn: "Yesterday সময় বন্ধ করে: I finished it yesterday।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-vsb-2",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["I have went to Sylhet."],
            ["I have gone to Sylhet."],
            ["I has gone to Sylhet."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "One uses the wrong V3. One uses the wrong helper.",
            bn: "একটিতে ভুল V3। আরেকটিতে ভুল সাহায্যকারী শব্দ।",
          },
          explanation: {
            en: "I takes have, and V3 of go is gone: I have gone.",
            bn: "I-এর সঙ্গে have, আর go-এর V3 gone: I have gone।",
          },
          praise: PRAISE.exactly,
        },
        {
          id: "q-vsb-3",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(
            ["She has finished already."],
            ["He have completed the work."],
            ["We have lived here for five years."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Check the helper for he.",
            bn: "he-এর জন্য সাহায্যকারী শব্দটি দেখুন।",
          },
          explanation: {
            en: "He takes has: He has completed the work.",
            bn: "He-এর সঙ্গে has: He has completed the work।",
          },
          praise: PRAISE.amazing,
        },
      ],
    },
    {
      id: "vs-review",
      title: { en: "Perfect vs Past review", bn: "Perfect vs Past রিভিউ" },
      messages: [
        {
          en: "One test for every sentence: look for the **time word**. A **finished** time (yesterday, ago, last week, in 2019) means **Past Simple**. **No time**, or an **open** time (ever, never, already, yet, since, for, so far, this week) means **Present Perfect**.",
          bn: "প্রতিটি বাক্যের জন্য একটি পরীক্ষা: **সময়ের শব্দ** খুঁজুন। **শেষ হওয়া** সময় (yesterday, ago, last week, in 2019) মানে **Past Simple**। **সময় নেই** বা **খোলা** সময় (ever, never, already, yet, since, for, so far, this week) মানে **Present Perfect**।",
        },
        {
          variant: "example",
          en: "I went to Sylhet last week.\nI have been to Sylhet twice.\nMina ate lunch at one.\nMina has already eaten lunch.",
          bn: "আমি গত সপ্তাহে সিলেটে গিয়েছিলাম।\nআমি দুবার সিলেটে গিয়েছি।\nআয়শা একটায় দুপুরের খাবার খেয়েছিল।\nআয়শা ইতিমধ্যে দুপুরের খাবার খেয়েছে।",
          glosses: [
            { text: "went", bn: "গিয়েছিলাম (শেষ সময়)", focus: true },
            { text: "have been", bn: "গিয়েছি (জীবনে)", focus: true },
            { text: "ate", bn: "খেয়েছিল (শেষ সময়)", focus: true },
            { text: "has eaten", bn: "খেয়েছে (এখন পর্যন্ত)", focus: true },
          ],
        },
        {
          en: "Ask a question about a finished time with **did**: **When did you finish?** Not: When have you finished?",
          bn: "শেষ হওয়া সময় নিয়ে প্রশ্নে **did**: **When did you finish?** নয়: When have you finished?",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-vsr-1",
          prompt: { en: "Aisha ___ lunch already.", bn: "আয়শা ইতিমধ্যে দুপুরের খাবার খেয়েছে: Aisha ___ lunch already." },
          options: options(["has eaten"], ["ate yesterday"], ["have eaten"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Already keeps the time open. Match the helper to Aisha.",
            bn: "Already সময় খোলা রাখে। আয়েশার সঙ্গে সাহায্যকারী শব্দ মেলান।",
          },
          explanation: {
            en: "Already needs Present Perfect, and Aisha takes has: has eaten.",
            bn: "Already-তে Present Perfect, আর Aisha-র সঙ্গে has: has eaten।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-vsr-2",
          prompt: { en: "When ___ you finish the exam?", bn: "তুমি কখন পরীক্ষা শেষ করলে? When ___ you finish the exam?" },
          options: options(["have"], ["did"], ["had"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "When asks about one finished moment.",
            bn: "When একটি শেষ হওয়া মুহূর্ত নিয়ে জিজ্ঞেস করে।",
          },
          explanation: {
            en: "A question about a finished time takes did: When did you finish?",
            bn: "শেষ হওয়া সময়ের প্রশ্নে did: When did you finish?",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-vsr-3",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["Abdullah has been to Cox's Bazar in 2019."],
            ["Abdullah went to Cox's Bazar in 2019."],
            ["Abdullah has went to Cox's Bazar in 2019."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "In 2019 is a finished time.",
            bn: "In 2019 শেষ হওয়া সময়।",
          },
          explanation: {
            en: "A finished time takes Past Simple: Abdullah went.",
            bn: "শেষ হওয়া সময়ে Past Simple: Abdullah went।",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
  ],
};
