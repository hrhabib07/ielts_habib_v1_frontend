import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const PAST_CONT_STEP: ChatLessonStep = {
  id: "level-6-step-past-cont",
  missionLabel: "Level 6",
  stepLabel: "Lesson 3",
  title: { en: "Past Continuous", bn: "Past Continuous" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why Past Continuous?", bn: "Past Continuous কেন?" },
    text: {
      en: "Good stories have a background: At eight last night, I was reading the newspaper. Past Simple says what finished. Past Continuous paints what was going on at that moment. Learn was and were + -ing, then the when and while trick.",
      bn: "ভালো গল্পের একটি পটভূমি থাকে: At eight last night, I was reading the newspaper। Past Simple বলে কী শেষ হয়েছে। Past Continuous আঁকে সেই মুহূর্তে কী চলছিল। was আর were + -ing শিখুন, তারপর when আর while-এর কৌশল।",
    },
  },
  chunks: [
    {
      id: "what-is-pastc",
      title: { en: "What is Past Continuous?", bn: "Past Continuous কী?" },
      messages: [
        {
          en: "Abdullah asks Yusuf: “What were you doing at eight last night?” Aisha: “I was reading the newspaper.”",
          bn: "আবদুল্লাহ আয়েশাকে জিজ্ঞেস করল: “গত রাত আটটায় কী করছিলে?” Aisha: “I was reading the newspaper।”",
        },
        {
          en: "**Past Continuous** shows an action **in progress** at a **past moment**: at eight last night, at four o'clock, when you called.",
          bn: "**Past Continuous** অতীতের একটি **মুহূর্তে চলমান কাজ** দেখায়: at eight last night, at four o'clock, when you called।",
        },
        {
          variant: "example",
          en: "I was reading the newspaper at eight last night.\nRafi was playing cricket at four.\nIt was raining in Dhaka.",
          bn: "গত রাত আটটায় আমি খবরের কাগজ পড়ছিলাম।\nচারটায় আবদুল্লাহ ক্রিকেট খেলছিল।\nঢাকায় বৃষ্টি হচ্ছিল।",
          glosses: [
            { text: "was watching", bn: "দেখছিলাম", focus: true },
            { text: "was playing", bn: "খেলছিল", focus: true },
            { text: "was raining", bn: "বৃষ্টি হচ্ছিল", focus: true },
            { text: "at four", bn: "চারটায়" },
          ],
        },
        {
          en: "Compare: **Abdullah played cricket yesterday** is a finished fact. **Abdullah was playing cricket at four** is a picture of what was going on at four.",
          bn: "তুলনা: **Abdullah played cricket yesterday** শেষ হওয়া তথ্য। **Abdullah was playing cricket at four** চারটায় কী চলছিল তার ছবি।",
        },
        {
          variant: "remember",
          en: "Past Continuous = was, were + -ing. The action was in progress at a past moment.",
          bn: "Past Continuous = was, were + -ing। অতীতের একটি মুহূর্তে কাজটি চলছিল।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pcw2-1",
          prompt: { en: "Which sentence is Past Continuous?", bn: "কোন বাক্যটি Past Continuous?" },
          options: options(
            ["Abdullah played cricket yesterday."],
            ["Abdullah was playing cricket at four."],
            ["Abdullah plays cricket every Friday."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Find was + Verb-ing.",
            bn: "was + Verb-ing খুঁজুন।",
          },
          explanation: {
            en: "Was playing is Past Continuous: the action was in progress at four.",
            bn: "Was playing হলো Past Continuous: চারটায় কাজটি চলছিল।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-pcw2-2",
          prompt: { en: "I ___ the newspaper at eight last night.", bn: "গত রাত আটটায় আমি খবরের কাগজ পড়ছিলাম: I ___ the newspaper at eight last night." },
          options: options(["am watching"], ["was watching"], ["watch"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "A past moment plus an action in progress. Pick was + -ing.",
            bn: "অতীতের মুহূর্ত আর চলমান কাজ। was + -ing বেছে নিন।",
          },
          explanation: {
            en: "At eight last night is a past moment: I was watching.",
            bn: "At eight last night অতীতের মুহূর্ত: I was watching।",
          },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "was-were",
      title: { en: "was · were + -ing", bn: "was · were + -ing" },
      messages: [
        {
          en: "Was and were are the Past of am, is, are. **Was** goes with I, he, she, it. **Were** goes with you, we, they.",
          bn: "Was আর were হলো am, is, are-এর Past। **Was** যায় I, he, she, it-এর সঙ্গে। **Were** যায় you, we, they-এর সঙ্গে।",
        },
        {
          variant: "example",
          en: "Match was or were to the Subject",
          bn: "Subject-এর সঙ্গে was বা were মেলান",
          table: table(
            [
              { en: "Subject", bn: "Subject" },
              { en: "be", bn: "be" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              [{ en: "I, he, she, it, Aisha", bn: "I, he, she, it, Aisha" }, "was", "Aisha was cooking."],
              [{ en: "you, we, they, the boys", bn: "you, we, they, the boys" }, "were", "They were cooking."],
            ],
          ),
        },
        {
          en: "Then add -ing: was playing, were playing. The -ing spelling is the same as before: make → making, run → running.",
          bn: "তারপর -ing যোগ করুন: was playing, were playing। -ing বানান আগের মতোই: make → making, run → running।",
        },
        {
          variant: "remember",
          en: "I, he, she, it was · you, we, they were. Then Verb-ing.",
          bn: "I, he, she, it was · you, we, they were। তারপর Verb-ing।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pcwr-1",
          prompt: { en: "They ___ studying at nine.", bn: "নয়টায় তারা পড়ছিল: They ___ studying at nine." },
          options: options(["was"], ["were"], ["are"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "They is many. The moment is in the past.",
            bn: "They অনেকজন। মুহূর্তটি অতীতের।",
          },
          explanation: {
            en: "You, we, they take were in the Past: they were studying.",
            bn: "You, we, they-এর Past-এ were: they were studying।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-pcwr-2",
          prompt: { en: "Aisha ___ cooking rice at noon.", bn: "দুপুরে আয়শা ভাত রান্না করছিল: Aisha ___ cooking rice at noon." },
          options: options(["was"], ["were"], ["is"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Aisha is one person. Noon is past here.",
            bn: "আয়শা একজন। এখানে দুপুর অতীত।",
          },
          explanation: {
            en: "One person takes was: Aisha was cooking.",
            bn: "একজনের সঙ্গে was: Aisha was cooking।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-pcwr-3",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["We was waiting for the bus."],
            ["We were waiting for the bus."],
            ["We waiting for the bus."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "One sentence uses the wrong be. One drops be.",
            bn: "একটি বাক্যে ভুল be। আরেকটিতে be বাদ গেছে।",
          },
          explanation: {
            en: "We takes were, and be is never dropped: We were waiting.",
            bn: "We-এর সঙ্গে were, আর be কখনো বাদ যায় না: We were waiting।",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "when-while",
      title: { en: "When and while", bn: "When আর while" },
      messages: [
        {
          en: "Often a **long** action is interrupted by a **short** action. Long action: **Past Continuous**. Short action: **Past Simple**.",
          bn: "প্রায়ই একটি **লম্বা** কাজে একটি **ছোট** কাজ বাধা দেয়। লম্বা কাজ: **Past Continuous**। ছোট কাজ: **Past Simple**।",
        },
        {
          variant: "example",
          en: "I was walking when I saw Abdullah.\nMina was cooking when the lights went out.\nWhile we were playing, it started to rain.",
          bn: "আমি হাঁটছিলাম যখন আবদুল্লাহকে দেখলাম।\nআয়শা যখন রান্না করছিল তখন বিদ্যুৎ চলে গেল।\nআমরা যখন খেলছিলাম তখন বৃষ্টি শুরু হলো।",
          glosses: [
            { text: "was walking", bn: "হাঁটছিলাম (লম্বা কাজ)", focus: true },
            { text: "saw", bn: "দেখলাম (ছোট কাজ)", focus: true },
            { text: "went out", bn: "চলে গেল (ছোট কাজ)", focus: true },
            { text: "started", bn: "শুরু হলো (ছোট কাজ)", focus: true },
            { text: "lights", bn: "বিদ্যুৎ, বাতি" },
          ],
        },
        {
          en: "**When** often comes before the short action. **While** often comes before the long action.",
          bn: "**When** প্রায়ই ছোট কাজের আগে বসে। **While** প্রায়ই লম্বা কাজের আগে বসে।",
        },
        {
          variant: "remember",
          en: "Long action: was, were + -ing. Short interrupt: Past Simple (saw, went, called).",
          bn: "লম্বা কাজ: was, were + -ing। ছোট বাধা: Past Simple (saw, went, called)।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pcww-1",
          prompt: { en: "I was walking when I ___ Abdullah.", bn: "আমি হাঁটছিলাম যখন আবদুল্লাহকে দেখলাম: I was walking when I ___ Abdullah." },
          options: options(["see"], ["saw"], ["was seeing"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Seeing Abdullah was a short action that interrupted the walk.",
            bn: "আবদুল্লাহকে দেখা ছিল ছোট কাজ, যা হাঁটায় বাধা দিল।",
          },
          explanation: {
            en: "The short interrupt uses Past Simple: saw.",
            bn: "ছোট বাধা Past Simple-এ: saw।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-pcww-2",
          prompt: { en: "While Aisha ___ the newspaper, the phone rang.", bn: "আয়শা যখন খবরের কাগজ পড়ছিল তখন ফোন বাজল: While Aisha ___ the newspaper, the phone rang." },
          options: options(["was watching"], ["watch"], ["is watching"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "While goes with the long action in progress.",
            bn: "While যায় লম্বা চলমান কাজের সঙ্গে।",
          },
          explanation: {
            en: "The long background action takes was + -ing: was watching.",
            bn: "লম্বা পটভূমির কাজে was + -ing: was watching।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-pcww-3",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["Abdullah was reading when the power went out."],
            ["Abdullah read when the power was going out."],
            ["Abdullah was reading when the power go out."],
          ),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Which action is long and which is short?",
            bn: "কোন কাজটি লম্বা আর কোনটি ছোট?",
          },
          explanation: {
            en: "Long action: was reading. Short interrupt: went out.",
            bn: "লম্বা কাজ: was reading। ছোট বাধা: went out।",
          },
          praise: PRAISE.exactly,
        },
      ],
    },
    {
      id: "pastc-review",
      title: { en: "Past Continuous review", bn: "Past Continuous রিভিউ" },
      messages: [
        {
          en: "Bangla trap: Bangla ends the Verb with ছিল (খেলছিল), so learners forget be. English needs both: **They were playing**, not They playing.",
          bn: "বাংলা ফাঁদ: বাংলায় Verb-এর শেষে ছিল (খেলছিল), তাই শিক্ষার্থীরা be ভুলে যায়। ইংরেজিতে দুটোই লাগে: **They were playing**, They playing নয়।",
        },
        {
          en: "Second trap: **They was** is wrong. They takes **were**. And the short interrupt stays in Past Simple.",
          bn: "দ্বিতীয় ফাঁদ: **They was** ভুল। They-এর সঙ্গে **were**। আর ছোট বাধা Past Simple-এই থাকে।",
        },
        {
          variant: "example",
          en: "They were playing cricket at eight.\nIt was raining when we left home.",
          bn: "আটটায় তারা ক্রিকেট খেলছিল।\nআমরা যখন বাসা ছাড়লাম তখন বৃষ্টি হচ্ছিল।",
          glosses: [
            { text: "were playing", bn: "খেলছিল", focus: true },
            { text: "was raining", bn: "বৃষ্টি হচ্ছিল", focus: true },
            { text: "left", bn: "ছাড়লাম" },
          ],
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pcrv-1",
          prompt: { en: "Pick the English for: আটটায় তারা ক্রিকেট খেলছিল।", bn: "ইংরেজি বেছে নিন: আটটায় তারা ক্রিকেট খেলছিল।" },
          options: options(
            ["They playing cricket at eight."],
            ["They were playing cricket at eight."],
            ["They was playing cricket at eight."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Keep be, and match it to they.",
            bn: "be রাখুন, আর they-এর সঙ্গে মেলান।",
          },
          explanation: {
            en: "They takes were: They were playing.",
            bn: "They-এর সঙ্গে were: They were playing।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-pcrv-2",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(
            ["I was sleeping when Abdullah called."],
            ["It raining when we left home."],
            ["We were reading the newspaper."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "One sentence has no be before the -ing word.",
            bn: "একটি বাক্যে -ing শব্দের আগে be নেই।",
          },
          explanation: {
            en: "Never drop be: It was raining.",
            bn: "be কখনো বাদ দেবেন না: It was raining।",
          },
          praise: PRAISE.exactly,
        },
        {
          id: "q-pcrv-3",
          prompt: { en: "It ___ raining when we left home.", bn: "আমরা যখন বাসা ছাড়লাম তখন বৃষ্টি হচ্ছিল: It ___ raining when we left home." },
          options: options(["was"], ["were"], ["is"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "It is one thing, and the moment is past.",
            bn: "It একটি জিনিস, আর মুহূর্তটি অতীতের।",
          },
          explanation: {
            en: "It takes was in the Past: It was raining.",
            bn: "It-এর Past-এ was: It was raining।",
          },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
