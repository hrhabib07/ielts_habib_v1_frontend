import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const FUTURE_PERF_STEP: ChatLessonStep = {
  id: "level-7-step-future-perf",
  missionLabel: "Level 7",
  stepLabel: "Lesson 4",
  title: { en: "Future Perfect", bn: "Future Perfect" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why Future Perfect?", bn: "Future Perfect কেন?" },
    text: {
      en: "Plans have deadlines: By Friday I will have finished the book. By 2030 I will have taken the IELTS test. Future Perfect says something will be complete by a future point. It is useful in IELTS Speaking Part 3. Learn will have + V3, then play the Future Perfect Playground.",
      bn: "পরিকল্পনার সময়সীমা থাকে: শুক্রবারের মধ্যে আমি বইটি শেষ করে ফেলব। ২০৩০ সালের মধ্যে আমি IELTS পরীক্ষা দিয়ে ফেলব। Future Perfect বলে ভবিষ্যতের একটি সময়ের মধ্যে কিছু শেষ হয়ে যাবে। IELTS Speaking Part 3-এ এটি কাজে লাগে। will have + V3 শিখুন, তারপর Future Perfect Playground খেলুন।",
    },
  },
  chunks: [
    {
      id: "what-is-fp",
      title: { en: "What is Future Perfect?", bn: "Future Perfect কী?" },
      messages: [
        {
          en: "Aisha says: “By next June, I will have finished school.” Today she is still studying. But on that future day, school will be **complete**.",
          bn: "আয়শা বলল: “By next June, I will have finished school।” আজ সে এখনো পড়ছে। কিন্তু সেই ভবিষ্যৎ দিনে স্কুল **শেষ** হয়ে যাবে।",
        },
        {
          en: "**Future Perfect** shows an action that will be **finished by a future time**. You stand in the future and look back.",
          bn: "**Future Perfect** এমন কাজ দেখায় যা **ভবিষ্যতের একটি সময়ের মধ্যে শেষ** হয়ে যাবে। আপনি ভবিষ্যতে দাঁড়িয়ে পেছনে তাকান।",
        },
        {
          variant: "example",
          en: "By Friday, I will have finished the book.\nBy noon, we will have reached Sylhet.\nBy 2030, Aisha will have saved enough money.",
          bn: "শুক্রবারের মধ্যে আমি বইটি শেষ করে ফেলব।\nদুপুরের মধ্যে আমরা সিলেটে পৌঁছে যাব।\n২০৩০ সালের মধ্যে আয়শা যথেষ্ট টাকা জমিয়ে ফেলবে।",
          glosses: [
            { text: "will have finished", bn: "শেষ করে ফেলব", focus: true },
            { text: "will have reached", bn: "পৌঁছে যাব", focus: true },
            { text: "will have saved", bn: "জমিয়ে ফেলবে", focus: true },
            { text: "by", bn: "মধ্যে, ততক্ষণে" },
            { text: "enough", bn: "যথেষ্ট" },
          ],
        },
        {
          en: "Compare: **Future Simple** is a plain prediction (I will finish the book). **Future Perfect** adds a deadline: complete **by** that time.",
          bn: "তুলনা: **Future Simple** সাধারণ ভবিষ্যদ্বাণী (I will finish the book)। **Future Perfect** সময়সীমা যোগ করে: সেই সময়ের **মধ্যে** শেষ।",
        },
        {
          variant: "remember",
          en: "Future Perfect = will have + V3. Clues: by Friday, by noon, by 2030, by then, by the time.",
          bn: "Future Perfect = will have + V3। সংকেত: by Friday, by noon, by 2030, by then, by the time।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-fpw-1",
          prompt: { en: "Which clue points to Future Perfect?", bn: "কোন সংকেত Future Perfect দেখায়?" },
          options: options(["by Friday"], ["yesterday"], ["right now"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Which clue is a future deadline?",
            bn: "কোন সংকেতটি ভবিষ্যতের সময়সীমা?",
          },
          explanation: {
            en: "By Friday is a future deadline: Future Perfect.",
            bn: "By Friday ভবিষ্যতের সময়সীমা: Future Perfect।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-fpw-2",
          prompt: { en: "Which sentence is Future Perfect?", bn: "কোন বাক্যটি Future Perfect?" },
          options: options(
            ["We will be waiting at six."],
            ["We will have arrived by six."],
            ["We arrived at six."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Find will have plus a V3 word.",
            bn: "will have আর একটি V3 শব্দ খুঁজুন।",
          },
          explanation: {
            en: "Will have arrived is will have + V3. Will be waiting is Continuous.",
            bn: "Will have arrived মানে will have + V3। Will be waiting হলো Continuous।",
          },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "will-have",
      title: { en: "will have + V3", bn: "will have + V3" },
      messages: [
        {
          en: "The helper is always **will have**. It goes with **every** Subject, so there is no has here. Then the Verb is **V3**.",
          bn: "সাহায্যকারী শব্দ সবসময় **will have**। এটি **সব** Subject-এর সঙ্গে যায়, তাই এখানে has নেই। তারপর Verb হয় **V3**।",
        },
        {
          variant: "example",
          en: "will have works for every Subject",
          bn: "will have সব Subject-এর সঙ্গে চলে",
          table: table(
            [
              { en: "Subject", bn: "Subject" },
              { en: "Helper", bn: "সাহায্যকারী" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              ["I", "will have", "I will have finished."],
              [{ en: "he, she, it, Abdullah", bn: "he, she, it, Abdullah" }, "will have", "Abdullah will have finished."],
              [{ en: "you, we, they, Abdullah and Aisha", bn: "you, we, they, Abdullah and Aisha" }, "will have", "They will have finished."],
            ],
          ),
        },
        {
          en: "Keep all three parts. **I will finished** and **Abdullah will has finished** are traps. Say **I will have finished**. Use V3: **will have gone**, not will have went.",
          bn: "তিনটি অংশই রাখুন। **I will finished** আর **Abdullah will has finished** ফাঁদ। বলুন **I will have finished**। V3 ব্যবহার করুন: **will have gone**, will have went নয়।",
        },
        {
          variant: "remember",
          en: "will have + V3 for every Subject: will have eaten, will have written, will have done.",
          bn: "সব Subject-এর জন্য will have + V3: will have eaten, will have written, will have done।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-fpwh-1",
          prompt: { en: "By Friday, I will ___ finished the book.", bn: "শুক্রবারের মধ্যে আমি বইটি শেষ করে ফেলব: By Friday, I will ___ finished the book." },
          options: options(["has"], ["have"], ["had"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "After will the helper is the base form.",
            bn: "will-এর পরে সাহায্যকারী শব্দ হয় base form।",
          },
          explanation: {
            en: "After will comes have: will have finished.",
            bn: "will-এর পরে have: will have finished।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-fpwh-2",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["Abdullah will has finished school by June."],
            ["Abdullah will finished school by June."],
            ["Abdullah will have finished school by June."],
          ),
          englishOptions: true,
          correctOptionId: "c",
          hint: {
            en: "One sentence uses has. One drops have.",
            bn: "একটি বাক্যে has আছে। আরেকটিতে have বাদ গেছে।",
          },
          explanation: {
            en: "Will have goes with every Subject: Abdullah will have finished.",
            bn: "Will have সব Subject-এর সঙ্গে: Abdullah will have finished।",
          },
          praise: PRAISE.wellDone,
        },
        {
          id: "q-fpwh-3",
          prompt: { en: "By tonight, Abdullah will have ___ all the letters.", bn: "আজ রাতের মধ্যে আবদুল্লাহ সব চিঠি লিখে ফেলবে: By tonight, Abdullah will have ___ all the letters. (write)" },
          options: options(["wrote"], ["written"], ["write"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "After will have the Verb is V3.",
            bn: "will have-এর পরে Verb হয় V3।",
          },
          explanation: {
            en: "V3 of write is written: will have written.",
            bn: "write-এর V3 হলো written: will have written।",
          },
          praise: PRAISE.exactly,
        },
      ],
    },
    {
      id: "by-then",
      title: { en: "by then · by the time", bn: "by then · by the time" },
      messages: [
        {
          en: "Future Perfect loves deadline words: **by Friday, by noon, by 2030, by then**. Use **by**, not until: until means all the time up to a point.",
          bn: "Future Perfect সময়সীমার শব্দ পছন্দ করে: **by Friday, by noon, by 2030, by then**। **by** ব্যবহার করুন, until নয়: until মানে একটি সময় পর্যন্ত পুরোটা সময়।",
        },
        {
          en: "After **by the time**, use **Present Simple**, not will. **By the time Aisha arrives, we will have eaten.** Never: By the time Aisha will arrive.",
          bn: "**by the time**-এর পরে **Present Simple**, will নয়। **By the time Aisha arrives, we will have eaten.** কখনো নয়: By the time Aisha will arrive।",
        },
        {
          variant: "example",
          en: "By then, I will have taken the test.\nBy the time you come home, I will have cooked dinner.\nBy next June, Abdullah will have finished school.",
          bn: "ততক্ষণে আমি পরীক্ষা দিয়ে ফেলব।\nতুমি বাসায় আসার আগেই আমি রাতের খাবার রান্না করে ফেলব।\nআগামী জুনের মধ্যে আবদুল্লাহ স্কুল শেষ করে ফেলবে।",
          glosses: [
            { text: "by then", bn: "ততক্ষণে", focus: true },
            { text: "by the time", bn: "যতক্ষণে, ততক্ষণে", focus: true },
            { text: "will have cooked", bn: "রান্না করে ফেলব", focus: true },
            { text: "come", bn: "আসো" },
          ],
        },
        {
          en: "IELTS Speaking Part 3 tip: for plans, say **By 2030, I will have saved enough money to study abroad.**",
          bn: "IELTS Speaking Part 3-এর টিপ: পরিকল্পনার জন্য বলুন **By 2030, I will have saved enough money to study abroad.**",
        },
        {
          variant: "remember",
          en: "by + a future time + will have + V3. After by the time: Present Simple.",
          bn: "by + ভবিষ্যতের সময় + will have + V3। by the time-এর পরে: Present Simple।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-fpb-1",
          prompt: { en: "By the time you ___ home, I will have cooked dinner.", bn: "তুমি বাসায় আসার আগেই আমি রান্না করে ফেলব: By the time you ___ home, I will have cooked dinner." },
          options: options(["will come"], ["come"], ["will have come"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "After by the time we use a simple present form.",
            bn: "by the time-এর পরে সাধারণ Present রূপ।",
          },
          explanation: {
            en: "After by the time use Present Simple: you come.",
            bn: "by the time-এর পরে Present Simple: you come।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-fpb-2",
          prompt: { en: "I will have finished my work ___ nine.", bn: "নয়টার মধ্যে আমি কাজ শেষ করে ফেলব: I will have finished my work ___ nine." },
          options: options(["until"], ["since"], ["by"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: {
            en: "You need a deadline word.",
            bn: "একটি সময়সীমার শব্দ দরকার।",
          },
          explanation: {
            en: "By shows the deadline: by nine.",
            bn: "By সময়সীমা দেখায়: by nine।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-fpb-3",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["By 2030, Aisha will have saved enough money."],
            ["By 2030, Aisha saved enough money."],
            ["By 2030, Aisha will saved enough money."],
          ),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "One sentence is Past Simple. One drops have.",
            bn: "একটি বাক্য Past Simple। আরেকটিতে have বাদ গেছে।",
          },
          explanation: {
            en: "A future deadline takes will have + V3: will have saved.",
            bn: "ভবিষ্যতের সময়সীমায় will have + V3: will have saved।",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "fp-review",
      title: { en: "Future Perfect review", bn: "Future Perfect রিভিউ" },
      messages: [
        {
          en: "Level 6 link: **Continuous** shows an action **in progress** at a time. **Perfect** shows it **complete** by a time. At nine I will be studying. By nine I will have studied.",
          bn: "Level 6-এর সংযোগ: **Continuous** একটি সময়ে **চলমান** কাজ দেখায়। **Perfect** একটি সময়ের মধ্যে **সম্পূর্ণ** কাজ দেখায়। At nine I will be studying। By nine I will have studied।",
        },
        {
          en: "Bangla trap: Bangla says শেষ করব for both ideas. If there is a deadline and the action is complete, add **have**: **I will have finished by Friday**.",
          bn: "বাংলা ফাঁদ: বাংলায় দুটি ধারণার জন্যই শেষ করব। সময়সীমা আছে আর কাজ সম্পূর্ণ হলে **have** যোগ করুন: **I will have finished by Friday**।",
        },
        {
          variant: "example",
          en: "At nine, I will be studying.\nBy nine, I will have studied.\nBy then, they will have gone.",
          bn: "নয়টায় আমি পড়তে থাকব।\nনয়টার মধ্যে আমি পড়া শেষ করে ফেলব।\nততক্ষণে তারা চলে যাবে।",
          glosses: [
            { text: "will be studying", bn: "পড়তে থাকব (চলমান)", focus: true },
            { text: "will have studied", bn: "পড়া শেষ করে ফেলব (সম্পূর্ণ)", focus: true },
            { text: "will have gone", bn: "চলে যাবে (ততক্ষণে)", focus: true },
          ],
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-fpr-1",
          prompt: { en: "Pick the English for: শুক্রবারের মধ্যে আমি বইটি শেষ করে ফেলব।", bn: "ইংরেজি বেছে নিন: শুক্রবারের মধ্যে আমি বইটি শেষ করে ফেলব।" },
          options: options(
            ["By Friday, I will finished the book."],
            ["By Friday, I will have finished the book."],
            ["By Friday, I have finished the book."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "A future deadline needs all three parts: will have + V3.",
            bn: "ভবিষ্যতের সময়সীমায় তিনটি অংশই লাগে: will have + V3।",
          },
          explanation: {
            en: "Deadline plus complete action: I will have finished.",
            bn: "সময়সীমা আর সম্পূর্ণ কাজ: I will have finished।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-fpr-2",
          prompt: { en: "Which sentence shows the action complete by nine?", bn: "কোন বাক্যটি নয়টার মধ্যে কাজ সম্পূর্ণ দেখায়?" },
          options: options(
            ["At nine, I will be studying."],
            ["By nine, I will have studied."],
            ["At nine, I studied."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Complete by a time is Perfect. In progress at a time is Continuous.",
            bn: "সময়ের মধ্যে সম্পূর্ণ হলো Perfect। সময়ে চলমান হলো Continuous।",
          },
          explanation: {
            en: "By nine + will have studied means the studying is complete.",
            bn: "By nine + will have studied মানে পড়া সম্পূর্ণ।",
          },
          praise: PRAISE.exactly,
        },
        {
          id: "q-fpr-3",
          prompt: { en: "By noon, we will have ___ Sylhet.", bn: "দুপুরের মধ্যে আমরা সিলেটে পৌঁছে যাব: By noon, we will have ___ Sylhet. (reach)" },
          options: options(["reached"], ["reach"], ["reaching"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "After will have the Verb is V3.",
            bn: "will have-এর পরে Verb হয় V3।",
          },
          explanation: {
            en: "V3 of reach is reached: will have reached.",
            bn: "reach-এর V3 হলো reached: will have reached।",
          },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
