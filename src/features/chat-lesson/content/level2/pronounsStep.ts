import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table, COLUMNS } from "../helpers.ts";

/**
 * Level 2 · Pronouns
 * Teach first, then quiz/game the same idea only.
 * Scope: subject pronouns for real talk (replace Noun, chart, he/she for সে).
 * No object pronouns here (him/her) · that stays for later / Level 1 review.
 */
export const PRONOUNS_STEP: ChatLessonStep = {
  id: "level-2-step-pronouns",
  missionLabel: "Level 2",
  stepLabel: "Lesson 3",
  title: { en: "Pronouns", bn: "সর্বনাম" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why pronouns now?", bn: "এখন Pronouns কেন?" },
    text: {
      en: "{name}, you will learn what a Pronoun is, the seven Subject Pronouns, and how Bangla সে becomes he or she. Short notes, then a matching quiz or game. Nothing extra.",
      bn: "{name}, আপনি শিখবেন Pronoun কী, সাতটি Subject Pronoun, আর বাংলার সে কীভাবে he বা she হয়। ছোট নোট, তারপর মিল রেখে কুইজ বা গেইম। বাড়তি কিছু নয়।",
    },
  },
  chunks: [
    {
      id: "what-is-pronoun",
      title: { en: "What is a Pronoun?", bn: "Pronoun কী?" },
      messages: [
        {
          en: "{name}, a **Pronoun** is a small word that takes the place of a **Noun**. We use it so we do not repeat the same name again and again.",
          bn: "{name}, **Pronoun** হলো ছোট শব্দ যা একটি **Noun**-এর জায়গা নেয়। একই নাম বারবার না বলতে এটি ব্যবহার করি।",
        },
        {
          variant: "example",
          en: "Abdullah is kind. He helps his mother.",
          bn: "আবদুল্লাহ দয়ালু। সে তার মাকে সাহায্য করে।",
          glosses: [
            { text: "Abdullah", bn: "আবদুল্লাহ" },
            { text: "He", bn: "সে (ছেলে)", focus: true },
          ],
        },
        {
          en: "**Abdullah** is a Noun (a name). **He** is a Pronoun. He stands in for Abdullah.",
          bn: "**Abdullah** একটি Noun (নাম)। **He** একটি Pronoun। He আবদুল্লাহর জায়গায় বসেছে।",
        },
        {
          variant: "example",
          en: "Aisha is tired. She sleeps early.",
          bn: "আয়শা ক্লান্ত। সে তাড়াতাড়ি ঘুমায়।",
          glosses: [
            { text: "Aisha", bn: "আয়শা" },
            { text: "She", bn: "সে (মেয়ে)", focus: true },
          ],
        },
        {
          en: "**She** stands in for Aisha. Same idea: Pronoun replaces the Noun.",
          bn: "**She** আয়েশার জায়গায় বসেছে। একই নিয়ম: Pronoun Noun-এর জায়গা নেয়।",
        },
        {
          variant: "remember",
          en: "Pronoun = stands in for a Noun. Look for the small word that replaces a name.",
          bn: "Pronoun = Noun-এর বদলে বসা শব্দ। যে ছোট শব্দটি নামের জায়গা নিয়েছে, সেটি খুঁজুন।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pronoun-1",
          prompt: { en: "Which word is a Pronoun?", bn: "কোন শব্দটি Pronoun?" },
          sentence: "Aisha is tired. She sleeps early.",
          options: options(["Aisha", "Aisha"], ["She", "She"], ["early", "early"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Which word stands in for Aisha?", bn: "কোন শব্দ Aisha-এর জায়গায় বসেছে?" },
          explanation: {
            en: "She stands in for Aisha. She is a Pronoun. Aisha is the Noun.",
            bn: "She Aisha-এর জায়গায় বসেছে। এটি Pronoun। Aisha হলো Noun।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-pronoun-2",
          prompt: { en: "Which word is a Pronoun?", bn: "কোন শব্দটি Pronoun?" },
          sentence: "Abdullah plays cricket. He is happy.",
          options: options(["Abdullah", "Abdullah"], ["plays", "plays"], ["He", "He"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "Which word stands in for Abdullah?", bn: "কোন শব্দ Abdullah-এর জায়গায় বসেছে?" },
          explanation: {
            en: "He stands in for Abdullah. He is a Pronoun.",
            bn: "He Abdullah-এর জায়গায় বসেছে। এটি Pronoun।",
          },
          praise: PRAISE.great,
        },
      ],
    },
    {
      id: "subject-pronouns",
      title: { en: "Seven Subject Pronouns", bn: "সাতটি Subject Pronoun" },
      messages: [
        {
          en: "In the **Subject** seat (who or what the sentence is about), English uses these seven Pronouns.",
          bn: "**Subject** আসনে (বাক্য কার বা কী নিয়ে), ইংরেজি এই সাতটি Pronoun ব্যবহার করে।",
        },
        {
          variant: "example",
          en: "Chart",
          bn: "ছক",
          table: table(
            [COLUMNS.english, COLUMNS.bangla],
            [
              ["I", "আমি"],
              ["you", "তুমি / আপনি / তুই"],
              ["he", "সে (ছেলে / পুরুষ)"],
              ["she", "সে (মেয়ে / নারী)"],
              ["it", "সেটি (একটি জিনিস / প্রাণী)"],
              ["we", "আমরা"],
              ["they", "তারা"],
            ],
          ),
        },
        {
          en: "Easy rules. Learn these before the game:",
          bn: "সহজ নিয়ম। গেইমের আগে এগুলো শিখুন:",
          items: [
            {
              term: "he",
              termBn: "ছেলে / পুরুষ",
              en: "one boy or man → Abdullah → he",
              bn: "একজন ছেলে বা পুরুষ → Abdullah → he",
            },
            {
              term: "she",
              termBn: "মেয়ে / নারী",
              en: "one girl or woman → Aisha → she",
              bn: "একজন মেয়ে বা নারী → Aisha → she",
            },
            {
              term: "it",
              termBn: "জিনিস",
              en: "one thing or place → the bus, the tea → it",
              bn: "একটি জিনিস বা জায়গা → the bus, the tea → it",
            },
            {
              term: "they",
              termBn: "তারা",
              en: "more than one → Abdullah and Aisha, the books → they",
              bn: "একাধিক → Abdullah and Aisha, the books → they",
            },
            {
              term: "we",
              termBn: "আমরা",
              en: "I + other people → Aisha and I → we",
              bn: "আমি + অন্যরা → Aisha and I → we",
            },
          ],
        },
        {
          variant: "example",
          en: "The bus is late. → It is late.",
          bn: "বাসটি দেরি করছে। → It is late.",
          glosses: [
            { text: "The bus", bn: "বাসটি" },
            { text: "It", bn: "সেটি", focus: true },
          ],
        },
        {
          variant: "example",
          en: "Abdullah and Aisha are classmates. → They are classmates.",
          bn: "আবদুল্লাহ আর আয়শা সহপাঠী। → They are classmates.",
          glosses: [
            { text: "Abdullah and Aisha", bn: "আবদুল্লাহ আর আয়শা" },
            { text: "They", bn: "তারা", focus: true },
          ],
        },
        {
          variant: "example",
          en: "Aisha and I study together. → We study together.",
          bn: "আয়শা আর আমি একসঙ্গে পড়ি। → We study together.",
          glosses: [
            { text: "Aisha and I", bn: "আয়শা আর আমি" },
            { text: "We", bn: "আমরা", focus: true },
          ],
        },
        {
          variant: "remember",
          en: "he / she = one person. it = one thing. they = more than one. we = I + others.",
          bn: "he / she = একজন মানুষ। it = একটি জিনিস। they = একাধিক। we = আমি + অন্যরা।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-subj-pro-1",
          prompt: { en: "Pick the Subject Pronoun for “Abdullah”.", bn: "“Abdullah”-এর Subject Pronoun কোনটি?" },
          options: options(["he", "he"], ["she", "she"], ["they", "they"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "One boy.", bn: "একজন ছেলে।" },
          explanation: { en: "Abdullah is one boy → he.", bn: "Abdullah একজন ছেলে → he।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-subj-pro-2",
          prompt: { en: "Pick the Subject Pronoun for “the bus”.", bn: "“The bus”-এর Subject Pronoun কোনটি?" },
          options: options(["he", "he"], ["it", "it"], ["they", "they"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "A thing, not a person.", bn: "জিনিস, মানুষ নয়।" },
          explanation: { en: "One thing → it.", bn: "একটি জিনিস → it।" },
          praise: PRAISE.right,
        },
        {
          id: "q-subj-pro-3",
          prompt: { en: "Pick the Subject Pronoun for “Abdullah and Aisha”.", bn: "“Abdullah and Aisha”-এর Subject Pronoun কোনটি?" },
          options: options(["he", "he"], ["she", "she"], ["they", "they"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "More than one person.", bn: "একাধিক মানুষ।" },
          explanation: { en: "Abdullah and Aisha → they.", bn: "Abdullah and Aisha → they।" },
          praise: PRAISE.great,
        },
        {
          id: "q-subj-pro-4",
          prompt: { en: "Pick the Subject Pronoun for “Aisha and I”.", bn: "“Aisha and I”-এর Subject Pronoun কোনটি?" },
          options: options(["they", "they"], ["we", "we"], ["he", "he"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "I is inside the group.", bn: "দলে I আছে।" },
          explanation: { en: "Aisha and I → we (I is inside).", bn: "Aisha and I → we (দলে I আছে)।" },
          praise: PRAISE.exactly,
        },
      ],
    },
    {
      id: "he-she-trap",
      title: { en: "He or She? (Bangla সে)", bn: "He নাকি She? (বাংলা সে)" },
      messages: [
        {
          en: "In Bangla, **সে** can mean a boy or a girl. English must choose: **he** or **she**.",
          bn: "বাংলায় **সে** ছেলে বা মেয়ে দুজনকেই বোঝাতে পারে। ইংরেজিতে বেছে নিতে হয়: **he** নাকি **she**।",
        },
        {
          en: "Look at the person, then pick:",
          bn: "মানুষটি দেখে বেছে নিন:",
          items: [
            {
              term: "he",
              termBn: "ছেলে",
              en: "Abdullah, father, Mr. Yusuf, uncle → he",
              bn: "Abdullah, বাবা, ইউসুফ স্যার, চাচা → he",
            },
            {
              term: "she",
              termBn: "মেয়ে",
              en: "Aisha, mother, aunt, sister → she",
              bn: "Aisha, মা, খালা, বোন → she",
            },
          ],
        },
        {
          variant: "example",
          en: "সে (Abdullah) is tired. → He is tired.",
          bn: "সে (আবদুল্লাহ) ক্লান্ত। → He is tired.",
        },
        {
          variant: "example",
          en: "সে (Aisha) loves English. → She loves English.",
          bn: "সে (আয়শা) ইংরেজি ভালোবাসে। → She loves English.",
        },
        {
          en: "Still remember from the chart: one thing → **it**. More than one person → **they**.",
          bn: "ছক থেকে মনে রাখুন: একটি জিনিস → **it**। একাধিক মানুষ → **they**।",
        },
        {
          variant: "example",
          en: "The phone is on my desk. → It is on my desk.",
          bn: "ফোনটি আমার ডেস্কে। → It is on my desk.",
        },
        {
          variant: "remember",
          en: "Bangla সে → he or she from the person. Thing → it. Many people → they.",
          bn: "বাংলা সে → মানুষ দেখে he বা she। জিনিস → it। অনেক মানুষ → they।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-he-she-1",
          prompt: { en: "Aisha is a student. ___ loves English.", bn: "Aisha is a student. ___ loves English." },
          options: options(["He", "He"], ["She", "She"], ["It", "It"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Aisha is a girl’s name here.", bn: "এখানে Aisha মেয়ের নাম।" },
          explanation: { en: "Aisha → she.", bn: "Aisha → she।" },
          praise: PRAISE.exactly,
        },
        {
          id: "q-he-she-2",
          prompt: { en: "সে (Abdullah) is tired. Choose English.", bn: "সে (Abdullah) ক্লান্ত। ইংরেজি বেছে নিন।" },
          options: options(
            ["She is tired.", "She is tired."],
            ["He is tired.", "He is tired."],
            ["It is tired.", "It is tired."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Abdullah is male in our stories.", bn: "আমাদের গল্পে Abdullah ছেলে।" },
          explanation: { en: "Abdullah → he → He is tired.", bn: "Abdullah → he → He is tired।" },
          praise: PRAISE.wellDone,
        },
        {
          id: "q-he-she-3",
          prompt: { en: "Aunt Maryam cooks rice. ___ is careful.", bn: "Aunt Maryam ভাত রান্না করে। ___ সাবধান।" },
          options: options(["He", "He"], ["She", "She"], ["It", "It"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Aunt = female.", bn: "Aunt = নারী।" },
          explanation: { en: "Aunt Maryam → she.", bn: "Aunt Maryam → she।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-he-she-4",
          prompt: { en: "My brothers play cricket. ___ play every evening.", bn: "My brothers ক্রিকেট খেলে। ___ প্রতি সন্ধ্যায় খেলে।" },
          options: options(["He", "He"], ["She", "She"], ["They", "They"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "More than one brother.", bn: "একাধিক ভাই।" },
          explanation: { en: "Brothers → they.", bn: "Brothers → they।" },
          praise: PRAISE.great,
        },
      ],
    },
    {
      id: "pronoun-review",
      title: { en: "Quick review", bn: "দ্রুত রিভিউ" },
      messages: [
        {
          en: "Before the last game, check the same rules once:",
          bn: "শেষ গেইমের আগে একবার একই নিয়ম চেক করুন:",
          items: [
            {
              term: "Pronoun",
              termBn: "সর্বনাম",
              en: "stands in for a Noun",
              bn: "Noun-এর জায়গায় বসে",
            },
            {
              term: "he / she",
              termBn: "সে",
              en: "one person (boy / girl)",
              bn: "একজন মানুষ (ছেলে / মেয়ে)",
            },
            {
              term: "it",
              termBn: "সেটি",
              en: "one thing or place",
              bn: "একটি জিনিস বা জায়গা",
            },
            {
              term: "they",
              termBn: "তারা",
              en: "more than one",
              bn: "একাধিক",
            },
            {
              term: "we",
              termBn: "আমরা",
              en: "I + other people",
              bn: "আমি + অন্যরা",
            },
          ],
        },
        {
          variant: "remember",
          en: "Same rules as the notes. No new ideas in this quiz or game.",
          bn: "নোটের একই নিয়ম। এই কুইজ বা গেইমে নতুন কিছু নেই।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pro-rev-1",
          prompt: { en: "The children are loud. ___ are excited.", bn: "The children are loud. ___ are excited." },
          options: options(["It", "It"], ["They", "They"], ["He", "He"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "More than one person.", bn: "একাধিক মানুষ।" },
          explanation: { en: "Children → they.", bn: "Children → they।" },
          praise: PRAISE.great,
        },
        {
          id: "q-pro-rev-2",
          prompt: { en: "My phone is new. ___ is on my desk.", bn: "My phone is new. ___ is on my desk." },
          options: options(["He", "He"], ["She", "She"], ["It", "It"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "A thing, not a person.", bn: "জিনিস, মানুষ নয়।" },
          explanation: { en: "Phone → it.", bn: "Phone → it।" },
          praise: PRAISE.amazing,
        },
        {
          id: "q-pro-rev-3",
          prompt: { en: "My mother cooks rice. ___ is kind.", bn: "My mother ভাত রান্না করেন। ___ দয়ালু।" },
          options: options(["He", "He"], ["She", "She"], ["It", "It"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Mother = female.", bn: "মা = নারী।" },
          explanation: { en: "Mother → she.", bn: "Mother → she।" },
          praise: PRAISE.exactly,
        },
      ],
    },
  ],
};
