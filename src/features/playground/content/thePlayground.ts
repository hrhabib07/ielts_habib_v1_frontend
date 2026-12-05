import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { DoctorItem, NameSwapItem, Playground } from "@/src/features/playground/types";

type Article = "the" | "a" | "an" | "none";

const THE_TRAP: Bilingual = {
  en: "Is it the only one, or one we already know? Then it needs the.",
  bn: "এটি কি একমাত্র, বা আমাদের আগে থেকে জানা? তাহলে the লাগবে।",
};

const A_TRAP: Bilingual = {
  en: "It is new, one of many. First time we meet it: a or an.",
  bn: "এটি নতুন, অনেকের মধ্যে একটি। প্রথমবার দেখা হলে: a বা an।",
};

const NONE_TRAP: Bilingual = {
  en: "A general idea, a name, or stuff like tea and rice takes no article.",
  bn: "সাধারণ ধারণা, নাম, বা tea ও rice-এর মতো জিনিসে article লাগে না।",
};

const TRAP_FOR: Readonly<Record<Article, Bilingual>> = { the: THE_TRAP, a: A_TRAP, an: A_TRAP, none: NONE_TRAP };

/** The blank is a whole chunk ("___ moon"); the options are the same chunk with each article choice. */
function decide(
  id: string,
  before: string,
  noun: string,
  after: string,
  answer: Article,
  bn: string,
  why: Bilingual,
  options?: readonly string[],
): NameSwapItem {
  const chunk = (article: Article) => (article === "none" ? noun : `${article} ${noun}`);
  const answerChunk = chunk(answer);
  const defaults = [chunk("the"), chunk("none"), chunk(answer === "an" ? "an" : "a")];
  return {
    id,
    words: [before, `___ ${noun}`, after],
    focus: 1,
    options: options ?? [...new Set([answerChunk, ...defaults])],
    answer: answerChunk,
    bn,
    why,
    trap: TRAP_FOR[answer],
  };
}

const THE_SPOT: NameSwapItem[] = [
  decide("moon", "Abdullah looks at", "moon", "from his roof.", "the", "আবদুল্লাহ ছাদ থেকে চাঁদের দিকে তাকিয়ে আছে।", {
    en: "There is one moon in our sky: the moon.",
    bn: "আমাদের আকাশে চাঁদ একটিই: the moon।",
  }),
  decide("tea", "I like", "tea", "very much.", "none", "আমি চা খুব পছন্দ করি।", {
    en: "Tea in general takes no article: I like tea.",
    bn: "সাধারণ অর্থে tea-তে article নেই: I like tea।",
  }),
  decide("sun", "It is hot because", "sun", "is strong today.", "the", "আজ রোদ কড়া, কারণ সূর্য প্রখর।", {
    en: "There is only one sun: the sun.",
    bn: "সূর্য একটিই: the sun।",
  }),
  decide("cat", "I saw", "cat", "near my house.", "a", "আমি আমার বাসার কাছে একটি বিড়াল দেখলাম।", {
    en: "A new cat, one of many cats: a cat.",
    bn: "নতুন একটি বিড়াল, অনেকের একটি: a cat।",
  }),
  decide("rice", "Bangladeshis eat", "rice", "every day.", "none", "বাংলাদেশিরা প্রতিদিন ভাত খায়।", {
    en: "Rice in general takes no article: eat rice.",
    bn: "সাধারণ অর্থে rice-এ article নেই: eat rice।",
  }),
  decide("padma", "We cross", "Padma", "by ferry.", "the", "আমরা ফেরিতে পদ্মা পার হই।", {
    en: "Rivers take the: the Padma.",
    bn: "নদীর আগে the বসে: the Padma।",
  }),
  decide("rickshaw", "Abdullah has a rickshaw. Aisha rides", "rickshaw", "to school.", "the", "আবদুল্লাহর একটি রিকশা আছে। আয়শা সেটি করে স্কুলে যায়।", {
    en: "Abdullah's rickshaw was mentioned already: the rickshaw.",
    bn: "Abdullah-র রিকশার কথা আগেই বলা হয়েছে: the rickshaw।",
  }),
  decide("sky", "Look at", "sky", "after the rain.", "the", "বৃষ্টির পর আকাশের দিকে তাকাও।", {
    en: "There is one sky for all of us: the sky.",
    bn: "আমাদের সবার আকাশ একটিই: the sky।",
  }),
  decide("cricket", "Abdullah loves", "cricket", "very much.", "none", "আবদুল্লাহ ক্রিকেট খুব ভালোবাসে।", {
    en: "A game in general takes no article: loves cricket.",
    bn: "সাধারণ অর্থে খেলার নামে article নেই: loves cricket।",
  }),
  decide("dhaka", "Aisha lives in", "Dhaka", "with her family.", "none", "আয়শা পরিবারের সঙ্গে ঢাকায় থাকে।", {
    en: "City names take no article: lives in Dhaka.",
    bn: "শহরের নামে article নেই: lives in Dhaka।",
  }),
  decide("egg", "For breakfast I ate", "egg", "and a banana.", "an", "সকালের নাস্তায় আমি একটি ডিম আর একটি কলা খেয়েছি।", {
    en: "A new egg, and egg starts with a vowel sound: an egg.",
    bn: "নতুন একটি ডিম, আর egg শুরু হয় vowel sound দিয়ে: an egg।",
  }),
  decide("quran", "Fatima reads", "Quran", "every morning.", "the", "ফাতিমা প্রতিদিন সকালে কুরআন পড়ে।", {
    en: "The Quran is one of a kind: the Quran.",
    bn: "Quran একমাত্র একটিই: the Quran।",
  }),
  decide("football", "My brothers play", "football", "every evening.", "none", "আমার ভাইয়েরা প্রতি সন্ধ্যায় ফুটবল খেলে।", {
    en: "A game in general takes no article: play football.",
    bn: "সাধারণ অর্থে খেলার নামে article নেই: play football।",
  }),
];

const STORY_OPTIONS: readonly string[] = ["a", "an", "the"];

const FIRST_MENTION: Bilingual = {
  en: "This Noun is new, so it needs a or an. Check its first sound.",
  bn: "এই Noun নতুন, তাই a বা an লাগবে। এর প্রথম শব্দটি দেখুন।",
};

const KNOWN_ALREADY: Bilingual = {
  en: "We already heard about this one. Known means the.",
  bn: "এটির কথা আমরা আগেই শুনেছি। জানা মানে the।",
};

function story(
  id: string,
  before: string,
  answer: "a" | "an" | "the",
  after: string,
  bn: string,
  why: Bilingual,
): NameSwapItem {
  return {
    id,
    words: [before, "___", after],
    focus: 1,
    options: STORY_OPTIONS,
    answer,
    bn,
    why,
    trap: answer === "the" ? KNOWN_ALREADY : FIRST_MENTION,
  };
}

const A_THE_STORY: NameSwapItem[] = [
  story("bike", "Abdullah has a bike. Aisha likes", "the", "bike a lot.", "আবদুল্লাহর একটি বাইক আছে। আয়শা বাইকটি খুব পছন্দ করে।", {
    en: "The bike was mentioned first with a: now it is the bike.",
    bn: "বাইকের কথা প্রথমে a দিয়ে বলা হয়েছে: এখন the bike।",
  }),
  story("orange", "Aisha bought", "an", "orange. It was sweet.", "আয়শা একটি কমলা কিনল। এটি মিষ্টি ছিল।", {
    en: "First mention, vowel sound: an orange.",
    bn: "প্রথম উল্লেখ, vowel sound: an orange।",
  }),
  story("crow", "I saw a crow. Abdullah threw a stone at", "the", "crow.", "আমি একটি কাক দেখলাম। আবদুল্লাহ কাকটির দিকে ঢিল ছুড়ল।", {
    en: "The crow was already mentioned: the crow.",
    bn: "কাকটির কথা আগেই বলা হয়েছে: the crow।",
  }),
  story("umbrella", "There is", "an", "umbrella in the hall. It is blue.", "হলে একটি ছাতা আছে। এটি নীল।", {
    en: "A new thing, vowel sound: an umbrella.",
    bn: "একটি নতুন জিনিস, vowel sound: an umbrella।",
  }),
  story("dog", "Aisha has a dog. She loves", "the", "dog very much.", "আয়েশার একটি কুকুর আছে। সে কুকুরটিকে খুব ভালোবাসে।", {
    en: "We know her dog already: the dog.",
    bn: "তার কুকুরের কথা আমরা জানি: the dog।",
  }),
  story("egg", "Abdullah ate", "an", "egg and a banana. The egg was boiled.", "আবদুল্লাহ একটি ডিম আর একটি কলা খেল। ডিমটি সিদ্ধ ছিল।", {
    en: "First mention, vowel sound: an egg.",
    bn: "প্রথম উল্লেখ, vowel sound: an egg।",
  }),
  story("film", "We saw a film. Everyone loved", "the", "film.", "আমরা একটি সিনেমা দেখলাম। সবাই সিনেমাটি পছন্দ করল।", {
    en: "The film is the one we just saw: the film.",
    bn: "সিনেমাটি আমরা এইমাত্র দেখেছি: the film।",
  }),
  story("sister", "Maryam has", "a", "sister. The sister is a doctor.", "মারিয়ামর একটি বোন আছে। বোনটি ডাক্তার।", {
    en: "A new person, consonant sound: a sister.",
    bn: "একজন নতুন মানুষ, consonant sound: a sister।",
  }),
  story("phone", "My father bought a phone. He gave", "the", "phone to me.", "আমার বাবা একটি ফোন কিনলেন। তিনি ফোনটি আমাকে দিলেন।", {
    en: "The phone was mentioned already: the phone.",
    bn: "ফোনের কথা আগেই বলা হয়েছে: the phone।",
  }),
  story("apple", "I ate", "an", "apple. The apple was red.", "আমি একটি আপেল খেলাম। আপেলটি লাল ছিল।", {
    en: "First mention, vowel sound: an apple.",
    bn: "প্রথম উল্লেখ, vowel sound: an apple।",
  }),
  story("rickshaw", "Yusuf drives", "a", "rickshaw. The rickshaw is yellow.", "ইউসুফ একটি রিকশা চালায়। রিকশাটি হলুদ।", {
    en: "First mention, consonant sound: a rickshaw.",
    bn: "প্রথম উল্লেখ, consonant sound: a rickshaw।",
  }),
];

/** `[cure, wrongA, wrongB]`: the cure is moved to a slot taken from the id so it is not always first. */
function doctor(
  id: string,
  bangla: string,
  sick: string,
  diagnosis: Extract<DoctorItem["diagnosis"], "form" | "extra">,
  [cure, wrongA, wrongB]: readonly [string, string, string],
  why: Bilingual,
): DoctorItem {
  const cures = [wrongA, wrongB];
  cures.splice(id.length % 3, 0, cure);
  return { id, bangla, sick, diagnosis, cures, cure, why };
}

const MISSING_THE: Bilingual = {
  en: "A one-of-a-kind or known Noun needs the. Add it.",
  bn: "একমাত্র বা জানা Noun-এর আগে the লাগে। এটি বসান।",
};

const EXTRA_THE: Bilingual = {
  en: "Names and general ideas take no the. Remove it.",
  bn: "নাম আর সাধারণ ধারণায় the লাগে না। এটি সরিয়ে ফেলুন।",
};

const THE_DOCTOR: DoctorItem[] = [
  doctor("moon", "চাঁদটি আজ রাতে উজ্জ্বল।", "Moon is bright tonight.", "form", [
    "The moon is bright tonight.",
    "A moon is bright tonight.",
    "Moon are bright tonight.",
  ], MISSING_THE),
  doctor("sun-east", "সূর্য পূর্ব দিকে ওঠে।", "Sun rises in east.", "form", [
    "The sun rises in the east.",
    "A sun rises in the east.",
    "The sun rises in east.",
  ], MISSING_THE),
  doctor("dhaka-big", "ঢাকা একটি বড় শহর।", "The Dhaka is a big city.", "extra", [
    "Dhaka is a big city.",
    "The Dhaka is big city.",
    "A Dhaka is a big city.",
  ], EXTRA_THE),
  doctor("Abdullah-cricket", "আবদুল্লাহ ক্রিকেট খেলে।", "Abdullah plays the cricket.", "extra", [
    "Abdullah plays cricket.",
    "Abdullah plays a cricket.",
    "Abdullah play the cricket.",
  ], EXTRA_THE),
  doctor("cat-story", "আমি একটি বিড়াল দেখলাম। বিড়ালটি কালো ছিল।", "I saw a cat. A cat was black.", "form", [
    "I saw a cat. The cat was black.",
    "I saw the cat. The cat was black.",
    "I saw a cat. Cat was black.",
  ], {
    en: "The second time, the cat is known. Say the cat.",
    bn: "দ্বিতীয়বার বিড়ালটি জানা। বলুন the cat।",
  }),
  doctor("bangladesh-warm", "বাংলাদেশ একটি গরম দেশ।", "The Bangladesh is a warm country.", "extra", [
    "Bangladesh is a warm country.",
    "The Bangladesh is warm country.",
    "Bangladesh is warm country.",
  ], EXTRA_THE),
  doctor("sky-blue", "আজ আকাশ নীল।", "Sky is blue today.", "form", [
    "The sky is blue today.",
    "A sky is blue today.",
    "Sky are blue today.",
  ], MISSING_THE),
  doctor("padma-ferry", "আমরা ফেরিতে পদ্মা পার হই।", "We cross Padma by ferry.", "form", [
    "We cross the Padma by ferry.",
    "We cross a Padma by ferry.",
    "We cross Padma by the ferry.",
  ], MISSING_THE),
  doctor("rice-daily", "আয়শা প্রতিদিন ভাত খায়।", "Aisha eats the rice every day.", "extra", [
    "Aisha eats rice every day.",
    "Aisha eats a rice every day.",
    "Aisha eat the rice every day.",
  ], EXTRA_THE),
  doctor("tea-like", "আমি চা পছন্দ করি।", "I like the tea.", "extra", [
    "I like tea.",
    "I like a tea.",
    "I likes the tea.",
  ], {
    en: "You like tea in general, so no the. Remove it.",
    bn: "আপনি সাধারণভাবে চা পছন্দ করেন, তাই the নয়। এটি সরিয়ে ফেলুন।",
  }),
];

export const THE_PLAYGROUND: Playground = {
  id: "level-3-playground-the",
  afterStepId: "level-3-step-the",
  title: { en: "The Playground", bn: "The প্লেগ্রাউন্ড" },
  topic: { en: "The", bn: "The" },
  rounds: [
    {
      id: "the-spot",
      kind: "name-swap",
      title: { en: "The or Not?", bn: "The নাকি না?" },
      goal: {
        en: "Does the Noun need the, a / an, or nothing? Decide from what the speaker means.",
        bn: "Noun-এর আগে the, a / an, নাকি কিছুই নয়? বক্তা কী বোঝাচ্ছে তা দেখে ঠিক করুন।",
      },
      instruction: { en: "Pick the right chunk for the blank.", bn: "শূন্যস্থানের জন্য সঠিক অংশটি বেছে নিন।" },
      rule: {
        text: { en: "Known or one of a kind: the. New: a / an. General or a name: nothing.", bn: "জানা বা একমাত্র: the। নতুন: a / an। সাধারণ বা নাম: কিছুই নয়।" },
        example: "Abdullah looks at the moon.",
        mark: "the moon",
      },
      pick: 5,
      items: THE_SPOT,
    },
    {
      id: "a-the-story",
      kind: "name-swap",
      title: { en: "A then The", bn: "আগে A, তারপর The" },
      goal: {
        en: "Finish the mini story. New things get a / an. Known things get the.",
        bn: "ছোট গল্পটি শেষ করুন। নতুন জিনিসে a / an। জানা জিনিসে the।",
      },
      instruction: { en: "Pick a, an or the.", bn: "a, an নাকি the বেছে নিন।" },
      rule: {
        text: { en: "First mention: a / an. Next mention: the.", bn: "প্রথম উল্লেখ: a / an। পরের উল্লেখ: the।" },
        example: "I saw a cat. The cat was black.",
        mark: "The",
      },
      pick: 5,
      items: A_THE_STORY,
    },
    {
      id: "the-doctor",
      kind: "sentence-doctor",
      title: { en: "The Doctor", bn: "The ডাক্তার" },
      goal: {
        en: "Two Bangla traps: the goes missing, or an extra the sneaks in.",
        bn: "দুটি বাংলা ফাঁদ: the বাদ পড়ে যায়, অথবা বাড়তি the ঢুকে পড়ে।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: { en: "One of a kind: add the. Names and general ideas: no the.", bn: "একমাত্র জিনিস: the বসান। নাম আর সাধারণ ধারণা: the নয়।" },
        example: "The sun is hot in Dhaka.",
        mark: "The sun",
      },
      pick: 5,
      items: THE_DOCTOR,
    },
  ],
  learned: [
    { en: "The points to one exact Noun that we both know.", bn: "The এমন একটি নির্দিষ্ট Noun দেখায়, যা আমরা দুজনেই জানি।" },
    { en: "First mention: a cat. Next mention: the cat.", bn: "প্রথম উল্লেখ: a cat। পরের উল্লেখ: the cat।" },
    { en: "One of a kind takes the: the sun, the moon, the Padma, the Quran.", bn: "একমাত্র জিনিসে the: the sun, the moon, the Padma, the Quran।" },
    { en: "Names and general ideas take no the: Dhaka, cricket, tea.", bn: "নাম আর সাধারণ ধারণায় the নেই: Dhaka, cricket, tea।" },
  ],
  realLifeTip: {
    en: "{name}, tell a tiny story today: I saw a rickshaw. The rickshaw was red. Use a first, then the.",
    bn: "{name}, আজ একটি ছোট গল্প বলুন: I saw a rickshaw. The rickshaw was red। আগে a, তারপর the ব্যবহার করুন।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My The Sentences", bn: "আমার The বাক্য" },
    sub: { en: "Sentences you fixed yourself, {name}!", bn: "{name}, নিজের হাতে ঠিক করা বাক্য!" },
  },
};
