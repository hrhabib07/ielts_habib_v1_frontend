import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, options, PRAISE, table } from "../helpers.ts";

export const A_AN_STEP: ChatLessonStep = {
  id: "level-3-step-a-an",
  missionLabel: "Level 3",
  stepLabel: "Lesson 2",
  title: { en: "A · An", bn: "A · An" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why a and an?", bn: "a আর an কেন?" },
    text: {
      en: "Bangla says আমি ছাত্র. English says I am a student. The tiny word a / an is not optional. You will learn when to use it, and how the sound of the next word picks a or an.",
      bn: "বাংলায় বলা যায় আমি ছাত্র। ইংরেজিতে বলতে হয় I am a student। a / an ছোট হলেও বাদ দেওয়া যায় না। কখন লাগে আর পরের শব্দের উচ্চারণ কীভাবে a বা an ঠিক করে, তা শিখবেন।",
    },
  },
  chunks: [
    {
      id: "what-is-article",
      title: { en: "What is an article?", bn: "Article কী?" },
      messages: [
        {
          en: "Abdullah texts Yusuf: “I have bike.” Yusuf replies: “A bike? Which bike? 😄”",
          bn: "আবদুল্লাহ ইউসুফকে লিখল: “I have bike।” ইউসুফ উত্তর দিল: “A bike? কোন বাইক? 😄”",
        },
        {
          en: "English wants a tiny word before most Nouns. These tiny words are called **articles**: **a**, **an**, **the**.",
          bn: "ইংরেজি বেশিরভাগ Noun-এর আগে একটি ছোট শব্দ চায়। এই ছোট শব্দগুলোর নাম **article**: **a**, **an**, **the**।",
        },
        {
          variant: "example",
          en: "Abdullah has a bike.\nYusuf eats an apple.",
          bn: "আবদুল্লাহর একটি বাইক আছে।\nইউসুফ একটি আপেল খায়।",
          glosses: [
            { text: "a", bn: "একটি", focus: true },
            { text: "bike", bn: "বাইক" },
            { text: "an", bn: "একটি", focus: true },
            { text: "apple", bn: "আপেল" },
          ],
        },
        {
          en: "**A** and **an** mean **one**, not any special one. Bangla often shows this with একটি or একজন.",
          bn: "**A** আর **an** মানে **একটি**, বিশেষ কোনোটি নয়। বাংলায় এটি প্রায়ই একটি বা একজন দিয়ে বোঝানো হয়।",
        },
        {
          variant: "remember",
          en: "Articles sit before a Noun: a bike, an apple, the bus.",
          bn: "Article বসে Noun-এর আগে: a bike, an apple, the bus।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-art-1",
          prompt: { en: "Which word is an article?", bn: "কোন শব্দটি article?" },
          sentence: "Aisha has a new phone.",
          options: options(["Aisha"], ["a"], ["phone"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Find the tiny helper that stands before the describing word and the Noun.", bn: "বর্ণনার শব্দ আর Noun-এর আগে বসা ছোট সাহায্যকারী শব্দটি খুঁজুন।" },
          explanation: {
            en: "A is an article. It sits before the Noun phrase new phone.",
            bn: "A একটি article। এটি Noun-এর অংশ new phone-এর আগে বসেছে।",
          },
          praise: PRAISE.correct,
        },
        {
          id: "q-art-2",
          prompt: { en: "Where does an article usually sit?", bn: "Article সাধারণত কোথায় বসে?" },
          options: options(
            ["After the Verb", "Verb-এর পরে"],
            ["Right before a Noun, or before the word that describes it", "ঠিক Noun-এর আগে, বা তাকে বর্ণনা করা শব্দের আগে"],
            ["At the end of the sentence", "বাক্যের শেষে"],
          ),
          correctOptionId: "b",
          hint: { en: "Think of a bike, an apple, the bus. What comes right after the tiny word?", bn: "a bike, an apple, the bus ভাবুন। ছোট শব্দটির ঠিক পরে কী আসে?" },
          explanation: {
            en: "Articles open the Noun phrase: a bike, a red bike.",
            bn: "Article Noun phrase শুরু করে: a bike, a red bike।",
          },
          praise: PRAISE.right,
        },
      ],
    },
    {
      id: "a-vs-an",
      title: { en: "A or An?", bn: "A নাকি An?" },
      messages: [
        {
          en: "Yusuf: “Is it a apple or an apple?” Abdullah: “Say it out loud. Your mouth decides!”",
          bn: "ইউসুফ: “a apple নাকি an apple?” আবদুল্লাহ: “জোরে বলে দেখুন। আপনার মুখই ঠিক করে দেবে!”",
        },
        {
          en: "The rule is about **sound**, not spelling. **Vowel sound** (a, e, i, o, u sounds) → **an**. **Consonant sound** → **a**.",
          bn: "নিয়মটি **উচ্চারণের**, বানানের নয়। **Vowel sound** (a, e, i, o, u-এর শব্দ) → **an**। **Consonant sound** → **a**।",
        },
        {
          variant: "example",
          en: "Sound chart",
          bn: "উচ্চারণের ছক",
          table: table(
            [
              { en: "Vowel sound → an", bn: "Vowel sound → an" },
              { en: "Consonant sound → a", bn: "Consonant sound → a" },
            ],
            [
              ["an apple", "a book"],
              ["an egg", "a rickshaw"],
              ["an umbrella", "a uniform"],
              ["an hour", "a university"],
            ],
          ),
        },
        {
          en: "Careful! **Hour** starts with the letter h, but you hear **our**: a vowel sound, so **an hour**. **University** starts with the letter u, but you hear **yoo**: a consonant sound, so **a university**.",
          bn: "সাবধান! **Hour** শুরু হয় h দিয়ে, কিন্তু শোনা যায় **our**: vowel sound, তাই **an hour**। **University** শুরু হয় u দিয়ে, কিন্তু শোনা যায় **ইউ**: consonant sound, তাই **a university**।",
        },
        {
          variant: "remember",
          en: "Listen to the first sound, not the first letter.",
          bn: "প্রথম অক্ষর নয়, প্রথম শব্দটি শুনুন।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-aan-1",
          prompt: { en: "Abdullah eats ___ orange every morning.", bn: "Abdullah প্রতিদিন সকালে ___ orange খায়।" },
          options: options(["a"], ["an"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Say the next word slowly. Does it begin with a vowel sound?", bn: "পরের শব্দটি ধীরে বলুন। এটি কি vowel sound দিয়ে শুরু?" },
          explanation: { en: "Orange starts with the vowel sound o: an orange.", bn: "Orange শুরু হয় vowel sound o দিয়ে: an orange।" },
          praise: PRAISE.great,
        },
        {
          id: "q-aan-2",
          prompt: { en: "Aisha studies at ___ university in Dhaka.", bn: "আয়শা ঢাকার ___ university-তে পড়ে।" },
          options: options(["a"], ["an"]),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "Do not trust the letter u. What do you actually hear first?", bn: "u অক্ষরের ওপর ভরসা করবেন না। আসলে প্রথমে কী শোনা যায়?" },
          explanation: { en: "University starts with the sound yoo, a consonant sound: a university.", bn: "University শুরু হয় ইউ শব্দে, এটি consonant sound: a university।" },
          praise: PRAISE.excellent,
        },
        {
          id: "q-aan-3",
          prompt: { en: "Wait for me. I will be there in ___ hour.", bn: "আমার জন্য অপেক্ষা করুন। আমি ___ hour-এর মধ্যে পৌঁছাব।" },
          options: options(["a"], ["an"], ["the"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "The letter h is silent here. What sound starts the word?", bn: "এখানে h শোনা যায় না। শব্দটি কোন শব্দ দিয়ে শুরু?" },
          explanation: { en: "Hour sounds like our, a vowel sound: an hour.", bn: "Hour শোনা যায় our-এর মতো, vowel sound: an hour।" },
          praise: PRAISE.wellDone,
        },
        {
          id: "q-aan-4",
          prompt: { en: "Which phrase is correct?", bn: "কোন phrase-টি সঠিক?" },
          options: options(["a umbrella"], ["an umbrella"], ["an uniform"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Say both words out loud. One starts with uh, the other with yoo.", bn: "দুটি শব্দই জোরে বলুন। একটি শুরু হয় আ দিয়ে, অন্যটি ইউ দিয়ে।" },
          explanation: {
            en: "Umbrella starts with a vowel sound: an umbrella. Uniform starts with yoo: a uniform.",
            bn: "Umbrella শুরু হয় vowel sound দিয়ে: an umbrella। Uniform শুরু হয় ইউ দিয়ে: a uniform।",
          },
          praise: PRAISE.exactly,
        },
      ],
    },
    {
      id: "a-an-jobs",
      title: { en: "Jobs and one-of-many", bn: "পেশা আর অনেকের মধ্যে একটি" },
      messages: [
        {
          en: "Bangla: আমি ছাত্র. English trap: **I am student**. Native speakers wince! 😅",
          bn: "বাংলা: আমি ছাত্র। ইংরেজির ফাঁদ: **I am student**। ইংরেজিভাষীরা এতে চমকে যান! 😅",
        },
        {
          variant: "example",
          en: "I am a student.\nMy father is a driver.\nMy sister is an engineer.",
          bn: "I am a student.\nMy father is a driver.\nMy sister is an engineer.",
        },
        {
          en: "A job is one of many people with that job. So we say **a / an + job** after **am / is / are**.",
          bn: "একটি পেশা মানে ওই পেশার অনেক মানুষের একজন। তাই **am / is / are**-এর পরে বলি **a / an + পেশা**।",
        },
        {
          en: "One more twist: **a / an follows the very next word**. A big apple. An old bus. The describing word picks it!",
          bn: "আরেকটি মোড়: **a / an পরের শব্দ দেখেই বসে**। a big apple। an old bus। বর্ণনার শব্দটিই ঠিক করে দেয়!",
        },
        {
          variant: "remember",
          en: "I am a student. She is an engineer. Check the very next word.",
          bn: "I am a student. She is an engineer। ঠিক পরের শব্দটি দেখুন।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-job-1",
          prompt: { en: "Abdullah's father is ___ engineer.", bn: "আবদুল্লাহর বাবা একজন ___ engineer।" },
          options: options(["a"], ["an"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "A job needs a / an. Now listen to the first sound of the job.", bn: "পেশার আগে a / an লাগে। এবার পেশার প্রথম শব্দটি শুনুন।" },
          explanation: { en: "Engineer starts with the vowel sound e: an engineer.", bn: "Engineer শুরু হয় vowel sound e দিয়ে: an engineer।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-job-2",
          prompt: { en: "Abdullah texts: “I am student.” Fix it.", bn: "Abdullah লিখেছে: “I am student।” ঠিক করুন।" },
          options: options(["I am a student."], ["I am an student."], ["I a student am."]),
          englishOptions: true,
          correctOptionId: "a",
          hint: { en: "Student starts with a consonant sound. And the job still needs its tiny word.", bn: "Student শুরু হয় consonant sound দিয়ে। আর পেশার সামনে ছোট শব্দটি তবু লাগে।" },
          explanation: { en: "I am a student. Never drop a / an before a job.", bn: "I am a student। পেশার আগে a / an কখনো বাদ দেবেন না।" },
          praise: PRAISE.great,
        },
        {
          id: "q-job-3",
          prompt: { en: "Which pair is correct?", bn: "কোন জোড়াটি সঠিক?" },
          options: options(
            ["a old bus, an new bus"],
            ["an old bus, a new bus"],
            ["an old bus, an new bus"],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Bus does not decide. The word right after a / an does.", bn: "Bus ঠিক করে না। a / an-এর ঠিক পরের শব্দটিই ঠিক করে।" },
          explanation: { en: "Old has a vowel sound: an old bus. New has a consonant sound: a new bus.", bn: "Old-এ vowel sound: an old bus। New-তে consonant sound: a new bus।" },
          praise: PRAISE.excellent,
        },
      ],
    },
    {
      id: "zero-article-taste",
      title: { en: "When we skip a / an", bn: "কখন a / an লাগে না" },
      messages: [
        {
          en: "Light rule, {name}: **a / an means one**. So you cannot put it before **many** things, or before stuff you cannot count one by one.",
          bn: "সহজ নিয়ম, {name}: **a / an মানে একটি**। তাই **অনেকগুলো** জিনিসের আগে বা এক এক করে গোনা যায় না এমন জিনিসের আগে এটি বসে না।",
        },
        {
          variant: "example",
          en: "Teachers help students.\nTea is hot.\nI like mangoes.",
          bn: "Teachers help students.\nTea is hot.\nI like mangoes.",
        },
        {
          en: "Plural Nouns (teachers, mangoes) and stuff like tea or rice do not take **a / an**.",
          bn: "Plural Noun (teachers, mangoes) আর tea, rice-এর মতো জিনিসের আগে **a / an** বসে না।",
        },
        {
          variant: "remember",
          en: "a / an = one countable thing. Many things or tea and rice: no a / an.",
          bn: "a / an = একটি গোনা যায় এমন জিনিস। অনেক জিনিস বা tea, rice: a / an নয়।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-zero-1",
          prompt: { en: "Pick the correct sentence.", bn: "সঠিক বাক্যটি বেছে নিন।" },
          options: options(
            ["A teachers help students."],
            ["Teachers help students."],
            ["An teachers help students."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Teachers is more than one. Can a / an mean one here?", bn: "Teachers একাধিক। এখানে কি a / an মানে একটি চলে?" },
          explanation: { en: "Plural Nouns do not take a / an: Teachers help students.", bn: "Plural Noun-এর আগে a / an বসে না: Teachers help students।" },
          praise: PRAISE.correct,
        },
        {
          id: "q-zero-2",
          prompt: { en: "Aisha says: I like ___ mangoes.", bn: "আয়শা বলে: I like ___ mangoes।" },
          options: options(["a"], ["an"], ["(nothing)"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "Mangoes is a Plural Noun, and Aisha means mangoes in general.", bn: "Mangoes একটি Plural Noun, আর আয়শা সাধারণভাবে আম বোঝাচ্ছে।" },
          explanation: { en: "No article before a general Plural: I like mangoes.", bn: "সাধারণ Plural-এর আগে article নেই: I like mangoes।" },
          praise: PRAISE.right,
        },
        {
          id: "q-zero-3",
          prompt: { en: "Which Noun can take a / an?", bn: "কোন Noun-এর আগে a / an বসতে পারে?" },
          options: options(["rice"], ["mangoes"], ["book"]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "Can you say one of it, as a single thing you can count?", bn: "আপনি কি এটিকে একটি গোনা যায় এমন জিনিস হিসেবে বলতে পারেন?" },
          explanation: { en: "A book is one countable thing. Rice is not counted one by one, and mangoes is Plural.", bn: "Book একটি গোনা যায় এমন জিনিস। Rice এক এক করে গোনা হয় না, আর mangoes Plural।" },
          praise: PRAISE.wellDone,
        },
      ],
    },
    {
      id: "a-an-review",
      title: { en: "A · An review", bn: "A · An রিভিউ" },
      messages: [
        {
          en: "Last mix before the game. One Bangla trap: **একটি / একজন** often needs **a / an**, but **don't** add it before plurals.",
          bn: "গেইমের আগে শেষ মিশ্রণ। একটি বাংলা ফাঁদ: **একটি / একজন**-এর জন্য প্রায়ই **a / an** লাগে, কিন্তু Plural-এর আগে **বসাবেন না**।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-aan-rev-1",
          prompt: { en: "Pick the English for: আমার একটি ছোট বোন আছে।", bn: "ইংরেজি বেছে নিন: আমার একটি ছোট বোন আছে।" },
          options: options(["I have little sister."], ["I have an little sister."], ["I have a little sister."]),
          englishOptions: true,
          correctOptionId: "c",
          hint: { en: "একটি becomes a tiny word. Then check the very next word: little.", bn: "একটি হয়ে যায় একটি ছোট শব্দ। তারপর ঠিক পরের শব্দ little দেখুন।" },
          explanation: { en: "Little starts with a consonant sound: a little sister.", bn: "Little শুরু হয় consonant sound দিয়ে: a little sister।" },
          praise: PRAISE.great,
        },
        {
          id: "q-aan-rev-2",
          prompt: { en: "She is ___ English teacher.", bn: "তিনি একজন ___ English teacher।" },
          options: options(["a"], ["an"]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Look at the next word, not at teacher.", bn: "teacher নয়, পরের শব্দ দেখুন।" },
          explanation: { en: "English starts with the vowel sound e: an English teacher.", bn: "English শুরু হয় vowel sound e দিয়ে: an English teacher।" },
          praise: PRAISE.exactly,
        },
        {
          id: "q-aan-rev-3",
          prompt: { en: "Which sentence has a mistake?", bn: "কোন বাক্যে ভুল আছে?" },
          options: options(["Abdullah eats an orange."], ["Aisha has a umbrella."], ["They are students."]),
          englishOptions: true,
          correctOptionId: "b",
          hint: { en: "Say each Noun phrase out loud. Which one sounds wrong?", bn: "প্রতিটি Noun phrase জোরে বলুন। কোনটি ভুল শোনায়?" },
          explanation: { en: "Umbrella starts with a vowel sound: an umbrella.", bn: "Umbrella শুরু হয় vowel sound দিয়ে: an umbrella।" },
          praise: PRAISE.amazing,
        },
      ],
    },
  ],
};
