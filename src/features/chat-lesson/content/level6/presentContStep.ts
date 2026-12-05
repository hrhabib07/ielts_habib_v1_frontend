import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const PRESENT_CONT_STEP: ChatLessonStep = {
  id: "level-6-step-present-cont",
  missionLabel: "Level 6",
  stepLabel: "Lesson 2",
  title: { en: "Present Continuous", bn: "Present Continuous" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why Present Continuous?", bn: "Present Continuous কেন?" },
    text: {
      en: "Some talk is about right now: I am studying, Aisha is cooking, we are waiting for the bus. Present Simple gives habits. Present Continuous gives the live picture. Learn am, is, are + -ing, then play the Present Continuous Playground.",
      bn: "কিছু কথা ঠিক এখনকার: আমি পড়ছি, আয়শা রান্না করছে, আমরা বাসের জন্য অপেক্ষা করছি। Present Simple দেয় অভ্যাস। Present Continuous দেয় এখনকার ছবি। am, is, are + -ing শিখুন, তারপর Present Continuous Playground খেলুন।",
    },
  },
  chunks: [
    {
      id: "what-is-pc",
      title: { en: "What is Present Continuous?", bn: "Present Continuous কী?" },
      messages: [
        {
          en: "Aisha calls Abdullah: “What are you doing?” Abdullah: “I am studying English.” It is happening **right now**.",
          bn: "আয়শা আবদুল্লাহকে ফোন করল: “কী করছ?” Abdullah: “I am studying English।” কাজটি **ঠিক এখন** চলছে।",
        },
        {
          en: "**Present Continuous** talks about an action **in progress**: now, right now, at the moment, today, these days.",
          bn: "**Present Continuous** বলে **চলমান কাজ** নিয়ে: now, right now, at the moment, today, these days।",
        },
        {
          variant: "example",
          en: "I am studying English now.\nMina is cooking rice.\nWe are waiting for the bus.",
          bn: "আমি এখন ইংরেজি পড়ছি।\nআয়শা ভাত রান্না করছে।\nআমরা বাসের জন্য অপেক্ষা করছি।",
          glosses: [
            { text: "am studying", bn: "পড়ছি", focus: true },
            { text: "is cooking", bn: "রান্না করছে", focus: true },
            { text: "are waiting", bn: "অপেক্ষা করছি", focus: true },
            { text: "now", bn: "এখন" },
            { text: "bus", bn: "বাস" },
          ],
        },
        {
          en: "Compare: **Present Simple** is for habits (I study every night). **Present Continuous** is for the live picture (I am studying now).",
          bn: "তুলনা: **Present Simple** অভ্যাসের জন্য (I study every night)। **Present Continuous** এখনকার ছবির জন্য (I am studying now)।",
        },
        {
          variant: "remember",
          en: "Present Continuous = action in progress. Clues: now, right now, at the moment, today, these days.",
          bn: "Present Continuous = চলমান কাজ। সংকেত: now, right now, at the moment, today, these days।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pcw-1",
          prompt: { en: "Which clue points to Present Continuous?", bn: "কোন সংকেত Present Continuous দেখায়?" },
          options: options(["every day"], ["right now"], ["yesterday"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Which clue means the action is happening at this moment?",
            bn: "কোন সংকেত বোঝায় কাজটি এই মুহূর্তে চলছে?",
          },
          explanation: {
            en: "Right now shows an action in progress: Present Continuous.",
            bn: "Right now চলমান কাজ দেখায়: Present Continuous।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-pcw-2",
          prompt: { en: "Which sentence is in progress now?", bn: "কোন বাক্যটি এখন চলছে?" },
          options: options(["We eat rice every day."], ["We are eating rice now."], ["We ate rice last night."]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Find be + Verb-ing and the word now.",
            bn: "be + Verb-ing আর now শব্দটি খুঁজুন।",
          },
          explanation: {
            en: "Are eating with now is the live picture. Eat is a habit and ate is finished.",
            bn: "now-সহ are eating এখনকার ছবি। Eat অভ্যাস আর ate শেষ হওয়া কাজ।",
          },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "am-is-are",
      title: { en: "am · is · are + -ing", bn: "am · is · are + -ing" },
      messages: [
        {
          en: "The -ing word needs a helper: **am, is, are**. Bangla hides it inside the Verb (খেলছি). English shows it.",
          bn: "-ing শব্দের একটি সাহায্যকারী লাগে: **am, is, are**। বাংলায় এটি Verb-এর ভেতরে লুকিয়ে থাকে (খেলছি)। ইংরেজিতে এটি দেখাতে হয়।",
        },
        {
          variant: "example",
          en: "Match be to the Subject",
          bn: "Subject-এর সঙ্গে be মেলান",
          table: table(
            [
              { en: "Subject", bn: "Subject" },
              { en: "be", bn: "be" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              ["I", "am", "I am playing."],
              [{ en: "he, she, it, Abdullah", bn: "he, she, it, Abdullah" }, "is", "Abdullah is playing."],
              [{ en: "you, we, they, Abdullah and Aisha", bn: "you, we, they, Abdullah and Aisha" }, "are", "We are playing."],
            ],
          ),
        },
        {
          en: "Never drop the helper. **He going** is a Bangla trap. Say **He is going**.",
          bn: "সাহায্যকারী শব্দ কখনো বাদ দেবেন না। **He going** একটি বাংলা ফাঁদ। বলুন **He is going**।",
        },
        {
          variant: "remember",
          en: "I am · he, she, it is · you, we, they are. Always be + -ing.",
          bn: "I am · he, she, it is · you, we, they are। সবসময় be + -ing।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pcb-1",
          prompt: { en: "They ___ waiting for the bus.", bn: "তারা বাসের জন্য অপেক্ষা করছে: They ___ waiting for the bus." },
          options: options(["is"], ["am"], ["are"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: {
            en: "They is many people. Which helper goes with they?",
            bn: "They অনেকজন। they-এর সঙ্গে কোন সাহায্যকারী শব্দ যায়?",
          },
          explanation: {
            en: "You, we, they take are: they are waiting.",
            bn: "You, we, they-এর সঙ্গে are: they are waiting।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-pcb-2",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["He going to school now."],
            ["He is going to school now."],
            ["He are going to school now."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "One sentence drops the helper. One uses the wrong helper.",
            bn: "একটি বাক্যে সাহায্যকারী শব্দ বাদ গেছে। আরেকটিতে ভুল সাহায্যকারী শব্দ।",
          },
          explanation: {
            en: "He takes is, and be is never dropped: He is going.",
            bn: "He-এর সঙ্গে is, আর be কখনো বাদ যায় না: He is going।",
          },
          praise: PRAISE.wellDone,
        },
        {
          id: "q-pcb-3",
          prompt: { en: "Aisha ___ cooking rice right now.", bn: "আয়শা এখন ভাত রান্না করছে: Aisha ___ cooking rice right now." },
          options: options(["are"], ["is"], ["am"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Aisha is one person.",
            bn: "আয়শা একজন।",
          },
          explanation: {
            en: "One person takes is: Aisha is cooking.",
            bn: "একজনের সঙ্গে is: Aisha is cooking।",
          },
          praise: PRAISE.exactly,
        },
      ],
    },
    {
      id: "ing-spell",
      title: { en: "Spelling the -ing", bn: "-ing-এর বানান" },
      messages: [
        {
          en: "Add **-ing** to the Verb. A few Verbs need a tiny spelling change first.",
          bn: "Verb-এর সঙ্গে **-ing** যোগ করুন। কয়েকটি Verb-এ আগে ছোট বানান বদল লাগে।",
        },
        {
          variant: "example",
          en: "How to add -ing",
          bn: "-ing যোগ করার নিয়ম",
          table: table(
            [
              { en: "Verb ends with", bn: "Verb-এর শেষে" },
              { en: "Rule", bn: "নিয়ম" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              [{ en: "most letters", bn: "বেশিরভাগ অক্ষর" }, "-ing", "play → playing, eat → eating"],
              ["e", { en: "drop e, add -ing", bn: "e বাদ দিয়ে -ing" }, "make → making, write → writing"],
              [{ en: "short sound, one vowel", bn: "ছোট শব্দ, একটি স্বর" }, { en: "double the last letter", bn: "শেষ অক্ষর দ্বিগুণ" }, "run → running, sit → sitting"],
              ["y", { en: "keep y, add -ing", bn: "y রেখে -ing" }, "study → studying"],
              ["ie", { en: "ie becomes y", bn: "ie হয় y" }, "lie → lying"],
            ],
          ),
        },
        {
          variant: "remember",
          en: "making · running · studying · lying. Not makeing, runing, studing.",
          bn: "making · running · studying · lying। makeing, runing, studing নয়।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pcs-1",
          prompt: { en: "Abdullah is ___ tea.", bn: "আবদুল্লাহ চা বানাচ্ছে: Abdullah is ___ tea. (make)" },
          options: options(["makeing"], ["making"], ["makking"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Make ends with e. The e goes away.",
            bn: "Make-এর শেষে e। e বাদ যায়।",
          },
          explanation: {
            en: "Drop the e, then add -ing: make → making.",
            bn: "e বাদ দিয়ে -ing: make → making।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-pcs-2",
          prompt: { en: "The boys are ___ in the field.", bn: "ছেলেরা মাঠে দৌড়াচ্ছে: The boys are ___ in the field. (run)" },
          options: options(["runing"], ["running"], ["runs"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Run is a short sound with one vowel. Double the last letter.",
            bn: "Run ছোট শব্দ, একটি স্বর। শেষ অক্ষর দ্বিগুণ করুন।",
          },
          explanation: {
            en: "Double the last letter: run → running.",
            bn: "শেষ অক্ষর দ্বিগুণ: run → running।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-pcs-3",
          prompt: { en: "Aisha is ___ English.", bn: "আয়শা ইংরেজি পড়ছে: Aisha is ___ English. (study)" },
          options: options(["studing"], ["studying"], ["studiing"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Study ends with y. Keep the y.",
            bn: "Study-র শেষে y। y রেখে দিন।",
          },
          explanation: {
            en: "Keep the y and add -ing: study → studying.",
            bn: "y রেখে -ing: study → studying।",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "pc-review",
      title: { en: "Present Continuous review", bn: "Present Continuous রিভিউ" },
      messages: [
        {
          en: "Bangla trap 1: Bangla says আমি যাচ্ছি with no separate helper. English needs **am, is, are**: **I am going**.",
          bn: "বাংলা ফাঁদ ১: বাংলায় আমি যাচ্ছি, আলাদা সাহায্যকারী শব্দ নেই। ইংরেজিতে **am, is, are** লাগে: **I am going**।",
        },
        {
          en: "Bangla trap 2: a habit is **not** Continuous. Bangla says আমি প্রতিদিন যাই. English says **I go every day**, not I am going every day.",
          bn: "বাংলা ফাঁদ ২: অভ্যাস **Continuous নয়**। বাংলায় আমি প্রতিদিন যাই। ইংরেজিতে **I go every day**, I am going every day নয়।",
        },
        {
          variant: "example",
          en: "He is going to school now.\nHe goes to school every day.",
          bn: "সে এখন স্কুলে যাচ্ছে।\nসে প্রতিদিন স্কুলে যায়।",
          glosses: [
            { text: "is going", bn: "যাচ্ছে (এখন)", focus: true },
            { text: "goes", bn: "যায় (অভ্যাস)", focus: true },
            { text: "every day", bn: "প্রতিদিন" },
          ],
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pcr-1",
          prompt: { en: "Pick the English for: সে এখন বাজারে যাচ্ছে।", bn: "ইংরেজি বেছে নিন: সে এখন বাজারে যাচ্ছে।" },
          options: options(
            ["He going to the bazar now."],
            ["He is going to the bazar now."],
            ["He goes to the bazar now."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Now is a live picture. Do not drop be.",
            bn: "Now মানে এখনকার ছবি। be বাদ দেবেন না।",
          },
          explanation: {
            en: "Now needs be + -ing: He is going.",
            bn: "Now-তে be + -ing: He is going।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-pcr-2",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(
            ["Abdullah is playing cricket now."],
            ["People is waiting for the bus."],
            ["We are eating rice."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "People means many. Check the helper.",
            bn: "People মানে অনেকজন। সাহায্যকারী শব্দটি দেখুন।",
          },
          explanation: {
            en: "People is many: People are waiting.",
            bn: "People অনেকজন: People are waiting।",
          },
          praise: PRAISE.exactly,
        },
        {
          id: "q-pcr-3",
          prompt: { en: "I ___ to school every day.", bn: "আমি প্রতিদিন স্কুলে যাই: I ___ to school every day." },
          options: options(["am going"], ["go"], ["going"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Every day shows a habit. Which tense is for habits?",
            bn: "Every day অভ্যাস দেখায়। অভ্যাসের জন্য কোন tense?",
          },
          explanation: {
            en: "A habit stays Simple: I go to school every day.",
            bn: "অভ্যাস Simple থাকে: I go to school every day।",
          },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
