import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const DEMONSTRATIVES_STEP: ChatLessonStep = {
  id: "level-3-step-demonstratives",
  missionLabel: "Level 3",
  stepLabel: "Lesson 4",
  title: { en: "This · That · These · Those", bn: "This · That · These · Those" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why this and that?", bn: "this আর that কেন?" },
    text: {
      en: "Bangla has এই and ওই. English has four words, because it also cares about how many: this, that, these, those. You will pick by near or far, and by one or many.",
      bn: "বাংলায় আছে এই আর ওই। ইংরেজিতে আছে চারটি শব্দ, কারণ সংখ্যাও দেখতে হয়: this, that, these, those। কাছে না দূরে, আর একটি না অনেক, দেখে বেছে নেবেন।",
    },
  },
  chunks: [
    {
      id: "near-far",
      title: { en: "Near or far?", bn: "কাছে নাকি দূরে?" },
      messages: [
        {
          en: "Abdullah holds a book and points at a rickshaw far away: “**This** book is mine. **That** rickshaw is my uncle's.”",
          bn: "Abdullah হাতে একটি বই ধরে আছে আর দূরের একটি রিকশা দেখাচ্ছে: “**This** book is mine। **That** rickshaw is my uncle's।”",
        },
        {
          en: "**This** is for something **near** you. **That** is for something **far** from you.",
          bn: "**This** তোমার **কাছের** জিনিসের জন্য। **That** তোমার থেকে **দূরের** জিনিসের জন্য।",
        },
        {
          variant: "example",
          en: "This phone is new. (in my hand)\nThat bus is late. (across the road)",
          bn: "This phone is new. (আমার হাতে)\nThat bus is late. (রাস্তার ওপারে)",
          glosses: [
            { text: "This", bn: "এই (কাছে)", focus: true },
            { text: "That", bn: "ওই (দূরে)", focus: true },
          ],
        },
        {
          variant: "remember",
          en: "Can you touch it? This. Too far to touch? That.",
          bn: "ছুঁতে পারেন? This। ছোঁয়া যায় না এত দূরে? That।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-near-1",
          prompt: {
            en: "Abdullah holds a book in his hand. He can touch it. “___ book is mine.”",
            bn: "Abdullah হাতে একটি বই ধরে আছে। তিনি ছুঁতে পারেন। “___ book is mine।”",
          },
          options: options(["This"], ["That"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "The book is in his hand. Near or far?", bn: "বইটি তার হাতে। কাছে নাকি দূরে?" },
          explanation: { en: "A book in your hand is near: This book.", bn: "হাতের বই কাছে: This book।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-near-2",
          prompt: { en: "Aisha points at a bus across the road. “___ bus is late.”", bn: "আয়শা রাস্তার ওপারের একটি বাস দেখাচ্ছে। “___ bus is late।”" },
          options: options(["This"], ["That"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "She is not touching it. It is on the other side.", bn: "সে এটি ছুঁয়ে নেই। এটি ওপাশে।" },
          explanation: { en: "A bus far away: That bus.", bn: "দূরের বাস: That bus।" },
          praise: PRAISE.great,
        },
        {
          id: "q-near-3",
          prompt: { en: "Which word points to something near you?", bn: "কোন শব্দটি আপনার কাছের জিনিস দেখায়?" },
          options: options(["that"], ["those"], ["this"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "Two of these are for far things. Pick the one for a single near thing.", bn: "এর দুটি দূরের জিনিসের জন্য। একটি কাছের জিনিসের জন্য বেছে নিন।" },
          explanation: { en: "This = one thing, near you.", bn: "This = একটি জিনিস, আপনার কাছে।" },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "one-or-many",
      title: { en: "One or many?", bn: "একটি নাকি অনেক?" },
      messages: [
        {
          en: "Bangla এই stays the same for one or many. English changes: **this → these**, **that → those**.",
          bn: "বাংলায় এই একটি বা অনেক, দুই ক্ষেত্রেই একই থাকে। ইংরেজিতে বদলায়: **this → these**, **that → those**।",
        },
        {
          variant: "example",
          en: "Four words",
          bn: "চারটি শব্দ",
          table: table(
            [
              { en: "One", bn: "একটি" },
              { en: "Many", bn: "অনেক" },
            ],
            [
              ["this (near)", "these (near)"],
              ["that (far)", "those (far)"],
            ],
          ),
        },
        {
          variant: "remember",
          en: "this / that + one Noun. these / those + Plural Noun.",
          bn: "this / that + একটি Noun। these / those + Plural Noun।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-many-1",
          prompt: { en: "Abdullah holds mangoes. “___ mangoes are sweet.”", bn: "Abdullah আম ধরে আছে। “___ mangoes are sweet।”" },
          options: options(["This"], ["These"], ["That"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Mangoes is Plural, and they are in his hands.", bn: "Mangoes Plural, আর আম তার হাতে।" },
          explanation: { en: "Many and near: These mangoes.", bn: "অনেক আর কাছে: These mangoes।" },
          praise: PRAISE.exactly,
        },
        {
          id: "q-many-2",
          prompt: { en: "Aisha points at two far rickshaws. “___ rickshaws are red.”", bn: "আয়শা দূরের দুটি রিকশা দেখাচ্ছে। “___ rickshaws are red।”" },
          options: options(["That"], ["These"], ["Those"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "Far, and more than one.", bn: "দূরে, আর একাধিক।" },
          explanation: { en: "Many and far: Those rickshaws.", bn: "অনেক আর দূরে: Those rickshaws।" },
          praise: PRAISE.wellDone,
        },
        {
          id: "q-many-3",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(["These book is new."], ["This book is new."], ["Those book is new."]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Book is one. Which word goes with one near thing?", bn: "Book একটি। একটি কাছের জিনিসের সঙ্গে কোন শব্দ যায়?" },
          explanation: { en: "One Noun needs this or that: This book is new.", bn: "একটি Noun-এর সঙ্গে this বা that: This book is new।" },
          praise: PRAISE.great,
        },
      ],
    },
    {
      id: "demo-plus-noun",
      title: { en: "This + Noun, or on its own", bn: "This + Noun, বা একা" },
      messages: [
        {
          en: "Demonstratives sit before a Noun: **this book**, **those boys**. They can also stand alone: “**This is Abdullah.**”",
          bn: "Demonstrative Noun-এর আগে বসে: **this book**, **those boys**। একাও বসতে পারে: “**This is Abdullah।**”",
        },
        {
          variant: "example",
          en: "This is my friend Abdullah.\nThose are my books.\nThat boy is my cousin.",
          bn: "This is my friend Abdullah.\nThose are my books.\nThat boy is my cousin.",
        },
        {
          variant: "remember",
          en: "Meeting someone? Say: This is Abdullah. Many things? Say: These are my books.",
          bn: "কারও সঙ্গে পরিচয় করাচ্ছেন? বলুন: This is Abdullah। অনেক জিনিস? বলুন: These are my books।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-dnoun-1",
          prompt: { en: "Aisha introduces Abdullah: “___ is my friend Abdullah.”", bn: "আয়শা Abdullah-র সঙ্গে পরিচয় করাচ্ছে: “___ is my friend Abdullah।”" },
          options: options(["This"], ["These"], ["Those"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "One person, standing right next to her.", bn: "একজন মানুষ, ঠিক তার পাশে।" },
          explanation: { en: "One near person: This is Abdullah.", bn: "একজন কাছের মানুষ: This is Abdullah।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-dnoun-2",
          prompt: { en: "Which phrase is correct?", bn: "কোন phrase-টি সঠিক?" },
          options: options(["that boys"], ["this boys"], ["those boys"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "Boys is more than one. Pick the word that goes with many.", bn: "Boys একাধিক। অনেকের সঙ্গে যায় এমন শব্দটি বেছে নিন।" },
          explanation: { en: "Plural Noun, so these or those: those boys.", bn: "Plural Noun, তাই these বা those: those boys।" },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "demo-bangla",
      title: { en: "Bangla এই / ওই", bn: "বাংলা এই / ওই" },
      messages: [
        {
          en: "Map it: **এই → this / these** (near). **ওই → that / those** (far). Then check one or many.",
          bn: "মিলিয়ে নিন: **এই → this / these** (কাছে)। **ওই → that / those** (দূরে)। তারপর একটি না অনেক দেখুন।",
        },
        {
          variant: "example",
          en: "এই বই → this book\nএই বইগুলো → these books\nওই ছেলে → that boy\nওই ছেলেরা → those boys",
          bn: "এই বই → this book\nএই বইগুলো → these books\nওই ছেলে → that boy\nওই ছেলেরা → those boys",
        },
        {
          en: "The trap: Bangla never changes এই for many, so learners say **this books**. English must say **these books**.",
          bn: "ফাঁদ: বাংলায় অনেক বোঝাতে এই বদলায় না, তাই শিক্ষার্থীরা বলে ফেলে **this books**। ইংরেজিতে বলতে হয় **these books**।",
        },
        {
          variant: "remember",
          en: "এই / ওই + many = these / those. Never this books.",
          bn: "এই / ওই + অনেক = these / those। this books কখনো নয়।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-bn-1",
          prompt: { en: "Pick the English for: এই বইগুলো আমার।", bn: "ইংরেজি বেছে নিন: এই বইগুলো আমার।" },
          options: options(["This books are mine."], ["These books are mine."], ["These book is mine."]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "The Bangla says books, plural, and near.", bn: "বাংলায় বইগুলো, মানে অনেক, আর কাছে।" },
          explanation: { en: "এই + many = these: These books are mine.", bn: "এই + অনেক = these: These books are mine।" },
          praise: PRAISE.great,
        },
        {
          id: "q-bn-2",
          prompt: { en: "Pick the English for: ওই রিকশাটি লাল।", bn: "ইংরেজি বেছে নিন: ওই রিকশাটি লাল।" },
          options: options(["That rickshaw is red."], ["This rickshaw is red."], ["Those rickshaw is red."]),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "ওই means far. And রিকশাটি is one rickshaw.", bn: "ওই মানে দূরে। আর রিকশাটি একটি রিকশা।" },
          explanation: { en: "ওই + one = that: That rickshaw is red.", bn: "ওই + একটি = that: That rickshaw is red।" },
          praise: PRAISE.exactly,
        },
        {
          id: "q-bn-3",
          prompt: { en: "Abdullah says: ওই ছেলেরা ক্রিকেট খেলে। Pick the English.", bn: "Abdullah বলে: ওই ছেলেরা ক্রিকেট খেলে। ইংরেজি বেছে নিন।" },
          options: options(["That boys play cricket."], ["Those boys play cricket."], ["These boys play cricket."]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "ওই is far, ছেলেরা is many.", bn: "ওই দূরে, ছেলেরা অনেক।" },
          explanation: { en: "ওই + many = those: Those boys play cricket.", bn: "ওই + অনেক = those: Those boys play cricket।" },
          praise: PRAISE.excellent,
        },
        {
          id: "q-bn-4",
          prompt: { en: "Which map is correct?", bn: "কোন মিলটি সঠিক?" },
          options: options(
            ["এই → this / these, ওই → that / those", "এই → this / these, ওই → that / those"],
            ["এই → that / those, ওই → this / these", "এই → that / those, ওই → this / these"],
            ["এই and ওই → the", "এই আর ওই → the"],
          ),
          correctOptionId: "a",
          hint: { en: "এই is near and ওই is far. Which English pair is near?", bn: "এই কাছে আর ওই দূরে। কোন ইংরেজি জোড়া কাছের?" },
          explanation: { en: "এই is near: this / these. ওই is far: that / those.", bn: "এই কাছে: this / these। ওই দূরে: that / those।" },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "demo-review",
      title: { en: "Review", bn: "রিভিউ" },
      messages: [
        {
          en: "Last mix, {name}. Near or far? One or many? Then say it.",
          bn: "শেষ মিশ্রণ, {name}। কাছে না দূরে? একটি না অনেক? তারপর বলুন।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-demo-rev-1",
          prompt: { en: "Aisha holds two pens. “___ pens are new.”", bn: "আয়শা দুটি কলম ধরে আছে। “___ pens are new।”" },
          options: options(["This"], ["These"], ["Those"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "In her hand, and two of them.", bn: "তার হাতে, আর দুটি।" },
          explanation: { en: "Near and many: These pens.", bn: "কাছে আর অনেক: These pens।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-demo-rev-2",
          prompt: { en: "Fix: “This books are heavy.”", bn: "ঠিক করুন: “This books are heavy।”" },
          options: options(["These books are heavy."], ["This book are heavy."], ["That books are heavy."]),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "The Noun is Plural. The first word must match it.", bn: "Noun Plural। প্রথম শব্দটিকে তার সঙ্গে মিলতে হবে।" },
          explanation: { en: "Plural Noun, so these: These books are heavy.", bn: "Plural Noun, তাই these: These books are heavy।" },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
