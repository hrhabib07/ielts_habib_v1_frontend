import type { Bilingual } from "@/src/features/chat-lesson/types";
import type {
  NameSwapItem,
  Playground,
  SpotlightItem,
  TalkAccepts,
  TalkItem,
  WordTrap,
} from "@/src/features/playground/types";

const ONLY_ARTICLES: Bilingual = {
  en: "The articles are only a, an and the. Find the tiny word that sits before a Noun.",
  bn: "Article মাত্র তিনটি: a, an, the। Noun-এর আগে বসা ছোট শব্দটি খুঁজুন।",
};

const OWNER_OR_POINTER: Bilingual = {
  en: "That word tells whose or which one. It is not a, an or the. Find the real article.",
  bn: "এই শব্দটি বলে কার বা কোনটি। এটি a, an বা the নয়। আসল article খুঁজুন।",
};

const NAMES_THING: Bilingual = {
  en: "That is the Noun. The article sits right before it, or before its describing word.",
  bn: "এটি Noun। Article ঠিক এর আগে বা এর বর্ণনার শব্দের আগে বসে।",
};

const OWNER_OR_POINTER_WORDS = new Set(["my", "his", "her", "our", "their", "your", "this", "that", "these", "those"]);

/** Every wrong word gets an article hint, never the Verb hint of the Level 1 spotlight. */
function spot(
  id: string,
  words: readonly string[],
  article: number,
  nouns: readonly number[],
  bn: string,
  why: Bilingual,
): SpotlightItem {
  const traps: WordTrap[] = words.flatMap((word, index) => {
    if (index === article) return [];
    const bare = word.toLowerCase().replace(/[.,!?]+$/, "");
    const hint = OWNER_OR_POINTER_WORDS.has(bare) ? OWNER_OR_POINTER : nouns.includes(index) ? NAMES_THING : ONLY_ARTICLES;
    return [{ index, hint }];
  });
  return { id, words, verb: article, bn, why, traps, role: "Article" };
}

const ARTICLE_SPOT: SpotlightItem[] = [
  spot("Abdullah-bike", ["Abdullah", "has", "a", "bike."], 2, [3], "আবদুল্লাহর একটি বাইক আছে।", {
    en: "A sits before the Noun bike. It means one bike.",
    bn: "A Noun bike-এর আগে বসেছে। এর মানে একটি বাইক।",
  }),
  spot("Aisha-apple", ["Aisha", "eats", "an", "apple."], 2, [3], "আয়শা একটি আপেল খায়।", {
    en: "An sits before apple, which starts with a vowel sound.",
    bn: "An বসেছে apple-এর আগে, যা vowel sound দিয়ে শুরু।",
  }),
  spot("bus-late", ["The", "bus", "is", "late."], 0, [1], "বাসটি দেরি করছে।", {
    en: "The sits before bus. It points to one known bus.",
    bn: "The বসেছে bus-এর আগে। এটি একটি জানা বাসকে দেখায়।",
  }),
  spot("i-student", ["I", "am", "a", "student."], 2, [3], "আমি একজন ছাত্র।", {
    en: "A sits before the job Noun student.",
    bn: "A পেশার Noun student-এর আগে বসেছে।",
  }),
  spot("she-engineer", ["She", "is", "an", "engineer."], 2, [3], "সে একজন প্রকৌশলী।", {
    en: "An sits before engineer, which starts with a vowel sound.",
    bn: "An বসেছে engineer-এর আগে, যা vowel sound দিয়ে শুরু।",
  }),
  spot("wait-bus-stop", ["We", "wait", "at", "the", "bus", "stop."], 3, [5], "আমরা বাস স্টপে অপেক্ষা করি।", {
    en: "The sits before the Noun phrase bus stop.",
    bn: "The বসেছে Noun phrase bus stop-এর আগে।",
  }),
  spot("father-rickshaw", ["My", "father", "drives", "a", "rickshaw."], 3, [1, 4], "আমার বাবা রিকশা চালান।", {
    en: "A sits before rickshaw. My is an owner word, not an article.",
    bn: "A বসেছে rickshaw-এর আগে। My মালিকানার শব্দ, article নয়।",
  }),
  spot("old-bus", ["That", "is", "an", "old", "bus."], 2, [4], "ওটা একটি পুরনো বাস।", {
    en: "An sits before old, and old has a vowel sound. That only points.",
    bn: "An বসেছে old-এর আগে, আর old-এ vowel sound আছে। That শুধু দেখায়।",
  }),
  spot("Aisha-tea", ["Aisha", "drinks", "the", "tea."], 2, [3], "আয়শা চা-টা পান করছে।", {
    en: "The sits before tea. It means the exact tea we know.",
    bn: "The বসেছে tea-এর আগে। এর মানে আমাদের জানা নির্দিষ্ট চা।",
  }),
  spot("honest-man", ["He", "is", "an", "honest", "man."], 2, [4], "সে একজন সৎ মানুষ।", {
    en: "An sits before honest. The h is silent, so it starts with a vowel sound.",
    bn: "An বসেছে honest-এর আগে। h শোনা যায় না, তাই vowel sound।",
  }),
  spot("cricket-park", ["Abdullah", "plays", "cricket", "in", "the", "park."], 4, [2, 5], "আবদুল্লাহ পার্কে ক্রিকেট খেলে।", {
    en: "The sits before park. Cricket takes no article here.",
    bn: "The বসেছে park-এর আগে। এখানে cricket-এর আগে article নেই।",
  }),
  spot("crow-roof", ["A", "crow", "sits", "on", "my", "roof."], 0, [1, 5], "একটি কাক আমার ছাদে বসে আছে।", {
    en: "A sits before crow. My is an owner word, not an article.",
    bn: "A বসেছে crow-এর আগে। My মালিকানার শব্দ, article নয়।",
  }),
];

const A_TRAP: Bilingual = {
  en: "Say the next word out loud. It starts with a consonant sound, so you need a.",
  bn: "পরের শব্দটি জোরে বলুন। এটি consonant sound দিয়ে শুরু, তাই লাগবে a।",
};

const AN_TRAP: Bilingual = {
  en: "Say the next word out loud. It starts with a vowel sound, so you need an.",
  bn: "পরের শব্দটি জোরে বলুন। এটি vowel sound দিয়ে শুরু, তাই লাগবে an।",
};

const A_AN: readonly string[] = ["a", "an"];

/** The blank sits between two chunks; the answer is the article, which fills the sentence when done. */
function pickItem(
  id: string,
  before: string,
  after: string,
  answer: "a" | "an",
  bn: string,
  why: Bilingual,
  trap?: Bilingual,
): NameSwapItem {
  return {
    id,
    words: [before, "___", after],
    focus: 1,
    options: A_AN,
    answer,
    bn,
    why,
    trap: trap ?? (answer === "a" ? A_TRAP : AN_TRAP),
  };
}

const A_AN_PICK: NameSwapItem[] = [
  pickItem("orange", "Abdullah eats", "orange every morning.", "an", "আবদুল্লাহ প্রতিদিন সকালে একটি কমলা খায়।", {
    en: "Orange starts with the vowel sound o: an orange.",
    bn: "Orange শুরু হয় vowel sound o দিয়ে: an orange।",
  }),
  pickItem(
    "university",
    "Aisha studies at",
    "university in Dhaka.",
    "a",
    "আয়শা ঢাকার একটি বিশ্ববিদ্যালয়ে পড়ে।",
    { en: "University starts with the sound yoo, a consonant sound: a university.", bn: "University শুরু হয় ইউ শব্দে, এটি consonant sound: a university।" },
    { en: "Do not trust the letter u. What do you hear first? Yoo. That is a consonant sound.", bn: "u অক্ষরে ভরসা করবেন না। প্রথমে কী শোনেন? ইউ। এটি consonant sound।" },
  ),
  pickItem(
    "hour",
    "I will wait for",
    "hour.",
    "an",
    "আমি এক ঘণ্টা অপেক্ষা করব।",
    { en: "Hour sounds like our, a vowel sound: an hour.", bn: "Hour শোনা যায় our-এর মতো, vowel sound: an hour।" },
    { en: "The letter h is silent in hour. Say it out loud: our. That is a vowel sound.", bn: "hour-এ h শোনা যায় না। জোরে বলুন: আওয়ার। এটি vowel sound।" },
  ),
  pickItem("rickshaw", "We take", "rickshaw to school.", "a", "আমরা রিকশায় স্কুলে যাই।", {
    en: "Rickshaw starts with the consonant sound r: a rickshaw.",
    bn: "Rickshaw শুরু হয় consonant sound r দিয়ে: a rickshaw।",
  }),
  pickItem("umbrella", "It is raining. Take", "umbrella.", "an", "বৃষ্টি হচ্ছে। একটি ছাতা নিন।", {
    en: "Umbrella starts with the vowel sound uh: an umbrella.",
    bn: "Umbrella শুরু হয় vowel sound আ দিয়ে: an umbrella।",
  }),
  pickItem(
    "uniform",
    "Every student wears",
    "uniform.",
    "a",
    "প্রতিটি শিক্ষার্থী ইউনিফর্ম পরে।",
    { en: "Uniform starts with the sound yoo, a consonant sound: a uniform.", bn: "Uniform শুরু হয় ইউ শব্দে, এটি consonant sound: a uniform।" },
    { en: "Look past the letter u. Say the word: yoo-nifawm. A consonant sound starts it.", bn: "u অক্ষর ছাড়িয়ে শব্দটি বলুন: ইউনিফর্ম। এটি consonant sound দিয়ে শুরু।" },
  ),
  pickItem("egg", "Mother cooks", "egg for breakfast.", "an", "মা সকালের নাস্তায় একটি ডিম রান্না করেন।", {
    en: "Egg starts with the vowel sound e: an egg.",
    bn: "Egg শুরু হয় vowel sound e দিয়ে: an egg।",
  }),
  pickItem("old-bus", "This is", "old bus.", "an", "এটি একটি পুরনো বাস।", {
    en: "The word right after the article is old, a vowel sound: an old bus.",
    bn: "Article-এর ঠিক পরের শব্দ old, vowel sound: an old bus।",
  }),
  pickItem("big-mango", "Aisha has", "big mango.", "a", "আয়েশার কাছে একটি বড় আম আছে।", {
    en: "The next word is big, a consonant sound: a big mango. Mango does not decide.",
    bn: "পরের শব্দ big, consonant sound: a big mango। Mango ঠিক করে না।",
  }),
  pickItem("honest", "Abdullah is", "honest boy.", "an", "আবদুল্লাহ একজন সৎ ছেলে।", {
    en: "Honest starts with a silent h, so you hear a vowel sound: an honest boy.",
    bn: "Honest শুরু হয় নীরব h দিয়ে, তাই শোনা যায় vowel sound: an honest boy।",
  }),
  pickItem("engineer", "My uncle is", "engineer.", "an", "আমার চাচা একজন প্রকৌশলী।", {
    en: "Engineer starts with the vowel sound e: an engineer.",
    bn: "Engineer শুরু হয় vowel sound e দিয়ে: an engineer।",
  }),
  pickItem("teacher", "Mrs. Rahman is", "teacher.", "a", "মিসেস রহমান একজন শিক্ষক।", {
    en: "Teacher starts with the consonant sound t: a teacher.",
    bn: "Teacher শুরু হয় consonant sound t দিয়ে: a teacher।",
  }),
  pickItem(
    "useful-app",
    "This is",
    "useful app.",
    "a",
    "এটি একটি কাজের অ্যাপ।",
    { en: "Useful starts with the sound yoo, a consonant sound: a useful app.", bn: "Useful শুরু হয় ইউ শব্দে, এটি consonant sound: a useful app।" },
    { en: "Do not trust the letter u. Say useful: yoo-sful. A consonant sound starts it.", bn: "u অক্ষরে ভরসা করবেন না। বলুন useful: ইউজফুল। এটি consonant sound দিয়ে শুরু।" },
  ),
  pickItem(
    "one-taka",
    "I found",
    "one-taka coin.",
    "a",
    "আমি এক টাকার একটি কয়েন পেয়েছি।",
    { en: "One sounds like wun, a consonant sound: a one-taka coin.", bn: "One শোনা যায় ওয়ান-এর মতো, consonant sound: a one-taka coin।" },
    { en: "The letter o looks like a vowel, but one sounds like wun. That is a consonant sound.", bn: "o অক্ষর vowel-এর মতো দেখালেও one শোনা যায় ওয়ান। এটি consonant sound।" },
  ),
];

const NOT_A_JOB_SELF: Bilingual = {
  en: "“I” does not fit here. Type a / an plus a job or a thing.",
  bn: "এখানে “I” মানায় না। a / an এর সঙ্গে একটি পেশা বা জিনিস লিখুন।",
};

const WRONG_ARTICLE: Bilingual = {
  en: "Check the first sound of the next word. A vowel sound needs an. A consonant sound needs a.",
  bn: "পরের শব্দের প্রথম শব্দটি দেখুন। Vowel sound হলে an। Consonant sound হলে a।",
};

/** `wrong` lists the exact a / an slips we expect, e.g. "a engineer". Everything else is judged normally. */
function talk(
  id: string,
  question: Bilingual,
  verb: { one: string; many: string } | undefined,
  after: string,
  accepts: TalkAccepts,
  cards: readonly string[],
  wrong: readonly string[],
): TalkItem {
  return {
    id,
    question,
    frame: verb ? { verb, after } : { after },
    accepts,
    allowSelf: false,
    selfHint: NOT_A_JOB_SELF,
    cards,
    traps: wrong.map((text) => ({ text, hint: WRONG_ARTICLE })),
  };
}

const A_AN_TALK: TalkItem[] = [
  talk(
    "who-helps-sick",
    { en: "Who helps sick people in a hospital? Type a / an + the job.", bn: "হাসপাতালে কে অসুস্থ মানুষকে সাহায্য করে? a / an + পেশা লিখুন।" },
    { one: "helps", many: "help" },
    "sick people.",
    "person",
    ["A doctor", "A nurse", "A surgeon", "A paramedic"],
    ["an doctor", "an nurse", "an surgeon", "an paramedic"],
  ),
  talk(
    "who-teaches",
    { en: "Who teaches you English? Type a / an + the job.", bn: "কে আপনাকে ইংরেজি শেখায়? a / an + পেশা লিখুন।" },
    { one: "teaches", many: "teach" },
    "me English.",
    "person",
    ["A teacher", "An English teacher", "A tutor", "An instructor"],
    ["an teacher", "a english teacher", "an tutor", "a instructor"],
  ),
  talk(
    "who-drives",
    { en: "Who takes people around your area? Type a / an + the job.", bn: "আপনার এলাকায় কে মানুষকে নিয়ে যায়? a / an + পেশা লিখুন।" },
    { one: "takes", many: "take" },
    "people to the bazar.",
    "person",
    ["A rickshaw puller", "A driver", "A CNG driver", "An auto driver"],
    ["an rickshaw puller", "an driver", "an cng driver", "a auto driver"],
  ),
  talk(
    "name-a-fruit",
    { en: "Name a fruit you love. Type a / an + the fruit.", bn: "আপনার প্রিয় একটি ফলের নাম লিখুন। a / an + ফল লিখুন।" },
    { one: "is", many: "are" },
    "sweet and juicy.",
    "thing",
    ["A mango", "An apple", "An orange", "A banana"],
    ["a apple", "a orange", "an mango", "an banana"],
  ),
  talk(
    "in-my-bag",
    { en: "Name one thing in your school bag. Type a / an + the thing.", bn: "আপনার স্কুল ব্যাগের একটি জিনিসের নাম লিখুন। a / an + জিনিস লিখুন।" },
    { one: "is", many: "are" },
    "in my bag.",
    "thing",
    ["A notebook", "An umbrella", "A water bottle", "An eraser"],
    ["a umbrella", "a eraser", "an notebook", "an water bottle"],
  ),
  talk(
    "fixes-phones",
    { en: "Who fixes broken phones near your home? Type a / an + the job.", bn: "আপনার বাসার কাছে কে ভাঙা ফোন ঠিক করে? a / an + পেশা লিখুন।" },
    { one: "fixes", many: "fix" },
    "broken phones.",
    "person",
    ["A mechanic", "An electrician", "A technician", "An engineer"],
    ["an mechanic", "a electrician", "an technician", "a engineer"],
  ),
  talk(
    "dream-job",
    { en: "Name a job you would love to do. Type a / an + the job.", bn: "যে পেশা করতে চান তার নাম লিখুন। a / an + পেশা লিখুন।" },
    { one: "is", many: "are" },
    "my dream job.",
    "thing",
    ["A pilot", "An engineer", "A doctor", "An artist"],
    ["an pilot", "a engineer", "an doctor", "a artist"],
  ),
  talk(
    "sells-veg",
    { en: "Who sells fresh vegetables at the bazar? Type a / an + the job.", bn: "বাজারে কে তাজা সবজি বিক্রি করে? a / an + পেশা লিখুন।" },
    { one: "sells", many: "sell" },
    "fresh vegetables every morning.",
    "person",
    ["A farmer", "A shopkeeper", "A vendor", "An uncle"],
    ["an farmer", "an shopkeeper", "an vendor", "a uncle"],
  ),
];

export const A_AN_PLAYGROUND: Playground = {
  id: "level-3-playground-a-an",
  afterStepId: "level-3-step-a-an",
  title: { en: "A · An Playground", bn: "A · An প্লেগ্রাউন্ড" },
  topic: { en: "A · An", bn: "A · An" },
  rounds: [
    {
      id: "article-spot",
      kind: "verb-spotlight",
      title: { en: "Article Spotlight", bn: "Article-এ আলো ফেলুন" },
      goal: {
        en: "Articles are tiny: a, an, the. Find the one in each sentence.",
        bn: "Article ছোট: a, an, the। প্রতিটি বাক্যে সেটি খুঁজুন।",
      },
      instruction: { en: "Tap the article.", bn: "Article-এ ট্যাপ করুন।" },
      rule: {
        text: { en: "An article is a, an or the. It sits before a Noun.", bn: "Article হলো a, an বা the। এটি Noun-এর আগে বসে।" },
        example: "Abdullah has a bike.",
        mark: "a",
      },
      pick: 5,
      items: ARTICLE_SPOT,
    },
    {
      id: "a-an-pick",
      kind: "name-swap",
      title: { en: "A or An?", bn: "A নাকি An?" },
      goal: {
        en: "Your mouth decides. Listen to the first sound of the next word, not its first letter.",
        bn: "আপনার মুখই ঠিক করে দেবে। পরের শব্দের প্রথম অক্ষর নয়, প্রথম শব্দটি শুনুন।",
      },
      instruction: { en: "Pick a or an.", bn: "a নাকি an বেছে নিন।" },
      rule: {
        text: { en: "Vowel sound: an. Consonant sound: a. Sound beats spelling.", bn: "Vowel sound: an। Consonant sound: a। বানানের চেয়ে উচ্চারণ বড়।" },
        example: "I wait for an hour.",
        mark: "an",
      },
      pick: 6,
      items: A_AN_PICK,
    },
    {
      id: "a-an-talk",
      kind: "talk",
      title: { en: "A · An Talk", bn: "A · An নিয়ে কথা" },
      goal: {
        en: "Name real jobs and things around you. Do not forget the tiny word.",
        bn: "আশেপাশের সত্যিকারের পেশা আর জিনিসের নাম বলুন। ছোট শব্দটি ভুলবেন না।",
      },
      instruction: { en: "Type a / an + the job or thing.", bn: "a / an + পেশা বা জিনিস লিখুন।" },
      rule: {
        text: { en: "Type the tiny word and the Noun. The rest of the sentence is ready.", bn: "ছোট শব্দ আর Noun লিখুন। বাক্যের বাকিটা তৈরি আছে।" },
        example: "A doctor helps sick people.",
        mark: "A doctor",
      },
      pick: 4,
      items: A_AN_TALK,
    },
  ],
  learned: [
    { en: "A and an mean one. They sit before a Noun.", bn: "A আর an মানে একটি। এরা Noun-এর আগে বসে।" },
    { en: "Sound decides: an hour, a university, an old bus, a big mango.", bn: "উচ্চারণ ঠিক করে: an hour, a university, an old bus, a big mango।" },
    { en: "A job needs a / an: I am a student, not I am student.", bn: "পেশার আগে a / an লাগে: I am a student, I am student নয়।" },
    { en: "Plural Nouns and things like tea or rice take no a / an.", bn: "Plural Noun আর tea, rice-এর মতো জিনিসের আগে a / an বসে না।" },
  ],
  realLifeTip: {
    en: "{name}, look around your room. Say five things with a / an: a fan, an egg, an umbrella.",
    bn: "{name}, নিজের ঘরের চারপাশে তাকান। a / an দিয়ে পাঁচটি জিনিস বলুন: a fan, an egg, an umbrella।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My A · An Sentences", bn: "আমার A · An বাক্য" },
    sub: { en: "Real jobs and things from your own world, {name}!", bn: "{name}, নিজের দুনিয়ার সত্যিকারের পেশা আর জিনিস!" },
  },
};
