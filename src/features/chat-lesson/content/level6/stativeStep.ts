import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const STATIVE_STEP: ChatLessonStep = {
  id: "level-6-step-stative",
  missionLabel: "Level 6",
  stepLabel: "Lesson 5",
  title: { en: "Stative · No -ing", bn: "Stative · No -ing" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why Stative Verbs?", bn: "Stative Verb কেন?" },
    text: {
      en: "Some Verbs do not show an action you can watch. They show a state: what you know, want, need, or feel. English keeps them Simple. Learners often add -ing by mistake: I am knowing. Learn the common ones, then the habit trap.",
      bn: "কিছু Verb এমন কাজ দেখায় না যা চোখে দেখা যায়। সেগুলো অবস্থা দেখায়: আপনি কী জানেন, চান, দরকার মনে করেন বা অনুভব করেন। ইংরেজিতে এগুলো Simple থাকে। শিক্ষার্থীরা প্রায়ই ভুলে -ing দেয়: I am knowing। সাধারণ Verb গুলো শিখুন, তারপর অভ্যাসের ফাঁদ।",
    },
  },
  chunks: [
    {
      id: "what-is-stative",
      title: { en: "What is a stative Verb?", bn: "Stative Verb কী?" },
      messages: [
        {
          en: "Aisha asks Abdullah: “Do you know the answer?” Abdullah: “Yes, I know it.” Abdullah does not say “I am knowing”.",
          bn: "আয়শা আবদুল্লাহকে জিজ্ঞেস করল: “তুমি কি উত্তরটা জানো?” Abdullah: “Yes, I know it।” Abdullah “I am knowing” বলে না।",
        },
        {
          en: "**Stative Verbs** show a **state**: what you know, feel, want, or own. They are not actions you can watch in progress.",
          bn: "**Stative Verb** একটি **অবস্থা** দেখায়: আপনি কী জানেন, অনুভব করেন, চান বা মালিক। এগুলো এমন কাজ নয় যা চলতে দেখা যায়।",
        },
        {
          variant: "example",
          en: "I know the answer.\nMina wants a new phone.\nWe need more time.",
          bn: "আমি উত্তরটা জানি।\nআয়শা একটি নতুন ফোন চায়।\nআমাদের আরও সময় দরকার।",
          glosses: [
            { text: "know", bn: "জানি", focus: true },
            { text: "wants", bn: "চায়", focus: true },
            { text: "need", bn: "দরকার", focus: true },
            { text: "answer", bn: "উত্তর" },
          ],
        },
        {
          en: "**Action Verbs** (play, eat, study, go) can take -ing. **State Verbs** (know, want, need, like) stay **Simple**.",
          bn: "**Action Verb** (play, eat, study, go) -ing নিতে পারে। **State Verb** (know, want, need, like) **Simple** থাকে।",
        },
        {
          variant: "remember",
          en: "State Verb = no -ing. I know, not I am knowing.",
          bn: "State Verb = -ing নেই। I know, I am knowing নয়।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-stw-1",
          prompt: { en: "Which Verb is a state Verb?", bn: "কোন Verb টি অবস্থার Verb?" },
          options: options(["know"], ["run"], ["eat"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Which Verb is about the mind, not an action you can watch?",
            bn: "কোন Verb মনের কথা বলে, চোখে দেখা কাজ নয়?",
          },
          explanation: {
            en: "Know is a state Verb. Run and eat are actions.",
            bn: "Know অবস্থার Verb। Run আর eat কাজ।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-stw-2",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["I am knowing the answer."],
            ["I know the answer."],
            ["I knowing the answer."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "A state Verb stays Simple. No be and no -ing.",
            bn: "অবস্থার Verb Simple থাকে। be নেই, -ing নেই।",
          },
          explanation: {
            en: "Know is a state Verb: I know the answer.",
            bn: "Know অবস্থার Verb: I know the answer।",
          },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "common-statives",
      title: { en: "Common stative Verbs", bn: "সাধারণ Stative Verb" },
      messages: [
        {
          en: "Here are the common ones in four groups. Learn these and you avoid most -ing mistakes.",
          bn: "চারটি দলে সাধারণ Verb গুলো এখানে। এগুলো শিখলে বেশিরভাগ -ing ভুল এড়ানো যায়।",
        },
        {
          variant: "example",
          en: "Four groups of state Verbs",
          bn: "অবস্থার Verb-এর চারটি দল",
          table: table(
            [
              { en: "Group", bn: "দল" },
              { en: "Verbs", bn: "Verb" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              [{ en: "Thinking", bn: "চিন্তা" }, "know, understand, believe, remember", "I understand the lesson."],
              [{ en: "Feeling", bn: "অনুভূতি" }, "like, love, hate, prefer", "We like English."],
              [{ en: "Wanting", bn: "চাওয়া" }, "want, need", "Aisha wants a new phone."],
              [{ en: "Having", bn: "থাকা" }, "own, have (own)", "My father owns a small shop."],
            ],
          ),
        },
        {
          en: "One person adds -s as usual: **Aisha wants**, **Abdullah likes**, **he knows**. Still no -ing.",
          bn: "একজনের জন্য যথারীতি -s: **Aisha wants**, **Abdullah likes**, **he knows**। তবুও -ing নেই।",
        },
        {
          en: "Note: **have** for owning is a state (I have a bike). **Having breakfast** is an action, so -ing is fine there.",
          bn: "লক্ষ্য করুন: মালিকানার **have** অবস্থা (I have a bike)। **Having breakfast** কাজ, তাই সেখানে -ing চলে।",
        },
        {
          variant: "remember",
          en: "know · understand · believe · like · love · want · need · own: Simple only.",
          bn: "know · understand · believe · like · love · want · need · own: শুধু Simple।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-stc-1",
          prompt: { en: "Aisha ___ a new phone.", bn: "আয়শা একটি নতুন ফোন চায়: Aisha ___ a new phone." },
          options: options(["wants"], ["is wanting"], ["want"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Want is a state Verb. One person still adds -s.",
            bn: "Want অবস্থার Verb। একজনের জন্য তবু -s।",
          },
          explanation: {
            en: "State Verb, one person: Aisha wants.",
            bn: "অবস্থার Verb, একজন: Aisha wants।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-stc-2",
          prompt: { en: "We ___ more time.", bn: "আমাদের আরও সময় দরকার: We ___ more time." },
          options: options(["are needing"], ["need"], ["needs"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Need is a state Verb. We takes the plain Verb.",
            bn: "Need অবস্থার Verb। We সাধারণ Verb নেয়।",
          },
          explanation: {
            en: "State Verb with we: we need.",
            bn: "we-এর সঙ্গে অবস্থার Verb: we need।",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "habit-vs-now",
      title: { en: "Habit or now?", bn: "অভ্যাস না এখন?" },
      messages: [
        {
          en: "Habits stay Simple too. Bangla learners say **I am going every day**. Habit words: every day, always, usually, never.",
          bn: "অভ্যাসও Simple থাকে। বাংলাভাষী শিক্ষার্থীরা বলে **I am going every day**। অভ্যাসের শব্দ: every day, always, usually, never।",
        },
        {
          variant: "example",
          en: "Simple for habits, Continuous for now",
          bn: "অভ্যাসে Simple, এখনের জন্য Continuous",
          table: table(
            [
              { en: "Simple (habit)", bn: "Simple (অভ্যাস)" },
              { en: "Continuous (now)", bn: "Continuous (এখন)" },
            ],
            [
              ["I drink tea every morning.", "I am drinking tea now."],
              ["Aisha studies every night.", "Aisha is studying now."],
              ["They play cricket on Fridays.", "They are playing cricket today."],
            ],
          ),
        },
        {
          en: "Quick test: can you add **now** or **at the moment**? Yes: Continuous. A habit word or a state Verb: Simple.",
          bn: "দ্রুত পরীক্ষা: **now** বা **at the moment** বসানো যায় কি? হ্যাঁ: Continuous। অভ্যাসের শব্দ বা অবস্থার Verb: Simple।",
        },
        {
          variant: "remember",
          en: "Habit or state: Simple. Now or short time: be + -ing.",
          bn: "অভ্যাস বা অবস্থা: Simple। এখন বা অল্প সময়: be + -ing।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-sth-1",
          prompt: { en: "I ___ to school every day.", bn: "আমি প্রতিদিন স্কুলে যাই: I ___ to school every day." },
          options: options(["go"], ["am going"], ["going"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Every day is a habit word.",
            bn: "Every day অভ্যাসের শব্দ।",
          },
          explanation: {
            en: "A habit stays Simple: I go.",
            bn: "অভ্যাস Simple থাকে: I go।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-sth-2",
          prompt: { en: "Abdullah ___ tea right now.", bn: "আবদুল্লাহ এখন চা খাচ্ছে: Abdullah ___ tea right now." },
          options: options(["is drinking"], ["drinks"], ["drink"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Right now is a live picture.",
            bn: "Right now মানে এখনকার ছবি।",
          },
          explanation: {
            en: "Right now takes be + -ing: Abdullah is drinking.",
            bn: "Right now-তে be + -ing: Abdullah is drinking।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-sth-3",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(
            ["We eat rice every day."],
            ["I am going to school every day."],
            ["Aisha is cooking now."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Look for -ing together with a habit word.",
            bn: "অভ্যাসের শব্দের সঙ্গে -ing খুঁজুন।",
          },
          explanation: {
            en: "Every day is a habit: I go to school every day.",
            bn: "Every day অভ্যাস: I go to school every day।",
          },
          praise: PRAISE.exactly,
        },
      ],
    },
    {
      id: "stative-review",
      title: { en: "Stative review", bn: "Stative রিভিউ" },
      messages: [
        {
          en: "Three Bangla traps. One: **I am knowing**. Keep state Verbs Simple: **I know**. Two: **He going**. Never drop be: **He is going**. Three: **People is waiting**. People means many: **People are waiting**.",
          bn: "তিনটি বাংলা ফাঁদ। এক: **I am knowing**। অবস্থার Verb Simple রাখুন: **I know**। দুই: **He going**। be কখনো বাদ দেবেন না: **He is going**। তিন: **People is waiting**। People মানে অনেকজন: **People are waiting**।",
        },
        {
          variant: "example",
          en: "I know the answer.\nHe is going to the bazar now.\nPeople are waiting for the bus.",
          bn: "আমি উত্তরটা জানি।\nসে এখন বাজারে যাচ্ছে।\nলোকজন বাসের জন্য অপেক্ষা করছে।",
          glosses: [
            { text: "know", bn: "জানি", focus: true },
            { text: "is going", bn: "যাচ্ছে", focus: true },
            { text: "are waiting", bn: "অপেক্ষা করছে", focus: true },
            { text: "People", bn: "লোকজন" },
          ],
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-str-1",
          prompt: { en: "Pick the English for: আমি তোমাকে বিশ্বাস করি।", bn: "ইংরেজি বেছে নিন: আমি তোমাকে বিশ্বাস করি।" },
          options: options(
            ["I am believing you."],
            ["I believe you."],
            ["I believing you."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Believe is a state Verb. No be and no -ing.",
            bn: "Believe অবস্থার Verb। be নেই, -ing নেই।",
          },
          explanation: {
            en: "State Verbs stay Simple: I believe you.",
            bn: "অবস্থার Verb Simple থাকে: I believe you।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-str-2",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(
            ["Abdullah likes cricket."],
            ["Abdullah is liking cricket."],
            ["Abdullah is playing cricket now."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Like is a state Verb.",
            bn: "Like অবস্থার Verb।",
          },
          explanation: {
            en: "Keep the state Verb Simple: Abdullah likes cricket.",
            bn: "অবস্থার Verb Simple রাখুন: Abdullah likes cricket।",
          },
          praise: PRAISE.exactly,
        },
        {
          id: "q-str-3",
          prompt: { en: "People ___ waiting for the bus now.", bn: "লোকজন এখন বাসের জন্য অপেক্ষা করছে: People ___ waiting for the bus now." },
          options: options(["is"], ["are"], ["am"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "People means many.",
            bn: "People মানে অনেকজন।",
          },
          explanation: {
            en: "People is many: People are waiting.",
            bn: "People অনেকজন: People are waiting।",
          },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
