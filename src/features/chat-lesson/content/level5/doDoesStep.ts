import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const DO_DOES_STEP: ChatLessonStep = {
  id: "level-5-step-do-does",
  missionLabel: "Level 5",
  stepLabel: "Lesson 4",
  title: { en: "Do · Does", bn: "Do · Does" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why do and does?", bn: "do আর does কেন?" },
    text: {
      en: "Bangla asks a question by adding কি: তুমি কি খেলো? English puts a helper first: Do you play? And to say no, it adds don't or doesn't. The helper carries the -s, so the main Verb stays plain.",
      bn: "বাংলায় প্রশ্ন করতে কি যোগ হয়: তুমি কি খেলো? ইংরেজিতে আগে একটি সাহায্যকারী শব্দ বসে: Do you play? আর না বলতে don't বা doesn't যোগ হয়। সাহায্যকারী শব্দ -s বহন করে, তাই মূল Verb সাধারণ থাকে।",
    },
  },
  chunks: [
    {
      id: "ask-with-do",
      title: { en: "Ask with Do", bn: "Do দিয়ে প্রশ্ন" },
      messages: [
        {
          en: "Abdullah asks Yusuf: “You play cricket?” Aisha: “In English, start with **Do**: Do you play cricket?”",
          bn: "আবদুল্লাহ আয়েশাকে জিজ্ঞেস করল: “You play cricket?” আয়শা: “ইংরেজিতে **Do** দিয়ে শুরু করো: Do you play cricket?”",
        },
        {
          en: "For **I, you, we, they**, make a Present Simple question with **Do** at the start.",
          bn: "**I, you, we, they**-এর জন্য Present Simple প্রশ্নের শুরুতে **Do** বসান।",
        },
        {
          variant: "example",
          en: "Do you play cricket?\nDo they go to school by bus?\nDo we eat fish on Friday?",
          bn: "তুমি কি ক্রিকেট খেলো?\nতারা কি বাসে স্কুলে যায়?\nআমরা কি শুক্রবারে মাছ খাই?",
          glosses: [
            { text: "Do", bn: "(প্রশ্নের সাহায্যকারী)", focus: true },
            { text: "play", bn: "খেলো", focus: true },
            { text: "go", bn: "যায়", focus: true },
            { text: "eat", bn: "খাই", focus: true },
          ],
        },
        {
          variant: "example",
          en: "The pattern",
          bn: "প্যাটার্ন",
          table: table(
            [
              { en: "Do", bn: "Do" },
              { en: "Subject", bn: "Subject" },
              { en: "plain Verb", bn: "সাধারণ Verb" },
            ],
            [
              ["Do", "you", "play cricket?"],
              ["Do", "they", "live in Dhaka?"],
            ],
          ),
        },
        {
          variant: "remember",
          en: "Do + I / you / we / they + plain Verb?",
          bn: "Do + I / you / we / they + সাধারণ Verb?",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-do-1",
          prompt: { en: "___ you play cricket on Fridays?", bn: "তুমি কি শুক্রবারে ক্রিকেট খেলো: ___ you play cricket?" },
          options: options(["Do"], ["Does"], ["Is"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "You is not one person like he or she. Pick the helper for you.",
            bn: "You, he বা she-এর মতো একজন নয়। you-এর সাহায্যকারী বেছে নিন।",
          },
          explanation: {
            en: "I, you, we, they start a question with Do: Do you play?",
            bn: "I, you, we, they-এর প্রশ্ন Do দিয়ে শুরু: Do you play?",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-do-2",
          prompt: { en: "Which is a correct question?", bn: "কোনটি সঠিক প্রশ্ন?" },
          options: options(
            ["Go they to school by bus?"],
            ["Do they go to school by bus?"],
            ["Do they goes to school by bus?"],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "The helper comes first. The main Verb stays plain.",
            bn: "সাহায্যকারী শব্দ আগে বসে। মূল Verb সাধারণ থাকে।",
          },
          explanation: {
            en: "Do + they + plain Verb: Do they go to school by bus?",
            bn: "Do + they + সাধারণ Verb: Do they go to school by bus?",
          },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "does-for-he",
      title: { en: "Does for he · she · it", bn: "he · she · it-এর জন্য Does" },
      messages: [
        {
          en: "For **he, she, it, or one name**, the helper is **Does**. And the Verb goes back to plain.",
          bn: "**he, she, it বা একটি নাম**-এর জন্য সাহায্যকারী **Does**। আর Verb আবার সাধারণ রূপে ফেরে।",
        },
        {
          variant: "example",
          en: "Abdullah plays cricket.\nDoes Abdullah play cricket?\nMina goes to school.\nDoes Aisha go to school?",
          bn: "আবদুল্লাহ ক্রিকেট খেলে।\nআবদুল্লাহ কি ক্রিকেট খেলে?\nআয়শা স্কুলে যায়।\nআয়শা কি স্কুলে যায়?",
          glosses: [
            { text: "plays", bn: "খেলে", focus: true },
            { text: "Does", bn: "(প্রশ্নের সাহায্যকারী)", focus: true },
            { text: "play", bn: "খেলে", focus: true },
            { text: "goes", bn: "যায়", focus: true },
            { text: "go", bn: "যায়", focus: true },
          ],
        },
        {
          en: "The -s moves to **Does**. So it is **Does Abdullah play**, not Does Abdullah plays.",
          bn: "-s চলে যায় **Does**-এ। তাই **Does Abdullah play**, Does Abdullah plays নয়।",
        },
        {
          variant: "remember",
          en: "Does + he / she / it / one name + plain Verb? Does carries the -s.",
          bn: "Does + he / she / it / একটি নাম + সাধারণ Verb? Does -s বহন করে।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-dz-1",
          prompt: { en: "___ Aisha study English every night?", bn: "আয়শা কি প্রতি রাতে ইংরেজি পড়ে: ___ Aisha study English?" },
          options: options(["Do"], ["Does"], ["Is"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Aisha is one person.",
            bn: "আয়শা একজন।",
          },
          explanation: {
            en: "One person takes Does: Does Aisha study?",
            bn: "একজনের জন্য Does: Does Aisha study?",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-dz-2",
          prompt: { en: "Does Abdullah ___ cricket?", bn: "আবদুল্লাহ কি ক্রিকেট খেলে: Does Abdullah ___ cricket?" },
          options: options(["play"], ["plays"], ["played"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Does already carries the -s. What form is left for the Verb?",
            bn: "Does ইতিমধ্যে -s বহন করছে। Verb-এর জন্য কোন রূপ বাকি?",
          },
          explanation: {
            en: "After Does the Verb stays plain: Does Abdullah play?",
            bn: "Does-এর পরে Verb সাধারণ থাকে: Does Abdullah play?",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "dont-doesnt",
      title: { en: "Don't · Doesn't", bn: "Don't · Doesn't" },
      messages: [
        {
          en: "To say **no**, add **don't** or **doesn't** before the plain Verb. Same helper idea, same plain Verb.",
          bn: "**না** বলতে সাধারণ Verb-এর আগে **don't** বা **doesn't** বসান। একই সাহায্যকারী ধারণা, একই সাধারণ Verb।",
        },
        {
          variant: "example",
          en: "I don't eat fish.\nThey don't play cricket.\nRafi doesn't eat fish.\nMina doesn't like tea.",
          bn: "আমি মাছ খাই না।\nতারা ক্রিকেট খেলে না।\nআবদুল্লাহ মাছ খায় না।\nআয়শা চা পছন্দ করে না।",
          glosses: [
            { text: "don't", bn: "(না) I, you, we, they-এর জন্য", focus: true },
            { text: "doesn't", bn: "(না) he, she, it-এর জন্য", focus: true },
            { text: "eat", bn: "খাই / খায়" },
            { text: "like", bn: "পছন্দ করে" },
          ],
        },
        {
          en: "Bangla puts **না** at the end: খাই না. English puts **don't / doesn't** in the middle, before the Verb.",
          bn: "বাংলায় **না** শেষে বসে: খাই না। ইংরেজিতে **don't / doesn't** মাঝখানে, Verb-এর আগে বসে।",
        },
        {
          variant: "remember",
          en: "I · you · we · they don't + plain Verb. He · she · it doesn't + plain Verb.",
          bn: "I · you · we · they don't + সাধারণ Verb। He · she · it doesn't + সাধারণ Verb।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-dn-1",
          prompt: { en: "Abdullah ___ eat fish.", bn: "আবদুল্লাহ মাছ খায় না: Abdullah ___ eat fish." },
          options: options(["don't"], ["doesn't"], ["isn't"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Abdullah is one person. Pick the helper for one person.",
            bn: "আবদুল্লাহ একজন। একজনের সাহায্যকারী বেছে নিন।",
          },
          explanation: {
            en: "One person takes doesn't: Abdullah doesn't eat.",
            bn: "একজনের জন্য doesn't: Abdullah doesn't eat।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-dn-2",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["Aisha doesn't likes tea."],
            ["Aisha doesn't like tea."],
            ["Aisha don't like tea."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Two checks: the right helper, and a plain Verb after it.",
            bn: "দুটি জিনিস দেখুন: সঠিক সাহায্যকারী, আর তার পরে সাধারণ Verb।",
          },
          explanation: {
            en: "Aisha is one person, so doesn't. The Verb stays plain: like.",
            bn: "আয়শা একজন, তাই doesn't। Verb সাধারণ থাকে: like।",
          },
          praise: PRAISE.great,
        },
      ],
    },
    {
      id: "do-review",
      title: { en: "Do · Does review", bn: "Do · Does রিভিউ" },
      messages: [
        {
          en: "One rule covers it all: after **do / does / don't / doesn't**, the main Verb is **plain**.",
          bn: "একটি নিয়মই সব ঢাকে: **do / does / don't / doesn't**-এর পরে মূল Verb **সাধারণ**।",
        },
        {
          variant: "example",
          en: "Do you like cricket?\nDoes he like cricket?\nThey don't like fish.\nShe doesn't like fish.",
          bn: "তুমি কি ক্রিকেট পছন্দ করো?\nসে কি ক্রিকেট পছন্দ করে?\nতারা মাছ পছন্দ করে না।\nসে মাছ পছন্দ করে না।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-dr-1",
          prompt: { en: "Pick the English for: আবদুল্লাহ কি প্রতিদিন স্কুলে যায়?", bn: "ইংরেজি বেছে নিন: আবদুল্লাহ কি প্রতিদিন স্কুলে যায়?" },
          options: options(
            ["Do Abdullah go to school every day?"],
            ["Does Abdullah goes to school every day?"],
            ["Does Abdullah go to school every day?"],
          ),
          englishOptions: true,
          correctOptionId: "c",
          hint: {
            en: "Abdullah is one person. And the Verb after Does stays plain.",
            bn: "আবদুল্লাহ একজন। আর Does-এর পরে Verb সাধারণ থাকে।",
          },
          explanation: {
            en: "Does + Abdullah + plain Verb: Does Abdullah go?",
            bn: "Does + Abdullah + সাধারণ Verb: Does Abdullah go?",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-dr-2",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(
            ["Do you like cricket?"],
            ["Does he plays cricket?"],
            ["They don't eat fish."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Look at the Verb after Does.",
            bn: "Does-এর পরের Verb দেখুন।",
          },
          explanation: {
            en: "After Does the Verb stays plain: Does he play cricket?",
            bn: "Does-এর পরে Verb সাধারণ থাকে: Does he play cricket?",
          },
          praise: PRAISE.exactly,
        },
        {
          id: "q-dr-3",
          prompt: { en: "They ___ read the newspaper in the afternoon.", bn: "তারা বিকেলে খবরের কাগজ পড়ে না: They ___ read the newspaper." },
          options: options(["don't"], ["doesn't"], ["isn't"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "They is many people.",
            bn: "They অনেকজন।",
          },
          explanation: {
            en: "They takes don't: they don't watch.",
            bn: "They-এর সঙ্গে don't: they don't watch।",
          },
          praise: PRAISE.excellent,
        },
      ],
    },
  ],
};
