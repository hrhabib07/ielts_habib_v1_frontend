import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, PRAISE, table } from "../helpers.ts";
import { bi, mcq } from "./mcq.ts";

export const STORY_MIX_STEP: ChatLessonStep = {
  id: "level-9-step-story-mix",
  missionLabel: "Level 9",
  stepLabel: "Lesson 3",
  title: { en: "Story Mix", bn: "Story Mix" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why Story Mix?", bn: "Story Mix কেন?" },
    text: {
      en: "Speaking Part 2 asks you to tell a story: describe a trip, a person, a day you remember. Good stories move along a timeline: what happened, what was going on, what had happened before, how it links to now, and how you feel today. Learn the line, then play the Story Mix Playground.",
      bn: "Speaking Part 2-এ গল্প বলতে হয়: একটি ভ্রমণ, একজন মানুষ, মনে থাকা একটি দিন। ভালো গল্প সময়রেখা ধরে চলে: কী ঘটেছিল, তখন কী চলছিল, আগে কী ঘটেছিল, এখনের সঙ্গে সম্পর্ক কী, আর আজ কেমন লাগে। রেখাটি শিখুন, তারপর Story Mix Playground খেলুন।",
    },
  },
  chunks: [
    {
      id: "part2-line",
      title: { en: "The Part 2 timeline", bn: "Part 2 সময়রেখা" },
      messages: [
        {
          en: "A strong Part 2 answer follows one line: **past story**, then **link to now**, then **present opinion** or **future plan**. The tense changes only at each step.",
          bn: "ভালো Part 2 উত্তর একটি রেখা ধরে চলে: **অতীতের গল্প**, তারপর **এখনের সঙ্গে যোগ**, তারপর **বর্তমান মত** বা **ভবিষ্যৎ পরিকল্পনা**। প্রতিটি ধাপেই শুধু tense বদলায়।",
        },
        {
          variant: "example",
          en: "Part 2 timeline",
          bn: "Part 2 সময়রেখা",
          table: table(
            [
              { en: "Step", bn: "ধাপ" },
              { en: "Form", bn: "রূপ" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              [{ en: "1. What happened", bn: "১. কী ঘটেছিল" }, "Past Simple", "Last year I went to Cox's Bazar."],
              [{ en: "2. Background", bn: "২. পটভূমি" }, "was, were + V-ing", "It was raining when we arrived."],
              [{ en: "3. Earlier", bn: "৩. আগে" }, "had + V3", "I had never seen the sea before."],
              [{ en: "4. Link to now", bn: "৪. এখনের সঙ্গে যোগ" }, "have, has + V3", "I have gone back three times since."],
              [{ en: "5. Now or later", bn: "৫. এখন বা পরে" }, "Present Simple, will", "I think it is wonderful. I will go again."],
            ],
          ),
        },
        {
          variant: "remember",
          en: "Past story first. Then link to now. Then opinion or plan.",
          bn: "আগে অতীতের গল্প। তারপর এখনের সঙ্গে যোগ। তারপর মত বা পরিকল্পনা।",
        },
        LETS_TEST,
      ],
      questions: [
        mcq({
          id: "q-p2l-1",
          prompt: bi("Which tense tells the main events of a past story?", "অতীতের গল্পের মূল ঘটনা কোন tense-এ বলা হয়?"),
          choices: [["Past Simple"], ["Present Simple"], ["Future with will"]],
          english: true,
          answer: "a",
          hint: bi("The story is finished.", "গল্পটি শেষ হয়ে গেছে।"),
          why: bi("Main story events use Past Simple: I went, we arrived, he gave.", "গল্পের মূল ঘটনায় Past Simple: I went, we arrived, he gave।"),
          praise: PRAISE.great,
        }),
        mcq({
          id: "q-p2l-2",
          prompt: bi("Where does “I think it is wonderful” belong?", "“I think it is wonderful” কোথায় বসবে?"),
          choices: [
            ["At the end, as my opinion now", "শেষে, এখনের মত হিসেবে"],
            ["In the middle of the past events", "অতীতের ঘটনার মাঝখানে"],
            ["Nowhere", "কোথাও না"],
          ],
          answer: "a",
          hint: bi("Opinion now is Present Simple.", "এখনের মত Present Simple।"),
          why: bi("After the story you step back to now and give your opinion in the present.", "গল্পের পরে এখনে ফিরে বর্তমান কালে মত দিন।"),
          praise: PRAISE.correct,
        }),
        mcq({
          id: "q-p2l-3",
          prompt: bi("Which line is the link to now?", "কোন লাইনটি এখনের সঙ্গে যোগ?"),
          choices: [
            ["I have gone back three times since."],
            ["I went there last year."],
            ["I will go there next year."],
          ],
          english: true,
          answer: "a",
          hint: bi("Look for have plus since.", "have আর since খুঁজুন।"),
          why: bi("Have gone with since links the past to now.", "since-এর সঙ্গে have gone অতীতকে এখনের সঙ্গে জোড়ে।"),
          praise: PRAISE.right,
        }),
      ],
    },
    {
      id: "past-thread",
      title: { en: "Keep the past thread", bn: "অতীতের সুতো ধরে রাখুন" },
      messages: [
        {
          en: "Here is the biggest Part 2 trap. The story starts in the past, then slips into the present: “I **went** to the market. Then I **see** my friend.” Keep the thread in the past until the time truly changes.",
          bn: "এটি Part 2-এর সবচেয়ে বড় ফাঁদ। গল্প অতীতে শুরু হয়, তারপর বর্তমানে পিছলে যায়: “I **went** to the market. Then I **see** my friend।” সময় সত্যিই না বদলানো পর্যন্ত সুতো অতীতেই রাখুন।",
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
              ["I went to the market. Then I see my friend.", "I went to the market. Then I saw my friend."],
              ["When we arrived, it rains heavily.", "When we arrived, it was raining heavily."],
              ["I was nervous because I never see the sea.", "I was nervous because I had never seen the sea."],
            ],
            [0],
          ),
        },
        {
          en: "Three past tools: **Past Simple** moves the story forward. **was, were + V-ing** paints the background. **had + V3** goes back to something earlier.",
          bn: "অতীতের তিনটি হাতিয়ার: **Past Simple** গল্প এগিয়ে নেয়। **was, were + V-ing** পটভূমি আঁকে। **had + V3** আরও আগের কিছুতে ফিরে যায়।",
        },
        {
          variant: "remember",
          en: "Story steps: Past Simple. Background: was raining. Earlier: had seen. Never switch to present by accident.",
          bn: "গল্পের ধাপ: Past Simple। পটভূমি: was raining। আগের ঘটনা: had seen। ভুল করে present-এ যাবেন না।",
        },
        LETS_TEST,
      ],
      questions: [
        mcq({
          id: "q-pt-1",
          prompt: bi("Which story line keeps the past thread?", "কোন লাইনটি অতীতের সুতো ধরে রেখেছে?"),
          choices: [
            ["Then Aisha gave me a glass of water."],
            ["Then Aisha gives me a glass of water."],
            ["Then Aisha has given me a glass of water."],
          ],
          english: true,
          answer: "a",
          hint: bi("Then moves the story forward in the past.", "Then অতীতে গল্প এগিয়ে নেয়।"),
          why: bi("A story event after then takes Past Simple: gave.", "then-এর পরের গল্পের ঘটনায় Past Simple: gave।"),
          praise: PRAISE.great,
        }),
        mcq({
          id: "q-pt-2",
          prompt: bi("When we arrived, it ___ heavily.", "আমরা পৌঁছালে তখন ভারি বৃষ্টি হচ্ছিল: When we arrived, it ___ heavily. (rain)"),
          choices: [["was raining"], ["rains"], ["has rained"]],
          english: true,
          answer: "a",
          hint: bi("It is background, in progress, in the past.", "এটি অতীতের পটভূমি, চলমান।"),
          why: bi("Background in progress in the past takes was, were + V-ing.", "অতীতের চলমান পটভূমিতে was, were + V-ing।"),
          praise: PRAISE.correct,
        }),
        mcq({
          id: "q-pt-3",
          prompt: bi("I was nervous because I ___ the sea before.", "আমি নার্ভাস ছিলাম কারণ আগে কখনো সমুদ্র দেখিনি: I was nervous because I ___ the sea before. (never see)"),
          choices: [["had never seen"], ["have never seen"], ["never see"]],
          english: true,
          answer: "a",
          hint: bi("It happened earlier than the story, in the past.", "এটি গল্পের চেয়েও আগে, অতীতে।"),
          why: bi("Something earlier than the story takes had + V3: had never seen.", "গল্পের আগের কিছুতে had + V3: had never seen।"),
          praise: PRAISE.right,
        }),
      ],
    },
    {
      id: "link-to-now",
      title: { en: "Link to now", bn: "এখনের সঙ্গে যোগ" },
      messages: [
        {
          en: "A great Part 2 answer does not stop in the past. Add one line that links the story to **today**: “Since then, I **have gone** back three times.” Then add a present opinion: “I **think** it is the best place to relax.”",
          bn: "ভালো Part 2 উত্তর অতীতে থেমে যায় না। এক লাইনে গল্পটি **আজকের** সঙ্গে জুড়ুন: “Since then, I **have gone** back three times।” তারপর বর্তমান মত দিন: “I **think** it is the best place to relax।”",
        },
        {
          variant: "example",
          en: "I went to Cox's Bazar last year. (story)\nI have gone back three times since. (link)\nI think it is wonderful. (now)\nI will go again next year. (future)",
          bn: "গত বছর আমি কক্সবাজার গিয়েছিলাম। (গল্প)\nতারপর থেকে তিনবার ফিরে গিয়েছি। (যোগ)\nআমি মনে করি এটি চমৎকার। (এখন)\nপরের বছর আবার যাব। (ভবিষ্যৎ)",
          glosses: [
            { text: "went", bn: "গিয়েছিলাম", focus: true },
            { text: "have gone", bn: "গিয়েছি (এখনের সঙ্গে যুক্ত)", focus: true },
            { text: "think", bn: "মনে করি", focus: true },
            { text: "will go", bn: "যাব", focus: true },
          ],
        },
        {
          en: "Do not pair **have** with a finished time. “I have gone there last year” is wrong. Either say **I went there last year** or **I have gone there three times**.",
          bn: "শেষ হওয়া সময়ের সঙ্গে **have** বসাবেন না। “I have gone there last year” ভুল। বলুন **I went there last year** অথবা **I have gone there three times**।",
        },
        {
          variant: "remember",
          en: "Link to now: have, has + V3 with since or a count. Opinion now: Present. Plan: will.",
          bn: "এখনের সঙ্গে যোগ: since বা সংখ্যার সঙ্গে have, has + V3। এখনের মত: Present। পরিকল্পনা: will।",
        },
        LETS_TEST,
      ],
      questions: [
        mcq({
          id: "q-ltn-1",
          prompt: bi("Since that trip, I ___ to the beach every year.", "ওই ভ্রমণের পর থেকে প্রতি বছর আমি সমুদ্রে গিয়েছি: Since that trip, I ___ to the beach every year. (go)"),
          choices: [["have gone"], ["went"], ["will go"]],
          english: true,
          answer: "a",
          hint: bi("Since that trip runs up to now.", "Since that trip এখন পর্যন্ত চলে।"),
          why: bi("Since links the past to now: have gone.", "Since অতীতকে এখনের সঙ্গে জোড়ে: have gone।"),
          praise: PRAISE.great,
        }),
        mcq({
          id: "q-ltn-2",
          prompt: bi("Which sentence is wrong?", "কোন বাক্যটি ভুল?"),
          choices: [
            ["I went there last year."],
            ["I have gone there three times."],
            ["I have gone there last year."],
          ],
          english: true,
          answer: "c",
          hint: bi("Which one pairs have with a finished time?", "কোনটি শেষ হওয়া সময়ের সঙ্গে have বসিয়েছে?"),
          why: bi("Last year is finished, so have cannot go with it.", "Last year শেষ সময়, তাই এর সঙ্গে have চলে না।"),
          praise: PRAISE.correct,
        }),
        mcq({
          id: "q-ltn-3",
          prompt: bi("How do you give your feeling about the trip today?", "ভ্রমণ নিয়ে আজকের অনুভূতি কীভাবে বলবেন?"),
          choices: [
            ["I thought it will be wonderful."],
            ["I think it is wonderful."],
            ["I have thought it wonderful yesterday."],
          ],
          english: true,
          answer: "b",
          hint: bi("Opinion now is Present Simple.", "এখনের মত Present Simple।"),
          why: bi("Today's opinion takes the present: I think it is wonderful.", "আজকের মতে present: I think it is wonderful।"),
          praise: PRAISE.right,
        }),
      ],
    },
    {
      id: "story-review",
      title: { en: "Story Mix review", bn: "Story Mix রিভিউ" },
      messages: [
        {
          en: "Three quick checks. **Story?** Past Simple. **Background or earlier?** was raining or had seen. **Link, opinion or plan?** have gone, think, will go.",
          bn: "তিনটি দ্রুত পরীক্ষা। **গল্প?** Past Simple। **পটভূমি বা আগের ঘটনা?** was raining বা had seen। **যোগ, মত বা পরিকল্পনা?** have gone, think, will go।",
        },
        {
          variant: "example",
          en: "Abdullah was playing cricket when it started to rain.\nWe ran into a shop and waited.\nWe had played for an hour before that.\nSince then I have loved rainy days.",
          bn: "আবদুল্লাহ যখন ক্রিকেট খেলছিল তখন বৃষ্টি শুরু হলো।\nআমরা একটি দোকানে ঢুকে অপেক্ষা করলাম।\nতার আগে আমরা এক ঘণ্টা খেলেছিলাম।\nতারপর থেকে আমি বৃষ্টির দিন ভালোবাসি।",
          glosses: [
            { text: "was playing", bn: "খেলছিল (পটভূমি)", focus: true },
            { text: "started", bn: "শুরু হলো (ঘটনা)", focus: true },
            { text: "had played", bn: "খেলেছিলাম (আগের ঘটনা)", focus: true },
            { text: "have loved", bn: "ভালোবাসি (এখনের সঙ্গে যুক্ত)", focus: true },
          ],
        },
        LETS_TEST,
      ],
      questions: [
        mcq({
          id: "q-sr-1",
          prompt: bi("Abdullah ___ cricket when it started to rain.", "বৃষ্টি শুরু হলে আবদুল্লাহ ক্রিকেট খেলছিল: Abdullah ___ cricket when it started to rain. (play)"),
          choices: [["was playing"], ["plays"], ["has played"]],
          english: true,
          answer: "a",
          hint: bi("Playing was in progress in the past.", "খেলা অতীতে চলছিল।"),
          why: bi("Background in progress takes was + V-ing.", "চলমান পটভূমিতে was + V-ing।"),
          praise: PRAISE.great,
        }),
        mcq({
          id: "q-sr-2",
          prompt: bi("We ran into a shop. Which tense is “ran”?", "We ran into a shop। “ran” কোন tense?"),
          choices: [["Past Simple, a story event"], ["Present Simple"], ["Future"]],
          english: true,
          answer: "a",
          hint: bi("It is a finished action that moves the story on.", "এটি শেষ হওয়া কাজ যা গল্প এগিয়ে নেয়।"),
          why: bi("Ran is Past Simple. It moves the story forward.", "Ran হলো Past Simple। এটি গল্প এগিয়ে নেয়।"),
          praise: PRAISE.correct,
        }),
        mcq({
          id: "q-sr-3",
          prompt: bi("Which line is the link to now?", "কোন লাইনটি এখনের সঙ্গে যোগ?"),
          choices: [
            ["Since then I have loved rainy days."],
            ["We waited in the shop."],
            ["It started to rain."],
          ],
          english: true,
          answer: "a",
          hint: bi("Find since then.", "since then খুঁজুন।"),
          why: bi("Since then plus have loved reaches from the story to now.", "Since then আর have loved গল্প থেকে এখন পর্যন্ত পৌঁছায়।"),
          praise: PRAISE.wellDone,
        }),
      ],
    },
  ],
};
