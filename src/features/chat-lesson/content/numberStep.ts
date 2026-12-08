import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
// Relative `.ts` import so the Node audio/export scripts can load this file directly.
import { COLUMNS, LETS_TEST, options, PRAISE, table, vocab } from "./helpers.ts";

const SINGULAR = { en: "Singular Number", bn: "একবচন" };
const PLURAL = { en: "Plural Number", bn: "বহুবচন" };
const WRONG = { en: "Wrong", bn: "ভুল" };
const CORRECT = { en: "Correct", bn: "সঠিক" };
const NEVER_SAY = { en: "Never say", bn: "কখনো বলবেন না" };
const WORD = { en: "Word", bn: "শব্দ" };

/**
 * Number topic · 5 notes (was 9). Rhythm: note → quiz → practice game × 4, then a short review quiz.
 * Paired games: number-basics → count-build · making-plurals → plural-machine ·
 * numbers-need-plurals → bangla-trap · no-plural → bazar-list.
 */
export const NUMBER_STEP: ChatLessonStep = {
  id: "level-1-step-4-number",
  missionLabel: "Level 1",
  stepLabel: "Lesson 3",
  title: { en: "Number", bn: "নাম্বার" },
  guideName: "Gamlish",
  chunks: [
    {
      id: "number-basics",
      title: { en: "Number · one or many", bn: "Number · এক নাকি অনেক" },
      messages: [
        {
          en: "{name}, the **Subject** says who or what. **Number** says **how many**: one, or more than one.",
          bn: "{name}, **Subject** বলে কে বা কী। **Number** বলে **কতজন / কয়টি**: এক, নাকি একাধিক।",
        },
        {
          variant: "example",
          en: "The boy plays football. → one boy (Singular)\nThe boys play football. → more than one (Plural)",
          bn: "The boy plays football. → একজন (Singular)\nThe boys play football. → একাধিক (Plural)",
        },
        {
          en: "**Singular** = one. **Plural** = more than one.",
          bn: "**Singular** = একজন বা একটি। **Plural** = একাধিক।",
          table: table(
            [COLUMNS.english, COLUMNS.bangla],
            [
              ["The boy / A book / My friend", "Singular · এক"],
              ["The boys / Two books / My friends", "Plural · একাধিক"],
            ],
          ),
        },
        {
          variant: "remember",
          en: "**Number** = one or more than one. Singular ↔ Plural.",
          bn: "**Number** = এক নাকি একাধিক। Singular ↔ Plural।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-number-girl",
          prompt: {
            en: "How many people does the Subject refer to?",
            bn: "Subject কতজন ব্যক্তিকে বোঝায়?",
          },
          sentence: "The girl reads a book.",
          sentenceGlosses: [
            { text: "The girl", bn: "মেয়েটি", focus: true },
            { text: "reads", bn: "পড়ে" },
            { text: "a book", bn: "একটি বই" },
          ],
          options: options(
            ["One person", "একজন ব্যক্তি"],
            ["More than one person", "একাধিক ব্যক্তি"],
            ["No person", "কোনো ব্যক্তি নয়"],
          ),
          correctOptionId: "a",
          praise: PRAISE.correct,
          hint: {
            en: "Look at the highlighted Subject. Is it one girl or many?",
            bn: "হাইলাইট করা Subject দেখুন। একজন মেয়ে, নাকি অনেকজন?",
          },
          explanation: {
            en: "“The girl” refers to one person.",
            bn: "“The girl” একজন ব্যক্তিকে বোঝায়।",
          },
        },
        {
          id: "q-number-which-plural",
          prompt: { en: "Which Subject is Plural?", bn: "কোন Subject-টি Plural?" },
          options: options(["The teacher", "শিক্ষকটি"], ["My brothers", "আমার ভাইয়েরা"], ["A cat", "একটি বিড়াল"]),
          englishOptions: true,
          correctOptionId: "b",
          praise: PRAISE.correct,
          hint: {
            en: "Plural means more than one. Look for the -s at the end.",
            bn: "Plural মানে একাধিক। কোনটার শেষে -s আছে, খুঁজুন।",
          },
          explanation: {
            en: "“My brothers” refers to more than one person.",
            bn: "“My brothers” একাধিক ব্যক্তিকে বোঝায়।",
          },
        },
        {
          id: "q-number-two-dogs",
          prompt: {
            en: "What is the Number of the Subject?",
            bn: "Subject-এর Number কী?",
          },
          sentence: "Two birds play in the garden.",
          sentenceGlosses: [
            { text: "Two dogs", bn: "দুটি কুকুর", focus: true },
            { text: "play", bn: "খেলে" },
            { text: "in the garden", bn: "বাগানে" },
          ],
          options: options([SINGULAR.en, SINGULAR.bn], [PLURAL.en, PLURAL.bn]),
          englishOptions: true,
          correctOptionId: "b",
          praise: PRAISE.great,
          hint: {
            en: "“Two” dogs. Is two one, or more than one?",
            bn: "“Two” মানে দুটি। দুটি কি একটি, নাকি একাধিক?",
          },
          explanation: {
            en: "“Two dogs” refers to more than one dog.",
            bn: "“Two dogs” একাধিক কুকুরকে বোঝায়।",
          },
        },
      ],
    },
    {
      id: "making-plurals",
      title: { en: "Making Plurals", bn: "Plural বানানো" },
      messages: [
        {
          en: "Most words add **-s** or **-es**. Some change spelling. A few stay the same.",
          bn: "বেশিরভাগ শব্দে **-s** বা **-es** যোগ হয়। কিছু শব্দের বানান বদলায়। কয়েকটি একই থাকে।",
        },
        {
          en: "**Usually add -s.** After **-s, -ss, -sh, -ch, -x** or **-z**, add **-es**.",
          bn: "**সাধারণত -s।** শেষে **-s, -ss, -sh, -ch, -x** বা **-z** থাকলে **-es**।",
          table: table(
            [COLUMNS.singular, COLUMNS.plural],
            [
              ["book / pen / ball", "books / pens / balls"],
              ["class / dish / box", "classes / dishes / boxes"],
            ],
          ),
        },
        {
          en: "**Consonant + y** → change y to i + **-es** (baby → babies). **Vowel + y** → just **-s** (boy → boys).",
          bn: "**Consonant + y** → y-কে i করে **-es** (baby → babies)। **Vowel + y** → শুধু **-s** (boy → boys)।",
        },
        {
          en: "**Special:** man → men, child → children, person → people. **Same:** one sheep, ten sheep.",
          bn: "**বিশেষ:** man → men, child → children, person → people। **একই:** one sheep, ten sheep।",
        },
        {
          variant: "remember",
          en: "-s / -es · y→ies · special words · sheep/fish stay the same.",
          bn: "-s / -es · y→ies · বিশেষ শব্দ · sheep/fish একই থাকে।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-number-pens",
          prompt: {
            en: "Which word means more than one pen?",
            bn: "একাধিক কলম বোঝাতে কোন শব্দটি?",
          },
          options: options(["pens"], ["pen"], ["one pen"]),
          englishOptions: true,
          correctOptionId: "a",
          praise: PRAISE.correct,
          hint: {
            en: "More than one usually ends with -s.",
            bn: "একাধিক বোঝাতে সাধারণত শেষে -s থাকে।",
          },
          explanation: {
            en: "We add -s to “pen” to make “pens.”",
            bn: "“Pen”-এর শেষে -s যোগ করলে “pens” হয়।",
          },
        },
        {
          id: "q-number-plural-box",
          prompt: { en: "Which word is correct for more than one box?", bn: "একাধিক box বোঝাতে কোনটি সঠিক?" },
          options: options(["boxs"], ["boxes"], ["box"]),
          englishOptions: true,
          correctOptionId: "b",
          praise: PRAISE.wellDone,
          hint: { en: "“Box” ends in -x.", bn: "“Box”-এর শেষে -x।" },
          explanation: {
            en: "“Box” ends in -x, so we add -es.",
            bn: "“Box”-এর শেষে -x আছে, তাই -es যোগ হয়।",
          },
        },
        {
          id: "q-number-baby",
          prompt: { en: "What is the Plural of “baby”?", bn: "“Baby”-এর Plural কোনটি?" },
          options: options(["babys"], ["babyes"], ["babies"]),
          englishOptions: true,
          correctOptionId: "c",
          praise: PRAISE.great,
          hint: { en: "Look before the -y: “b” is a consonant.", bn: "y-এর আগে “b” · Consonant।" },
          explanation: {
            en: "Consonant + y: change y to i and add -es → babies.",
            bn: "Consonant + y: y-কে i করে -es → babies।",
          },
        },
        {
          id: "q-number-child",
          prompt: { en: "What is the Plural of “child”?", bn: "“Child”-এর Plural কোনটি?" },
          options: options(["children"], ["childs"], ["childrens"]),
          englishOptions: true,
          correctOptionId: "a",
          praise: PRAISE.exactly,
          hint: {
            en: "It is a special word. It does not add -s.",
            bn: "বিশেষ শব্দ। এতে -s যোগ হয় না।",
          },
          explanation: {
            en: "“Child” becomes “children.” Never say “childrens.”",
            bn: "“Child” → “children”। কখনো “childrens” নয়।",
          },
        },
      ],
    },
    {
      id: "numbers-need-plurals",
      title: { en: "Numbers need Plurals", bn: "সংখ্যার পরে Plural" },
      messages: [
        {
          en: "In Bangla: **দুই ভাই** · the word does not change. In English it **must** change after two or more.",
          bn: "বাংলায়: **দুই ভাই** · শব্দ বদলায় না। ইংরেজিতে দুই বা বেশির পরে শব্দ **বদলাতেই** হবে।",
          table: table(
            [WRONG, CORRECT, COLUMNS.bangla],
            [
              ["two brother", "two brothers", "দুই ভাই"],
              ["many student", "many students", "অনেক ছাত্র"],
              ["three book", "three books", "তিনটি বই"],
            ],
            [0],
          ),
        },
        {
          en: "With **a**, **an** or **one**, keep **Singular**: one pen, a book.",
          bn: "**a**, **an** বা **one** থাকলে **Singular**: one pen, a book।",
        },
        {
          variant: "remember",
          en: "**One** = Singular. **Two or more** = Plural.",
          bn: "**One** = Singular। **দুই বা বেশি** = Plural।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-number-two-brothers",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          sourceBn: "আমার দুই ভাই আছে।",
          vocabulary: vocab(["my", "আমার"], ["two", "দুই"], ["brothers", "ভাই"], ["have", "আছে"]),
          options: options(["I have two brothers."], ["I have two brother."], ["I have twos brother."]),
          englishOptions: true,
          correctOptionId: "a",
          praise: PRAISE.correct,
          hint: { en: "After “two”, the word must be Plural.", bn: "“two”-এর পরে Plural লাগবে।" },
          explanation: {
            en: "“Two” means more than one, so “brother” becomes “brothers.”",
            bn: "“Two” মানে একাধিক, তাই “brothers”।",
          },
        },
        {
          id: "q-number-many-students",
          prompt: {
            en: "Fill in the blank: Many ___ learn English here.",
            bn: "শূন্যস্থান: Many ___ learn English here.",
          },
          options: options(["student"], ["studentes"], ["students"]),
          englishOptions: true,
          correctOptionId: "c",
          praise: PRAISE.great,
          hint: { en: "“Many” means more than one.", bn: "“Many” মানে একাধিক।" },
          explanation: {
            en: "After “many”, use the Plural: “students.”",
            bn: "“many”-এর পরে Plural: “students”।",
          },
        },
        {
          id: "q-number-one-pen",
          prompt: { en: "Which one is correct?", bn: "কোনটি সঠিক?" },
          options: options(["one pens"], ["one pen"], ["a books"]),
          englishOptions: true,
          correctOptionId: "b",
          praise: PRAISE.wellDone,
          hint: {
            en: "With “one” or “a”, keep the word Singular.",
            bn: "“one” বা “a” থাকলে Singular রাখুন।",
          },
          explanation: {
            en: "“One” means just one, so we say “one pen.”",
            bn: "“One” মানে একটি, তাই “one pen”।",
          },
        },
      ],
    },
    {
      id: "no-plural",
      title: { en: "Words with no Plural", bn: "যেসব শব্দের Plural নেই" },
      messages: [
        {
          en: "Some things **cannot be counted** one by one (water, rice). These words have **no Plural**. Never add -s.",
          bn: "কিছু জিনিস এক-দুই করে গোনা যায় না (পানি, চাল)। এদের **Plural নেই**। কখনো -s যোগ করবেন না।",
          table: table(
            [WORD, COLUMNS.bangla, NEVER_SAY],
            [
              ["water", "পানি", "waters"],
              ["rice", "ভাত, চাল", "rices"],
              ["money", "টাকা", "moneys"],
              ["homework", "বাড়ির কাজ", "homeworks"],
              ["information", "তথ্য", "informations"],
              ["advice", "পরামর্শ", "advices"],
            ],
            [2],
          ),
        },
        {
          variant: "example",
          en: "My teacher gives me good advice.",
          bn: "আমার শিক্ষক আমাকে ভালো পরামর্শ দেন।",
        },
        {
          variant: "remember",
          en: "Water, rice, money, homework, information, advice: **no Plural**.",
          bn: "Water, rice, money, homework, information, advice: **Plural নেই**।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-number-homework",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          sourceBn: "আজ আমার অনেক বাড়ির কাজ আছে।",
          vocabulary: vocab(
            ["today", "আজ"],
            ["my", "আমার"],
            ["a lot of", "অনেক"],
            ["homework", "বাড়ির কাজ"],
            ["have", "আছে"],
          ),
          options: options(
            ["I have a lot of homeworks today."],
            ["I have a lot of homeworkes today."],
            ["I have a lot of homework today."],
          ),
          englishOptions: true,
          correctOptionId: "c",
          praise: PRAISE.correct,
          hint: { en: "Can you count homework one by one?", bn: "বাড়ির কাজ কি এক-দুই করে গোনা যায়?" },
          explanation: {
            en: "“Homework” has no Plural. Never say “homeworks.”",
            bn: "“Homework”-এর Plural নেই। “homeworks” ভুল।",
          },
        },
        {
          id: "q-number-information",
          prompt: { en: "Which one is correct?", bn: "কোনটি সঠিক?" },
          options: options(["useful information"], ["useful informations"], ["useful informationes"]),
          englishOptions: true,
          correctOptionId: "a",
          praise: PRAISE.excellent,
          hint: {
            en: "Information is like water: we don't count it.",
            bn: "Information পানির মতো: গোনা হয় না।",
          },
          explanation: { en: "“Information” has no Plural.", bn: "“Information”-এর Plural নেই।" },
        },
      ],
    },
    {
      id: "number-review",
      title: { en: "Number review", bn: "Number রিভিউ" },
      messages: [
        {
          en: "Quick wrap: **Number** = one or many. Add **-s/-es**, watch **y** and **special** words, use Plural after **two+**, and never pluralise **water/homework**.",
          bn: "সংক্ষেপে: **Number** = এক নাকি অনেক। **-s/-es**, **y** ও **বিশেষ** শব্দ, **দুই+**-এর পরে Plural, আর **water/homework**-এ -s নয়।",
        },
        LETS_TEST,
      ],
      questions: [
        {
          id: "q-number-review-what",
          prompt: {
            en: "What does Number tell us about a Subject?",
            bn: "Number Subject সম্পর্কে কী জানায়?",
          },
          options: options(
            ["The action in a sentence", "বাক্যের কাজ"],
            ["How many people or things the Subject refers to", "Subject কতজন / কয়টিকে বোঝায়"],
            ["The place where an action happens", "কাজ কোথায় ঘটে"],
          ),
          correctOptionId: "b",
          praise: PRAISE.correct,
          hint: {
            en: "Number is about counting: one, or more than one?",
            bn: "Number মানে গোনা: এক, নাকি একাধিক?",
          },
          explanation: {
            en: "Number tells us whether a Subject refers to one or more than one.",
            bn: "Number বলে Subject এক নাকি একাধিক।",
          },
        },
        {
          id: "q-number-review-watch",
          prompt: {
            en: "Which word is the correct Plural of “watch”?",
            bn: "“Watch”-এর সঠিক Plural কোনটি?",
          },
          options: options(["watches"], ["watchs"], ["watch"]),
          englishOptions: true,
          correctOptionId: "a",
          praise: PRAISE.correct,
          hint: { en: "“Watch” ends in -ch.", bn: "“Watch”-এর শেষে -ch।" },
          explanation: {
            en: "“Watch” ends in -ch, so we add -es.",
            bn: "“Watch”-এর শেষে -ch, তাই -es।",
          },
        },
        {
          id: "q-number-review-two-books",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          sourceBn: "আমার দুটি বই আছে।",
          vocabulary: vocab(["my", "আমার"], ["two", "দুটি"], ["books", "বই"], ["have", "আছে"]),
          options: options(["I have two book."], ["I have a books."], ["I have two books."]),
          englishOptions: true,
          correctOptionId: "c",
          praise: PRAISE.great,
          hint: { en: "Two is more than one.", bn: "দুই মানে একাধিক।" },
          explanation: {
            en: "After “two”, use the Plural: “two books.”",
            bn: "“two”-এর পরে Plural: “two books”।",
          },
        },
        {
          id: "q-number-review-children",
          prompt: { en: "Which sentence is correct?", bn: "কোন বাক্যটি সঠিক?" },
          sourceBn: "শিশুরা মাঠে খেলে।",
          vocabulary: vocab(
            ["The children", "শিশুরা"],
            ["in the field", "মাঠে"],
            ["play", "খেলে"],
          ),
          options: options(
            ["The childrens play in the field."],
            ["The children play in the field."],
            ["The childs play in the field."],
          ),
          englishOptions: true,
          correctOptionId: "b",
          praise: PRAISE.amazing,
          hint: { en: "“Child” is a special word.", bn: "“Child” বিশেষ শব্দ।" },
          explanation: {
            en: "“Children” is already Plural, so it never takes -s.",
            bn: "“Children” আগে থেকেই Plural।",
          },
        },
      ],
    },
  ],
};
