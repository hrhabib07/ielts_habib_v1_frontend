import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const PAST_PERF_STEP: ChatLessonStep = {
  id: "level-7-step-past-perf",
  missionLabel: "Level 7",
  stepLabel: "Lesson 3",
  title: { en: "Past Perfect", bn: "Past Perfect" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why Past Perfect?", bn: "Past Perfect কেন?" },
    text: {
      en: "When you tell a story with two past actions, one happened first. The train had left when we reached the station. Past Perfect marks the earlier action. Learn had + V3, then play the Past Perfect Playground.",
      bn: "অতীতের দুটি কাজ নিয়ে গল্প বললে একটি আগে ঘটে। আমরা স্টেশনে পৌঁছানোর আগেই ট্রেন ছেড়ে গিয়েছিল। Past Perfect আগের কাজটি চিহ্নিত করে। had + V3 শিখুন, তারপর Past Perfect Playground খেলুন।",
    },
  },
  chunks: [
    {
      id: "what-is-pastp",
      title: { en: "What is Past Perfect?", bn: "Past Perfect কী?" },
      messages: [
        {
          en: "Abdullah runs to the station. “The train had left!” The train left first. Then Abdullah arrived. Two past actions, one **earlier**.",
          bn: "আবদুল্লাহ স্টেশনে দৌড়ে গেল। “ট্রেন ছেড়ে গিয়েছিল!” ট্রেন আগে ছেড়েছে। তারপর আবদুল্লাহ পৌঁছাল। অতীতের দুটি কাজ, একটি **আগের**।",
        },
        {
          en: "**Past Perfect** shows the action that happened **earlier** in the past. The later action stays in Past Simple.",
          bn: "**Past Perfect** অতীতের **আগের** কাজটি দেখায়। পরের কাজ Past Simple-এ থাকে।",
        },
        {
          variant: "example",
          en: "The train had left when we arrived.\nMina had cooked rice before the guests came.\nI had finished before Abdullah called.",
          bn: "আমরা পৌঁছানোর সময় ট্রেন ছেড়ে গিয়েছিল।\nঅতিথিরা আসার আগেই আয়শা ভাত রান্না করেছিল।\nআবদুল্লাহ ফোন করার আগেই আমি শেষ করেছিলাম।",
          glosses: [
            { text: "had left", bn: "ছেড়ে গিয়েছিল (আগে)", focus: true },
            { text: "arrived", bn: "পৌঁছালাম (পরে)", focus: true },
            { text: "had cooked", bn: "রান্না করেছিল (আগে)", focus: true },
            { text: "came", bn: "এল (পরে)", focus: true },
            { text: "guests", bn: "অতিথি" },
          ],
        },
        {
          variant: "remember",
          en: "Past Perfect = had + V3 for the earlier past action. Later action: Past Simple.",
          bn: "Past Perfect = আগের অতীত কাজে had + V3। পরের কাজ: Past Simple।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pastpw-1",
          prompt: { en: "Which action happened first?", bn: "কোন কাজটি আগে ঘটেছিল?" },
          sentence: "When we arrived, the match had begun.",
          options: options(
            ["We arrived", "আমরা পৌঁছালাম"],
            ["The match began", "খেলা শুরু হলো"],
            ["Both at the same time", "দুটি একসঙ্গে"],
          ),
          correctOptionId: "b",
          hint: {
            en: "Find had + V3. That is the earlier action.",
            bn: "had + V3 খুঁজুন। সেটি আগের কাজ।",
          },
          explanation: {
            en: "Had begun is Past Perfect, so the match began first. Then we arrived.",
            bn: "Had begun হলো Past Perfect, তাই খেলা আগে শুরু হয়েছে। তারপর আমরা পৌঁছালাম।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-pastpw-2",
          prompt: { en: "Which sentence is Past Perfect?", bn: "কোন বাক্যটি Past Perfect?" },
          options: options(
            ["Aisha had cooked rice before we came."],
            ["Aisha has cooked rice before we came."],
            ["Aisha cooks rice before we came."],
          ),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Find had followed by a V3 word.",
            bn: "had-এর পরে একটি V3 শব্দ খুঁজুন।",
          },
          explanation: {
            en: "Had cooked is had + V3: Past Perfect.",
            bn: "Had cooked মানে had + V3: Past Perfect।",
          },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "had-v3",
      title: { en: "had + V3", bn: "had + V3" },
      messages: [
        {
          en: "Good news: the helper never changes. **had** goes with **every** Subject. Then the Verb is **V3**.",
          bn: "সুখবর: সাহায্যকারী শব্দ কখনো বদলায় না। **had** **সব** Subject-এর সঙ্গে যায়। তারপর Verb হয় **V3**।",
        },
        {
          variant: "example",
          en: "had works for every Subject",
          bn: "had সব Subject-এর সঙ্গে চলে",
          table: table(
            [
              { en: "Subject", bn: "Subject" },
              { en: "Helper", bn: "সাহায্যকারী" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              ["I", "had", "I had eaten."],
              [{ en: "he, she, it, Abdullah", bn: "he, she, it, Abdullah" }, "had", "Abdullah had gone."],
              [{ en: "you, we, they, Abdullah and Aisha", bn: "you, we, they, Abdullah and Aisha" }, "had", "They had finished."],
            ],
          ),
        },
        {
          en: "Do not use **have** or **has** for the earlier past. **She have finished before we came** is a trap. Say **She had finished**. And use V3, not Past Simple: **had gone**, not had went.",
          bn: "আগের অতীতে **have** বা **has** নয়। **She have finished before we came** একটি ফাঁদ। বলুন **She had finished**। আর V3 ব্যবহার করুন, Past Simple নয়: **had gone**, had went নয়।",
        },
        {
          variant: "remember",
          en: "had + V3 for every Subject: had eaten, had gone, had written, had done.",
          bn: "সব Subject-এর জন্য had + V3: had eaten, had gone, had written, had done।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pastph-1",
          prompt: { en: "Aisha ___ eaten before we arrived.", bn: "আমরা পৌঁছানোর আগেই আয়শা খেয়েছিল: Aisha ___ eaten before we arrived." },
          options: options(["has"], ["had"], ["have"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "The eating was earlier in the past. Which helper is for that?",
            bn: "খাওয়া অতীতের আগের ঘটনা। এর জন্য কোন সাহায্যকারী শব্দ?",
          },
          explanation: {
            en: "Earlier past takes had: Aisha had eaten.",
            bn: "আগের অতীতে had: Aisha had eaten।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-pastph-2",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["They had went home before dark."],
            ["They had gone home before dark."],
            ["They has gone home before dark."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "One uses the wrong Verb form. One uses the wrong helper.",
            bn: "একটিতে ভুল Verb রূপ। আরেকটিতে ভুল সাহায্যকারী শব্দ।",
          },
          explanation: {
            en: "They had gone: had + V3 (gone, not went).",
            bn: "They had gone: had + V3 (gone, went নয়)।",
          },
          praise: PRAISE.wellDone,
        },
        {
          id: "q-pastph-3",
          prompt: { en: "I had ___ my homework before dinner.", bn: "রাতের খাবারের আগেই আমি হোমওয়ার্ক করে ফেলেছিলাম: I had ___ my homework before dinner. (do)" },
          options: options(["did"], ["do"], ["done"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: {
            en: "After had the Verb is V3.",
            bn: "had-এর পরে Verb হয় V3।",
          },
          explanation: {
            en: "V3 of do is done: I had done.",
            bn: "do-এর V3 হলো done: I had done।",
          },
          praise: PRAISE.exactly,
        },
      ],
    },
    {
      id: "before-after",
      title: { en: "before · after · by the time", bn: "before · after · by the time" },
      messages: [
        {
          en: "Joining words show the order: **before, after, when, by the time**. The earlier action takes **had + V3**. The later action stays **Past Simple**.",
          bn: "সংযোজক শব্দ ক্রম দেখায়: **before, after, when, by the time**। আগের কাজে **had + V3**। পরের কাজ **Past Simple**-এ থাকে।",
        },
        {
          variant: "example",
          en: "After I had eaten, I went out.\nI called Aisha before she had left.\nBy the time we reached the field, the match had begun.",
          bn: "খাওয়ার পর আমি বাইরে গেলাম।\nআয়শা বেরিয়ে যাওয়ার আগে আমি ফোন করলাম।\nআমরা মাঠে পৌঁছানোর আগেই খেলা শুরু হয়ে গিয়েছিল।",
          glosses: [
            { text: "had eaten", bn: "খেয়েছিলাম (আগে)", focus: true },
            { text: "went out", bn: "বাইরে গেলাম (পরে)", focus: true },
            { text: "had begun", bn: "শুরু হয়ে গিয়েছিল (আগে)", focus: true },
            { text: "reached", bn: "পৌঁছালাম (পরে)", focus: true },
            { text: "field", bn: "মাঠ" },
          ],
        },
        {
          en: "Story order tip: ask “What happened first?” Put **had + V3** on that action. Cox's Bazar example: **Abdullah had never seen the sea before he went to Cox's Bazar.**",
          bn: "গল্পের ক্রমের টিপ: জিজ্ঞেস করুন “আগে কী ঘটেছিল?” সেই কাজে **had + V3** দিন। কক্সবাজারের উদাহরণ: **Abdullah had never seen the sea before he went to Cox's Bazar.**",
        },
        {
          variant: "remember",
          en: "Earlier action: had + V3. Later action: Past Simple. Clues: before, after, by the time, already.",
          bn: "আগের কাজ: had + V3। পরের কাজ: Past Simple। সংকেত: before, after, by the time, already।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pastpb-1",
          prompt: { en: "By the time we reached the field, the match ___.", bn: "আমরা মাঠে পৌঁছানোর আগেই খেলা শুরু হয়ে গিয়েছিল: By the time we reached the field, the match ___." },
          options: options(["had begun"], ["begins"], ["has begun"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "The match began before we reached the field.",
            bn: "আমরা মাঠে পৌঁছানোর আগেই খেলা শুরু হয়েছে।",
          },
          explanation: {
            en: "The earlier action takes had + V3: had begun.",
            bn: "আগের কাজে had + V3: had begun।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-pastpb-2",
          prompt: { en: "After Abdullah ___ lunch, he went out.", bn: "আবদুল্লাহ দুপুরের খাবার খাওয়ার পর বাইরে গেল: After Abdullah ___ lunch, he went out." },
          options: options(["has eaten"], ["had eaten"], ["eats"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Which action came first: eating or going out?",
            bn: "কোন কাজ আগে: খাওয়া না বাইরে যাওয়া?",
          },
          explanation: {
            en: "Eating came first, so it takes had + V3: had eaten.",
            bn: "খাওয়া আগে, তাই had + V3: had eaten।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-pastpb-3",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["After we had eaten, we went to the bazar."],
            ["After we have eaten, we went to the bazar."],
            ["After we eat, we went to the bazar."],
          ),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Eating came first, then going to the bazar. Mark the earlier action.",
            bn: "আগে খাওয়া, তারপর বাজারে যাওয়া। আগের কাজটি চিহ্নিত করুন।",
          },
          explanation: {
            en: "Had eaten marks the earlier action. Went is the later action in Past Simple.",
            bn: "Had eaten আগের কাজ চিহ্নিত করে। Went পরের কাজ, Past Simple-এ।",
          },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "pastp-review",
      title: { en: "Past Perfect review", bn: "Past Perfect রিভিউ" },
      messages: [
        {
          en: "Bangla trap 1: Bangla uses one form for both times (করেছিলাম). English needs **had** for the earlier one: **I had finished before Abdullah came**.",
          bn: "বাংলা ফাঁদ ১: বাংলায় দুটি সময়ের জন্য একই রূপ (করেছিলাম)। ইংরেজিতে আগের কাজে **had** লাগে: **I had finished before Abdullah came**।",
        },
        {
          en: "Bangla trap 2: do not use **have** or **has** for the earlier past. And never drop **had**: **The match begun before we arrived** misses it.",
          bn: "বাংলা ফাঁদ ২: আগের অতীতে **have** বা **has** নয়। আর **had** বাদ দেবেন না: **The match begun before we arrived**-এ এটি বাদ গেছে।",
        },
        {
          variant: "example",
          en: "I had finished before Abdullah came.\nThe match had begun before we arrived.\nShe had eaten before we reached her house.",
          bn: "আবদুল্লাহ আসার আগেই আমি শেষ করেছিলাম।\nআমরা পৌঁছানোর আগেই খেলা শুরু হয়ে গিয়েছিল।\nআমরা তার বাসায় পৌঁছানোর আগেই সে খেয়েছিল।",
          glosses: [
            { text: "had finished", bn: "শেষ করেছিলাম", focus: true },
            { text: "had begun", bn: "শুরু হয়ে গিয়েছিল", focus: true },
            { text: "had eaten", bn: "খেয়েছিল", focus: true },
            { text: "before", bn: "আগে" },
          ],
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pastpr-1",
          prompt: { en: "Pick the English for: আবদুল্লাহ আসার আগেই আমি শেষ করেছিলাম।", bn: "ইংরেজি বেছে নিন: আবদুল্লাহ আসার আগেই আমি শেষ করেছিলাম।" },
          options: options(
            ["I have finished before Abdullah came."],
            ["I had finished before Abdullah came."],
            ["I finished before Abdullah had come."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "I finished first, so I is the earlier action.",
            bn: "আমি আগে শেষ করেছি, তাই আমার কাজটি আগের।",
          },
          explanation: {
            en: "The earlier action takes had + V3: I had finished.",
            bn: "আগের কাজে had + V3: I had finished।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-pastpr-2",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(
            ["The train had left before we arrived."],
            ["The match begun before we arrived."],
            ["Aisha had cooked before the guests came."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "One sentence is missing a helper before the V3 word.",
            bn: "একটি বাক্যে V3 শব্দের আগে সাহায্যকারী শব্দ নেই।",
          },
          explanation: {
            en: "Add had before begun: The match had begun.",
            bn: "begun-এর আগে had দিন: The match had begun।",
          },
          praise: PRAISE.exactly,
        },
        {
          id: "q-pastpr-3",
          prompt: { en: "Abdullah ___ never seen the sea before he went to Cox's Bazar.", bn: "কক্সবাজারে যাওয়ার আগে আবদুল্লাহ কখনো সমুদ্র দেখেনি: Abdullah ___ never seen the sea before he went to Cox's Bazar." },
          options: options(["has"], ["have"], ["had"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: {
            en: "Seeing the sea is earlier than going to Cox's Bazar.",
            bn: "সমুদ্র দেখা কক্সবাজারে যাওয়ার আগের ঘটনা।",
          },
          explanation: {
            en: "Earlier past takes had: Abdullah had never seen the sea.",
            bn: "আগের অতীতে had: Abdullah had never seen the sea।",
          },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
