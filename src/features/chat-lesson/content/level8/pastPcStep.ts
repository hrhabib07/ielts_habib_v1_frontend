import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const PAST_PC_STEP: ChatLessonStep = {
  id: "level-8-step-past-pc",
  missionLabel: "Level 8",
  stepLabel: "Lesson 4",
  title: { en: "Past Perfect Cont.", bn: "Past Perfect Cont." },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why Past Perfect Continuous?", bn: "Past Perfect Continuous কেন?" },
    text: {
      en: "In a story, an action may have been going on for some time before another past event. Abdullah was tired because he had been running. Past Perfect Continuous gives the background. Learn had been + V-ing, then play the Past Perfect Cont. Playground.",
      bn: "গল্পে অতীতের কোনো ঘটনার আগে একটি কাজ কিছুক্ষণ ধরে চলতে পারে। আবদুল্লাহ ক্লান্ত ছিল কারণ সে দৌড়াচ্ছিল। Past Perfect Continuous পটভূমি দেয়। had been + V-ing শিখুন, তারপর Past Perfect Cont. Playground খেলুন।",
    },
  },
  chunks: [
    {
      id: "what-is-pastpc",
      title: { en: "What is Past Perfect Continuous?", bn: "Past Perfect Continuous কী?" },
      messages: [
        {
          en: "Aisha reaches school late. The class had been waiting for an hour when the teacher arrived. First the class waited, for an hour. Then the teacher arrived. The waiting is the **background**.",
          bn: "আয়শা স্কুলে দেরিতে পৌঁছাল। শিক্ষক আসার সময় ক্লাস এক ঘণ্টা ধরে অপেক্ষা করছিল। আগে ক্লাস অপেক্ষা করল, এক ঘণ্টা ধরে। তারপর শিক্ষক এলেন। অপেক্ষাটি হলো **পটভূমি**।",
        },
        {
          en: "**Past Perfect Continuous** shows an action that had been going on **up to a moment in the past**. It stresses **how long** before that moment.",
          bn: "**Past Perfect Continuous** অতীতের একটি মুহূর্ত পর্যন্ত চলতে থাকা কাজ দেখায়। এটি সেই মুহূর্তের আগে **কতক্ষণ ধরে** তা জোর দেয়।",
        },
        {
          variant: "example",
          en: "The class had been waiting for an hour.\nRafi had been running before the match.\nMina had been cooking since morning.",
          bn: "ক্লাস এক ঘণ্টা ধরে অপেক্ষা করছিল।\nখেলার আগে আবদুল্লাহ দৌড়াচ্ছিল।\nআয়শা সকাল থেকে রান্না করছিল।",
          glosses: [
            { text: "had been waiting", bn: "অপেক্ষা করছিল (আগে থেকে)", focus: true },
            { text: "had been running", bn: "দৌড়াচ্ছিল (আগে থেকে)", focus: true },
            { text: "had been cooking", bn: "রান্না করছিল (আগে থেকে)", focus: true },
            { text: "for an hour", bn: "এক ঘণ্টা ধরে" },
            { text: "since morning", bn: "সকাল থেকে" },
          ],
        },
        {
          en: "Compare: **Present Perfect Continuous** goes up to **now** (has been waiting). **Past Perfect Continuous** goes up to **then** (had been waiting).",
          bn: "তুলনা: **Present Perfect Continuous** যায় **এখন** পর্যন্ত (has been waiting)। **Past Perfect Continuous** যায় **তখন** পর্যন্ত (had been waiting)।",
        },
        {
          variant: "remember",
          en: "Past Perfect Continuous = had been + V-ing. How long before a past moment.",
          bn: "Past Perfect Continuous = had been + V-ing। অতীতের একটি মুহূর্তের আগে কতক্ষণ।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pastpcw-1",
          prompt: { en: "Which sentence is Past Perfect Continuous?", bn: "কোন বাক্যটি Past Perfect Continuous?" },
          options: options(
            ["Abdullah had been running."],
            ["Abdullah has been running."],
            ["Abdullah was running."],
          ),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Find had, then been, then an -ing word.",
            bn: "had খুঁজুন, তারপর been, তারপর একটি -ing শব্দ।",
          },
          explanation: {
            en: "Had been running is had + been + V-ing. Has been running is Present Perfect Continuous and was running is Past Continuous.",
            bn: "Had been running মানে had + been + V-ing। Has been running Present Perfect Continuous আর was running Past Continuous।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-pastpcw-2",
          prompt: { en: "What does Past Perfect Continuous show?", bn: "Past Perfect Continuous কী দেখায়?" },
          options: options(
            ["An action that had been going on before a past moment", "অতীতের একটি মুহূর্তের আগে চলতে থাকা কাজ"],
            ["An action going on right now", "ঠিক এখন চলছে এমন কাজ"],
            ["A plan for next week", "আগামী সপ্তাহের পরিকল্পনা"],
          ),
          correctOptionId: "a",
          hint: {
            en: "Had is the past helper. It looks back from a past moment.",
            bn: "Had হলো অতীতের সাহায্যকারী শব্দ। এটি অতীতের একটি মুহূর্ত থেকে পিছনে তাকায়।",
          },
          explanation: {
            en: "It looks back from a past moment to show how long the action had been going on.",
            bn: "এটি অতীতের একটি মুহূর্ত থেকে পিছনে তাকিয়ে দেখায় কাজটি কতক্ষণ চলছিল।",
          },
          praise: PRAISE.correct,
        },
      ],
    },
    {
      id: "had-been-ing",
      title: { en: "had + been + V-ing", bn: "had + been + V-ing" },
      messages: [
        {
          en: "Good news: **had** is the same for every Subject. No have or has choice. Pattern: **had + been + V-ing**.",
          bn: "সুখবর: **had** সব Subject-এর জন্য একই। have বা has বেছে নিতে হয় না। প্যাটার্ন: **had + been + V-ing**।",
        },
        {
          variant: "example",
          en: "had been works with every Subject",
          bn: "had been সব Subject-এর সঙ্গে চলে",
          table: table(
            [
              { en: "Subject", bn: "Subject" },
              { en: "Helper", bn: "সাহায্যকারী" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              [{ en: "I, you, we, they", bn: "I, you, we, they" }, "had been", "We had been waiting."],
              [{ en: "he, she, it, Abdullah", bn: "he, she, it, Abdullah" }, "had been", "Abdullah had been waiting."],
            ],
          ),
        },
        {
          en: "In a past story, never use **has been** or **have been** for the earlier action. And never drop been: **I had waiting** is wrong. Say **I had been waiting**.",
          bn: "অতীতের গল্পে আগের কাজে **has been** বা **have been** নয়। আর been বাদ নয়: **I had waiting** ভুল। বলুন **I had been waiting**।",
        },
        {
          variant: "remember",
          en: "had been + V-ing for every Subject: I had been, she had been, they had been.",
          bn: "সব Subject-এর জন্য had been + V-ing: I had been, she had been, they had been।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pastpch-1",
          prompt: { en: "They ___ been playing before it rained.", bn: "বৃষ্টির আগে তারা খেলছিল: They ___ been playing before it rained." },
          options: options(["had"], ["have"], ["has"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Before it rained is in the past. Which helper looks back from the past?",
            bn: "বৃষ্টির আগে অতীতের কথা। কোন সাহায্যকারী শব্দ অতীত থেকে পিছনে তাকায়?",
          },
          explanation: {
            en: "A past story takes had: They had been playing.",
            bn: "অতীতের গল্পে had: They had been playing।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-pastpch-2",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["She had been cooking."],
            ["She has been cooking before we came."],
            ["She had cooking."],
          ),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "One uses the wrong helper for a past story. One drops been.",
            bn: "একটিতে অতীতের গল্পে ভুল সাহায্যকারী শব্দ। আরেকটিতে been বাদ গেছে।",
          },
          explanation: {
            en: "Had been + -ing is the pattern: She had been cooking.",
            bn: "প্যাটার্ন হলো had been + -ing: She had been cooking।",
          },
          praise: PRAISE.right,
        },
        {
          id: "q-pastpch-3",
          prompt: { en: "Abdullah had been ___ for an hour.", bn: "আবদুল্লাহ এক ঘণ্টা ধরে অপেক্ষা করছিল: Abdullah had been ___ for an hour. (wait)" },
          options: options(["wait"], ["waiting"], ["waited"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "After been the Verb ends in -ing.",
            bn: "been-এর পরে Verb -ing দিয়ে শেষ হয়।",
          },
          explanation: {
            en: "After had been use V-ing: waiting.",
            bn: "had been-এর পরে V-ing: waiting।",
          },
          praise: PRAISE.exactly,
        },
      ],
    },
    {
      id: "before-event",
      title: { en: "Before another event", bn: "আরেকটি ঘটনার আগে" },
      messages: [
        {
          en: "Use Past Perfect Continuous to explain a past situation. **Abdullah was tired because he had been running.** The reason (running) was going on before the result (tired).",
          bn: "অতীতের একটি অবস্থা ব্যাখ্যা করতে Past Perfect Continuous ব্যবহার করুন। **Abdullah was tired because he had been running.** কারণ (দৌড়ানো) ফলাফলের (ক্লান্ত) আগে চলছিল।",
        },
        {
          en: "It often comes with **because, when, before, by the time**. The later event stays in **Past Simple**.",
          bn: "এটি প্রায়ই **because, when, before, by the time**-এর সঙ্গে আসে। পরের ঘটনা **Past Simple**-এ থাকে।",
        },
        {
          variant: "example",
          en: "The road was wet because it had been raining all night.\nWhen the teacher arrived, we had been waiting for an hour.\nMina was tired because she had been working in the bazar.",
          bn: "রাস্তা ভেজা ছিল কারণ সারা রাত বৃষ্টি হচ্ছিল।\nশিক্ষক আসার সময় আমরা এক ঘণ্টা ধরে অপেক্ষা করছিলাম।\nআয়শা ক্লান্ত ছিল কারণ সে বাজারে কাজ করছিল।",
          glosses: [
            { text: "had been raining", bn: "বৃষ্টি হচ্ছিল", focus: true },
            { text: "had been waiting", bn: "অপেক্ষা করছিলাম", focus: true },
            { text: "had been working", bn: "কাজ করছিল", focus: true },
            { text: "arrived", bn: "এলেন" },
            { text: "tired", bn: "ক্লান্ত" },
          ],
        },
        {
          variant: "remember",
          en: "Earlier background: had been + V-ing. Later event: Past Simple.",
          bn: "আগের পটভূমি: had been + V-ing। পরের ঘটনা: Past Simple।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pastpcb-1",
          prompt: { en: "The road was wet because it ___ all night.", bn: "রাস্তা ভেজা ছিল কারণ সারা রাত বৃষ্টি হচ্ছিল: The road was wet because it ___ all night." },
          options: options(["had been raining"], ["has been raining"], ["was rain"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "The rain came before the wet road, both in the past.",
            bn: "বৃষ্টি ভেজা রাস্তার আগে এসেছে, দুটিই অতীতে।",
          },
          explanation: {
            en: "The earlier background takes had been + -ing: had been raining.",
            bn: "আগের পটভূমিতে had been + -ing: had been raining।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-pastpcb-2",
          prompt: { en: "When Abdullah arrived, Aisha ___ for an hour.", bn: "আবদুল্লাহ যখন এল, আয়শা এক ঘণ্টা ধরে অপেক্ষা করছিল: When Abdullah arrived, Aisha ___ for an hour." },
          options: options(["had been waiting"], ["has been waiting"], ["is waiting"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Arrived is Past Simple, so the waiting is the earlier background.",
            bn: "Arrived Past Simple, তাই অপেক্ষাটি আগের পটভূমি।",
          },
          explanation: {
            en: "The waiting came before Abdullah arrived: had been waiting.",
            bn: "অপেক্ষা আবদুল্লাহর আসার আগে হয়েছে: had been waiting।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-pastpcb-3",
          prompt: { en: "Which action started first?", bn: "কোন কাজটি আগে শুরু হয়েছিল?" },
          sentence: "When I reached the school, the class had been waiting for an hour.",
          options: options(
            ["I reached the school", "আমি স্কুলে পৌঁছালাম"],
            ["The class started waiting", "ক্লাস অপেক্ষা শুরু করেছিল"],
            ["Both at the same time", "দুটি একসঙ্গে"],
          ),
          correctOptionId: "b",
          hint: {
            en: "Find had been + -ing. That is the earlier background.",
            bn: "had been + -ing খুঁজুন। সেটি আগের পটভূমি।",
          },
          explanation: {
            en: "Had been waiting started first. Then I reached the school.",
            bn: "Had been waiting আগে শুরু হয়েছে। তারপর আমি স্কুলে পৌঁছালাম।",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "pastpc-review",
      title: { en: "Past Perfect Cont. review", bn: "Past Perfect Cont. রিভিউ" },
      messages: [
        {
          en: "Bangla trap 1: been goes missing. **I had waiting** is wrong. Say **I had been waiting**.",
          bn: "বাংলা ফাঁদ ১: been বাদ পড়ে যায়। **I had waiting** ভুল। বলুন **I had been waiting**।",
        },
        {
          en: "Bangla trap 2: the wrong helper in a past story. **She has been waiting when I arrived** is wrong. Say **She had been waiting when I arrived**.",
          bn: "বাংলা ফাঁদ ২: অতীতের গল্পে ভুল সাহায্যকারী শব্দ। **She has been waiting when I arrived** ভুল। বলুন **She had been waiting when I arrived**।",
        },
        {
          variant: "example",
          en: "I had been waiting for an hour.\nShe had been waiting when I arrived.\nThey had been playing in the rain.",
          bn: "আমি এক ঘণ্টা ধরে অপেক্ষা করছিলাম।\nআমি পৌঁছানোর সময় সে অপেক্ষা করছিল।\nতারা বৃষ্টিতে খেলছিল।",
          glosses: [
            { text: "had been waiting", bn: "অপেক্ষা করছিলাম, করছিল", focus: true },
            { text: "had been playing", bn: "খেলছিল", focus: true },
            { text: "arrived", bn: "পৌঁছালাম" },
            { text: "rain", bn: "বৃষ্টি" },
          ],
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pastpcr-1",
          prompt: { en: "Pick the English for: আমি পৌঁছানোর আগে সে এক ঘণ্টা ধরে অপেক্ষা করছিল।", bn: "ইংরেজি বেছে নিন: আমি পৌঁছানোর আগে সে এক ঘণ্টা ধরে অপেক্ষা করছিল।" },
          options: options(
            ["She had been waiting for an hour before I arrived."],
            ["She has been waiting for an hour before I arrived."],
            ["She had waiting for an hour before I arrived."],
          ),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "One uses has for a past story. One drops been.",
            bn: "একটিতে অতীতের গল্পে has। আরেকটিতে been বাদ গেছে।",
          },
          explanation: {
            en: "A past background takes had been + -ing: She had been waiting.",
            bn: "অতীতের পটভূমিতে had been + -ing: She had been waiting।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-pastpcr-2",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(
            ["We had been playing cricket."],
            ["I had waiting for Abdullah."],
            ["They had been working."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Check that been is there.",
            bn: "been আছে কি না দেখুন।",
          },
          explanation: {
            en: "I had waiting drops been. Say I had been waiting.",
            bn: "I had waiting-এ been বাদ গেছে। বলুন I had been waiting।",
          },
          praise: PRAISE.exactly,
        },
        {
          id: "q-pastpcr-3",
          prompt: { en: "He ___ studying all night before the exam.", bn: "পরীক্ষার আগে সে সারা রাত পড়ছিল: He ___ studying all night before the exam." },
          options: options(["had been"], ["has been"], ["had"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Before the exam is a past moment. Do not drop been.",
            bn: "পরীক্ষার আগে অতীতের একটি মুহূর্ত। been বাদ দেবেন না।",
          },
          explanation: {
            en: "A past background takes had been: He had been studying.",
            bn: "অতীতের পটভূমিতে had been: He had been studying।",
          },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
