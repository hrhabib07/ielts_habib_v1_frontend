import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, PRAISE, table } from "../helpers.ts";
import { bi, mcq } from "./mcq.ts";

export const ESSAY_MIX_STEP: ChatLessonStep = {
  id: "level-9-step-essay-mix",
  missionLabel: "Level 9",
  stepLabel: "Lesson 4",
  title: { en: "Essay Mix", bn: "Essay Mix" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why Essay Mix?", bn: "Essay Mix কেন?" },
    text: {
      en: "Writing Task 2 is not a story. It argues an idea, so it moves between a few clear tenses: present for opinions and truths, present perfect for change up to now, will for results, and past only for closed examples. Learn the line, then play the Essay Mix Playground.",
      bn: "Writing Task 2 গল্প নয়। এটি একটি ধারণা নিয়ে যুক্তি দেয়, তাই কয়েকটি স্পষ্ট tense-এর মধ্যে চলে: মত আর সত্যের জন্য present, এখন পর্যন্ত পরিবর্তনের জন্য present perfect, ফলাফলের জন্য will, আর শুধু শেষ হওয়া উদাহরণের জন্য past। রেখাটি শিখুন, তারপর Essay Mix Playground খেলুন।",
    },
  },
  chunks: [
    {
      id: "task2-line",
      title: { en: "The Task 2 line", bn: "Task 2 রেখা" },
      messages: [
        {
          en: "A Task 2 paragraph often uses four tools. Each has one job.",
          bn: "Task 2-এর একটি অনুচ্ছেদে প্রায়ই চারটি হাতিয়ার থাকে। প্রতিটির একটি কাজ।",
        },
        {
          variant: "example",
          en: "Task 2 tools",
          bn: "Task 2-এর হাতিয়ার",
          table: table(
            [
              { en: "Job", bn: "কাজ" },
              { en: "Form", bn: "রূপ" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              [{ en: "Opinion, general truth", bn: "মত, সাধারণ সত্য" }, "Present Simple", "Technology makes learning easier."],
              [{ en: "Change up to now", bn: "এখন পর্যন্ত পরিবর্তন" }, "have, has + V3", "Online classes have grown rapidly."],
              [{ en: "Result, prediction", bn: "ফলাফল, ভবিষ্যদ্বাণী" }, "will", "Students will fall behind."],
              [{ en: "Closed example", bn: "শেষ হওয়া উদাহরণ" }, "Past Simple", "In 2020 many schools moved online."],
            ],
          ),
        },
        {
          variant: "remember",
          en: "Opinion: Present. Change: have, has + V3. Result: will. Closed example: Past Simple.",
          bn: "মত: Present। পরিবর্তন: have, has + V3। ফলাফল: will। শেষ উদাহরণ: Past Simple।",
        },
        LETS_TEST,
      ],
      questions: [
        mcq({
          id: "q-t2l-1",
          prompt: bi("Which form states a general truth or opinion?", "কোন রূপ সাধারণ সত্য বা মত বলে?"),
          choices: [["Present Simple"], ["Past Simple"], ["Past Perfect"]],
          english: true,
          answer: "a",
          hint: bi("Think: Technology makes life easier.", "ভাবুন: Technology makes life easier।"),
          why: bi("Opinions and general truths take the Present Simple.", "মত আর সাধারণ সত্যে Present Simple।"),
          praise: PRAISE.great,
        }),
        mcq({
          id: "q-t2l-2",
          prompt: bi("In recent years, online classes ___ rapidly.", "সাম্প্রতিক বছরে অনলাইন ক্লাস দ্রুত বেড়েছে: In recent years, online classes ___ rapidly. (grow)"),
          choices: [["have grown"], ["grew"], ["will grow"]],
          english: true,
          answer: "a",
          hint: bi("In recent years runs up to now.", "In recent years এখন পর্যন্ত চলে।"),
          why: bi("Change up to now takes have + V3: have grown.", "এখন পর্যন্ত পরিবর্তনে have + V3: have grown।"),
          praise: PRAISE.correct,
        }),
        mcq({
          id: "q-t2l-3",
          prompt: bi("In 2020, many schools ___ online.", "২০২০ সালে অনেক স্কুল অনলাইনে গিয়েছিল: In 2020, many schools ___ online. (move)"),
          choices: [["moved"], ["have moved"], ["move"]],
          english: true,
          answer: "a",
          hint: bi("2020 is a closed year.", "২০২০ একটি শেষ হওয়া বছর।"),
          why: bi("A closed example with a finished time takes Past Simple: moved.", "শেষ হওয়া সময়ের উদাহরণে Past Simple: moved।"),
          praise: PRAISE.right,
        }),
      ],
    },
    {
      id: "truth-change-result",
      title: { en: "Truth, change, result", bn: "সত্য, পরিবর্তন, ফলাফল" },
      messages: [
        {
          en: "A neat paragraph moves in three steps: **truth**, **change**, **result**. Each step has its own tense, and each switch is planned.",
          bn: "একটি গোছানো অনুচ্ছেদ তিন ধাপে চলে: **সত্য**, **পরিবর্তন**, **ফলাফল**। প্রতিটি ধাপের নিজের tense আছে, আর প্রতিটি বদল পরিকল্পিত।",
        },
        {
          variant: "example",
          en: "Education is important in every country. (truth)\nIt has become easier to study online. (change)\nIf schools adapt, students will learn faster. (result)",
          bn: "প্রতিটি দেশে শিক্ষা গুরুত্বপূর্ণ। (সত্য)\nঅনলাইনে পড়া সহজ হয়েছে। (পরিবর্তন)\nস্কুল মানিয়ে নিলে শিক্ষার্থীরা দ্রুত শিখবে। (ফলাফল)",
          glosses: [
            { text: "is", bn: "আছে (সত্য)", focus: true },
            { text: "has become", bn: "হয়েছে (পরিবর্তন)", focus: true },
            { text: "adapt", bn: "মানিয়ে নেয় (if-এর পরে present)", focus: true },
            { text: "will learn", bn: "শিখবে (ফলাফল)", focus: true },
          ],
        },
        {
          en: "Watch the **if** line. After **if**, use the present: **If schools adapt**. The result takes **will**: **students will learn**. Never say **if schools will adapt**.",
          bn: "**if** লাইনটি দেখুন। **if**-এর পরে present: **If schools adapt**। ফলাফলে **will**: **students will learn**। **if schools will adapt** কখনো নয়।",
        },
        {
          variant: "remember",
          en: "If + present, will + Verb. Truth: is. Change: has become. Result: will learn.",
          bn: "If + present, will + Verb। সত্য: is। পরিবর্তন: has become। ফলাফল: will learn।",
        },
        LETS_TEST,
      ],
      questions: [
        mcq({
          id: "q-tcr-1",
          prompt: bi("If the government ___ in schools, the economy will grow.", "সরকার স্কুলে বিনিয়োগ করলে অর্থনীতি বাড়বে: If the government ___ in schools, the economy will grow. (invest)"),
          choices: [["invests"], ["will invest"], ["invested"]],
          english: true,
          answer: "a",
          hint: bi("After if, use the present.", "if-এর পরে present।"),
          why: bi("If plus present, then will: If the government invests, the economy will grow.", "If + present, তারপর will: If the government invests, the economy will grow।"),
          praise: PRAISE.great,
        }),
        mcq({
          id: "q-tcr-2",
          prompt: bi("Which line is a result?", "কোন লাইনটি ফলাফল?"),
          choices: [
            ["Students will learn faster."],
            ["Students learned in 2019."],
            ["Students have a phone."],
          ],
          english: true,
          answer: "a",
          hint: bi("A result looks forward.", "ফলাফল সামনে তাকায়।"),
          why: bi("Results and predictions take will.", "ফলাফল আর ভবিষ্যদ্বাণীতে will।"),
          praise: PRAISE.correct,
        }),
        mcq({
          id: "q-tcr-3",
          prompt: bi("It ___ easier to study online in recent years.", "সাম্প্রতিক বছরে অনলাইনে পড়া সহজ হয়েছে: It ___ easier to study online in recent years. (become)"),
          choices: [["has become"], ["became"], ["becomes"]],
          english: true,
          answer: "a",
          hint: bi("It is a change up to now.", "এটি এখন পর্যন্ত পরিবর্তন।"),
          why: bi("A change that reaches now takes have, has + V3: has become.", "এখন পর্যন্ত আসা পরিবর্তনে have, has + V3: has become।"),
          praise: PRAISE.right,
        }),
      ],
    },
    {
      id: "keep-stable",
      title: { en: "Keep it stable", bn: "স্থির রাখুন" },
      messages: [
        {
          en: "A Task 2 essay should feel **steady**. Do not jump between past and present inside one idea. Pick the anchor for the sentence, write it, and move on.",
          bn: "Task 2 রচনা হওয়া উচিত **স্থির**। একটি ধারণার মধ্যে অতীত আর বর্তমানে লাফাবেন না। বাক্যের জন্য অ্যাঙ্কর বেছে লিখুন, তারপর এগিয়ে যান।",
        },
        {
          variant: "example",
          en: "Wobbly and steady",
          bn: "অস্থির আর স্থির",
          table: table(
            [
              { en: "Wobbly", bn: "অস্থির" },
              { en: "Steady", bn: "স্থির" },
            ],
            [
              ["I am agree that technology helped students.", "I agree that technology helps students."],
              ["In 2010, many schools have started online classes.", "In 2010, many schools started online classes."],
              ["If schools will adapt, students learn faster.", "If schools adapt, students will learn faster."],
              ["Technology changed our lives since 2010.", "Technology has changed our lives since 2010."],
            ],
            [0],
          ),
        },
        {
          en: "A quick test for each sentence: **Is the time closed?** Use Past Simple. **Does it reach now?** Use have, has + V3. **Is it a truth or opinion?** Use Present. **Is it a result?** Use will.",
          bn: "প্রতিটি বাক্যের দ্রুত পরীক্ষা: **সময় কি বন্ধ?** Past Simple। **এখন পর্যন্ত আসে?** have, has + V3। **সত্য বা মত?** Present। **ফলাফল?** will।",
        },
        {
          variant: "remember",
          en: "Closed time: Past. Reaches now: have, has + V3. Truth: Present. Result: will. Never I am agree.",
          bn: "বন্ধ সময়: Past। এখন পর্যন্ত: have, has + V3। সত্য: Present। ফলাফল: will। I am agree কখনো নয়।",
        },
        LETS_TEST,
      ],
      questions: [
        mcq({
          id: "q-ks-1",
          prompt: bi("Which sentence is correct?", "কোন বাক্যটি সঠিক?"),
          choices: [
            ["I am agree that technology helps students."],
            ["I agree that technology helps students."],
            ["I agreed that technology help students."],
          ],
          english: true,
          answer: "b",
          hint: bi("Agree is a Verb. It does not need am.", "Agree একটি Verb। এর সঙ্গে am লাগে না।"),
          why: bi("Agree is a Verb, so say I agree. Opinion in the Present.", "Agree একটি Verb, তাই I agree। মত Present-এ।"),
          praise: PRAISE.great,
        }),
        mcq({
          id: "q-ks-2",
          prompt: bi("In 2010, many schools ___ online classes.", "২০১০ সালে অনেক স্কুল অনলাইন ক্লাস শুরু করেছিল: In 2010, many schools ___ online classes. (start)"),
          choices: [["started"], ["have started"], ["start"]],
          english: true,
          answer: "a",
          hint: bi("2010 is a closed year.", "২০১০ একটি শেষ হওয়া বছর।"),
          why: bi("A closed year takes Past Simple: started.", "শেষ হওয়া বছরে Past Simple: started।"),
          praise: PRAISE.correct,
        }),
        mcq({
          id: "q-ks-3",
          prompt: bi("Which sentence is correct?", "কোন বাক্যটি সঠিক?"),
          choices: [
            ["If schools will adapt, students learn faster."],
            ["If schools adapt, students will learn faster."],
            ["If schools adapted, students will learn faster."],
          ],
          english: true,
          answer: "b",
          hint: bi("If + present, will + Verb.", "If + present, will + Verb।"),
          why: bi("The if line is present and the result line takes will.", "if লাইন present আর ফলাফল লাইনে will।"),
          praise: PRAISE.right,
        }),
      ],
    },
    {
      id: "essay-review",
      title: { en: "Essay Mix review", bn: "Essay Mix রিভিউ" },
      messages: [
        {
          en: "Three quick checks. **Truth or opinion?** Present. **Change up to now?** have, has + V3. **Result?** will. A closed example with a date takes Past Simple.",
          bn: "তিনটি দ্রুত পরীক্ষা। **সত্য বা মত?** Present। **এখন পর্যন্ত পরিবর্তন?** have, has + V3। **ফলাফল?** will। তারিখসহ শেষ উদাহরণে Past Simple।",
        },
        {
          variant: "example",
          en: "Public transport reduces pollution.\nMany cities have built new metro lines.\nIf more people use them, air quality will improve.\nIn 2016 Dhaka started its first metro project.",
          bn: "গণপরিবহন দূষণ কমায়।\nঅনেক শহর নতুন মেট্রো লাইন বানিয়েছে।\nআরও মানুষ ব্যবহার করলে বাতাসের মান ভালো হবে।\n২০১৬ সালে ঢাকা প্রথম মেট্রো প্রকল্প শুরু করেছিল।",
          glosses: [
            { text: "reduces", bn: "কমায় (সত্য)", focus: true },
            { text: "have built", bn: "বানিয়েছে (পরিবর্তন)", focus: true },
            { text: "will improve", bn: "ভালো হবে (ফলাফল)", focus: true },
            { text: "started", bn: "শুরু করেছিল (শেষ উদাহরণ)", focus: true },
          ],
        },
        LETS_TEST,
      ],
      questions: [
        mcq({
          id: "q-er-1",
          prompt: bi("Public transport ___ pollution.", "গণপরিবহন দূষণ কমায়: Public transport ___ pollution. (reduce)"),
          choices: [["reduces"], ["reduced"], ["will reduced"]],
          english: true,
          answer: "a",
          hint: bi("It is a general truth.", "এটি একটি সাধারণ সত্য।"),
          why: bi("A general truth takes the Present Simple: reduces.", "সাধারণ সত্যে Present Simple: reduces।"),
          praise: PRAISE.great,
        }),
        mcq({
          id: "q-er-2",
          prompt: bi("Many cities ___ new metro lines.", "অনেক শহর নতুন মেট্রো লাইন বানিয়েছে: Many cities ___ new metro lines. (build)"),
          choices: [["have built"], ["builds"], ["will built"]],
          english: true,
          answer: "a",
          hint: bi("The change reaches now.", "পরিবর্তনটি এখন পর্যন্ত আসে।"),
          why: bi("A change that matters now takes have + V3: have built.", "এখনও গুরুত্বপূর্ণ পরিবর্তনে have + V3: have built।"),
          praise: PRAISE.correct,
        }),
        mcq({
          id: "q-er-3",
          prompt: bi("If more people use them, air quality ___ .", "আরও মানুষ ব্যবহার করলে বাতাসের মান ভালো হবে: If more people use them, air quality ___ . (improve)"),
          choices: [["will improve"], ["improves"], ["improved"]],
          english: true,
          answer: "a",
          hint: bi("The result looks forward.", "ফলাফল সামনে তাকায়।"),
          why: bi("The result of an if line takes will: will improve.", "if লাইনের ফলাফলে will: will improve।"),
          praise: PRAISE.wellDone,
        }),
      ],
    },
  ],
};
