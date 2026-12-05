import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const DIRECTION_STEP: ChatLessonStep = {
  id: "level-4-step-direction",
  missionLabel: "Level 4",
  stepLabel: "Lesson 4",
  title: { en: "To · From", bn: "To · From" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Which way?", bn: "কোন দিকে?" },
    text: {
      en: "Bangla says স্কুলে যাই. English says I go to school. The little word to is not optional after go. You will meet to, from, and a light taste of into.",
      bn: "বাংলায় স্কুলে যাই। ইংরেজিতে I go to school। go-এর পরে ছোট শব্দ to বাদ দেওয়া যায় না। আপনি চিনবেন to, from, আর into-এর একটু স্বাদ।",
    },
  },
  chunks: [
    {
      id: "to-from",
      title: { en: "To and from", bn: "To আর from" },
      messages: [
        {
          en: "Aisha: “Where are you going?” Abdullah: “From home to school!”",
          bn: "আয়শা: “কোথায় যাচ্ছ?” Abdullah: “বাসা থেকে স্কুলে!”",
        },
        {
          en: "**To** points to the place you are going. **From** points to the place you start.",
          bn: "**To** দেখায় যে জায়গায় যাচ্ছেন। **From** দেখায় যে জায়গা থেকে শুরু করছেন।",
        },
        {
          variant: "example",
          en: "Abdullah walks from home to school.\nThe bus goes from Dhaka to Sylhet.\nMina gets a gift from her uncle.",
          bn: "আবদুল্লাহ বাসা থেকে স্কুলে হাঁটে।\nবাসটি ঢাকা থেকে সিলেটে যায়।\nআয়শা তার চাচার কাছ থেকে একটি উপহার পায়।",
          glosses: [
            { text: "from", bn: "থেকে", focus: true },
            { text: "to", bn: "-এ / পর্যন্ত", focus: true },
            { text: "gift", bn: "উপহার" },
            { text: "uncle", bn: "চাচা" },
          ],
        },
        {
          variant: "remember",
          en: "from = start · to = end. From Dhaka to Sylhet.",
          bn: "from = শুরু · to = শেষ। From Dhaka to Sylhet।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-tf-1",
          prompt: { en: "The bus goes ___ Dhaka to Chattogram.", bn: "বাসটি ঢাকা থেকে চট্টগ্রামে যায়: The bus goes ___ Dhaka to Chattogram।" },
          options: options(["from"], ["to"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "Dhaka is where the trip starts.", bn: "ঢাকা হলো যাত্রার শুরু।" },
          explanation: { en: "The start of a trip takes from: from Dhaka.", bn: "যাত্রার শুরুর সঙ্গে from: from Dhaka।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-tf-2",
          prompt: { en: "Aisha walks ___ the bazar every evening.", bn: "আয়শা প্রতি সন্ধ্যায় বাজারে হেঁটে যায়: Aisha walks ___ the bazar every evening।" },
          options: options(["from"], ["to"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "The bazar is where she is heading.", bn: "বাজার হলো তার গন্তব্য।" },
          explanation: { en: "A destination takes to: to the bazar.", bn: "গন্তব্যের সঙ্গে to: to the bazar।" },
          praise: PRAISE.great,
        },
      ],
    },
    {
      id: "into-taste",
      title: { en: "Into (a light taste)", bn: "Into (একটু স্বাদ)" },
      messages: [
        {
          en: "Abdullah is outside. He walks **into** the room. Now he is **in** the room.",
          bn: "Abdullah বাইরে ছিল। সে ঘরের **ভেতরে ঢোকে** (**into**)। এখন সে ঘরের **ভেতরে আছে** (**in**)।",
        },
        {
          variant: "example",
          en: "Abdullah walks into the room.\nMina is in the room.\nThe cat jumps into the box.",
          bn: "আবদুল্লাহ ঘরে ঢোকে।\nআয়শা ঘরে আছে।\nবিড়ালটি বাক্সে লাফিয়ে ঢোকে।",
          glosses: [
            { text: "into", bn: "ভেতরে ঢুকে", focus: true },
            { text: "in", bn: "ভেতরে (আছে)", focus: true },
            { text: "jumps", bn: "লাফায়" },
            { text: "box", bn: "বাক্স" },
          ],
        },
        {
          variant: "remember",
          en: "into = moving inside · in = already inside.",
          bn: "into = ভেতরে ঢোকা · in = ভেতরে থাকা।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-into-1",
          prompt: { en: "The cat jumps ___ the box. Now it is inside.", bn: "বিড়ালটি বাক্সে লাফিয়ে ঢোকে: The cat jumps ___ the box।" },
          options: options(["in"], ["into"], ["from"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "The cat is moving from outside to inside.", bn: "বিড়ালটি বাইরে থেকে ভেতরে যাচ্ছে।" },
          explanation: { en: "Moving inside takes into: jumps into the box.", bn: "ভেতরে ঢোকার সঙ্গে into: jumps into the box।" },
          praise: PRAISE.right,
        },
        {
          id: "q-into-2",
          prompt: { en: "Aisha is already sitting ___ the room.", bn: "আয়শা আগে থেকেই ঘরে বসে আছে: Aisha is already sitting ___ the room।" },
          options: options(["in"], ["into"], ["to"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "She is not moving in. She is already there.", bn: "সে ঢুকছে না। সে আগে থেকেই সেখানে আছে।" },
          explanation: { en: "Already inside takes in: in the room.", bn: "আগে থেকেই ভেতরে থাকলে in: in the room।" },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "go-to-trap",
      title: { en: "Go to", bn: "Go to" },
      messages: [
        {
          en: "Abdullah texts: “I go school every day.” Aisha: “Go **to** school! 😄”",
          bn: "Abdullah লিখল: “I go school every day।” আয়শা: “Go **to** school! 😄”",
        },
        {
          en: "Bangla hides **to** inside স্কুলে. English must say it: **go to**, **come to**, **walk to**.",
          bn: "বাংলায় **to** লুকিয়ে আছে স্কুলে-র ভেতরে। ইংরেজিতে বলতেই হয়: **go to**, **come to**, **walk to**।",
        },
        {
          variant: "example",
          en: "Fix the trap",
          bn: "ফাঁদ ঠিক করুন",
          table: table(
            [
              { en: "Bangla", bn: "বাংলা" },
              { en: "Wrong", bn: "ভুল" },
              { en: "Right", bn: "ঠিক" },
            ],
            [
              ["আমি স্কুলে যাই", "I go school", "I go to school"],
              ["সে বাজারে আসে", "She comes bazar", "She comes to the bazar"],
            ],
            [1],
          ),
        },
        {
          en: "One exception: **home**. We say **go home**, not go to home.",
          bn: "একটি ব্যতিক্রম: **home**। আমরা বলি **go home**, go to home নয়।",
        },
        {
          variant: "remember",
          en: "go to school · come to Dhaka · but go home.",
          bn: "go to school · come to Dhaka · কিন্তু go home।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-gt-1",
          prompt: { en: "Pick the English for: আমি প্রতিদিন স্কুলে যাই।", bn: "ইংরেজি বেছে নিন: আমি প্রতিদিন স্কুলে যাই।" },
          options: options(
            ["I go school every day."],
            ["I go in school every day."],
            ["I go to school every day."],
          ),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "Go needs a small word before the place. Bangla hides it.", bn: "Go-এর পরে জায়গার আগে একটি ছোট শব্দ লাগে। বাংলায় এটি লুকিয়ে থাকে।" },
          explanation: { en: "Go needs to before a place: go to school.", bn: "জায়গার আগে go-এর সঙ্গে to লাগে: go to school।" },
          praise: PRAISE.great,
        },
        {
          id: "q-gt-2",
          prompt: { en: "After class, Abdullah goes ___ home.", bn: "ক্লাসের পর আবদুল্লাহ বাসায় যায়: After class, Abdullah goes ___ home।" },
          options: options(["to"], ["in"], ["(nothing)", "(কিছু না)"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "Home is the one special word that skips the small word after go.", bn: "Home হলো সেই বিশেষ শব্দ, যা go-এর পরে ছোট শব্দটি নেয় না।" },
          explanation: { en: "We say go home, with no to.", bn: "আমরা বলি go home, to ছাড়া।" },
          praise: PRAISE.exactly,
        },
      ],
    },
    {
      id: "dir-review",
      title: { en: "Direction review", bn: "দিক রিভিউ" },
      messages: [
        {
          en: "Last mix before the game. **From** = start. **To** = destination. **Go to** needs its small word, except **go home**.",
          bn: "গেইমের আগে শেষ মিশ্রণ। **From** = শুরু। **To** = গন্তব্য। **Go to**-তে ছোট শব্দ লাগেই, শুধু **go home** ছাড়া।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-dr-1",
          prompt: { en: "Abdullah sends a letter ___ his uncle in Khulna.", bn: "আবদুল্লাহ খুলনায় চাচার কাছে চিঠি পাঠায়: Abdullah sends a letter ___ his uncle।" },
          options: options(["from"], ["to"], ["into"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Who receives the letter? Think of where it ends up.", bn: "চিঠিটি কে পায়? ভাবুন এটি কোথায় পৌঁছায়।" },
          explanation: { en: "The receiver takes to: to his uncle.", bn: "যে পায় তার সঙ্গে to: to his uncle।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-dr-2",
          prompt: { en: "Aisha gets a gift ___ her father.", bn: "আয়শা তার বাবার কাছ থেকে একটি উপহার পায়: Aisha gets a gift ___ her father।" },
          options: options(["to"], ["from"], ["at"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Who is the giver, the start of the gift's trip?", bn: "উপহারের শুরু কে, মানে কে দিয়েছে?" },
          explanation: { en: "The giver takes from: from her father.", bn: "যে দেয় তার সঙ্গে from: from her father।" },
          praise: PRAISE.right,
        },
        {
          id: "q-dr-3",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(
            ["We come to school by rickshaw."],
            ["She goes market every morning."],
            ["The train runs from Dhaka to Rajshahi."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Check the verb go. Does a small word come before the place?", bn: "Verb go দেখুন। জায়গার আগে কি ছোট শব্দ আছে?" },
          explanation: { en: "Go needs to before a place: goes to the market.", bn: "জায়গার আগে go-এর সঙ্গে to লাগে: goes to the market।" },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
