import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const FUTURE_CONT_STEP: ChatLessonStep = {
  id: "level-6-step-future-cont",
  missionLabel: "Level 6",
  stepLabel: "Lesson 4",
  title: { en: "Future Continuous", bn: "Future Continuous" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why Future Continuous?", bn: "Future Continuous কেন?" },
    text: {
      en: "In IELTS Speaking Part 3 you talk about the future: In ten years, people will be using more robots. Future Continuous paints an action in progress at a future time. One pattern for every Subject: will be + -ing.",
      bn: "IELTS Speaking Part 3-এ আপনি ভবিষ্যৎ নিয়ে কথা বলেন: In ten years, people will be using more robots। Future Continuous ভবিষ্যতের একটি সময়ে চলমান কাজের ছবি আঁকে। সব Subject-এর জন্য একই প্যাটার্ন: will be + -ing।",
    },
  },
  chunks: [
    {
      id: "what-is-fc",
      title: { en: "What is Future Continuous?", bn: "Future Continuous কী?" },
      messages: [
        {
          en: "Aisha asks Abdullah: “What will you be doing this time tomorrow?” Abdullah: “I will be sitting in the exam hall.”",
          bn: "আয়শা আবদুল্লাহকে জিজ্ঞেস করল: “আগামীকাল এই সময়ে কী করতে থাকবে?” Abdullah: “I will be sitting in the exam hall।”",
        },
        {
          en: "**Future Continuous** shows an action **in progress** at a **future time**: this time tomorrow, at nine tomorrow, this time next week.",
          bn: "**Future Continuous** ভবিষ্যতের একটি **সময়ে চলমান কাজ** দেখায়: this time tomorrow, at nine tomorrow, this time next week।",
        },
        {
          variant: "example",
          en: "This time tomorrow, I will be sitting in the exam hall.\nAt nine tomorrow, Abdullah will be studying.\nThis time next week, we will be flying to Sylhet.",
          bn: "আগামীকাল এই সময়ে আমি পরীক্ষার হলে বসে থাকব।\nআগামীকাল নয়টায় আবদুল্লাহ পড়তে থাকবে।\nআগামী সপ্তাহে এই সময়ে আমরা সিলেটের পথে উড়ে যাব।",
          glosses: [
            { text: "will be sitting", bn: "বসে থাকব", focus: true },
            { text: "will be studying", bn: "পড়তে থাকবে", focus: true },
            { text: "will be flying", bn: "উড়ে যাব", focus: true },
            { text: "this time tomorrow", bn: "আগামীকাল এই সময়ে" },
            { text: "exam hall", bn: "পরীক্ষার হল" },
          ],
        },
        {
          en: "Compare: **I will study tomorrow** is a plain plan. **I will be studying at nine tomorrow** is a picture of the action at nine.",
          bn: "তুলনা: **I will study tomorrow** একটি সাধারণ পরিকল্পনা। **I will be studying at nine tomorrow** নয়টার সময়ের কাজের ছবি।",
        },
        {
          variant: "remember",
          en: "Future Continuous = will be + -ing. An action in progress at a future time.",
          bn: "Future Continuous = will be + -ing। ভবিষ্যতের একটি সময়ে চলমান কাজ।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-fcw-1",
          prompt: { en: "Which sentence is Future Continuous?", bn: "কোন বাক্যটি Future Continuous?" },
          options: options(
            ["We will be waiting at six."],
            ["We are waiting at six."],
            ["We waited at six."],
          ),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Find will be + Verb-ing.",
            bn: "will be + Verb-ing খুঁজুন।",
          },
          explanation: {
            en: "Will be waiting is Future Continuous.",
            bn: "Will be waiting হলো Future Continuous।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-fcw-2",
          prompt: { en: "This time tomorrow, I ___ in the exam hall.", bn: "আগামীকাল এই সময়ে আমি পরীক্ষার হলে বসে থাকব: This time tomorrow, I ___ in the exam hall." },
          options: options(["will be sitting"], ["sat"], ["sit"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "A future time plus an action in progress. Pick will be + -ing.",
            bn: "ভবিষ্যতের সময় আর চলমান কাজ। will be + -ing বেছে নিন।",
          },
          explanation: {
            en: "This time tomorrow is a future moment: I will be sitting.",
            bn: "This time tomorrow ভবিষ্যতের মুহূর্ত: I will be sitting।",
          },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "will-be-ing",
      title: { en: "will + be + -ing", bn: "will + be + -ing" },
      messages: [
        {
          en: "Future Continuous has three parts: **will + be + Verb-ing**. It is the same for **every** Subject. There is no -s on will.",
          bn: "Future Continuous-এর তিনটি অংশ: **will + be + Verb-ing**। **সব** Subject-এর জন্য একই। will-এর সঙ্গে -s নেই।",
        },
        {
          variant: "example",
          en: "One pattern for every Subject",
          bn: "সব Subject-এর জন্য একটি প্যাটার্ন",
          table: table(
            [
              { en: "Subject", bn: "Subject" },
              { en: "Pattern", bn: "প্যাটার্ন" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              ["I", "will be + -ing", "I will be studying."],
              [{ en: "he, she, it, Aisha", bn: "he, she, it, Aisha" }, "will be + -ing", "She will be sleeping."],
              [{ en: "you, we, they", bn: "you, we, they" }, "will be + -ing", "They will be waiting."],
            ],
          ),
        },
        {
          en: "Bangla trap: do not skip **be**. **I will studying** is wrong. Say **I will be studying**.",
          bn: "বাংলা ফাঁদ: **be** বাদ দেবেন না। **I will studying** ভুল। বলুন **I will be studying**।",
        },
        {
          variant: "remember",
          en: "will + be + -ing. Never wills, never will studying, never will be study.",
          bn: "will + be + -ing। wills নয়, will studying নয়, will be study নয়।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-fcb-1",
          prompt: { en: "She will ___ sleeping at ten.", bn: "দশটায় সে ঘুমিয়ে থাকবে: She will ___ sleeping at ten." },
          options: options(["be"], ["is"], ["are"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "After will the helper is the same for every Subject.",
            bn: "will-এর পরে সাহায্যকারী শব্দ সব Subject-এর জন্য একই।",
          },
          explanation: {
            en: "The pattern is will + be + -ing: She will be sleeping.",
            bn: "প্যাটার্ন হলো will + be + -ing: She will be sleeping।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-fcb-2",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["He will studying at nine."],
            ["He will be studying at nine."],
            ["He wills be studying at nine."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "One sentence skips be. One adds an extra -s.",
            bn: "একটি বাক্যে be নেই। আরেকটিতে বাড়তি -s।",
          },
          explanation: {
            en: "Keep all three parts: He will be studying.",
            bn: "তিনটি অংশই রাখুন: He will be studying।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-fcb-3",
          prompt: { en: "They will be ___ for the bus.", bn: "তারা বাসের জন্য অপেক্ষা করতে থাকবে: They will be ___ for the bus." },
          options: options(["wait"], ["waiting"], ["waits"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "After will be the Verb takes -ing.",
            bn: "will be-এর পরে Verb-এ -ing।",
          },
          explanation: {
            en: "Will be + Verb-ing: They will be waiting.",
            bn: "Will be + Verb-ing: They will be waiting।",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "at-a-time",
      title: { en: "At a future time", bn: "ভবিষ্যতের একটি সময়ে" },
      messages: [
        {
          en: "Future Continuous loves a **time point**: at nine tomorrow, this time tomorrow, at noon, this time next week, in ten years.",
          bn: "Future Continuous একটি **নির্দিষ্ট সময়** পছন্দ করে: at nine tomorrow, this time tomorrow, at noon, this time next week, in ten years।",
        },
        {
          en: "In IELTS Speaking Part 3 it sounds natural for the future: **In ten years, people will be using more robots.**",
          bn: "IELTS Speaking Part 3-এ ভবিষ্যতের জন্য এটি স্বাভাবিক শোনায়: **In ten years, people will be using more robots.**",
        },
        {
          variant: "example",
          en: "At noon tomorrow, my mother will be cooking rice.\nIn ten years, people will be using more robots.",
          bn: "আগামীকাল দুপুরে আমার মা ভাত রান্না করতে থাকবেন।\nদশ বছর পর মানুষ আরও রোবট ব্যবহার করতে থাকবে।",
          glosses: [
            { text: "will be cooking", bn: "রান্না করতে থাকবেন", focus: true },
            { text: "will be using", bn: "ব্যবহার করতে থাকবে", focus: true },
            { text: "at noon", bn: "দুপুরে" },
            { text: "robots", bn: "রোবট" },
          ],
        },
        {
          variant: "remember",
          en: "Time point + will be + -ing = what will be going on at that time.",
          bn: "নির্দিষ্ট সময় + will be + -ing = সেই সময়ে কী চলতে থাকবে।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-fcat-1",
          prompt: { en: "Which clue fits Future Continuous?", bn: "কোন সংকেত Future Continuous-এর সঙ্গে মানায়?" },
          options: options(["this time tomorrow"], ["last night"], ["every day"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Which clue points to a moment in the future?",
            bn: "কোন সংকেত ভবিষ্যতের একটি মুহূর্ত দেখায়?",
          },
          explanation: {
            en: "This time tomorrow is a future moment: will be + -ing.",
            bn: "This time tomorrow ভবিষ্যতের মুহূর্ত: will be + -ing।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-fcat-2",
          prompt: { en: "At nine tomorrow, Aisha ___ English.", bn: "আগামীকাল নয়টায় আয়শা ইংরেজি পড়তে থাকবে: At nine tomorrow, Aisha ___ English." },
          options: options(["will be studying"], ["was studying"], ["studied"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Tomorrow is the future. Pick will be + -ing.",
            bn: "Tomorrow ভবিষ্যৎ। will be + -ing বেছে নিন।",
          },
          explanation: {
            en: "A future time point takes will be + -ing: Aisha will be studying.",
            bn: "ভবিষ্যতের সময়ে will be + -ing: Aisha will be studying।",
          },
          praise: PRAISE.great,
        },
      ],
    },
    {
      id: "fc-review",
      title: { en: "Future Continuous review", bn: "Future Continuous রিভিউ" },
      messages: [
        {
          en: "Bangla uses one Verb: পড়ব, পড়তে থাকব. English splits it into three parts: **will + be + -ing**. Do not skip be.",
          bn: "বাংলায় একটি Verb: পড়ব, পড়তে থাকব। ইংরেজিতে তিন অংশ: **will + be + -ing**। be বাদ দেবেন না।",
        },
        {
          en: "Three pictures of the same Subject: a habit, now, and a future moment.",
          bn: "একই Subject-এর তিনটি ছবি: অভ্যাস, এখন, আর ভবিষ্যতের মুহূর্ত।",
        },
        {
          variant: "example",
          en: "I study every night.\nI am studying now.\nI will be studying at nine tomorrow.",
          bn: "আমি প্রতি রাতে পড়ি।\nআমি এখন পড়ছি।\nআগামীকাল নয়টায় আমি পড়তে থাকব।",
          glosses: [
            { text: "study", bn: "পড়ি (অভ্যাস)", focus: true },
            { text: "am studying", bn: "পড়ছি (এখন)", focus: true },
            { text: "will be studying", bn: "পড়তে থাকব (ভবিষ্যৎ মুহূর্ত)", focus: true },
          ],
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-fcrv-1",
          prompt: { en: "Pick the English for: আগামীকাল নয়টায় আমি পড়তে থাকব।", bn: "ইংরেজি বেছে নিন: আগামীকাল নয়টায় আমি পড়তে থাকব।" },
          options: options(
            ["I will studying at nine tomorrow."],
            ["I will be studying at nine tomorrow."],
            ["I studying at nine tomorrow."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Keep all three parts: will, be, and -ing.",
            bn: "তিনটি অংশই রাখুন: will, be আর -ing।",
          },
          explanation: {
            en: "The pattern is will + be + -ing: I will be studying.",
            bn: "প্যাটার্ন হলো will + be + -ing: I will be studying।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-fcrv-2",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(
            ["They will be waiting at six."],
            ["Abdullah will working at ten."],
            ["We will be flying to Sylhet."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "One sentence has no be after will.",
            bn: "একটি বাক্যে will-এর পরে be নেই।",
          },
          explanation: {
            en: "Do not forget be after will: Abdullah will be working.",
            bn: "will-এর পরে be ভুলবেন না: Abdullah will be working।",
          },
          praise: PRAISE.exactly,
        },
        {
          id: "q-fcrv-3",
          prompt: { en: "At eight tomorrow, we ___ breakfast.", bn: "আগামীকাল আটটায় আমরা নাশতা করতে থাকব: At eight tomorrow, we ___ breakfast." },
          options: options(["will be eating"], ["will eating"], ["are will eat"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Pick the option with all three parts.",
            bn: "তিনটি অংশ আছে এমন অপশন বেছে নিন।",
          },
          explanation: {
            en: "Will + be + -ing: we will be eating.",
            bn: "Will + be + -ing: we will be eating।",
          },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
