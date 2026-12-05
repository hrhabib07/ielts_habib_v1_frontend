import type { ChatLessonStep } from "@/src/features/chat-lesson/types";
import { LETS_TEST, PRAISE, table } from "../helpers.ts";
import { bi, mcq } from "./mcq.ts";

export const ANCHORS_STEP: ChatLessonStep = {
  id: "level-9-step-anchors",
  missionLabel: "Level 9",
  stepLabel: "Lesson 2",
  title: { en: "Five Anchors", bn: "পাঁচটি অ্যাঙ্কর" },
  guideName: "Gamlish Guide",
  intro: {
    title: { en: "Why Five Anchors?", bn: "Five Anchors কেন?" },
    text: {
      en: "Under exam pressure learners guess a tense from the Verb. Strong learners do the opposite: they find the time anchor first, then pick the form. There are only five anchors: Now, Around now, Before now, Finished past and Future. Learn them, then play the Anchors Playground.",
      bn: "পরীক্ষার চাপে অনেকে Verb দেখে tense আন্দাজ করেন। দক্ষ শিক্ষার্থীরা উল্টোটি করেন: আগে সময়ের অ্যাঙ্কর খোঁজেন, তারপর রূপ বাছেন। অ্যাঙ্কর মাত্র পাঁচটি: Now, Around now, Before now, Finished past আর Future। এগুলো শিখুন, তারপর Anchors Playground খেলুন।",
    },
  },
  chunks: [
    {
      id: "what-is-mix",
      title: { en: "Planned mix or accident?", bn: "পরিকল্পিত মিশ্রণ না ভুল?" },
      messages: [
        {
          en: "Mixing tenses is **not** a mistake. Abdullah says: “I **lived** in Dhaka in 2015. Now I **live** in Chattogram.” The time changed, so the tense changed. That is a **planned mix**.",
          bn: "Tense মেশানো **ভুল নয়**। আবদুল্লাহ বলে: “I **lived** in Dhaka in 2015. Now I **live** in Chattogram।” সময় বদলেছে, তাই tense বদলেছে। এটি **পরিকল্পিত মিশ্রণ**।",
        },
        {
          en: "An **accidental mix** happens when the time did **not** change but the tense did: “Yesterday I **go** to the bazar.” Yesterday is finished, but **go** is present. That is the mistake.",
          bn: "**ভুল মিশ্রণ** হয় যখন সময় **বদলায়নি** কিন্তু tense বদলেছে: “Yesterday I **go** to the bazar।” Yesterday শেষ, কিন্তু **go** present। এটিই ভুল।",
        },
        {
          variant: "example",
          en: "Planned and accidental",
          bn: "পরিকল্পিত আর ভুল",
          table: table(
            [
              { en: "Planned (time changes)", bn: "পরিকল্পিত (সময় বদলায়)" },
              { en: "Accident (time stays)", bn: "ভুল (সময় একই)" },
            ],
            [
              ["I lived in Dhaka in 2015. Now I live in Chattogram.", "Yesterday I go to the bazar."],
              ["Aisha studied hard. Now she feels ready.", "Aisha studied hard and she is happy yesterday."],
            ],
            [1],
          ),
        },
        {
          variant: "remember",
          en: "Switch tense only when the time changes. Same time, same tense family.",
          bn: "সময় বদলালেই শুধু tense বদলান। একই সময়, একই tense পরিবার।",
        },
        LETS_TEST,
      ],
      questions: [
        mcq({
          id: "q-wim-1",
          prompt: bi("Which is a planned mix?", "কোনটি পরিকল্পিত মিশ্রণ?"),
          choices: [
            ["I studied in Dhaka in 2018. Now I work in Chattogram."],
            ["Yesterday I go to school."],
            ["Last week I have finished my work."],
          ],
          english: true,
          answer: "a",
          hint: bi("Look for two different times: 2018 and now.", "দুটি আলাদা সময় খুঁজুন: 2018 আর now।"),
          why: bi(
            "2018 is finished and now is present, so the tense change is planned.",
            "2018 শেষ আর now বর্তমান, তাই tense বদল পরিকল্পিত।",
          ),
          praise: PRAISE.great,
        }),
        mcq({
          id: "q-wim-2",
          prompt: bi("Why is this sentence wrong?", "এই বাক্যটি ভুল কেন?"),
          sentence: "Yesterday I go to the bazar.",
          choices: [
            ["Yesterday is finished, but go is present", "Yesterday শেষ, কিন্তু go present"],
            ["The bazar is too far", "বাজার অনেক দূর"],
            ["I should be We", "I-এর জায়গায় We হবে"],
          ],
          answer: "a",
          hint: bi("Check the time word first.", "আগে সময়ের শব্দটি দেখুন।"),
          why: bi(
            "A finished time needs a past form: Yesterday I went to the bazar.",
            "শেষ হওয়া সময়ে অতীতের রূপ লাগে: Yesterday I went to the bazar।",
          ),
          praise: PRAISE.correct,
        }),
        mcq({
          id: "q-wim-3",
          prompt: bi("When should the tense change?", "কখন tense বদলাবে?"),
          choices: [
            ["When the time really changes", "যখন সময় সত্যিই বদলায়"],
            ["Every new sentence", "প্রতিটি নতুন বাক্যে"],
            ["When I forget the first one", "যখন প্রথমটি ভুলে যাই"],
          ],
          answer: "a",
          hint: bi("The time decides the tense, not the sentence number.", "tense ঠিক করে সময়, বাক্যের সংখ্যা নয়।"),
          why: bi("Time decides the tense. New time, new tense. Same time, same tense.", "সময় ঠিক করে tense। নতুন সময়, নতুন tense। একই সময়, একই tense।"),
          praise: PRAISE.right,
        }),
      ],
    },
    {
      id: "five-anchors",
      title: { en: "The five anchors", bn: "পাঁচটি অ্যাঙ্কর" },
      messages: [
        {
          en: "Every time idea fits one of **five anchors**. Ask one question first: **where is the time?**",
          bn: "প্রতিটি সময়ের ধারণা **পাঁচটি অ্যাঙ্কর**-এর একটিতে পড়ে। আগে একটি প্রশ্ন করুন: **সময়টা কোথায়?**",
        },
        {
          variant: "example",
          en: "Five anchors",
          bn: "পাঁচটি অ্যাঙ্কর",
          table: table(
            [
              { en: "Anchor", bn: "অ্যাঙ্কর" },
              { en: "Form", bn: "রূপ" },
              { en: "Example", bn: "উদাহরণ" },
            ],
            [
              [{ en: "Now", bn: "এখন (সাধারণ)" }, "Present Simple", "Abdullah plays cricket every Friday."],
              [{ en: "Around now", bn: "এখন বা এই সময়ে" }, "Present Continuous", "Aisha is studying for IELTS this month."],
              [{ en: "Before now, linked", bn: "আগে, এখনের সঙ্গে যুক্ত" }, "have, has + V3 or been + V-ing", "I have lived here since 2019."],
              [{ en: "Finished past", bn: "শেষ হওয়া অতীত" }, "Past Simple, or had + V3", "We visited Cox's Bazar last year."],
              [{ en: "Future", bn: "ভবিষ্যৎ" }, "will, going to", "I will take the test in June."],
            ],
          ),
        },
        {
          en: "Notice the big split. **Before now, linked** still touches the present (since, for, so far). **Finished past** is closed and done (yesterday, last year, in 2022).",
          bn: "বড় পার্থক্যটি লক্ষ্য করুন। **Before now, linked** এখনও বর্তমানকে ছোঁয় (since, for, so far)। **Finished past** বন্ধ আর শেষ (yesterday, last year, in 2022)।",
        },
        {
          variant: "remember",
          en: "Anchor first, form second. Now, Around now, Before now, Finished past, Future.",
          bn: "আগে অ্যাঙ্কর, পরে রূপ। Now, Around now, Before now, Finished past, Future।",
        },
        LETS_TEST,
      ],
      questions: [
        mcq({
          id: "q-fa-1",
          prompt: bi("Which anchor is this?", "এটি কোন অ্যাঙ্কর?"),
          sentence: "I will take the test in June.",
          choices: [["Now"], ["Finished past"], ["Future"]],
          english: true,
          answer: "c",
          hint: bi("Look at will and in June.", "will আর in June দেখুন।"),
          why: bi("Will plus a later time is the Future anchor.", "will আর পরের সময় মানে Future অ্যাঙ্কর।"),
          praise: PRAISE.great,
        }),
        mcq({
          id: "q-fa-2",
          prompt: bi("Which form fits Around now?", "Around now-এ কোন রূপ?"),
          choices: [
            ["Aisha is studying for IELTS this month."],
            ["Aisha studied for IELTS last month."],
            ["Aisha will study for IELTS next month."],
          ],
          english: true,
          answer: "a",
          hint: bi("Around now uses am, is, are + V-ing.", "Around now-এ am, is, are + V-ing।"),
          why: bi("Is studying with this month is Present Continuous, the Around now anchor.", "this month-এর সঙ্গে is studying হলো Present Continuous, Around now অ্যাঙ্কর।"),
          praise: PRAISE.correct,
        }),
        mcq({
          id: "q-fa-3",
          prompt: bi("What is the difference between Before now and Finished past?", "Before now আর Finished past-এর পার্থক্য কী?"),
          choices: [
            ["Before now still touches the present. Finished past is closed.", "Before now এখনও বর্তমানকে ছোঁয়। Finished past বন্ধ।"],
            ["There is no difference", "কোনো পার্থক্য নেই"],
            ["Finished past uses will", "Finished past-এ will লাগে"],
          ],
          answer: "a",
          hint: bi("Compare since 2019 with in 2019.", "since 2019 আর in 2019 তুলনা করুন।"),
          why: bi(
            "Since 2019 runs to now (have lived). In 2019 is closed (lived).",
            "Since 2019 এখন পর্যন্ত চলে (have lived)। In 2019 বন্ধ (lived)।",
          ),
          praise: PRAISE.wellDone,
        }),
      ],
    },
    {
      id: "signal-words",
      title: { en: "Signal words", bn: "সংকেত শব্দ" },
      messages: [
        {
          en: "Signal words are the quickest way to find an anchor. Spot the word, then pick the form.",
          bn: "অ্যাঙ্কর চেনার সবচেয়ে দ্রুত উপায় হলো সংকেত শব্দ। শব্দটি খুঁজুন, তারপর রূপ বাছুন।",
        },
        {
          variant: "example",
          en: "Signal words",
          bn: "সংকেত শব্দ",
          table: table(
            [
              { en: "Anchor", bn: "অ্যাঙ্কর" },
              { en: "Signal words", bn: "সংকেত শব্দ" },
            ],
            [
              [{ en: "Now", bn: "এখন" }, "every day, always, usually, often, in general"],
              [{ en: "Around now", bn: "এই সময়ে" }, "now, right now, at the moment, these days, this month"],
              [{ en: "Before now, linked", bn: "আগে, এখনের সঙ্গে যুক্ত" }, "since, for, so far, already, yet, just, ever, never"],
              [{ en: "Finished past", bn: "শেষ অতীত" }, "yesterday, last year, in 2022, two days ago, when I was a child"],
              [{ en: "Future", bn: "ভবিষ্যৎ" }, "tomorrow, next week, soon, in June, if or when"],
            ],
          ),
        },
        {
          en: "Careful: **ago** and **in 2022** close the time, so they never take **have**. Say “I **visited** Dhaka two days ago”, not “I have visited Dhaka two days ago”.",
          bn: "সাবধান: **ago** আর **in 2022** সময় বন্ধ করে দেয়, তাই এদের সঙ্গে **have** হয় না। বলুন “I **visited** Dhaka two days ago”, “I have visited Dhaka two days ago” নয়।",
        },
        {
          variant: "remember",
          en: "since, for, so far: have, has. ago, yesterday, in 2022: Past Simple.",
          bn: "since, for, so far: have, has। ago, yesterday, in 2022: Past Simple।",
        },
        LETS_TEST,
      ],
      questions: [
        mcq({
          id: "q-sw-1",
          prompt: bi("Which signal word points to Before now, linked?", "কোন সংকেত শব্দ Before now, linked বোঝায়?"),
          choices: [["since"], ["yesterday"], ["tomorrow"]],
          english: true,
          answer: "a",
          hint: bi("Which word runs from the past up to now?", "কোন শব্দটি অতীত থেকে এখন পর্যন্ত চলে?"),
          why: bi("Since starts in the past and reaches now: have, has.", "Since অতীতে শুরু হয়ে এখন পর্যন্ত আসে: have, has।"),
          praise: PRAISE.great,
        }),
        mcq({
          id: "q-sw-2",
          prompt: bi("I ___ Dhaka two days ago.", "দুই দিন আগে আমি ঢাকা গিয়েছিলাম: I ___ Dhaka two days ago. (visit)"),
          choices: [["visited"], ["have visited"], ["am visiting"]],
          english: true,
          answer: "a",
          hint: bi("Ago closes the time.", "Ago সময় বন্ধ করে।"),
          why: bi("Ago is a finished time, so use Past Simple: visited.", "Ago শেষ হওয়া সময়, তাই Past Simple: visited।"),
          praise: PRAISE.correct,
        }),
        mcq({
          id: "q-sw-3",
          prompt: bi("Aisha ___ English for three years.", "আয়শা তিন বছর ধরে ইংরেজি শিখছে: Aisha ___ English for three years. (learn)"),
          choices: [["has learned"], ["learned"], ["learns"]],
          english: true,
          answer: "a",
          hint: bi("For three years looks back and reaches now.", "For three years পিছনে তাকায় আর এখন পর্যন্ত আসে।"),
          why: bi("For plus a length up to now takes Before now, linked: has learned.", "For আর এখন পর্যন্ত দৈর্ঘ্যে Before now, linked: has learned।"),
          praise: PRAISE.right,
        }),
      ],
    },
    {
      id: "anchors-review",
      title: { en: "Anchors review", bn: "Anchors রিভিউ" },
      messages: [
        {
          en: "Three quick checks before every answer. **1.** Find the signal word. **2.** Name the anchor. **3.** Choose the form.",
          bn: "প্রতিটি উত্তরের আগে তিনটি দ্রুত পরীক্ষা। **১.** সংকেত শব্দ খুঁজুন। **২.** অ্যাঙ্কর বলুন। **৩.** রূপ বাছুন।",
        },
        {
          variant: "example",
          en: "Abdullah plays cricket every Friday.\nHe is practising for the final this week.\nHe has played since he was ten.\nLast year his team won the cup.\nNext month he will play in Dhaka.",
          bn: "আবদুল্লাহ প্রতি শুক্রবার ক্রিকেট খেলে।\nএই সপ্তাহে সে ফাইনালের জন্য অনুশীলন করছে।\nদশ বছর বয়স থেকে সে খেলছে।\nগত বছর তার দল কাপ জিতেছিল।\nপরের মাসে সে ঢাকায় খেলবে।",
          glosses: [
            { text: "plays", bn: "খেলে (Now)", focus: true },
            { text: "is practising", bn: "অনুশীলন করছে (Around now)", focus: true },
            { text: "has played", bn: "খেলছে (Before now)", focus: true },
            { text: "won", bn: "জিতেছিল (Finished past)", focus: true },
            { text: "will play", bn: "খেলবে (Future)", focus: true },
          ],
        },
        LETS_TEST,
      ],
      questions: [
        mcq({
          id: "q-ar-1",
          prompt: bi("Which anchor is “has played since he was ten”?", "“has played since he was ten” কোন অ্যাঙ্কর?"),
          choices: [["Now"], ["Before now, linked"], ["Future"]],
          english: true,
          answer: "b",
          hint: bi("Since runs up to now.", "Since এখন পর্যন্ত চলে।"),
          why: bi("Has played with since is Before now, linked.", "since-এর সঙ্গে has played হলো Before now, linked।"),
          praise: PRAISE.great,
        }),
        mcq({
          id: "q-ar-2",
          prompt: bi("Last year Abdullah's team ___ the cup.", "গত বছর আবদুল্লাহর দল কাপ জিতেছিল: Last year Abdullah's team ___ the cup. (win)"),
          choices: [["won"], ["has won"], ["wins"]],
          english: true,
          answer: "a",
          hint: bi("Last year is closed.", "Last year বন্ধ সময়।"),
          why: bi("Last year is Finished past: won.", "Last year হলো Finished past: won।"),
          praise: PRAISE.correct,
        }),
        mcq({
          id: "q-ar-3",
          prompt: bi("What do you do first under pressure?", "চাপের মধ্যে প্রথমে কী করবেন?"),
          choices: [
            ["Find the time anchor", "সময়ের অ্যাঙ্কর খুঁজব"],
            ["Guess from the Verb", "Verb দেখে আন্দাজ করব"],
            ["Use only the Present", "শুধু Present ব্যবহার করব"],
          ],
          answer: "a",
          hint: bi("Anchor first, form second.", "আগে অ্যাঙ্কর, পরে রূপ।"),
          why: bi("The anchor tells you the form, so find it first.", "অ্যাঙ্কর রূপ বলে দেয়, তাই আগে সেটি খুঁজুন।"),
          praise: PRAISE.wellDone,
        }),
      ],
    },
  ],
};
