import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE } from "../helpers.ts";

/**
 * Level 2 · Nouns
 * Short, respectful (Bangla: আপনি), learner-friendly.
 * Goal: name → Person/Place/Thing → find Noun → why Noun matters → soft Subject bridge.
 * Does not teach “adjective” as a term.
 */
export const NOUNS_STEP: ChatLessonStep = {
  id: "level-2-step-nouns",
  missionLabel: "Level 2",
  stepLabel: "Lesson 2",
  title: { en: "Nouns", bn: "নাউন" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "What you will learn", bn: "আপনি কী শিখবেন" },
    text: {
      en: "{name}, this is a short lesson with tiny games inside it. You will learn what a Noun is, sort Person / Place / Thing, find the Noun, and see why a sentence needs a naming word.",
      bn: "{name}, এটি একটি ছোট লেসন, ভিতরে ছোট ছোট গেইম আছে। আপনি জানবেন Noun কী, Person / Place / Thing ভাগ করতে পারবেন, Noun খুঁজতে পারবেন, আর বুঝবেন কেন বাক্যে নামের শব্দ লাগে।",
    },
  },
  chunks: [
    {
      id: "what-is-noun",
      title: { en: "Noun = name", bn: "Noun = নাম" },
      messages: [
        {
          en: "{name}, a **Noun** is a naming word. It names a **person**, a **place**, or a **thing**.",
          bn: "{name}, **Noun** হলো নামকরণের শব্দ। এটি **মানুষ**, **জায়গা** বা **জিনিস**-এর নাম বলে।",
        },
        {
          en: "Easy line to remember: **Noun = name**.",
          bn: "মনে রাখার সহজ লাইন: **Noun = নাম**।",
        },
        {
          variant: "example",
          en: "Abdullah plays cricket.",
          bn: "আবদুল্লাহ ক্রিকেট খেলে।",
          glosses: [
            { text: "Abdullah", bn: "আবদুল্লাহ", focus: true },
            { text: "plays", bn: "খেলে" },
            { text: "cricket", bn: "ক্রিকেট", focus: true },
          ],
        },
        {
          en: "**Abdullah** is a person name. **Cricket** is a thing name. Both are Nouns.",
          bn: "**Abdullah** মানুষের নাম। **Cricket** জিনিসের নাম। দুটোই Noun।",
        },
        {
          variant: "remember",
          en: "Ask: Does this word name someone or something?",
          bn: "জিজ্ঞেস করুন: এই শব্দটি কি কারও বা কোনো কিছুর নাম বলে?",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-noun-spot-1",
          prompt: { en: "Which word is a Noun?", bn: "কোন শব্দটি Noun?" },
          sentence: "Aisha drinks tea.",
          sentenceGlosses: [
            { text: "Aisha", bn: "মীনা" },
            { text: "drinks", bn: "পান করে" },
            { text: "tea", bn: "চা" },
          ],
          options: options(
            ["drinks", "drinks"],
            ["Aisha", "Aisha"],
            ["quietly", "quietly"],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Find a person name.",
            bn: "একজন মানুষের নাম খুঁজুন।",
          },
          explanation: {
            en: "Aisha is a person name. So Aisha is a Noun.",
            bn: "Aisha মানুষের নাম। তাই Aisha একটি Noun।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-noun-spot-2",
          prompt: { en: "Which word is a Noun?", bn: "কোন শব্দটি Noun?" },
          sentence: "The bus stops here.",
          options: options(["stops", "stops"], ["here", "here"], ["bus", "bus"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: {
            en: "Which word names a thing?",
            bn: "কোন শব্দটি একটি জিনিসের নাম?",
          },
          explanation: {
            en: "Bus names a thing. So bus is a Noun.",
            bn: "Bus একটি জিনিসের নাম। তাই bus একটি Noun।",
          },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "people-places-things",
      title: { en: "Three boxes", bn: "তিনটি বাক্স" },
      messages: [
        {
          en: "Every Noun fits one everyday box. Look at each box on its own line.",
          bn: "প্রতিটি Noun একটি দৈনন্দিন বাক্সে পড়ে। প্রতিটি বাক্স আলাদা করে দেখুন।",
        },
        {
          en: "Three boxes for Nouns:",
          bn: "Noun-এর তিনটি বাক্স:",
          items: [
            {
              term: "Person",
              termBn: "মানুষ",
              en: "Abdullah, my mother, teachers",
              bn: "Abdullah, my mother, teachers",
            },
            {
              term: "Place",
              termBn: "স্থান",
              en: "Dhaka, school, the park",
              bn: "Dhaka, school, the park",
            },
            {
              term: "Thing",
              termBn: "জিনিস",
              en: "phone, tea, book",
              bn: "phone, tea, book",
            },
          ],
        },
        {
          en: "Ask one helper question for each box:",
          bn: "প্রতিটি বাক্সের জন্য একটি সহায়ক প্রশ্ন জিজ্ঞেস করুন:",
          items: [
            {
              term: "Who?",
              termBn: "কে?",
              en: "→ Person",
              bn: "→ Person (মানুষ)",
            },
            {
              term: "Where?",
              termBn: "কোথায়?",
              en: "→ Place",
              bn: "→ Place (স্থান)",
            },
            {
              term: "What?",
              termBn: "কী?",
              en: "→ Thing",
              bn: "→ Thing (জিনিস)",
            },
          ],
        },
        {
          variant: "remember",
          en: "Person · Place · Thing. That is enough for now.",
          bn: "Person · Place · Thing। আপাতত এতটুকুই যথেষ্ট।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-noun-sort-1",
          prompt: { en: "What kind of Noun is “Dhaka”?", bn: "“Dhaka” কোন ধরনের Noun?" },
          options: options(
            ["Person", "Person (মানুষ)"],
            ["Place", "Place (স্থান)"],
            ["Thing", "Thing (জিনিস)"],
          ),
          correctOptionId: "b",
          hint: { en: "Can you go there?", bn: "আপনি কি সেখানে যেতে পারেন?" },
          explanation: {
            en: "Dhaka is a place. So it is a Place Noun.",
            bn: "Dhaka একটি জায়গা। তাই এটি Place Noun।",
          },
          praise: PRAISE.great,
        },
        {
          id: "q-noun-sort-2",
          prompt: { en: "What kind of Noun is “teachers”?", bn: "“Teachers” কোন ধরনের Noun?" },
          options: options(
            ["Person", "Person (মানুষ)"],
            ["Place", "Place (স্থান)"],
            ["Thing", "Thing (জিনিস)"],
          ),
          correctOptionId: "a",
          hint: { en: "Are teachers people?", bn: "শিক্ষকরা কি মানুষ?" },
          explanation: {
            en: "Teachers are people. So this is a Person Noun.",
            bn: "Teachers মানুষ। তাই এটি Person Noun।",
          },
          praise: PRAISE.wellDone,
        },
        {
          id: "q-noun-sort-3",
          prompt: { en: "What kind of Noun is “phone”?", bn: "“Phone” কোন ধরনের Noun?" },
          options: options(
            ["Person", "Person (মানুষ)"],
            ["Place", "Place (স্থান)"],
            ["Thing", "Thing (জিনিস)"],
          ),
          correctOptionId: "c",
          hint: { en: "Can you hold it?", bn: "আপনি কি এটি হাতে ধরতে পারেন?" },
          explanation: {
            en: "A phone is a thing. So it is a Thing Noun.",
            bn: "Phone একটি জিনিস। তাই এটি Thing Noun।",
          },
          praise: PRAISE.exactly,
        },
      ],
    },
    {
      id: "find-the-noun",
      title: { en: "Find the Noun", bn: "Noun খুঁজুন" },
      messages: [
        {
          en: "In a sentence, find the **naming word**. That is the Noun.",
          bn: "একটি বাক্যে **নামের শব্দ**টি খুঁজুন। সেটিই Noun।",
        },
        {
          en: "Action words are not Nouns: plays, is, stops. Small helpers are not the name: the, my, a.",
          bn: "কাজের শব্দ Noun নয়: plays, is, stops। ছোট সহায়ক শব্দও নাম নয়: the, my, a।",
        },
        {
          variant: "example",
          en: "My phone is new.",
          bn: "আমার ফোনটি নতুন।",
          glosses: [
            { text: "My", bn: "আমার" },
            { text: "phone", bn: "ফোন", focus: true },
            { text: "is", bn: "হয় / আছে" },
            { text: "new", bn: "নতুন" },
          ],
        },
        {
          en: "**Phone** is the Noun. **My** only helps. **Is** is not a name.",
          bn: "**Phone** হলো Noun। **My** শুধু সাহায্য করে। **Is** কোনো নাম নয়।",
        },
        {
          variant: "remember",
          en: "Helpers can sit near a Noun. They are not the name.",
          bn: "সহায়ক শব্দ Noun-এর কাছে বসতে পারে। কিন্তু সেগুলো নাম নয়।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-find-1",
          prompt: { en: "Which word is the Noun?", bn: "কোন শব্দটি Noun?" },
          sentence: "Abdullah is happy.",
          options: options(["Abdullah", "Abdullah"], ["is", "is"], ["happy", "happy"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: {
            en: "Which word names a person?",
            bn: "কোন শব্দটি একজন মানুষের নাম?",
          },
          explanation: {
            en: "Abdullah names a person. Happy only describes. It does not name.",
            bn: "Abdullah একজন মানুষের নাম। Happy শুধু বর্ণনা করে। এটি নাম বলে না।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-find-2",
          prompt: { en: "Which word is the Noun?", bn: "কোন শব্দটি Noun?" },
          sentence: "The tea is hot.",
          options: options(["The", "The"], ["tea", "tea"], ["hot", "hot"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Which word names a thing?",
            bn: "কোন শব্দটি একটি জিনিসের নাম?",
          },
          explanation: {
            en: "Tea names a thing. The is a helper. Hot only describes.",
            bn: "Tea একটি জিনিসের নাম। The সহায়ক। Hot শুধু বর্ণনা করে।",
          },
          praise: PRAISE.right,
        },
        {
          id: "q-find-3",
          prompt: { en: "Which word is the Noun?", bn: "কোন শব্দটি Noun?" },
          sentence: "They play cricket.",
          options: options(["They", "They"], ["play", "play"], ["cricket", "cricket"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: {
            en: "Which word names the game?",
            bn: "কোন শব্দটি খেলার নাম?",
          },
          explanation: {
            en: "Cricket names a thing (a game). Play is an action word.",
            bn: "Cricket একটি জিনিসের (খেলার) নাম। Play কাজের শব্দ।",
          },
          praise: PRAISE.great,
        },
      ],
    },
    {
      id: "why-noun-matters",
      title: { en: "Why Noun matters", bn: "Noun কেন জরুরি" },
      messages: [
        {
          en: "{name}, a sentence needs a who or a what. Without a Noun, the meaning feels broken.",
          bn: "{name}, একটি বাক্যে কে বা কী লাগে। Noun ছাড়া অর্থ অসম্পূর্ণ মনে হয়।",
        },
        {
          variant: "example",
          en: "is happy.",
          bn: "অসম্পূর্ণ · কে খুশি?",
        },
        {
          variant: "example",
          en: "Abdullah is happy.",
          bn: "আবদুল্লাহ খুশি। · এখন সম্পূর্ণ",
          glosses: [
            { text: "Abdullah", bn: "আবদুল্লাহ", focus: true },
            { text: "is", bn: "হয় / আছে" },
            { text: "happy", bn: "খুশি" },
          ],
        },
        {
          variant: "remember",
          en: "A Noun gives the sentence its who or what.",
          bn: "Noun বাক্যকে তার কে বা কী দেয়।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-why-1",
          prompt: { en: "Which sentence is complete?", bn: "কোন বাক্যটি সম্পূর্ণ?" },
          options: options(
            ["plays cricket.", "plays cricket."],
            ["Aisha plays cricket.", "Aisha plays cricket."],
            ["plays.", "plays."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Which one has a clear who?",
            bn: "কোনটিতে স্পষ্ট কে আছে?",
          },
          explanation: {
            en: "Aisha is the Noun. Without Aisha, we do not know who plays.",
            bn: "Aisha হলো Noun। Aisha ছাড়া কে খেলে, তা বোঝা যায় না।",
          },
          praise: PRAISE.excellent,
        },
        {
          id: "q-why-2",
          prompt: {
            en: "Which Noun best completes: “___ is in Dhaka.”?",
            bn: "কোন Noun দিয়ে বাক্যটি ভালো শেষ হয়: “___ is in Dhaka.”?",
          },
          options: options(
            ["is", "is"],
            ["School", "School"],
            ["happily", "happily"],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "You need a naming word: a place or a person.",
            bn: "আপনার একটি নামের শব্দ লাগবে: জায়গা বা মানুষ।",
          },
          explanation: {
            en: "School is a Place Noun. It gives the sentence a clear what.",
            bn: "School একটি Place Noun। এটি বাক্যকে স্পষ্ট কী দেয়।",
          },
          praise: PRAISE.amazing,
        },
      ],
    },
    {
      id: "noun-and-subject",
      title: { en: "Noun and Subject", bn: "Noun আর Subject" },
      messages: [
        {
          en: "The **Noun** is the main naming word: **brother**, **bus**, **mother**.",
          bn: "**Noun** হলো মূল নামের শব্দ: **brother**, **bus**, **mother**।",
        },
        {
          en: "Sometimes small helpers sit with it: **My brother**, **The bus**. That full chunk often sits in the **Subject** seat.",
          bn: "কখনো ছোট সহায়ক শব্দ সাথে থাকে: **My brother**, **The bus**। পুরো অংশটি প্রায়ই **Subject** আসনে বসে।",
        },
        {
          variant: "example",
          en: "My mother cooks rice.",
          bn: "আমার মা ভাত রান্না করেন।",
          glosses: [
            { text: "My mother", bn: "আমার মা", focus: true },
            { text: "cooks", bn: "রান্না করেন" },
            { text: "rice", bn: "ভাত" },
          ],
        },
        {
          en: "Main Noun: **mother**. Full Subject: **My mother**. Helpers are not the Noun itself.",
          bn: "মূল Noun: **mother**। পুরো Subject: **My mother**। সহায়ক শব্দগুলো নিজেরা Noun নয়।",
        },
        {
          variant: "remember",
          en: "Next: Pronoun can replace the Noun. Later, the be Verb must match the Subject.",
          bn: "এরপর: Pronoun Noun-এর জায়গা নিতে পারে। পরে be Verb-কে Subject-এর সঙ্গে মিলতে হবে।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-bridge-1",
          prompt: { en: "What is the main Noun?", bn: "মূল Noun কোনটি?" },
          sentence: "My mother cooks rice.",
          options: options(["My", "My"], ["mother", "mother"], ["cooks", "cooks"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Which word is the naming word?",
            bn: "কোন শব্দটি নামের শব্দ?",
          },
          explanation: {
            en: "Mother is the main naming word. My is only a helper.",
            bn: "Mother মূল নামের শব্দ। My শুধু সহায়ক।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-bridge-2",
          prompt: { en: "What is the full Subject?", bn: "পুরো Subject কোনটি?" },
          sentence: "My mother cooks rice.",
          options: options(
            ["mother", "mother"],
            ["My mother", "My mother"],
            ["cooks rice", "cooks rice"],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: {
            en: "Who cooks? Take the helpers with the name.",
            bn: "কে রান্না করেন? নামের সঙ্গে সহায়ক শব্দও নিন।",
          },
          explanation: {
            en: "The full Subject is My mother. The main Noun inside it is mother.",
            bn: "পুরো Subject হলো My mother। এর ভিতরের মূল Noun হলো mother।",
          },
          praise: PRAISE.wellDone,
        },
      ],
    },
  ],
};
