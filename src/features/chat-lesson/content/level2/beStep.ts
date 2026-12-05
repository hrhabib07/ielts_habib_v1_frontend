import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table, COLUMNS } from "../helpers.ts";

export const BE_STEP: ChatLessonStep = {
  id: "level-2-step-be",
  missionLabel: "Level 2",
  stepLabel: "Lesson 4",
  title: { en: "Am · Is · Are", bn: "Am · Is · Are" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why am / is / are?", bn: "am / is / are কেন?" },
    text: {
      en: "Bangla can say আমি ছাত্র without a clear Verb. English needs a bridge Verb: I am a student. This lesson locks am, is, and are to the right Subject.",
      bn: "বাংলায় আমি ছাত্র বলা যায় স্পষ্ট Verb ছাড়াই। ইংরেজিতে সেতুর Verb লাগে: I am a student। এই লেসনে Subject-এর সঙ্গে am, is, are লক করবেন।",
    },
  },
  chunks: [
    {
      id: "be-is-a-verb",
      title: { en: "Be is a Verb", bn: "Be একটি Verb" },
      messages: [
        {
          en: "**Am, is, are** are forms of the Verb **be**. They link the Subject to information.",
          bn: "**Am, is, are** হলো Verb **be**-এর রূপ। এরা Subject-কে তথ্যের সঙ্গে যোগ করে।",
        },
        {
          variant: "example",
          en: "I am a student.\nShe is happy.\nThey are in Dhaka.",
          bn: "I am a student.\nShe is happy.\nThey are in Dhaka.",
        },
        {
          variant: "remember",
          en: "English almost always needs a Verb. Be can be that Verb.",
          bn: "ইংরেজিতে প্রায় সবসময় Verb লাগে। Be সেই Verb হতে পারে।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-be-1",
          prompt: { en: "Which word is the Verb be?", bn: "কোন শব্দটি Verb be?" },
          sentence: "You are ready.",
          options: options(["You", "You"], ["are", "are"], ["ready", "ready"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Find am/is/are.", bn: "am/is/are খুঁজুন।" },
          explanation: { en: "Are is a form of be.", bn: "Are হলো be-এর একটি রূপ।" },
          praise: PRAISE.correct,
        },
      ],
    },
    {
      id: "am-is-are-map",
      title: { en: "Who takes what?", bn: "কার সঙ্গে কী?" },
      messages: [
        {
          en: "Match the Subject to the be form.",
          bn: "Subject-এর সঙ্গে be-এর রূপ মিলান।",
        },
        {
          variant: "example",
          en: "Map",
          bn: "ম্যাপ",
          table: table(
            [COLUMNS.english, { en: "Be form", bn: "Be রূপ" }],
            [
              ["I", "am"],
              ["he / she / it / one person or thing", "is"],
              ["you / we / they / more than one", "are"],
            ],
          ),
        },
        {
          variant: "remember",
          en: "I → am. One → is. You and more than one → are.",
          bn: "I → am। একজন/একটি → is। You ও একাধিক → are।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-map-1",
          prompt: { en: "I ___ hungry.", bn: "I ___ hungry." },
          options: options(["am", "am"], ["is", "is"], ["are", "are"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "Special form for I.", bn: "I-এর বিশেষ রূপ।" },
          explanation: { en: "I am.", bn: "I am।" },
          praise: PRAISE.great,
        },
        {
          id: "q-map-2",
          prompt: { en: "The boys ___ outside.", bn: "The boys ___ outside." },
          options: options(["am", "am"], ["is", "is"], ["are", "are"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "Boys = more than one.", bn: "Boys = একাধিক।" },
          explanation: { en: "Plural Subject → are.", bn: "Plural Subject → are।" },
          praise: PRAISE.right,
        },
        {
          id: "q-map-3",
          prompt: { en: "She ___ my sister.", bn: "She ___ my sister." },
          options: options(["am", "am"], ["is", "is"], ["are", "are"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "She = one person.", bn: "She = একজন।" },
          explanation: { en: "She is.", bn: "She is।" },
          praise: PRAISE.exactly,
        },
      ],
    },
    {
      id: "be-for-meaning",
      title: { en: "What comes after be?", bn: "Be-এর পরে কী আসে?" },
      messages: [
        {
          en: "After am/is/are you can add a **Noun**, an **adjective**, or a **place**.",
          bn: "am/is/are-এর পরে আসতে পারে **Noun**, **adjective**, বা **জায়গা**।",
        },
        {
          variant: "example",
          en: "I am a student. (Noun)\nShe is happy. (adjective)\nThey are at home. (place)",
          bn: "I am a student. (Noun)\nShe is happy. (adjective)\nThey are at home. (place)",
        },
        {
          variant: "remember",
          en: "Be + information about the Subject.",
          bn: "Be + Subject সম্পর্কে তথ্য।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-after-1",
          prompt: { en: "Complete: We are ___.", bn: "পূরণ করুন: We are ___." },
          options: options(
            ["play football", "play football"],
            ["ready", "ready"],
            ["plays", "plays"],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "After are, try an adjective or a Noun phrase, not a second action Verb here.",
            bn: "are-এর পরে এখানে adjective বা Noun phrase রাখুন, দ্বিতীয় action Verb নয়।",
          },
          explanation: {
            en: "We are ready. Be + adjective.",
            bn: "We are ready। Be + adjective।",
          },
          praise: PRAISE.wellDone,
        },
        {
          id: "q-after-2",
          prompt: { en: "Choose the natural sentence.", bn: "স্বাভাবিক বাক্যটি বেছে নিন।" },
          options: options(
            ["He is teacher.", "He is teacher."],
            ["He is a teacher.", "He is a teacher."],
            ["He teacher is.", "He teacher is."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Job Nouns often need a/an.", bn: "পেশার Noun-এ প্রায়ই a/an লাগে।" },
          explanation: {
            en: "He is a teacher. (Articles deepen in Level 3.)",
            bn: "He is a teacher। (Article Level 3-এ গভীর হবে।)",
          },
          praise: PRAISE.correct,
        },
      ],
    },
    {
      id: "be-bangla-trap",
      title: { en: "Bangla traps", bn: "বাংলা ফাঁদ" },
      messages: [
        {
          en: "Two common traps: **missing be** (She teacher) and **wrong be** (They is happy).",
          bn: "দুটি সাধারণ ফাঁদ: **be বাদ** (She teacher) আর **ভুল be** (They is happy)।",
        },
        {
          variant: "example",
          en: "Wrong: She teacher.\nRight: She is a teacher.\nWrong: They is ready.\nRight: They are ready.",
          bn: "ভুল: She teacher.\nঠিক: She is a teacher.\nভুল: They is ready.\nঠিক: They are ready.",
        },
        {
          variant: "remember",
          en: "Put be in. Match am/is/are to the Subject.",
          bn: "Be বসান। Subject দেখে am/is/are মিলান।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-trap-1",
          prompt: { en: "Fix: “Aisha student.”", bn: "ঠিক করুন: “Aisha student.”" },
          options: options(
            ["Aisha is a student.", "Aisha is a student."],
            ["Aisha are a student.", "Aisha are a student."],
            ["Aisha am a student.", "Aisha am a student."],
          ),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "One person → is.", bn: "একজন → is।" },
          explanation: { en: "Aisha is a student.", bn: "Aisha is a student।" },
          praise: PRAISE.great,
        },
        {
          id: "q-trap-2",
          prompt: { en: "Fix: “They is in the park.”", bn: "ঠিক করুন: “They is in the park.”" },
          options: options(
            ["They am in the park.", "They am in the park."],
            ["They are in the park.", "They are in the park."],
            ["They is in park.", "They is in park."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "They → are.", bn: "They → are।" },
          explanation: { en: "They are in the park.", bn: "They are in the park।" },
          praise: PRAISE.exactly,
        },
      ],
    },
    {
      id: "be-review",
      title: { en: "Be review", bn: "Be রিভিউ" },
      messages: [
        {
          en: "Last mix on am/is/are before agreement games.",
          bn: "Agreement গেইমের আগে am/is/are-এর শেষ মিশ্রণ।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-be-rev-1",
          prompt: { en: "You ___ my friend.", bn: "You ___ my friend." },
          options: options(["am", "am"], ["is", "is"], ["are", "are"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "You always takes are here.", bn: "এখানে You-এর সঙ্গে are।" },
          explanation: { en: "You are my friend.", bn: "You are my friend।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-be-rev-2",
          prompt: { en: "It ___ a big bus.", bn: "It ___ a big bus." },
          options: options(["am", "am"], ["is", "is"], ["are", "are"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "It → is.", bn: "It → is।" },
          explanation: { en: "It is a big bus.", bn: "It is a big bus।" },
          praise: PRAISE.right,
        },
      ],
    },
  ],
};
