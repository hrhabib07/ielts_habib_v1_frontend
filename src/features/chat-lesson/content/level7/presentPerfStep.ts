import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const PRESENT_PERF_STEP: ChatLessonStep = {
  id: "level-7-step-present-perf",
  missionLabel: "Level 7",
  stepLabel: "Lesson 2",
  title: { en: "Present Perfect", bn: "Present Perfect" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why Present Perfect?", bn: "Present Perfect কেন?" },
    text: {
      en: "Some talk links the past to now: I have seen that book, Aisha has finished her homework, we have lived here for five years. Past Simple closes the time. Present Perfect keeps it open. Learn have, has + V3, then play the Present Perfect Playground.",
      bn: "কিছু কথা অতীতকে এখনের সঙ্গে জোড়ে: আমি লাইব্রেরিটি দেখেছি, আয়শা হোমওয়ার্ক শেষ করেছে, আমরা পাঁচ বছর ধরে এখানে আছি। Past Simple সময় বন্ধ করে। Present Perfect সময় খোলা রাখে। have, has + V3 শিখুন, তারপর Present Perfect Playground খেলুন।",
    },
  },
  chunks: [
    {
      id: "what-is-pp",
      title: { en: "What is Present Perfect?", bn: "Present Perfect কী?" },
      messages: [
        {
          en: "Yusuf asks Abdullah: “Have you seen the new book?” Abdullah: “Yes, I have seen it.” The time is not important. What matters is the **experience now**.",
          bn: "আয়শা আবদুল্লাহকে জিজ্ঞেস করল: “নতুন বইটা দেখেছ?” Abdullah: “Yes, I have seen it।” সময় গুরুত্বপূর্ণ নয়। গুরুত্বপূর্ণ হলো **এখনকার অভিজ্ঞতা**।",
        },
        {
          en: "**Present Perfect** links the past to the present: life experience, a result now, or a time that is **not finished** (today, this week, so far).",
          bn: "**Present Perfect** অতীতকে বর্তমানের সঙ্গে জোড়ে: জীবনের অভিজ্ঞতা, এখনকার ফলাফল, বা এমন সময় যা **শেষ হয়নি** (today, this week, so far)।",
        },
        {
          variant: "example",
          en: "I have eaten biryani in Dhaka.\nMina has finished her homework.\nWe have lived here for five years.",
          bn: "আমি ঢাকায় বিরিয়ানি খেয়েছি।\nআয়শা তার হোমওয়ার্ক শেষ করেছে।\nআমরা পাঁচ বছর ধরে এখানে আছি।",
          glosses: [
            { text: "have eaten", bn: "খেয়েছি", focus: true },
            { text: "has finished", bn: "শেষ করেছে", focus: true },
            { text: "have lived", bn: "আছি, বাস করছি", focus: true },
            { text: "homework", bn: "হোমওয়ার্ক" },
            { text: "for five years", bn: "পাঁচ বছর ধরে" },
          ],
        },
        {
          en: "Compare: **Past Simple** closes the time (I ate biryani yesterday). **Present Perfect** keeps it open (I have eaten biryani, in my life so far).",
          bn: "তুলনা: **Past Simple** সময় বন্ধ করে (I ate biryani yesterday)। **Present Perfect** সময় খোলা রাখে (I have eaten biryani, জীবনে এখন পর্যন্ত)।",
        },
        {
          variant: "remember",
          en: "Present Perfect = have, has + V3. Clues: ever, never, already, yet, just, so far, since, for.",
          bn: "Present Perfect = have, has + V3। সংকেত: ever, never, already, yet, just, so far, since, for।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-ppw-1",
          prompt: { en: "Which clue points to Present Perfect?", bn: "কোন সংকেত Present Perfect দেখায়?" },
          options: options(["yesterday"], ["never"], ["two days ago"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Which clue does not close the time?",
            bn: "কোন সংকেত সময় বন্ধ করে না?",
          },
          explanation: {
            en: "Never talks about life so far: Present Perfect. Yesterday and ago close the time.",
            bn: "Never জীবনের এখন পর্যন্ত সময়ের কথা বলে: Present Perfect। Yesterday আর ago সময় বন্ধ করে।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-ppw-2",
          prompt: { en: "Which sentence is Present Perfect?", bn: "কোন বাক্যটি Present Perfect?" },
          options: options(
            ["We ate rice last night."],
            ["We are eating rice now."],
            ["We have eaten rice already."],
          ),
          englishOptions: true,
          correctOptionId: "c",
          hint: {
            en: "Find have or has plus a V3 word.",
            bn: "have বা has আর একটি V3 শব্দ খুঁজুন।",
          },
          explanation: {
            en: "Have eaten is have + V3. Ate is finished and are eating is in progress.",
            bn: "Have eaten মানে have + V3। Ate শেষ হওয়া কাজ আর are eating চলমান।",
          },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "have-has",
      title: { en: "have · has + V3", bn: "have · has + V3" },
      messages: [
        {
          en: "The helper changes with the Subject: **have** or **has**. Then the Verb is always the **past participle (V3)**. Bangla hides the helper inside করেছি. English shows it.",
          bn: "Subject অনুযায়ী সাহায্যকারী শব্দ বদলায়: **have** বা **has**। তারপর Verb সবসময় **past participle (V3)**। বাংলায় সাহায্যকারী শব্দ করেছি-র ভেতরে লুকিয়ে থাকে। ইংরেজিতে এটি দেখাতে হয়।",
        },
        {
          variant: "example",
          en: "Match have or has to the Subject",
          bn: "Subject-এর সঙ্গে have বা has মেলান",
          table: table(
            [
              { en: "Subject", bn: "Subject" },
              { en: "Helper", bn: "সাহায্যকারী" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              [{ en: "I, you, we, they, Abdullah and Aisha", bn: "I, you, we, they, Abdullah and Aisha" }, "have", "We have finished."],
              [{ en: "he, she, it, Abdullah", bn: "he, she, it, Abdullah" }, "has", "Abdullah has finished."],
            ],
          ),
        },
        {
          en: "Never mix them. **He have completed** is a Bangla trap. Say **He has completed**. And never use the helper twice: **has finished**, not has have finished.",
          bn: "কখনো মিশিয়ে ফেলবেন না। **He have completed** একটি বাংলা ফাঁদ। বলুন **He has completed**। আর সাহায্যকারী শব্দ দুবার নয়: **has finished**, has have finished নয়।",
        },
        {
          variant: "remember",
          en: "I, you, we, they have · he, she, it has. Then V3: have finished, has finished.",
          bn: "I, you, we, they have · he, she, it has। তারপর V3: have finished, has finished।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pph-1",
          prompt: { en: "They ___ finished the exam.", bn: "তারা পরীক্ষা শেষ করেছে: They ___ finished the exam." },
          options: options(["has"], ["have"], ["is"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "They is many people. Which helper goes with they?",
            bn: "They অনেকজন। they-এর সঙ্গে কোন সাহায্যকারী শব্দ যায়?",
          },
          explanation: {
            en: "I, you, we, they take have: they have finished.",
            bn: "I, you, we, they-এর সঙ্গে have: they have finished।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-pph-2",
          prompt: { en: "Aisha ___ seen that book.", bn: "আয়শা লাইব্রেরিটি দেখেছে: Aisha ___ seen that book." },
          options: options(["have"], ["has"], ["had"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Aisha is one person.",
            bn: "আয়শা একজন।",
          },
          explanation: {
            en: "One person takes has: Aisha has seen.",
            bn: "একজনের সঙ্গে has: Aisha has seen।",
          },
          praise: PRAISE.exactly,
        },
        {
          id: "q-pph-3",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["He have gone to Sylhet."],
            ["He has gone to Sylhet."],
            ["He has go to Sylhet."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "One sentence uses the wrong helper. One uses the wrong Verb form.",
            bn: "একটি বাক্যে ভুল সাহায্যকারী শব্দ। আরেকটিতে ভুল Verb রূপ।",
          },
          explanation: {
            en: "He takes has, and the Verb is V3: He has gone.",
            bn: "He-এর সঙ্গে has, আর Verb হয় V3: He has gone।",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "pp-words",
      title: { en: "V3 and clue words", bn: "V3 আর সংকেত শব্দ" },
      messages: [
        {
          en: "The **past participle (V3)** of a regular Verb ends in **-ed**: finished, played, visited. Many common Verbs are **irregular**. Learn these nine first.",
          bn: "নিয়মিত Verb-এর **past participle (V3)** শেষে **-ed**: finished, played, visited। অনেক সাধারণ Verb **অনিয়মিত**। প্রথমে এই নয়টি শিখুন।",
        },
        {
          variant: "example",
          en: "Nine irregular V3 words",
          bn: "নয়টি অনিয়মিত V3 শব্দ",
          table: table(
            [
              { en: "Verb", bn: "Verb" },
              { en: "Past Simple", bn: "Past Simple" },
              { en: "V3", bn: "V3" },
            ],
            [
              ["go", "went", "gone"],
              ["see", "saw", "seen"],
              ["write", "wrote", "written"],
              ["take", "took", "taken"],
              ["begin", "began", "begun"],
              ["eat", "ate", "eaten"],
              ["do", "did", "done"],
              ["have", "had", "had"],
              ["be", "was, were", "been"],
            ],
          ),
        },
        {
          en: "These words often come with Present Perfect: **ever, never, already, yet, just, so far**. Use **since** with a starting point (since 2019) and **for** with a length (for five years).",
          bn: "এই শব্দগুলো প্রায়ই Present Perfect-এর সঙ্গে আসে: **ever, never, already, yet, just, so far**। শুরুর সময়ের সঙ্গে **since** (since 2019) আর সময়ের দৈর্ঘ্যের সঙ্গে **for** (for five years)।",
        },
        {
          variant: "example",
          en: "Abdullah has never seen snow.\nI have already done my homework.\nWe have lived here since 2019.",
          bn: "আবদুল্লাহ কখনো তুষার দেখেনি।\nআমি ইতিমধ্যে হোমওয়ার্ক করে ফেলেছি।\nআমরা ২০১৯ সাল থেকে এখানে আছি।",
          glosses: [
            { text: "never", bn: "কখনো না", focus: true },
            { text: "already", bn: "ইতিমধ্যে", focus: true },
            { text: "since", bn: "থেকে", focus: true },
            { text: "snow", bn: "তুষার" },
          ],
        },
        {
          variant: "remember",
          en: "go → gone · see → seen · write → written · take → taken · begin → begun · eat → eaten · do → done · have → had · be → been. Not I have went.",
          bn: "go → gone · see → seen · write → written · take → taken · begin → begun · eat → eaten · do → done · have → had · be → been। I have went নয়।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-ppv-1",
          prompt: { en: "I have ___ my breakfast.", bn: "আমি নাস্তা খেয়ে ফেলেছি: I have ___ my breakfast. (eat)" },
          options: options(["ate"], ["eaten"], ["eat"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "After have the Verb is V3, not the Past Simple word.",
            bn: "have-এর পরে Verb হয় V3, Past Simple শব্দ নয়।",
          },
          explanation: {
            en: "V3 of eat is eaten: I have eaten.",
            bn: "eat-এর V3 হলো eaten: I have eaten।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-ppv-2",
          prompt: { en: "Abdullah has ___ to Cox's Bazar twice.", bn: "আবদুল্লাহ দুবার কক্সবাজার গেছে: Abdullah has ___ to Cox's Bazar twice. (be)" },
          options: options(["was"], ["be"], ["been"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: {
            en: "V3 of be is a small word that starts with b.",
            bn: "be-এর V3 একটি ছোট শব্দ যা b দিয়ে শুরু।",
          },
          explanation: {
            en: "V3 of be is been: has been.",
            bn: "be-এর V3 হলো been: has been।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-ppv-3",
          prompt: { en: "We have lived here ___ 2019.", bn: "আমরা ২০১৯ সাল থেকে এখানে আছি: We have lived here ___ 2019." },
          options: options(["for"], ["since"], ["ago"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "2019 is a starting point, not a length of time.",
            bn: "২০১৯ একটি শুরুর সময়, সময়ের দৈর্ঘ্য নয়।",
          },
          explanation: {
            en: "Since goes with a starting point: since 2019. For goes with a length: for five years.",
            bn: "Since শুরুর সময়ের সঙ্গে: since 2019। For দৈর্ঘ্যের সঙ্গে: for five years।",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "pp-review",
      title: { en: "Present Perfect review", bn: "Present Perfect রিভিউ" },
      messages: [
        {
          en: "Bangla trap 1: Bangla has no separate helper (করেছে). Everyday English sometimes says **She finished already**. Better in IELTS: **She has finished already**.",
          bn: "বাংলা ফাঁদ ১: বাংলায় আলাদা সাহায্যকারী শব্দ নেই (করেছে)। দৈনন্দিন ইংরেজিতে কখনো **She finished already** বলা হয়। IELTS-এ ভালো: **She has finished already**।",
        },
        {
          en: "Bangla trap 2: after have or has use **V3**, never Past Simple. **I have went** is wrong. Say **I have gone**.",
          bn: "বাংলা ফাঁদ ২: have বা has-এর পরে **V3**, কখনো Past Simple নয়। **I have went** ভুল। বলুন **I have gone**।",
        },
        {
          variant: "example",
          en: "She has finished already.\nI have gone to the bazar.\nHe has completed the work.",
          bn: "সে ইতিমধ্যে শেষ করেছে।\nআমি বাজারে গিয়েছি।\nসে কাজটি শেষ করেছে।",
          glosses: [
            { text: "has finished", bn: "শেষ করেছে", focus: true },
            { text: "have gone", bn: "গিয়েছি", focus: true },
            { text: "has completed", bn: "সম্পন্ন করেছে", focus: true },
            { text: "already", bn: "ইতিমধ্যে" },
          ],
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-ppr-1",
          prompt: { en: "Pick the English for: সে ইতিমধ্যে শেষ করেছে।", bn: "ইংরেজি বেছে নিন: সে ইতিমধ্যে শেষ করেছে।" },
          options: options(
            ["She finished already."],
            ["She has finished already."],
            ["She have finished already."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "One drops the helper. One uses the wrong helper.",
            bn: "একটিতে সাহায্যকারী শব্দ বাদ গেছে। আরেকটিতে ভুল সাহায্যকারী শব্দ।",
          },
          explanation: {
            en: "Already with a result now needs has + V3: She has finished.",
            bn: "এখনকার ফলাফলের সঙ্গে already-তে has + V3: She has finished।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-ppr-2",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(
            ["Abdullah has seen the book."],
            ["I have went to the bazar."],
            ["We have eaten lunch."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Check the V3 form after have.",
            bn: "have-এর পরে V3 রূপটি দেখুন।",
          },
          explanation: {
            en: "Went is Past Simple. After have use gone: I have gone.",
            bn: "Went হলো Past Simple। have-এর পরে gone: I have gone।",
          },
          praise: PRAISE.exactly,
        },
        {
          id: "q-ppr-3",
          prompt: { en: "He ___ completed the work.", bn: "সে কাজটি শেষ করেছে: He ___ completed the work." },
          options: options(["have"], ["has"], ["is"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "He is one person. Do not copy the Bangla trap.",
            bn: "He একজন। বাংলা ফাঁদ নকল করবেন না।",
          },
          explanation: {
            en: "He takes has: He has completed the work.",
            bn: "He-এর সঙ্গে has: He has completed the work।",
          },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
