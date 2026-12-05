import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { COLUMNS, LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const THE_STEP: ChatLessonStep = {
  id: "level-3-step-the",
  missionLabel: "Level 3",
  stepLabel: "Lesson 3",
  title: { en: "The", bn: "The" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why the?", bn: "the কেন?" },
    text: {
      en: "A / an says one of many. The says this exact one, the one we both know. Bangla shows it with endings like -টি and -টা (বইটি). English uses the. You will also fix the most common Bangla traps with the.",
      bn: "a / an মানে অনেকের মধ্যে একটি। The মানে ঠিক এই একটি, যেটি আমরা দুজনেই চিনি। বাংলায় এটি বোঝানো হয় -টি, -টা দিয়ে (বইটি)। ইংরেজিতে the। the নিয়ে বাঙালিদের সবচেয়ে সাধারণ ফাঁদগুলোও ঠিক করবেন।",
    },
  },
  chunks: [
    {
      id: "what-is-the",
      title: { en: "What is the?", bn: "The কী?" },
      messages: [
        {
          en: "Abdullah at the tea stall: “Pass the salt.” Aisha: “Which salt? 😄” Abdullah: “That one! Right there.”",
          bn: "চায়ের দোকানে Abdullah: “Pass the salt।” আয়শা: “কোন salt? 😄” Abdullah: “ওই যে! ওখানে।”",
        },
        {
          en: "We say **the** when both people know **which one**. It is that exact one, not any one.",
          bn: "দুজনেই যখন জানে **কোনটি**, তখন বলি **the**। এটি ঠিক সেই একটিই, যেকোনো একটি নয়।",
        },
        {
          variant: "example",
          en: "Please close the door.\nThe bus is late.",
          bn: "দয়া করে দরজাটি বন্ধ করুন।\nবাসটি দেরি করছে।",
          glosses: [
            { text: "the door", bn: "দরজাটি", focus: true },
            { text: "The bus", bn: "বাসটি", focus: true },
          ],
        },
        {
          en: "Bangla hint: endings **-টি**, **-টা**, **-টো** (দরজাটি, বাসটা) often mean **the**.",
          bn: "বাংলার ইশারা: **-টি**, **-টা**, **-টো** (দরজাটি, বাসটা) প্রায়ই **the** বোঝায়।",
        },
        {
          variant: "remember",
          en: "the = we both know which one.",
          bn: "the = আমরা দুজনেই জানি কোনটি।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-the-1",
          prompt: { en: "Abdullah: “Close ___ door, please.” (You both see the door.)", bn: "Abdullah: “Close ___ door, please।” (আপনারা দুজনেই দরজাটি দেখছেন।)" },
          options: options(["a"], ["the"], ["(nothing)"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Both people know exactly which door.", bn: "কোন দরজা, তা দুজনেই ঠিক জানে।" },
          explanation: { en: "A known, exact door: the door.", bn: "জানা, নির্দিষ্ট দরজা: the door।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-the-2",
          prompt: { en: "When do we say the?", bn: "কখন the বলি?" },
          options: options(
            ["When we mean one exact Noun that both people know", "যখন দুজনেই চেনে এমন একটি নির্দিষ্ট Noun বোঝাই"],
            ["Only before city names", "শুধু শহরের নামের আগে"],
            ["Only before Plural Nouns", "শুধু Plural Noun-এর আগে"],
          ),
          correctOptionId: "a",
          hint: { en: "Think of Abdullah and the salt. What did both of them know?", bn: "Abdullah আর salt-এর কথা ভাবুন। দুজনেই কী জানত?" },
          explanation: { en: "The points to one exact, known thing.", bn: "The একটি নির্দিষ্ট, জানা জিনিস দেখায়।" },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "a-then-the",
      title: { en: "First a, then the", bn: "আগে a, তারপর the" },
      messages: [
        {
          en: "Aisha: “I saw a cat on the roof.” Abdullah: “What colour was the cat?” See the switch?",
          bn: "আয়শা: “I saw a cat on the roof।” Abdullah: “What colour was the cat?” বদলটি দেখেছেন?",
        },
        {
          en: "First time we mention something new, we say **a / an**. Next time, it is known, so we say **the**.",
          bn: "নতুন কিছু প্রথমবার বললে বলি **a / an**। পরেরবার সেটি জানা হয়ে গেছে, তাই বলি **the**।",
        },
        {
          variant: "example",
          en: "Bangla → English",
          bn: "বাংলা → ইংরেজি",
          table: table(
            [COLUMNS.bangla, COLUMNS.english],
            [
              ["একটি বিড়াল (নতুন)", "a cat"],
              ["বিড়ালটি (জানা)", "the cat"],
              ["একটি কমলা (নতুন)", "an orange"],
              ["কমলাটি (জানা)", "the orange"],
            ],
          ),
        },
        {
          variant: "remember",
          en: "I saw a cat. The cat was black.",
          bn: "I saw a cat. The cat was black।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-story-1",
          prompt: { en: "Abdullah has a bike. ___ bike is red.", bn: "Abdullah has a bike। ___ bike is red।" },
          options: options(["A"], ["An"], ["The"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "Which bike? Abdullah just told us.", bn: "কোন বাইক? Abdullah তো এইমাত্র বলল।" },
          explanation: { en: "The bike is already known: The bike is red.", bn: "বাইকটি এখন জানা: The bike is red।" },
          praise: PRAISE.great,
        },
        {
          id: "q-story-2",
          prompt: { en: "Aisha bought ___ orange. The orange was sweet.", bn: "Aisha bought ___ orange। The orange was sweet।" },
          options: options(["a"], ["an"], ["the"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "This is the first time the orange appears. Then check its first sound.", bn: "কমলাটি প্রথমবার এসেছে। তারপর এর প্রথম শব্দটি দেখুন।" },
          explanation: { en: "First mention of a vowel sound Noun: an orange. Next time: the orange.", bn: "Vowel sound Noun-এর প্রথম উল্লেখ: an orange। পরেরবার: the orange।" },
          praise: PRAISE.wellDone,
        },
        {
          id: "q-story-3",
          prompt: { en: "Which mini story is correct?", bn: "কোন ছোট গল্পটি সঠিক?" },
          options: options(
            ["I saw the dog. A dog was big."],
            ["I saw a dog. The dog was big."],
            ["I saw a dog. A dog was big."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "New first, known second.", bn: "প্রথমে নতুন, পরে জানা।" },
          explanation: { en: "A dog is new. After that, it is the dog.", bn: "A dog নতুন। তারপর সেটি the dog।" },
          praise: PRAISE.exactly,
        },
      ],
    },
    {
      id: "unique-the",
      title: { en: "One of a kind", bn: "একমাত্র একটি" },
      messages: [
        {
          en: "Some things are the only one, so everyone knows which: **the sun**, **the moon**, **the sky**, **the Padma**, **the Quran**.",
          bn: "কিছু জিনিস একটিই আছে, তাই সবাই জানে কোনটি: **the sun**, **the moon**, **the sky**, **the Padma**, **the Quran**।",
        },
        {
          variant: "example",
          en: "The sun is hot in Dhaka.\nWe cross the Padma by ferry.\nThe moon is bright tonight.",
          bn: "The sun is hot in Dhaka.\nWe cross the Padma by ferry.\nThe moon is bright tonight.",
        },
        {
          en: "Bangla never needs this word, so it is easy to forget. English: **always the** with these.",
          bn: "বাংলায় এই শব্দ লাগে না, তাই ভুলে যাওয়া সহজ। ইংরেজিতে এগুলোর সঙ্গে **সবসময় the**।",
        },
        {
          variant: "remember",
          en: "Only one in the world or the area? Say the.",
          bn: "পৃথিবীতে বা এলাকায় একটিই? the বলুন।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-unique-1",
          prompt: { en: "___ moon looks beautiful tonight.", bn: "___ moon looks beautiful tonight।" },
          options: options(["A"], ["The"], ["An"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "How many moons does everyone see in our sky?", bn: "আমাদের আকাশে সবাই কয়টি চাঁদ দেখে?" },
          explanation: { en: "There is only one moon for us: the moon.", bn: "আমাদের একটিই চাঁদ: the moon।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-unique-2",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["Sun is hot in Dhaka."],
            ["A sun is hot in Dhaka."],
            ["The sun is hot in Dhaka."],
          ),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "The sun is the only one. What tiny word goes with one-of-a-kind things?", bn: "সূর্য একটিই। এমন একমাত্র জিনিসের সঙ্গে কোন ছোট শব্দ বসে?" },
          explanation: { en: "One-of-a-kind Nouns take the: The sun is hot.", bn: "একমাত্র Noun-এর আগে the: The sun is hot।" },
          praise: PRAISE.great,
        },
      ],
    },
    {
      id: "the-or-not",
      title: { en: "The or nothing?", bn: "The নাকি কিছুই না?" },
      messages: [
        {
          en: "Aisha: “I like tea.” (any tea, in general). Aisha: “The tea on the table is cold.” (that exact tea).",
          bn: "আয়শা: “I like tea।” (যেকোনো চা, সাধারণভাবে)। আয়শা: “The tea on the table is cold।” (ওই নির্দিষ্ট চা)।",
        },
        {
          en: "**General** idea with Plural or stuff like tea: use **nothing**. **Exact** one we both know: use **the**.",
          bn: "Plural বা tea-এর মতো জিনিস নিয়ে **সাধারণ** কথা: **কিছুই না**। আমরা দুজন যেটি চিনি সেই **নির্দিষ্ট** জিনিস: **the**।",
        },
        {
          variant: "example",
          en: "Schools are important. (in general)\nThe school near my house is big. (that exact school)",
          bn: "Schools are important. (সাধারণভাবে)\nThe school near my house is big. (ওই নির্দিষ্ট স্কুল)",
        },
        {
          variant: "remember",
          en: "General = no the. Exact and known = the.",
          bn: "সাধারণ = the নয়। নির্দিষ্ট ও জানা = the।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-or-not-1",
          prompt: { en: "Please pass ___ salt. (Both of you see it.)", bn: "Please pass ___ salt। (দুজনেই এটি দেখছেন।)" },
          options: options(["a"], ["the"], ["(nothing)"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Is it any salt, or the salt right there?", bn: "এটি কি যেকোনো লবণ, নাকি ওই যে সামনের লবণ?" },
          explanation: { en: "An exact, visible thing: the salt.", bn: "নির্দিষ্ট, চোখের সামনের জিনিস: the salt।" },
          praise: PRAISE.exactly,
        },
        {
          id: "q-or-not-2",
          prompt: { en: "Abdullah loves ___ cricket.", bn: "Abdullah loves ___ cricket।" },
          options: options(["a"], ["the"], ["(nothing)"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "Abdullah loves the game in general, not one exact match.", bn: "Abdullah খেলাটিকে সাধারণভাবে ভালোবাসে, কোনো নির্দিষ্ট ম্যাচ নয়।" },
          explanation: { en: "A general idea: no article. Abdullah loves cricket.", bn: "সাধারণ ধারণা: article নেই। Abdullah loves cricket।" },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "the-bangla-traps",
      title: { en: "Bangla traps with the", bn: "The নিয়ে বাংলা ফাঁদ" },
      messages: [
        {
          en: "Three traps Bangladeshi learners fall into daily: **missing the** (Sun is hot), **extra the** (the Dhaka), and **the school** when you mean **going to school**.",
          bn: "বাংলাভাষীরা প্রতিদিন তিনটি ফাঁদে পড়েন: **the বাদ** (Sun is hot), **বাড়তি the** (the Dhaka), আর **স্কুলে যাওয়া** বোঝাতে **the school** বলা।",
        },
        {
          variant: "example",
          en: "Wrong: Moon is bright.\nRight: The moon is bright.\nWrong: The Dhaka is big.\nRight: Dhaka is big.\nRight: I go to school. (as a student)\nRight: The school is near. (the building)",
          bn: "ভুল: Moon is bright.\nঠিক: The moon is bright.\nভুল: The Dhaka is big.\nঠিক: Dhaka is big.\nঠিক: I go to school. (ছাত্র হিসেবে)\nঠিক: The school is near. (ভবনটি)",
        },
        {
          en: "**Go to school** means study there. **The school** means one building. Names like Dhaka and Abdullah take **no the**.",
          bn: "**Go to school** মানে পড়তে যাওয়া। **The school** মানে একটি নির্দিষ্ট ভবন। Dhaka, Abdullah-র মতো নামে **the নেই**।",
        },
        {
          variant: "remember",
          en: "One-of-a-kind: add the. Names and general ideas: no the.",
          bn: "একমাত্র জিনিস: the বসান। নাম আর সাধারণ ধারণা: the নয়।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-trap-the-1",
          prompt: { en: "Aisha studies in Class 7. Pick the natural sentence.", bn: "আয়শা সপ্তম শ্রেণিতে পড়ে। স্বাভাবিক বাক্যটি বেছে নিন।" },
          options: options(
            ["She goes to school by bus."],
            ["She goes to the school by bus."],
            ["She goes to a school by bus."],
          ),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "Aisha goes there to study. Is she pointing at one building?", bn: "আয়শা সেখানে পড়তে যায়। সে কি একটি ভবনের দিকে আঙুল তুলছে?" },
          explanation: { en: "Going to school as a student: no the. The school is only for one exact building.", bn: "ছাত্র হিসেবে স্কুলে যাওয়া: the নয়। The school শুধু একটি নির্দিষ্ট ভবন বোঝাতে।" },
          praise: PRAISE.great,
        },
        {
          id: "q-trap-the-2",
          prompt: { en: "Fix the sentence: “Moon is bright tonight.”", bn: "ঠিক করুন: “Moon is bright tonight।”" },
          options: options(
            ["A moon is bright tonight."],
            ["The moon is bright tonight."],
            ["Moon is bright tonight."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "There is only one moon in our sky. The sentence skipped its tiny word.", bn: "আমাদের আকাশে চাঁদ একটিই। বাক্যটি ছোট শব্দটি বাদ দিয়েছে।" },
          explanation: { en: "Add the before one-of-a-kind Nouns: The moon is bright.", bn: "একমাত্র Noun-এর আগে the বসান: The moon is bright।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-trap-the-3",
          prompt: { en: "Fix the sentence: “The Dhaka is a big city.”", bn: "ঠিক করুন: “The Dhaka is a big city।”" },
          options: options(
            ["Dhaka is a big city."],
            ["The Dhaka is a big city."],
            ["A Dhaka is a big city."],
          ),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "Dhaka is a name. Does a city name need a helper in front?", bn: "Dhaka একটি নাম। শহরের নামের সামনে কি সাহায্যকারী শব্দ লাগে?" },
          explanation: { en: "City names take no the: Dhaka is a big city.", bn: "শহরের নামে the নেই: Dhaka is a big city।" },
          praise: PRAISE.exactly,
        },
        {
          id: "q-trap-the-4",
          prompt: { en: "Say it about tea in general: “Bangladeshis love ___ tea.”", bn: "সাধারণভাবে চা নিয়ে বলুন: “Bangladeshis love ___ tea।”" },
          options: options(["the"], ["a"], ["(nothing)"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "All tea, any tea. Not one exact cup.", bn: "সব চা, যেকোনো চা। কোনো নির্দিষ্ট কাপ নয়।" },
          explanation: { en: "General idea: no the. Bangladeshis love tea.", bn: "সাধারণ ধারণা: the নয়। Bangladeshis love tea।" },
          praise: PRAISE.excellent,
        },
      ],
    },
    {
      id: "the-review",
      title: { en: "The review", bn: "The রিভিউ" },
      messages: [
        {
          en: "Last mix, {name}. Known? Unique? General? Choose the tiny word.",
          bn: "শেষ মিশ্রণ, {name}। জানা? একমাত্র? সাধারণ? ছোট শব্দটি বেছে নিন।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-the-rev-1",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          options: options(
            ["The Abdullah is my friend."],
            ["The Bangladesh is warm."],
            ["The Padma is a long river."],
          ),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "Person and country names take no the. Which Noun is a one-of-a-kind river?", bn: "মানুষ আর দেশের নামে the নেই। কোন Noun-টি একমাত্র নদী?" },
          explanation: { en: "The Padma is one exact river. Abdullah and Bangladesh are names, so no the.", bn: "The Padma একটি নির্দিষ্ট নদী। Abdullah আর Bangladesh নাম, তাই the নেই।" },
          praise: PRAISE.amazing,
        },
        {
          id: "q-the-rev-2",
          prompt: { en: "Abdullah bought an umbrella. ___ umbrella is blue.", bn: "Abdullah bought an umbrella। ___ umbrella is blue।" },
          options: options(["An"], ["A"], ["The"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "The umbrella was just mentioned.", bn: "ছাতাটির কথা এইমাত্র বলা হয়েছে।" },
          explanation: { en: "Second mention: The umbrella is blue.", bn: "দ্বিতীয়বার উল্লেখ: The umbrella is blue।" },
          praise: PRAISE.wellDone,
        },
      ],
    },
  ],
};
