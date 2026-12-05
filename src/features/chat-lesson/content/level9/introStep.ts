import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, PRAISE } from "../helpers.ts";
import { bi, mcq } from "./mcq.ts";

export const LEVEL9_INTRO_STEP: ChatLessonStep = {
  id: "level-9-step-intro",
  missionLabel: "Level 9",
  stepLabel: "Lesson 1",
  title: { en: "Start Here", bn: "এখান থেকে শুরু" },
  guideName: "Gamlish Guide",
  chunks: [
    {
      id: "welcome-level-9",
      title: { en: "Welcome to Level 9", bn: "Level 9-এ স্বাগতম" },
      messages: [
        {
          en: "Welcome back, {name}! In Levels 5 to 8 you built every tense engine: **Simple, Continuous, Perfect** and **Perfect Continuous**. Now comes the **boss level**.",
          bn: "স্বাগতম, {name}! Level 5 থেকে 8-এ আপনি সব tense ইঞ্জিন বানিয়েছেন: **Simple, Continuous, Perfect** আর **Perfect Continuous**। এবার **বস লেভেল**।",
        },
        {
          en: "Level 9 is the **Mixed Tense Boss**. In real IELTS answers the time keeps changing: past story, present opinion, result up to now, plan for later. Your job is to **choose and switch** on purpose, not by accident.",
          bn: "Level 9 হলো **Mixed Tense Boss**। আসল IELTS উত্তরে সময় বদলাতে থাকে: অতীতের গল্প, এখনের মত, এখন পর্যন্ত ফলাফল, পরের পরিকল্পনা। কাজ হলো ইচ্ছা করে **বেছে নেওয়া আর বদলানো**, ভুল করে নয়।",
        },
        {
          variant: "example",
          en: "Last year I visited Cox's Bazar.\nSince then I have gone back twice.\nNow I think it is the best place to relax.\nNext year I will go again.",
          bn: "গত বছর আমি কক্সবাজার গিয়েছিলাম।\nতারপর থেকে আমি দুইবার ফিরে গিয়েছি।\nএখন আমি মনে করি এটি আরাম করার সেরা জায়গা।\nপরের বছর আমি আবার যাব।",
          glosses: [
            { text: "visited", bn: "গিয়েছিলাম (শেষ হওয়া অতীত)", focus: true },
            { text: "have gone back", bn: "ফিরে গিয়েছি (এখনের সঙ্গে যুক্ত)", focus: true },
            { text: "think", bn: "মনে করি (এখনের মত)", focus: true },
            { text: "will go", bn: "যাব (ভবিষ্যৎ)", focus: true },
            { text: "twice", bn: "দুইবার" },
          ],
        },
        {
          en: "Today you learn four ideas: the **Five Anchors** (how to read the time), **Story Mix** (Speaking Part 2), **Essay Mix** (Writing Task 2) and **Pressure Traps** (Bangla slips to avoid). Short chats, quick games.",
          bn: "আজ চারটি ধারণা শিখবেন: **Five Anchors** (সময় পড়ার উপায়), **Story Mix** (Speaking Part 2), **Essay Mix** (Writing Task 2) আর **Pressure Traps** (বাংলা থেকে আসা ভুল এড়ানো)। ছোট চ্যাট, ছোট গেইম।",
        },
        {
          variant: "remember",
          en: "Level 9 goal: name the time anchor first, then choose the form. A planned mix is good. An accidental mix is wrong.",
          bn: "Level 9-এর লক্ষ্য: আগে সময়ের অ্যাঙ্কর চিনুন, তারপর রূপ বাছুন। পরিকল্পনা করে মেশানো ভালো। ভুল করে মেশানো ভুল।",
        },
        LETS_TEST,
      ],
      questions: [
        mcq({
          id: "q-l9-goal",
          prompt: bi("What does Level 9 mainly teach?", "Level 9 প্রধানত কী শেখায়?"),
          choices: [
            ["Choosing and switching tenses on purpose when the time changes", "সময় বদলালে ইচ্ছা করে tense বেছে নেওয়া আর বদলানো"],
            ["Only the small words in, on, at, to, from", "শুধু in, on, at, to, from-এর মতো ছোট শব্দ"],
            ["Only one tense for the whole answer", "পুরো উত্তরে শুধু একটি tense"],
          ],
          answer: "a",
          hint: bi("Think about the story: last year, since then, now, next year.", "গল্পটি ভাবুন: last year, since then, now, next year।"),
          why: bi(
            "Level 9 is about switching on purpose when the time changes: past, link to now, present, future.",
            "Level 9 হলো সময় বদলালে ইচ্ছা করে বদলানো: অতীত, এখনের সঙ্গে যোগ, বর্তমান, ভবিষ্যৎ।",
          ),
          praise: PRAISE.great,
        }),
        mcq({
          id: "q-l9-mix",
          prompt: bi("Which mix is planned and correct?", "কোন মেশানোটি পরিকল্পিত আর সঠিক?"),
          choices: [
            ["Yesterday I go to school and I am tired."],
            ["Last year I visited Dhaka. Now I live in Chattogram."],
            ["I have finished yesterday and I will went tomorrow."],
          ],
          english: true,
          answer: "b",
          hint: bi("Each part has its own time word: last year, now.", "প্রতিটি অংশে নিজের সময়ের শব্দ আছে: last year, now।"),
          why: bi(
            "Last year takes Past Simple and now takes Present Simple. The time really changes, so the mix is planned.",
            "Last year-এ Past Simple আর now-এ Present Simple। সময় সত্যিই বদলেছে, তাই মেশানো পরিকল্পিত।",
          ),
          praise: PRAISE.correct,
        }),
      ],
    },
  ],
};
