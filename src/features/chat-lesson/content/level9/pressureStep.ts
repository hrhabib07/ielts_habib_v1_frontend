import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, PRAISE, table } from "../helpers.ts";
import { bi, mcq } from "./mcq.ts";

export const PRESSURE_STEP: ChatLessonStep = {
  id: "level-9-step-pressure",
  missionLabel: "Level 9",
  stepLabel: "Lesson 5",
  title: { en: "Pressure Traps", bn: "প্রেশার ফাঁদ" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why Pressure Traps?", bn: "Pressure Traps কেন?" },
    text: {
      en: "When the clock is running, Bangla habits creep back. Stories slip into the present, finished times meet have, and if meets will. These traps are small, common and easy to fix once you know them. Learn them, then play the Pressure Playground.",
      bn: "ঘড়ি চলতে থাকলে বাংলার অভ্যাস ফিরে আসে। গল্প present-এ পিছলে যায়, শেষ হওয়া সময়ের সঙ্গে have বসে, আর if-এর সঙ্গে will বসে। এই ফাঁদগুলো ছোট, চেনা আর জানলে সহজেই ঠিক করা যায়। এগুলো শিখুন, তারপর Pressure Playground খেলুন।",
    },
  },
  chunks: [
    {
      id: "story-slip",
      title: { en: "Story slips to present", bn: "গল্প present-এ পিছলে যায়" },
      messages: [
        {
          en: "Bangla storytellers often say past events in the present: **আবদুল্লাহ দরজা খুলল, তারপর ঘরে ঢোকে**. In English this is the **story slip**: “Abdullah opened the door, then he **enters** the room.” Once the story is past, keep it past.",
          bn: "বাংলায় গল্পকাররা অতীতের ঘটনা প্রায়ই present-এ বলেন: **আবদুল্লাহ দরজা খুলল, তারপর ঘরে ঢোকে**। ইংরেজিতে এটিই **story slip**: “Abdullah opened the door, then he **enters** the room।” গল্প অতীতে শুরু হলে অতীতেই রাখুন।",
        },
        {
          variant: "example",
          en: "Slip and fix",
          bn: "ভুল আর ঠিক",
          table: table(
            [
              { en: "Slip", bn: "ভুল" },
              { en: "Fixed", bn: "ঠিক" },
            ],
            [
              ["Abdullah opened the door, then he enters the room.", "Abdullah opened the door, then he entered the room."],
              ["Last night it rains, so we stay home.", "Last night it rained, so we stayed home."],
              ["Then it started to rain and we run into a shop.", "Then it started to rain and we ran into a shop."],
            ],
            [0],
          ),
        },
        {
          en: "Quick check: read the **last time word** you used. If it was **last night, then, yesterday**, every Verb that follows is past until you say **now, today, these days**.",
          bn: "দ্রুত পরীক্ষা: সবশেষ ব্যবহার করা **সময়ের শব্দ** দেখুন। সেটি **last night, then, yesterday** হলে এর পরের প্রতিটি Verb অতীত, যতক্ষণ না **now, today, these days** বলছেন।",
        },
        {
          variant: "remember",
          en: "Story in the past stays in the past until you say now.",
          bn: "অতীতের গল্প অতীতেই থাকে, যতক্ষণ না now বলছেন।",
        },
        LETS_TEST,
      ],
      questions: [
        mcq({
          id: "q-ss-1",
          prompt: bi("Which line keeps the story in the past?", "কোন লাইনটি গল্প অতীতে রেখেছে?"),
          choices: [
            ["Abdullah opened the door, then he entered the room."],
            ["Abdullah opened the door, then he enters the room."],
            ["Abdullah opened the door, then he has entered the room."],
          ],
          english: true,
          answer: "a",
          hint: bi("Opened is past. What should entered match?", "Opened অতীত। entered কীসের সঙ্গে মিলবে?"),
          why: bi("Both story events are past: opened, entered.", "দুটি গল্পের ঘটনাই অতীত: opened, entered।"),
          praise: PRAISE.great,
        }),
        mcq({
          id: "q-ss-2",
          prompt: bi("Last night it ___ heavily, so we stayed home.", "গত রাতে ভারি বৃষ্টি হয়েছিল, তাই আমরা বাসায় ছিলাম: Last night it ___ heavily, so we stayed home. (rain)"),
          choices: [["rained"], ["rains"], ["has rained"]],
          english: true,
          answer: "a",
          hint: bi("Last night and stayed are both past.", "Last night আর stayed দুটিই অতীত।"),
          why: bi("Last night is closed: rained.", "Last night বন্ধ সময়: rained।"),
          praise: PRAISE.correct,
        }),
        mcq({
          id: "q-ss-3",
          prompt: bi("What should you check when a story starts in the past?", "গল্প অতীতে শুরু হলে কী দেখবেন?"),
          choices: [
            ["That every next event stays past until the time changes", "সময় না বদলানো পর্যন্ত প্রতিটি পরের ঘটনা অতীত থাকছে কি না"],
            ["That I use as many tenses as possible", "যত বেশি সম্ভব tense ব্যবহার করছি কি না"],
            ["That I use the present for excitement", "উত্তেজনার জন্য present ব্যবহার করছি কি না"],
          ],
          answer: "a",
          hint: bi("The thread stays in the past.", "সুতো অতীতেই থাকে।"),
          why: bi("Keep the past thread until the time truly changes.", "সময় সত্যিই না বদলানো পর্যন্ত অতীতের সুতো ধরে রাখুন।"),
          praise: PRAISE.right,
        }),
      ],
    },
    {
      id: "finished-time",
      title: { en: "Finished time + perfect", bn: "শেষ হওয়া সময় + perfect" },
      messages: [
        {
          en: "Second trap: **I have finished my work yesterday.** Yesterday is a finished time. **have finished** belongs to the present link, so they clash. Say **I finished my work yesterday.**",
          bn: "দ্বিতীয় ফাঁদ: **I have finished my work yesterday।** Yesterday শেষ হওয়া সময়। **have finished** এখনের সঙ্গে যোগ বোঝায়, তাই দুটি ঝগড়া করে। বলুন **I finished my work yesterday।**",
        },
        {
          variant: "example",
          en: "Finished time or link to now",
          bn: "শেষ সময় না এখনের যোগ",
          table: table(
            [
              { en: "Finished time: Past Simple", bn: "শেষ সময়: Past Simple" },
              { en: "Link to now: have, has + V3", bn: "এখনের যোগ: have, has + V3" },
            ],
            [
              ["I finished my work yesterday.", "I have finished my work."],
              ["Aisha took the exam last week.", "Aisha has taken three exams so far."],
              ["We lived in Dhaka in 2018.", "We have lived in Dhaka since 2018."],
            ],
          ),
        },
        {
          en: "Rule of thumb: **yesterday, last week, in 2018, two days ago** close the time. **since, for, so far, yet, just** keep the door open to now.",
          bn: "সহজ নিয়ম: **yesterday, last week, in 2018, two days ago** সময় বন্ধ করে। **since, for, so far, yet, just** এখনের দরজা খোলা রাখে।",
        },
        {
          variant: "remember",
          en: "yesterday, last week, in 2018, ago: Past Simple. since, for, so far, yet, just: have, has + V3.",
          bn: "yesterday, last week, in 2018, ago: Past Simple। since, for, so far, yet, just: have, has + V3।",
        },
        LETS_TEST,
      ],
      questions: [
        mcq({
          id: "q-ft-1",
          prompt: bi("I ___ my work yesterday.", "আমি গতকাল আমার কাজ শেষ করেছি: I ___ my work yesterday. (finish)"),
          choices: [["finished"], ["have finished"], ["finish"]],
          english: true,
          answer: "a",
          hint: bi("Yesterday is a finished time.", "Yesterday শেষ হওয়া সময়।"),
          why: bi("A finished time takes Past Simple: finished.", "শেষ হওয়া সময়ে Past Simple: finished।"),
          praise: PRAISE.great,
        }),
        mcq({
          id: "q-ft-2",
          prompt: bi("Aisha ___ three exams so far.", "এ পর্যন্ত আয়শা তিনটি পরীক্ষা দিয়েছে: Aisha ___ three exams so far. (take)"),
          choices: [["took"], ["has taken"], ["takes"]],
          english: true,
          answer: "b",
          hint: bi("So far keeps the door open to now.", "So far এখনের দরজা খোলা রাখে।"),
          why: bi("So far links to now: has taken.", "So far এখনের সঙ্গে জোড়ে: has taken।"),
          praise: PRAISE.correct,
        }),
        mcq({
          id: "q-ft-3",
          prompt: bi("Which sentence is correct?", "কোন বাক্যটি সঠিক?"),
          choices: [
            ["We have lived in Dhaka in 2018."],
            ["We lived in Dhaka in 2018."],
            ["We live in Dhaka in 2018."],
          ],
          english: true,
          answer: "b",
          hint: bi("In 2018 is closed.", "In 2018 বন্ধ সময়।"),
          why: bi("In 2018 closes the time: We lived in Dhaka in 2018.", "In 2018 সময় বন্ধ করে: We lived in Dhaka in 2018।"),
          praise: PRAISE.right,
        }),
      ],
    },
    {
      id: "bangla-traps",
      title: { en: "Bangla pressure traps", bn: "বাংলা প্রেশার ফাঁদ" },
      messages: [
        {
          en: "Word-for-word Bangla gives the same few mistakes again and again. Learn the five and you save marks.",
          bn: "শব্দে শব্দে বাংলা অনুবাদ করলে একই কয়েকটি ভুল বারবার হয়। পাঁচটি শিখলেই নম্বর বাঁচে।",
        },
        {
          variant: "example",
          en: "Wrong and right",
          bn: "ভুল আর সঠিক",
          table: table(
            [
              { en: "Risky / everyday", bn: "ঝুঁকিপূর্ণ / দৈনন্দিন" },
              { en: "Safer in a story / exam", bn: "গল্প / পরীক্ষায় নিরাপদ" },
            ],
            [
              ["Yesterday I go to the bazar.", "Yesterday I went to the bazar."],
              ["I have finished it yesterday.", "I finished it yesterday."],
              ["Then Abdullah enters the room. (in a past story)", "Then Abdullah entered the room."],
              ["If it will rain, we will cancel.", "If it rains, we will cancel."],
              [
                "Abdullah said he is tired. (also fine when still true)",
                "Safer in a story: Abdullah said he was tired.",
              ],
            ],
            [0],
          ),
        },
        {
          en: "The **if** trap: Bangla says **বৃষ্টি হবে যদি**. English puts the present after **if** and **when**: **If it rains, when I reach**. The result still takes **will**.",
          bn: "**if** ফাঁদ: বাংলায় বলি **বৃষ্টি হবে যদি**। ইংরেজিতে **if** আর **when**-এর পরে present: **If it rains, when I reach**। ফলাফলে **will** থাকে।",
        },
        {
          variant: "remember",
          en: "Finished time: Past Simple. Story: keep past. If or when: present. Result: will.",
          bn: "শেষ সময়: Past Simple। গল্প: অতীত রাখুন। If বা when: present। ফলাফল: will।",
        },
        LETS_TEST,
      ],
      questions: [
        mcq({
          id: "q-bt-1",
          prompt: bi("Which sentence is correct?", "কোন বাক্যটি সঠিক?"),
          choices: [
            ["Yesterday I go to the bazar."],
            ["Yesterday I went to the bazar."],
            ["Yesterday I have gone to the bazar."],
          ],
          english: true,
          answer: "b",
          hint: bi("Yesterday needs a past form.", "Yesterday-তে অতীতের রূপ।"),
          why: bi("Yesterday is finished: went.", "Yesterday শেষ: went।"),
          praise: PRAISE.great,
        }),
        mcq({
          id: "q-bt-2",
          prompt: bi("What is wrong with this sentence?", "এই বাক্যে কী ভুল?"),
          sentence: "If it will rain, we will cancel the match.",
          choices: [
            ["“will rain” should be “rains”", "“will rain”-এর বদলে “rains” হবে"],
            ["“cancel” should be “cancelled”", "“cancel”-এর বদলে “cancelled” হবে"],
            ["Nothing is wrong", "কিছুই ভুল নয়"],
          ],
          answer: "a",
          hint: bi("After if, use the present.", "if-এর পরে present।"),
          why: bi("After if, use the present: If it rains, we will cancel the match.", "if-এর পরে present: If it rains, we will cancel the match।"),
          praise: PRAISE.exactly,
        }),
        mcq({
          id: "q-bt-3",
          prompt: bi("Fix the trap: I have finished it yesterday.", "ফাঁদ ঠিক করুন: I have finished it yesterday."),
          choices: [
            ["I finished it yesterday."],
            ["I finish it yesterday."],
            ["I am finishing it yesterday."],
          ],
          english: true,
          answer: "a",
          hint: bi("Yesterday closes the time.", "Yesterday সময় বন্ধ করে।"),
          why: bi("A finished time takes Past Simple: I finished it yesterday.", "শেষ সময়ে Past Simple: I finished it yesterday।"),
          praise: PRAISE.amazing,
        }),
      ],
    },
    {
      id: "pressure-review",
      title: { en: "Pressure review", bn: "Pressure রিভিউ" },
      messages: [
        {
          en: "Three pressure checks. **Story?** Keep it past. **Finished time?** Past Simple. **If or when?** Present, then will.",
          bn: "তিনটি প্রেশার পরীক্ষা। **গল্প?** অতীত রাখুন। **শেষ সময়?** Past Simple। **If বা when?** present, তারপর will।",
        },
        {
          variant: "example",
          en: "Yesterday I went to the bazar.\nI have not finished my homework yet.\nIf it rains tomorrow, we will stay home.\nRafi said he was tired.",
          bn: "গতকাল আমি বাজারে গিয়েছিলাম।\nআমি এখনো হোমওয়ার্ক শেষ করিনি।\nআগামীকাল বৃষ্টি হলে আমরা বাসায় থাকব।\nআবদুল্লাহ বলল সে ক্লান্ত।",
          glosses: [
            { text: "went", bn: "গিয়েছিলাম (শেষ সময়)", focus: true },
            { text: "have not finished", bn: "শেষ করিনি (এখনের সঙ্গে যুক্ত)", focus: true },
            { text: "rains", bn: "বৃষ্টি হয় (if-এর পরে present)", focus: true },
            { text: "was", bn: "ছিল (গল্পে অতীত)", focus: true },
          ],
        },
        LETS_TEST,
      ],
      questions: [
        mcq({
          id: "q-pr-1",
          prompt: bi("I ___ my homework yet.", "আমি এখনো হোমওয়ার্ক শেষ করিনি: I ___ my homework yet. (not finish)"),
          choices: [["have not finished"], ["did not finished"], ["am not finish"]],
          english: true,
          answer: "a",
          hint: bi("Yet links to now.", "Yet এখনের সঙ্গে জোড়ে।"),
          why: bi("Yet takes have, has + V3: have not finished.", "Yet-এ have, has + V3: have not finished।"),
          praise: PRAISE.great,
        }),
        mcq({
          id: "q-pr-2",
          prompt: bi("I will call you when I ___ home.", "বাসায় পৌঁছালে আমি তোমাকে ফোন করব: I will call you when I ___ home. (reach)"),
          choices: [["reach"], ["will reach"], ["reached"]],
          english: true,
          answer: "a",
          hint: bi("After when for the future, use the present.", "ভবিষ্যতের when-এর পরে present।"),
          why: bi("After when, use the present: when I reach.", "when-এর পরে present: when I reach।"),
          praise: PRAISE.correct,
        }),
        mcq({
          id: "q-pr-3",
          prompt: bi("Abdullah said he ___ tired, so we went home.", "আবদুল্লাহ বলল সে ক্লান্ত, তাই আমরা বাসায় গেলাম: Abdullah said he ___ tired, so we went home. (be)"),
          choices: [["was"], ["will be"], ["has been"]],
          english: true,
          answer: "a",
          hint: bi("The story is in the past.", "গল্পটি অতীতে।"),
          why: bi("The story is past, so keep it past: he was tired.", "গল্প অতীত, তাই অতীত রাখুন: he was tired।"),
          praise: PRAISE.wellDone,
        }),
      ],
    },
  ],
};
