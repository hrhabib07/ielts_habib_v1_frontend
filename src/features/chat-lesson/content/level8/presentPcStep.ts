import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const PRESENT_PC_STEP: ChatLessonStep = {
  id: "level-8-step-present-pc",
  missionLabel: "Level 8",
  stepLabel: "Lesson 2",
  title: { en: "Present Perfect Cont.", bn: "Present Perfect Cont." },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why Present Perfect Continuous?", bn: "Present Perfect Continuous কেন?" },
    text: {
      en: "Some talk asks how long: I have been waiting for two hours, Abdullah has been playing since morning. Present Continuous says now. Present Perfect Continuous says how long up to now. Learn have, has + been + V-ing, then play the Present Perfect Cont. Playground.",
      bn: "কিছু কথায় জানতে চাওয়া হয় কতক্ষণ ধরে: আমি দুই ঘণ্টা ধরে অপেক্ষা করছি, আবদুল্লাহ সকাল থেকে খেলছে। Present Continuous শুধু এখনকার কথা বলে। Present Perfect Continuous বলে এখন পর্যন্ত কতক্ষণ। have, has + been + V-ing শিখুন, তারপর Present Perfect Cont. Playground খেলুন।",
    },
  },
  chunks: [
    {
      id: "what-is-ppc",
      title: { en: "What is Present Perfect Continuous?", bn: "Present Perfect Continuous কী?" },
      messages: [
        {
          en: "Abdullah comes home with muddy shoes. Aisha asks: “Where have you been?” Abdullah: “I have been playing cricket since morning.” The playing started **before now** and connects to **now**.",
          bn: "আবদুল্লাহ কাদামাখা জুতা নিয়ে বাসায় এল। আয়শা জিজ্ঞেস করল: “কোথায় ছিলে?” আবদুল্লাহ: “I have been playing cricket since morning।” খেলা **এখনের আগে** শুরু হয়েছে আর **এখনের** সঙ্গে যুক্ত।",
        },
        {
          en: "**Present Perfect Continuous** shows an action that started in the past and is **still going**, or has **just stopped**. It stresses **how long**.",
          bn: "**Present Perfect Continuous** অতীতে শুরু হওয়া এমন কাজ দেখায় যা **এখনো চলছে** বা **এইমাত্র থেমেছে**। এটি জোর দেয় **কতক্ষণ ধরে**।",
        },
        {
          variant: "example",
          en: "I have been waiting for two hours.\nRafi has been playing cricket since morning.\nMina has been cooking all afternoon.",
          bn: "আমি দুই ঘণ্টা ধরে অপেক্ষা করছি।\nআবদুল্লাহ সকাল থেকে ক্রিকেট খেলছে।\nআয়শা সারা বিকেল ধরে রান্না করছে।",
          glosses: [
            { text: "have been waiting", bn: "অপেক্ষা করছি", focus: true },
            { text: "has been playing", bn: "খেলছে", focus: true },
            { text: "has been cooking", bn: "রান্না করছে", focus: true },
            { text: "for two hours", bn: "দুই ঘণ্টা ধরে" },
            { text: "since morning", bn: "সকাল থেকে" },
            { text: "all afternoon", bn: "সারা বিকেল" },
          ],
        },
        {
          en: "Compare: **Present Continuous** is only now (I am waiting). **Present Perfect Continuous** adds the length up to now (I have been waiting for two hours).",
          bn: "তুলনা: **Present Continuous** শুধু এখনকার কথা (I am waiting)। **Present Perfect Continuous** এখন পর্যন্ত দৈর্ঘ্য যোগ করে (I have been waiting for two hours)।",
        },
        {
          variant: "remember",
          en: "Present Perfect Continuous = have, has + been + V-ing. Think: how long up to now?",
          bn: "Present Perfect Continuous = have, has + been + V-ing। ভাবুন: এখন পর্যন্ত কতক্ষণ?",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-ppcw-1",
          prompt: { en: "Which sentence is Present Perfect Continuous?", bn: "কোন বাক্যটি Present Perfect Continuous?" },
          options: options(
            ["Abdullah is playing cricket."],
            ["Abdullah has been playing cricket."],
            ["Abdullah has played cricket."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Find has, then been, then an -ing word.",
            bn: "has খুঁজুন, তারপর been, তারপর একটি -ing শব্দ।",
          },
          explanation: {
            en: "Has been playing is has + been + V-ing. Is playing is Present Continuous and has played is Present Perfect.",
            bn: "Has been playing মানে has + been + V-ing। Is playing Present Continuous আর has played Present Perfect।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-ppcw-2",
          prompt: { en: "What does Present Perfect Continuous stress?", bn: "Present Perfect Continuous কীসের উপর জোর দেয়?" },
          options: options(
            ["How long an action has been going on", "একটি কাজ কতক্ষণ ধরে চলছে"],
            ["One finished moment last year", "গত বছরের একটি শেষ হওয়া মুহূর্ত"],
            ["A plan for tomorrow", "আগামীকালের একটি পরিকল্পনা"],
          ),
          correctOptionId: "a",
          hint: {
            en: "Think of the words since and for. What do they measure?",
            bn: "since আর for শব্দ দুটি ভাবুন। এরা কী মাপে?",
          },
          explanation: {
            en: "It stresses duration: how long up to now.",
            bn: "এটি সময়ের দৈর্ঘ্যে জোর দেয়: এখন পর্যন্ত কতক্ষণ।",
          },
          praise: PRAISE.correct,
        },
      ],
    },
    {
      id: "have-been-ing",
      title: { en: "have · has + been + V-ing", bn: "have · has + been + V-ing" },
      messages: [
        {
          en: "Three parts, always together: **have or has**, then **been**, then the **-ing** Verb. The helper changes with the Subject. **been** and **-ing** never change.",
          bn: "তিনটি অংশ, সবসময় একসঙ্গে: **have বা has**, তারপর **been**, তারপর **-ing** Verb। সাহায্যকারী শব্দ Subject অনুযায়ী বদলায়। **been** আর **-ing** কখনো বদলায় না।",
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
              [{ en: "I, you, we, they, Abdullah and Aisha", bn: "I, you, we, they, Abdullah and Aisha" }, "have been", "We have been waiting."],
              [{ en: "he, she, it, Abdullah", bn: "he, she, it, Abdullah" }, "has been", "Abdullah has been waiting."],
            ],
          ),
        },
        {
          en: "Bangla hides the helper inside করছি or খেলছে. English must show all three parts. **I have studying** drops been. **She have been working** uses the wrong helper. Say **I have been studying** and **She has been working**.",
          bn: "বাংলায় সাহায্যকারী শব্দ করছি বা খেলছে-র ভেতরে লুকিয়ে থাকে। ইংরেজিতে তিনটি অংশই দেখাতে হয়। **I have studying**-এ been বাদ গেছে। **She have been working**-এ ভুল সাহায্যকারী শব্দ। বলুন **I have been studying** আর **She has been working**।",
        },
        {
          en: "Spelling of -ing: **write → writing**, **run → running**, **study → studying**, **play → playing**.",
          bn: "-ing বানান: **write → writing**, **run → running**, **study → studying**, **play → playing**।",
        },
        {
          variant: "remember",
          en: "I, you, we, they have been · he, she, it has been. Then V-ing: have been waiting, has been waiting.",
          bn: "I, you, we, they have been · he, she, it has been। তারপর V-ing: have been waiting, has been waiting।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-ppch-1",
          prompt: { en: "Aisha ___ cooking since morning.", bn: "আয়শা সকাল থেকে রান্না করছে: Aisha ___ cooking since morning." },
          options: options(["has been"], ["have been"], ["has"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Aisha is one person. Do not forget been.",
            bn: "আয়শা একজন। been ভুলবেন না।",
          },
          explanation: {
            en: "One person takes has, then been, then -ing: Aisha has been cooking.",
            bn: "একজনের সঙ্গে has, তারপর been, তারপর -ing: Aisha has been cooking।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-ppch-2",
          prompt: { en: "They have ___ playing for an hour.", bn: "তারা এক ঘণ্টা ধরে খেলছে: They have ___ playing for an hour." },
          options: options(["been"], ["be"], ["being"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "After have the small word is the V3 of be.",
            bn: "have-এর পরে ছোট শব্দটি be-এর V3।",
          },
          explanation: {
            en: "The V3 of be is been: have been playing.",
            bn: "be-এর V3 হলো been: have been playing।",
          },
          praise: PRAISE.exactly,
        },
        {
          id: "q-ppch-3",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["She have been working."],
            ["She has been working."],
            ["She has working."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "One sentence uses the wrong helper. One drops been.",
            bn: "একটি বাক্যে ভুল সাহায্যকারী শব্দ। আরেকটিতে been বাদ গেছে।",
          },
          explanation: {
            en: "She takes has, and been stays: She has been working.",
            bn: "She-এর সঙ্গে has, আর been থাকে: She has been working।",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "still-going",
      title: { en: "Still going or just stopped", bn: "এখনো চলছে বা এইমাত্র থেমেছে" },
      messages: [
        {
          en: "Two uses. **Still going**: “I have been waiting for two hours.” I am still waiting. **Just stopped**: “Abdullah’s hands are dirty. He has been working in the garden.” The work stopped, but you can see the result now.",
          bn: "দুটি ব্যবহার। **এখনো চলছে**: “I have been waiting for two hours।” আমি এখনো অপেক্ষা করছি। **এইমাত্র থেমেছে**: “আবদুল্লাহর হাত নোংরা। He has been working in the garden।” কাজ থেমেছে, কিন্তু ফলাফল এখনো দেখা যাচ্ছে।",
        },
        {
          en: "Clue words: **how long, for, since, all day, all morning, lately, recently**.",
          bn: "সংকেত শব্দ: **how long, for, since, all day, all morning, lately, recently**।",
        },
        {
          variant: "example",
          en: "How long have you been waiting?\nMina has been studying all morning.\nIt has been raining lately.",
          bn: "তুমি কতক্ষণ ধরে অপেক্ষা করছ?\nআয়শা সারা সকাল পড়ছে।\nইদানীং বৃষ্টি হচ্ছে।",
          glosses: [
            { text: "how long", bn: "কতক্ষণ ধরে", focus: true },
            { text: "all morning", bn: "সারা সকাল", focus: true },
            { text: "lately", bn: "ইদানীং", focus: true },
            { text: "has been raining", bn: "বৃষ্টি হচ্ছে" },
          ],
        },
        {
          variant: "remember",
          en: "Still going or just stopped, both use have, has + been + V-ing. Ask: how long?",
          bn: "এখনো চলছে বা এইমাত্র থেমেছে, দুটিতেই have, has + been + V-ing। প্রশ্ন করুন: কতক্ষণ ধরে?",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-ppcs-1",
          prompt: { en: "Which clue fits Present Perfect Continuous?", bn: "কোন সংকেত Present Perfect Continuous-এর সঙ্গে মানায়?" },
          options: options(["how long"], ["yesterday at five"], ["tomorrow"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Which clue asks for a length of time up to now?",
            bn: "কোন সংকেত এখন পর্যন্ত সময়ের দৈর্ঘ্য জানতে চায়?",
          },
          explanation: {
            en: "How long asks about duration up to now. Yesterday at five and tomorrow are other times.",
            bn: "How long এখন পর্যন্ত দৈর্ঘ্য জানতে চায়। Yesterday at five আর tomorrow অন্য সময়।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-ppcs-2",
          prompt: { en: "Abdullah's shirt is wet. He ___ in the rain.", bn: "আবদুল্লাহর শার্ট ভেজা। সে বৃষ্টিতে খেলছিল (এইমাত্র থেমেছে): He ___ in the rain." },
          options: options(["has been playing"], ["played"], ["is play"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "The playing just stopped and you can see the result now.",
            bn: "খেলা এইমাত্র থেমেছে আর ফলাফল এখন দেখা যাচ্ছে।",
          },
          explanation: {
            en: "A recent activity with a visible result takes has been playing.",
            bn: "ফলাফল দেখা যাচ্ছে এমন সাম্প্রতিক কাজে has been playing।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-ppcs-3",
          prompt: { en: "How long ___ you waiting for the bus?", bn: "তুমি কতক্ষণ ধরে বাসের জন্য অপেক্ষা করছ: How long ___ you waiting for the bus?" },
          options: options(["have been"], ["are"], ["had"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "How long up to now needs have, then been.",
            bn: "এখন পর্যন্ত কতক্ষণে have, তারপর been লাগে।",
          },
          explanation: {
            en: "How long have you been waiting? Not How long are you waiting.",
            bn: "How long have you been waiting? How long are you waiting নয়।",
          },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "ppc-review",
      title: { en: "Present Perfect Cont. review", bn: "Present Perfect Cont. রিভিউ" },
      messages: [
        {
          en: "Bangla trap 1: the helper been goes missing. **I have studying** is wrong. Say **I have been studying**.",
          bn: "বাংলা ফাঁদ ১: been বাদ পড়ে যায়। **I have studying** ভুল। বলুন **I have been studying**।",
        },
        {
          en: "Bangla trap 2: the wrong helper. **She have been working** is wrong. Say **She has been working**.",
          bn: "বাংলা ফাঁদ ২: ভুল সাহায্যকারী শব্দ। **She have been working** ভুল। বলুন **She has been working**।",
        },
        {
          variant: "example",
          en: "I have been studying English.\nShe has been working in Dhaka.\nThey have been waiting at the bazar.",
          bn: "আমি ইংরেজি পড়ছি।\nসে ঢাকায় কাজ করছে।\nতারা বাজারে অপেক্ষা করছে।",
          glosses: [
            { text: "have been studying", bn: "পড়ছি", focus: true },
            { text: "has been working", bn: "কাজ করছে", focus: true },
            { text: "have been waiting", bn: "অপেক্ষা করছে", focus: true },
            { text: "bazar", bn: "বাজার" },
          ],
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-ppcr-1",
          prompt: { en: "Pick the English for: আমি সকাল থেকে পড়ছি।", bn: "ইংরেজি বেছে নিন: আমি সকাল থেকে পড়ছি।" },
          options: options(
            ["I have studying since morning."],
            ["I have been studying since morning."],
            ["I studying since morning."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "One drops been. One drops the helper.",
            bn: "একটিতে been বাদ গেছে। আরেকটিতে সাহায্যকারী শব্দ বাদ গেছে।",
          },
          explanation: {
            en: "Since morning needs have been + -ing: I have been studying.",
            bn: "Since morning-এ have been + -ing: I have been studying।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-ppcr-2",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(
            ["Abdullah has been waiting."],
            ["She have been working."],
            ["We have been playing."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Check have or has against the Subject.",
            bn: "Subject-এর সঙ্গে have বা has মিলিয়ে দেখুন।",
          },
          explanation: {
            en: "She takes has: She has been working.",
            bn: "She-এর সঙ্গে has: She has been working।",
          },
          praise: PRAISE.exactly,
        },
        {
          id: "q-ppcr-3",
          prompt: { en: "He ___ been teaching English for ten years.", bn: "সে দশ বছর ধরে ইংরেজি পড়াচ্ছে: He ___ been teaching English for ten years." },
          options: options(["has"], ["have"], ["is"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "He is one person. Do not copy the Bangla trap.",
            bn: "He একজন। বাংলা ফাঁদ নকল করবেন না।",
          },
          explanation: {
            en: "He takes has: He has been teaching.",
            bn: "He-এর সঙ্গে has: He has been teaching।",
          },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
