import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const PAST_STEP: ChatLessonStep = {
  id: "level-5-step-past",
  missionLabel: "Level 5",
  stepLabel: "Lesson 5",
  title: { en: "Past Simple", bn: "Past Simple" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why Past Simple?", bn: "Past Simple কেন?" },
    text: {
      en: "To tell a story you need the Past: I went to the bazar, Abdullah played cricket. Good news: the Past form is the same for every Subject. No -s here. Learn the -ed pattern, then taste six common irregular Verbs.",
      bn: "গল্প বলতে Past লাগে: I went to the bazar, Abdullah played cricket। সুখবর: Past রূপ সব Subject-এর জন্য একই। এখানে -s নেই। -ed প্যাটার্ন শিখুন, তারপর ছয়টি সাধারণ অনিয়মিত Verb চেখে দেখুন।",
    },
  },
  chunks: [
    {
      id: "what-is-past",
      title: { en: "What is Past Simple?", bn: "Past Simple কী?" },
      messages: [
        {
          en: "Yusuf asks Abdullah: “What did you do on Friday?” Abdullah: “I played cricket.” The action is **finished**.",
          bn: "আয়শা আবদুল্লাহকে জিজ্ঞেস করল: “শুক্রবার কী করলে?” Abdullah: “I played cricket।” কাজটি **শেষ হয়ে গেছে**।",
        },
        {
          en: "**Past Simple** talks about a **finished** action at a **finished time**: yesterday, last week, two days ago.",
          bn: "**Past Simple** বলে **শেষ হওয়া সময়ে** ঘটে যাওয়া **শেষ কাজ** নিয়ে: yesterday, last week, two days ago।",
        },
        {
          variant: "example",
          en: "Abdullah played cricket yesterday.\nWe went to the bazar last night.\nMina read the newspaper two hours ago.",
          bn: "আবদুল্লাহ গতকাল ক্রিকেট খেলেছিল।\nআমরা গত রাতে বাজারে গিয়েছিলাম।\nআয়শা দুই ঘণ্টা আগে খবরের কাগজ পড়েছিল।",
          glosses: [
            { text: "played", bn: "খেলেছিল", focus: true },
            { text: "went", bn: "গিয়েছিলাম", focus: true },
            { text: "watched", bn: "দেখেছিল", focus: true },
            { text: "yesterday", bn: "গতকাল" },
            { text: "ago", bn: "আগে" },
          ],
        },
        {
          en: "One easy fact: the Past Verb does **not** change for he, she, I, or they. **I played. He played. They played.**",
          bn: "একটি সহজ সত্য: he, she, I বা they-এর জন্য Past Verb **বদলায় না**। **I played. He played. They played.**",
        },
        {
          variant: "remember",
          en: "Past Simple = finished action + finished time. Same Verb for every Subject.",
          bn: "Past Simple = শেষ হওয়া কাজ + শেষ হওয়া সময়। সব Subject-এ একই Verb।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-pa-1",
          prompt: { en: "Which word shows the Past?", bn: "কোন শব্দ Past বোঝায়?" },
          options: options(["yesterday"], ["every day"], ["usually"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Which time is already finished?",
            bn: "কোন সময়টি শেষ হয়ে গেছে?",
          },
          explanation: {
            en: "Yesterday is a finished time. It points to the Past Simple.",
            bn: "Yesterday শেষ হওয়া সময়। এটি Past Simple দেখায়।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-pa-2",
          prompt: { en: "Abdullah ___ cricket yesterday.", bn: "আবদুল্লাহ গতকাল ক্রিকেট খেলেছিল: Abdullah ___ cricket yesterday." },
          options: options(["play"], ["plays"], ["played"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: {
            en: "Yesterday is finished. Which Verb ends in -ed?",
            bn: "Yesterday শেষ হয়ে গেছে। কোন Verb -ed দিয়ে শেষ?",
          },
          explanation: {
            en: "A finished time takes the Past: Abdullah played.",
            bn: "শেষ হওয়া সময়ে Past: Abdullah played।",
          },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "regular-ed",
      title: { en: "Regular Verbs: -ed", bn: "নিয়মিত Verb: -ed" },
      messages: [
        {
          en: "Regular Verbs make the Past with **-ed**. A few need a tiny spelling change.",
          bn: "নিয়মিত Verb **-ed** দিয়ে Past বানায়। কয়েকটিতে ছোট বানান বদল লাগে।",
        },
        {
          variant: "example",
          en: "How to add -ed",
          bn: "-ed যোগ করার নিয়ম",
          table: table(
            [
              { en: "Verb ends with", bn: "Verb-এর শেষে" },
              { en: "Past", bn: "Past" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              [{ en: "most letters", bn: "বেশিরভাগ অক্ষর" }, "-ed", "play → played, watch → watched"],
              ["e", "-d", "like → liked, live → lived"],
              [{ en: "consonant + y", bn: "ব্যঞ্জন + y" }, "y → ied", "study → studied"],
              [{ en: "short sound, one vowel", bn: "ছোট শব্দ, একটি স্বর" }, { en: "double the last letter", bn: "শেষ অক্ষর দ্বিগুণ" }, "stop → stopped"],
            ],
          ),
        },
        {
          variant: "remember",
          en: "played · liked · studied · stopped. Not playd, studyed.",
          bn: "played · liked · studied · stopped। playd, studyed নয়।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-ed-1",
          prompt: { en: "Aisha ___ the newspaper last night.", bn: "আয়শা গত রাতে খবরের কাগজ পড়েছিল: Aisha ___ the newspaper last night." },
          options: options(["watched"], ["watch"], ["watching"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Last night is finished. Pick the Verb with -ed.",
            bn: "Last night শেষ হয়ে গেছে। -ed যুক্ত Verb বেছে নিন।",
          },
          explanation: {
            en: "Regular Verbs add -ed for the Past: watch → watched.",
            bn: "নিয়মিত Verb Past-এ -ed নেয়: watch → watched।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-ed-2",
          prompt: { en: "Abdullah ___ English last night.", bn: "আবদুল্লাহ গত রাতে ইংরেজি পড়েছিল: Abdullah ___ English last night." },
          options: options(["studyed"], ["studied"], ["studies"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Study ends with a consonant plus y. The y changes.",
            bn: "Study-র শেষে ব্যঞ্জন আর y। y বদলায়।",
          },
          explanation: {
            en: "Consonant + y becomes ied: study → studied.",
            bn: "ব্যঞ্জন + y হয় ied: study → studied।",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "irregular-taste",
      title: { en: "A taste of irregular Verbs", bn: "অনিয়মিত Verb-এর স্বাদ" },
      messages: [
        {
          en: "Some very common Verbs do **not** use -ed. They change shape. Taste these six first.",
          bn: "কিছু খুব সাধারণ Verb **-ed** নেয় না। তাদের আকার বদলায়। প্রথমে এই ছয়টি চেখে দেখুন।",
        },
        {
          variant: "example",
          en: "Six irregular Verbs",
          bn: "ছয়টি অনিয়মিত Verb",
          table: table(
            [
              { en: "Now", bn: "এখন" },
              { en: "Past", bn: "Past" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              ["go", "went", "We went to the bazar."],
              ["eat", "ate", "Abdullah ate rice."],
              ["see", "saw", "I saw Aisha."],
              ["have", "had", "They had tea."],
              ["is / am", "was", "Aisha was at home."],
              ["are", "were", "We were at school."],
            ],
          ),
        },
        {
          en: "**Was** goes with I, he, she, it. **Were** goes with you, we, they. Never say **goed** or **eated**.",
          bn: "**Was** যায় I, he, she, it-এর সঙ্গে। **Were** যায় you, we, they-এর সঙ্গে। কখনো **goed** বা **eated** বলবেন না।",
        },
        {
          variant: "remember",
          en: "went · ate · saw · had · was · were.",
          bn: "went · ate · saw · had · was · were।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-irr-1",
          prompt: { en: "We ___ to the bazar yesterday.", bn: "আমরা গতকাল বাজারে গিয়েছিলাম: We ___ to the bazar yesterday." },
          options: options(["goed"], ["went"], ["go"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Go is irregular. It does not use -ed.",
            bn: "Go অনিয়মিত। এটি -ed নেয় না।",
          },
          explanation: {
            en: "The Past of go is went: we went.",
            bn: "go-এর Past হলো went: we went।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-irr-2",
          prompt: { en: "Aisha ___ at home yesterday.", bn: "আয়শা গতকাল বাসায় ছিল: Aisha ___ at home yesterday." },
          options: options(["was"], ["were"], ["is"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Aisha is one person. Yesterday is finished.",
            bn: "আয়শা একজন। Yesterday শেষ হয়ে গেছে।",
          },
          explanation: {
            en: "One person in the Past takes was: Aisha was.",
            bn: "একজনের Past-এ was: Aisha was।",
          },
          praise: PRAISE.great,
        },
      ],
    },
    {
      id: "past-review",
      title: { en: "Past review", bn: "Past রিভিউ" },
      messages: [
        {
          en: "One Bangla trap: Bangla shows the Past with an ending (খেলল, খেয়েছিল). English changes the Verb: **played, ate**. And no **-s** in the Past.",
          bn: "একটি বাংলা ফাঁদ: বাংলায় Past শেষ বদলে বোঝায় (খেলল, খেয়েছিল)। ইংরেজিতে Verb বদলায়: **played, ate**। আর Past-এ **-s** নেই।",
        },
        {
          variant: "example",
          en: "Abdullah plays cricket every Friday.\nRafi played cricket yesterday.\nRafi ate rice at noon.",
          bn: "আবদুল্লাহ প্রতি শুক্রবার ক্রিকেট খেলে।\nআবদুল্লাহ গতকাল ক্রিকেট খেলেছিল।\nআবদুল্লাহ দুপুরে ভাত খেয়েছিল।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-par-1",
          prompt: { en: "Pick the English for: আবদুল্লাহ গতকাল ভাত খেয়েছিল।", bn: "ইংরেজি বেছে নিন: আবদুল্লাহ গতকাল ভাত খেয়েছিল।" },
          options: options(["Abdullah eats rice yesterday."], ["Abdullah ate rice yesterday."], ["Abdullah eated rice yesterday."]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Yesterday is finished. Eat is irregular.",
            bn: "Yesterday শেষ হয়ে গেছে। Eat অনিয়মিত।",
          },
          explanation: {
            en: "The Past of eat is ate: Abdullah ate.",
            bn: "eat-এর Past হলো ate: Abdullah ate।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-par-2",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(
            ["Abdullah played cricket yesterday."],
            ["Aisha goed to school yesterday."],
            ["We were at the bazar."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "One Verb is irregular but got -ed.",
            bn: "একটি Verb অনিয়মিত কিন্তু -ed পেয়েছে।",
          },
          explanation: {
            en: "Go is irregular. Its Past is went, not goed.",
            bn: "Go অনিয়মিত। এর Past went, goed নয়।",
          },
          praise: PRAISE.exactly,
        },
        {
          id: "q-par-3",
          prompt: { en: "I ___ a big rickshaw jam yesterday.", bn: "আমি গতকাল একটি বড় রিকশা জ্যাম দেখেছিলাম: I ___ a big rickshaw jam." },
          options: options(["see"], ["saw"], ["seen"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Yesterday is finished. See is irregular.",
            bn: "Yesterday শেষ হয়ে গেছে। See অনিয়মিত।",
          },
          explanation: {
            en: "The Past of see is saw: I saw.",
            bn: "see-এর Past হলো saw: I saw।",
          },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
