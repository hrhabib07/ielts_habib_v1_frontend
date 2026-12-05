import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { options, PRAISE } from "../helpers.ts";

export const LEVEL2_INTRO_STEP: ChatLessonStep = {
  id: "level-2-step-intro",
  missionLabel: "Level 2",
  stepLabel: "Lesson 1",
  title: { en: "Start Here", bn: "এখান থেকে শুরু" },
  guideName: "Gamlish Guide",
  chunks: [
    {
      id: "welcome-level-2",
      title: { en: "Welcome to Level 2", bn: "Level 2-এ স্বাগতম" },
      messages: [
        {
          en: "Hi {name}! In Level 1 you built the **sentence machine**: Subject, Verb, Object.",
          bn: "হাই {name}! Level 1-এ আপনি **বাক্যের মেশিন** বানিয়েছেন: Subject, Verb, Object।",
        },
        {
          en: "Level 2 fills that machine with the right **words**: **Nouns**, **Pronouns**, and the little Verb **am / is / are**.",
          bn: "Level 2 সেই মেশিনে সঠিক **শব্দ** ভরবে: **Nouns**, **Pronouns**, আর ছোট Verb **am / is / are**।",
        },
        {
          en: "You will also lock **agreement**: the Subject and the Verb must match.",
          bn: "আর শিখবেন **agreement**: Subject আর Verb-কে মিলিয়ে রাখতে হবে।",
        },
        {
          variant: "remember",
          en: "Level 2 goal: name things clearly, replace them with pronouns, and use **am / is / are** without fear.",
          bn: "Level 2-এর লক্ষ্য: জিনিসের নাম ঠিক করা, Pronoun দিয়ে বদলানো, আর নির্ভয়ে **am / is / are** ব্যবহার করা।",
        },
      ],
      questions: [
        {
          id: "q-l2-goal",
          prompt: {
            en: "What will Level 2 mainly teach?",
            bn: "Level 2 প্রধানত কী শেখাবে?",
          },
          options: options(
            [
              "All English tenses from Present Perfect Continuous to Future Perfect",
              "Present Perfect Continuous থেকে Future Perfect পর্যন্ত সব tense",
            ],
            [
              "Nouns, pronouns, and am / is / are with agreement",
              "Nouns, pronouns, আর am / is / are সহ agreement",
            ],
            [
              "Only IELTS Reading true/false tricks",
              "শুধু IELTS Reading-এর true/false কৌশল",
            ],
          ),
          correctOptionId: "b",
          hint: {
            en: "Think about words that fill the Subject seat, and the Verb am/is/are.",
            bn: "Subject-এর আসনে বসা শব্দগুলো আর am/is/are নিয়ে ভাবুন।",
          },
          explanation: {
            en: "Level 2 is about the words in the sentence and matching am/is/are. Full tense training comes later.",
            bn: "Level 2 বাক্যের শব্দ আর am/is/are মেলানো নিয়ে। পুরো tense ট্রেনিং পরে আসবে।",
          },
          praise: PRAISE.great,
        },
      ],
    },
  ],
};
