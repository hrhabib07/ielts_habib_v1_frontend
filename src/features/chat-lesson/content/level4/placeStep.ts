import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const PLACE_STEP: ChatLessonStep = {
  id: "level-4-step-place",
  missionLabel: "Level 4",
  stepLabel: "Lesson 2",
  title: { en: "Place · in on at", bn: "স্থান · in on at" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why in, on, at?", bn: "in, on, at কেন?" },
    text: {
      en: "Bangla uses one ending for every place: ঢাকায়, ছাদে, স্টপে. English uses three small words: in, on, at. You will learn to pick by the shape of the place: space, surface, or spot.",
      bn: "বাংলায় সব জায়গার জন্য একটিই প্রত্যয়: ঢাকায়, ছাদে, স্টপে। ইংরেজিতে তিনটি ছোট শব্দ: in, on, at। জায়গার আকার দেখে বাছবেন: ভেতর, ওপর, নাকি নির্দিষ্ট বিন্দু।",
    },
  },
  chunks: [
    {
      id: "what-is-prep",
      title: { en: "What is a preposition?", bn: "Preposition কী?" },
      messages: [
        {
          en: "Abdullah texts Aisha: “I am Dhaka.” Aisha: “In Dhaka? From Dhaka? 😄”",
          bn: "Abdullah আয়েশাকে লিখল: “I am Dhaka।” আয়শা: “In Dhaka? From Dhaka? 😄”",
        },
        {
          en: "A **preposition** is a small word that links a Noun to the rest of the sentence. It shows **where**, **when**, or **which way**.",
          bn: "**Preposition** একটি ছোট শব্দ, যা Noun-কে বাক্যের বাকি অংশের সঙ্গে জোড়ে। এটি দেখায় **কোথায়**, **কখন**, বা **কোন দিকে**।",
        },
        {
          variant: "example",
          en: "Abdullah lives in Dhaka.\nThe book is on the table.\nMina waits at the bus stop.",
          bn: "আবদুল্লাহ ঢাকায় থাকে।\nবইটি টেবিলের ওপর আছে।\nআয়শা বাস স্টপে অপেক্ষা করে।",
          glosses: [
            { text: "in", bn: "-এ (ভেতরে)", focus: true },
            { text: "on", bn: "ওপরে", focus: true },
            { text: "at", bn: "-এ (নির্দিষ্ট জায়গায়)", focus: true },
            { text: "Dhaka", bn: "ঢাকা" },
          ],
        },
        {
          en: "Bangla hides this word inside an ending (ঢাকায়, টেবিলে). English shows it as its own word, **before** the Noun.",
          bn: "বাংলায় এই শব্দ প্রত্যয়ের ভেতরে লুকিয়ে থাকে (ঢাকায়, টেবিলে)। ইংরেজিতে এটি আলাদা শব্দ হয়ে Noun-এর **আগে** বসে।",
        },
        {
          variant: "remember",
          en: "Preposition + Noun: in Dhaka, on the table, at the bus stop.",
          bn: "Preposition + Noun: in Dhaka, on the table, at the bus stop।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-prep-1",
          prompt: { en: "Which word is a preposition?", bn: "কোন শব্দটি preposition?" },
          sentence: "Aisha waits at the bus stop.",
          options: options(["waits"], ["at"], ["stop"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Find the small word that links Aisha's waiting to the place.",
            bn: "আয়েশার অপেক্ষাকে জায়গার সঙ্গে জোড়া ছোট শব্দটি খুঁজুন।",
          },
          explanation: {
            en: "At links the Verb waits to the place bus stop. That is a preposition.",
            bn: "At Verb waits-কে জায়গা bus stop-এর সঙ্গে জোড়ে। এটিই preposition।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-prep-2",
          prompt: { en: "Where does a preposition usually sit?", bn: "Preposition সাধারণত কোথায় বসে?" },
          options: options(
            ["Right before a Noun", "ঠিক Noun-এর আগে"],
            ["At the end of a Noun, like a Bangla ending", "Noun-এর শেষে, বাংলা প্রত্যয়ের মতো"],
            ["Only at the end of the sentence", "শুধু বাক্যের শেষে"],
          ),
          correctOptionId: "a",
          hint: {
            en: "Think of in Dhaka and on the table. What comes right after the small word?",
            bn: "in Dhaka আর on the table ভাবুন। ছোট শব্দটির ঠিক পরে কী আসে?",
          },
          explanation: {
            en: "English puts the preposition before the Noun: in Dhaka. Bangla puts the ending after it.",
            bn: "ইংরেজিতে preposition Noun-এর আগে বসে: in Dhaka। বাংলায় প্রত্যয় পরে বসে।",
          },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "in-on-at-place",
      title: { en: "In, on, or at?", bn: "In, on, নাকি at?" },
      messages: [
        {
          en: "Three words, three shapes. Think of the place like a picture.",
          bn: "তিনটি শব্দ, তিনটি আকার। জায়গাটিকে একটি ছবির মতো ভাবুন।",
        },
        {
          variant: "example",
          en: "Picture the place",
          bn: "জায়গার ছবি",
          table: table(
            [
              { en: "Word", bn: "শব্দ" },
              { en: "Picture", bn: "ছবি" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              ["in", { en: "inside a space or area", bn: "কোনো জায়গার ভেতরে" }, "in Dhaka, in the room"],
              ["on", { en: "on top of a surface", bn: "কোনো তলের ওপরে" }, "on the table, on the roof"],
              ["at", { en: "at one exact spot", bn: "একটি নির্দিষ্ট বিন্দুতে" }, "at the bus stop, at the door"],
            ],
          ),
        },
        {
          en: "Cities and countries are big areas, so they take **in**: in Dhaka, in Bangladesh.",
          bn: "শহর আর দেশ বড় এলাকা, তাই এদের সঙ্গে **in**: in Dhaka, in Bangladesh।",
        },
        {
          variant: "remember",
          en: "in = inside · on = surface · at = spot.",
          bn: "in = ভেতরে · on = তলের ওপর · at = নির্দিষ্ট বিন্দু।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-ioa-1",
          prompt: { en: "The book is ___ the table.", bn: "বইটি টেবিলের ___।" },
          options: options(["in"], ["on"], ["at"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Picture the book. Is it touching the top of the table?", bn: "বইটির ছবি ভাবুন। এটি কি টেবিলের ওপরের তলে বসে আছে?" },
          explanation: { en: "A surface takes on: on the table.", bn: "তলের সঙ্গে on: on the table।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-ioa-2",
          prompt: { en: "Abdullah lives ___ Dhaka.", bn: "আবদুল্লাহ ঢাকায় থাকে: Abdullah lives ___ Dhaka।" },
          options: options(["on"], ["at"], ["in"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "Is Dhaka a big area, a surface, or one tiny spot?", bn: "ঢাকা কি বড় এলাকা, একটি তল, নাকি ছোট একটি বিন্দু?" },
          explanation: { en: "Cities are areas: in Dhaka.", bn: "শহর একটি এলাকা: in Dhaka।" },
          praise: PRAISE.great,
        },
      ],
    },
    {
      id: "bd-places",
      title: { en: "Bangladesh places", bn: "বাংলাদেশের জায়গা" },
      messages: [
        {
          en: "Let's use real places from your day, {name}.",
          bn: "{name}, চলুন আপনার দিনের সত্যিকারের জায়গা দিয়ে চেষ্টা করি।",
        },
        {
          variant: "example",
          en: "Abdullah flies his kite on the roof.\nMina waits at the bus stop.\nThe students sit in the classroom.\nRickshaws run on the road.",
          bn: "আবদুল্লাহ ছাদে ঘুড়ি ওড়ায়।\nআয়শা বাস স্টপে অপেক্ষা করে।\nশিক্ষার্থীরা শ্রেণিকক্ষে বসে।\nরিকশা রাস্তায় চলে।",
          glosses: [
            { text: "roof", bn: "ছাদ" },
            { text: "bus stop", bn: "বাস স্টপ" },
            { text: "classroom", bn: "শ্রেণিকক্ষ" },
            { text: "road", bn: "রাস্তা" },
          ],
        },
        {
          en: "Roof and road are surfaces: **on**. A bus stop is one spot: **at**. A classroom has walls around it: **in**.",
          bn: "ছাদ আর রাস্তা তল: **on**। বাস স্টপ একটি বিন্দু: **at**। শ্রেণিকক্ষের চারপাশে দেয়াল আছে: **in**।",
        },
        {
          variant: "remember",
          en: "on the roof · on the road · at the bus stop · in the classroom · in Bangladesh.",
          bn: "on the roof · on the road · at the bus stop · in the classroom · in Bangladesh।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-bdp-1",
          prompt: { en: "Rickshaws run ___ the road.", bn: "রিকশা রাস্তায় চলে: Rickshaws run ___ the road।" },
          options: options(["on"], ["in"], ["at"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "A road is flat and wheels touch its top.", bn: "রাস্তা সমতল, আর চাকা তার ওপরের তলে ছোঁয়।" },
          explanation: { en: "A road is a surface: on the road.", bn: "রাস্তা একটি তল: on the road।" },
          praise: PRAISE.wellDone,
        },
        {
          id: "q-bdp-2",
          prompt: { en: "Abdullah waits ___ the bus stop.", bn: "আবদুল্লাহ বাস স্টপে অপেক্ষা করছে: Abdullah waits ___ the bus stop।" },
          options: options(["in"], ["on"], ["at"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "A bus stop is one exact meeting spot, not a room or a surface.", bn: "বাস স্টপ একটি নির্দিষ্ট দেখা করার বিন্দু, ঘর বা তল নয়।" },
          explanation: { en: "One exact spot takes at: at the bus stop.", bn: "একটি নির্দিষ্ট বিন্দুর সঙ্গে at: at the bus stop।" },
          praise: PRAISE.exactly,
        },
      ],
    },
    {
      id: "place-review",
      title: { en: "Place review", bn: "স্থান রিভিউ" },
      messages: [
        {
          en: "One Bangla trap: **-এ / -তে / -য়** is the same ending for every place. English needs you to choose.",
          bn: "একটি বাংলা ফাঁদ: **-এ / -তে / -য়** সব জায়গার জন্য একই প্রত্যয়। ইংরেজিতে আপনাকে বেছে নিতে হয়।",
        },
        {
          variant: "example",
          en: "ঢাকায় → in Dhaka\nছাদে → on the roof\nস্টপে → at the stop",
          bn: "ঢাকায় → in Dhaka\nছাদে → on the roof\nস্টপে → at the stop",
        },
        {
          en: "Two fixed ones to remember: **at home**, **in bed**.",
          bn: "মনে রাখার মতো দুটি স্থির প্রয়োগ: **at home**, **in bed**।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-plr-1",
          prompt: { en: "Pick the English for: আয়শা ছাদে আছে।", bn: "ইংরেজি বেছে নিন: আয়শা ছাদে আছে।" },
          options: options(["Aisha is in the roof."], ["Aisha is on the roof."], ["Aisha is at the roof."]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Bangla ছাদে hides the word. Is the roof a surface or a room?", bn: "বাংলা ছাদে-তে শব্দটি লুকিয়ে আছে। ছাদ কি তল, নাকি ঘর?" },
          explanation: { en: "A roof is a surface: on the roof.", bn: "ছাদ একটি তল: on the roof।" },
          praise: PRAISE.great,
        },
        {
          id: "q-plr-2",
          prompt: { en: "It is Friday. Aisha rests ___ home.", bn: "আজ শুক্রবার। আয়শা বাসায় বিশ্রাম নিচ্ছে: Aisha rests ___ home।" },
          options: options(["at"], ["in"], ["on"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "This is a fixed pair you can memorise as one chunk.", bn: "এটি একটি স্থির জোড়া, একসঙ্গে মুখস্থ করা যায়।" },
          explanation: { en: "We say at home, as one fixed chunk.", bn: "আমরা একসঙ্গে বলি at home।" },
          praise: PRAISE.excellent,
        },
        {
          id: "q-plr-3",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(
            ["My grandparents live in Bangladesh."],
            ["Abdullah waits in the bus stop."],
            ["The phone is on the table."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Check each place. Which one is a single exact spot?", bn: "প্রতিটি জায়গা দেখুন। কোনটি একটি নির্দিষ্ট বিন্দু?" },
          explanation: { en: "A bus stop is one spot: at the bus stop.", bn: "বাস স্টপ একটি বিন্দু: at the bus stop।" },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
