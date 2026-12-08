import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const HE_SHE_S_STEP: ChatLessonStep = {
  id: "level-5-step-he-she-s",
  missionLabel: "Level 5",
  stepLabel: "Lesson 3",
  title: { en: "He · She + s", bn: "He · She + s" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why the little -s?", bn: "ছোট -s কেন?" },
    text: {
      en: "I, you, we, they keep the plain Verb. But for one person or one thing (he, she, it, Abdullah, the bus) the Verb adds -s or -es. It is the most common small mistake in English. Fix it here, then play.",
      bn: "I, you, we, they-এর Verb সাধারণ থাকে। কিন্তু একজন বা একটি জিনিসের (he, she, it, Abdullah, the bus) Verb-এ -s বা -es যোগ হয়। এটি ইংরেজির সবচেয়ে সাধারণ ছোট ভুল। এখানে ঠিক করুন, তারপর খেলুন।",
    },
  },
  chunks: [
    {
      id: "why-s",
      title: { en: "Why does the Verb get -s?", bn: "Verb-এ -s কেন যোগ হয়?" },
      messages: [
        {
          en: "Aisha reads Abdullah's message: “My brother play cricket.” Aisha: “Play or plays? 🤔”",
          bn: "আয়শা আবদুল্লাহর মেসেজ পড়ল: “My brother play cricket।” আয়শা: “Play নাকি plays? 🤔”",
        },
        {
          en: "In Present Simple, **one** person or thing (he, she, it, a single name) makes the Verb take **-s**.",
          bn: "Present Simple-এ **একজন** বা **একটি** জিনিস (he, she, it, একটি নাম) Verb-এ **-s** আনে।",
        },
        {
          variant: "example",
          en: "I play cricket.\nRafi plays cricket.\nThey play cricket.\nMina plays cricket.",
          bn: "আমি ক্রিকেট খেলি।\nআবদুল্লাহ ক্রিকেট খেলে।\nতারা ক্রিকেট খেলে।\nআয়শা ক্রিকেট খেলে।",
          glosses: [
            { text: "play", bn: "খেলি / খেলে", focus: true },
            { text: "plays", bn: "খেলে (একজন)", focus: true },
            { text: "Abdullah", bn: "আবদুল্লাহ" },
            { text: "Aisha", bn: "আয়শা" },
          ],
        },
        {
          en: "Abdullah and Aisha are **one** person each, so **plays**. They is **many**, so **play**.",
          bn: "আবদুল্লাহ আর আয়শা প্রত্যেকে **একজন**, তাই **plays**। They **অনেকজন**, তাই **play**।",
        },
        {
          variant: "remember",
          en: "he · she · it · one name + Verb with -s: plays.",
          bn: "he · she · it · একটি নাম + -s যুক্ত Verb: plays।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-ws-1",
          prompt: { en: "Abdullah ___ cricket every Friday.", bn: "আবদুল্লাহ প্রতি শুক্রবার ক্রিকেট খেলে: Abdullah ___ cricket." },
          options: options(["play"], ["plays"], ["played"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Abdullah is one person. It is a habit.",
            bn: "আবদুল্লাহ একজন। এটি অভ্যাস।",
          },
          explanation: {
            en: "One person in Present Simple takes -s: Abdullah plays.",
            bn: "Present Simple-এ একজনের সঙ্গে -s: Abdullah plays।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-ws-2",
          prompt: { en: "Which Subject needs a Verb with -s?", bn: "কোন Subject-এর Verb-এ -s লাগে?" },
          options: options(["They"], ["Aisha"], ["We"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Look for the Subject that means exactly one person.",
            bn: "ঠিক একজন বোঝায় এমন Subject খুঁজুন।",
          },
          explanation: {
            en: "Aisha is one person: Aisha plays. They and we are many: they play, we play.",
            bn: "Aisha একজন: Aisha plays। They আর we অনেকজন: they play, we play।",
          },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "spelling-s-es",
      title: { en: "Spelling: -s or -es", bn: "বানান: -s নাকি -es" },
      messages: [
        {
          en: "Most Verbs just add **-s**. A few change a little. Learn these patterns once.",
          bn: "বেশিরভাগ Verb-এ শুধু **-s** যোগ হয়। কয়েকটি একটু বদলায়। প্যাটার্নগুলো একবার শিখে নিন।",
        },
        {
          variant: "example",
          en: "How to add -s",
          bn: "-s যোগ করার নিয়ম",
          table: table(
            [
              { en: "Verb ends with", bn: "Verb-এর শেষে" },
              { en: "Add", bn: "যোগ করুন" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              [{ en: "most letters", bn: "বেশিরভাগ অক্ষর" }, "-s", "play → plays, eat → eats"],
              ["s, sh, ch, x, o", "-es", "watch → watches, go → goes"],
              [{ en: "consonant + y", bn: "ব্যঞ্জন + y" }, "y → ies", "study → studies"],
              ["have", "has", "have → has"],
            ],
          ),
        },
        {
          en: "Careful with **y**: a vowel before y keeps it (play → plays). A consonant before y changes it (study → studies).",
          bn: "**y**-এর বেলায় সাবধান: y-এর আগে স্বরবর্ণ থাকলে থাকে (play → plays)। ব্যঞ্জন থাকলে বদলায় (study → studies)।",
        },
        {
          variant: "remember",
          en: "watches · goes · studies · has. Not watchs, gos, studys, haves.",
          bn: "watches · goes · studies · has। watchs, gos, studys, haves নয়।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-sp-1",
          prompt: { en: "Aisha ___ the newspaper in the evening.", bn: "আয়শা সন্ধ্যায় খবরের কাগজ পড়ে: Aisha ___ the newspaper." },
          options: options(["watchs"], ["watches"], ["watchies"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Watch ends with ch. Which ending fits ch?",
            bn: "Watch-এর শেষে ch। ch-এর সঙ্গে কোন শেষ মানায়?",
          },
          explanation: {
            en: "Verbs ending in ch take -es: watches.",
            bn: "ch দিয়ে শেষ হওয়া Verb-এ -es: watches।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-sp-2",
          prompt: { en: "Abdullah ___ English every night.", bn: "আবদুল্লাহ প্রতি রাতে ইংরেজি পড়ে: Abdullah ___ English." },
          options: options(["studys"], ["studyes"], ["studies"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: {
            en: "Study ends with a consonant plus y. What happens to the y?",
            bn: "Study-র শেষে ব্যঞ্জন আর y। y-এর কী হয়?",
          },
          explanation: {
            en: "Consonant + y becomes ies: study → studies.",
            bn: "ব্যঞ্জন + y হয় ies: study → studies।",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "bangla-no-s",
      title: { en: "The Bangla no-s trap", bn: "বাংলার no-s ফাঁদ" },
      messages: [
        {
          en: "Bangla has **no -s**. We say সে খেলে and তারা খেলে. The Verb does not point to \"one\" the English way.",
          bn: "বাংলায় **-s নেই**। আমরা বলি সে খেলে আর তারা খেলে। ইংরেজির মতো Verb \"একজন\" বোঝায় না।",
        },
        {
          variant: "example",
          en: "He plays cricket.\nShe goes to school.\nMina reads the newspaper.\nMy father has a rickshaw.",
          bn: "সে ক্রিকেট খেলে।\nসে স্কুলে যায়।\nআয়শা খবরের কাগজ পড়ে।\nআমার বাবার একটি রিকশা আছে।",
          glosses: [
            { text: "plays", bn: "খেলে", focus: true },
            { text: "goes", bn: "যায়", focus: true },
            { text: "watches", bn: "দেখে", focus: true },
            { text: "has", bn: "আছে", focus: true },
          ],
        },
        {
          en: "The trap goes both ways. Do not forget it: **He play** is wrong. Do not add it everywhere: **I plays** is wrong too.",
          bn: "ফাঁদ দুই দিকেই। ভুলে যাবেন না: **He play** ভুল। সব জায়গায় বসাবেন না: **I plays**-ও ভুল।",
        },
        {
          variant: "remember",
          en: "He plays · She goes · It rains. I play · you play · we play · they play.",
          bn: "He plays · She goes · It rains। I play · you play · we play · they play।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-bn-1",
          prompt: { en: "Pick the correct sentence.", bn: "সঠিক বাক্যটি বেছে নিন।" },
          options: options(["She go to school by rickshaw."], ["She goes to school by rickshaw."], ["She gos to school by rickshaw."]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "She is one person. Go ends with o.",
            bn: "She একজন। Go-এর শেষে o।",
          },
          explanation: {
            en: "She + go becomes goes. A Verb ending in o takes -es.",
            bn: "She + go হয় goes। o দিয়ে শেষ Verb-এ -es।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-bn-2",
          prompt: { en: "Pick the English for: আয়শা প্রতিদিন স্কুলে যায়।", bn: "ইংরেজি বেছে নিন: আয়শা প্রতিদিন স্কুলে যায়।" },
          options: options(["Aisha go to school every day."], ["Aisha goes to school every day."], ["Aisha went to school every day."]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Bangla যায় hides the -es. Aisha is one person.",
            bn: "বাংলা যায়-এ -es লুকিয়ে আছে। আয়শা একজন।",
          },
          explanation: {
            en: "A habit with one person takes -es here: Aisha goes.",
            bn: "একজনের অভ্যাসে এখানে -es: Aisha goes।",
          },
          praise: PRAISE.great,
        },
      ],
    },
    {
      id: "he-she-review",
      title: { en: "He · She review", bn: "He · She রিভিউ" },
      messages: [
        {
          en: "Quick check before the game: **one** person gets **-s / -es**. Many get the plain Verb.",
          bn: "গেইমের আগে ছোট পরীক্ষা: **একজনের** Verb-এ **-s / -es**। অনেকের জন্য সাধারণ Verb।",
        },
        {
          variant: "example",
          en: "My mother makes tea.\nMy parents make tea.\nIt rains in July.",
          bn: "আমার মা চা বানান।\nআমার বাবা-মা চা বানান।\nজুলাইয়ে বৃষ্টি হয়।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-hsr-1",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(["He read the newspaper at night."], ["He watchs the newspaper at night."], ["He reads the newspaper at night."]),
          englishOptions: true,
          correctOptionId: "c",
          hint: {
            en: "He is one person. Watch ends with ch.",
            bn: "He একজন। Watch-এর শেষে ch।",
          },
          explanation: {
            en: "He + watch becomes watches.",
            bn: "He + watch হয় watches।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-hsr-2",
          prompt: { en: "My mother ___ tea every morning.", bn: "আমার মা প্রতি সকালে চা বানান: My mother ___ tea." },
          options: options(["make"], ["makes"], ["made"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "My mother is one person. It is a habit.",
            bn: "My mother একজন। এটি অভ্যাস।",
          },
          explanation: {
            en: "One person takes -s: my mother makes.",
            bn: "একজনের সঙ্গে -s: my mother makes।",
          },
          praise: PRAISE.right,
        },
        {
          id: "q-hsr-3",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(["Abdullah plays cricket."], ["We play cricket."], ["They plays cricket."]),
          englishOptions: true,
          correctOptionId: "c",
          hint: {
            en: "Which Subject means many people?",
            bn: "কোন Subject অনেকজন বোঝায়?",
          },
          explanation: {
            en: "They is many. It takes the plain Verb: they play.",
            bn: "They অনেকজন। এটি সাধারণ Verb নেয়: they play।",
          },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
