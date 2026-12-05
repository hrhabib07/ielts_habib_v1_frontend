import type { Bilingual } from "@/src/features/chat-lesson/types";
import type { BeVerb, BridgeItem, Diagnosis, DoctorItem, Playground } from "@/src/features/playground/types";

const HINT = {
  you: { en: "“You” always takes “are”, even for one person.", bn: "“You”-এর সঙ্গে সবসময় “are”, একজন হলেও।" },
  they: { en: "“They” is more than one: are.", bn: "“They” একাধিক: are।" },
  and: { en: "Two names joined with and are more than one: are.", bn: "and দিয়ে জোড়া দুটি নাম মানে একাধিক: are।" },
  i: { en: "“I” never takes “is”. It has its own word.", bn: "“I”-এর সঙ্গে কখনো “is” নয়। এর নিজের আলাদা শব্দ আছে।" },
  plural: { en: "Count the Subject. More than one takes “are”.", bn: "Subject গুনুন। একাধিক হলে “are”।" },
} as const satisfies Record<string, Bilingual>;

function bridge(
  id: string,
  bangla: string,
  before: string,
  after: string,
  answer: BeVerb,
  why: Bilingual,
  trap?: { pick: BeVerb; hint: Bilingual },
): BridgeItem {
  return trap ? { id, bangla, before, after, answer, why, trap } : { id, bangla, before, after, answer, why };
}

const BE_WHEEL: BridgeItem[] = [
  bridge("class-seven", "আমি সপ্তম শ্রেণিতে পড়ি।", "I", "in Class 7.", "am", { en: "I → am.", bn: "I → am।" }, { pick: "is", hint: HINT.i }),
  bridge("Abdullah-friend", "আবদুল্লাহ আমার বন্ধু।", "Abdullah", "my friend.", "is", { en: "One person → is.", bn: "একজন → is।" }),
  bridge("we-home", "আমরা বাসায় আছি।", "We", "at home.", "are", { en: "We → are.", bn: "We → are।" }),
  bridge("you-late", "তুমি দেরি করেছ।", "You", "late.", "are", { en: "You → are, always.", bn: "You → সবসময় are।" }, { pick: "is", hint: HINT.you }),
  bridge(
    "Aisha-sadia",
    "আয়শা আর মারিয়াম বন্ধু।",
    "Aisha and Maryam",
    "friends.",
    "are",
    { en: "Two people → are.", bn: "দুজন → are।" },
    { pick: "is", hint: HINT.and },
  ),
  bridge("tea-hot", "চা গরম।", "The tea", "hot.", "is", { en: "One thing → is.", bn: "একটি জিনিস → is।" }),
  bridge(
    "brothers-field",
    "আমার ভাইয়েরা মাঠে।",
    "My brothers",
    "in the field.",
    "are",
    { en: "More than one → are.", bn: "একাধিক → are।" },
    { pick: "is", hint: HINT.plural },
  ),
  bridge("she-tired", "সে ক্লান্ত।", "She", "tired.", "is", { en: "She → is.", bn: "She → is।" }),
  bridge("bus-late", "বাসটি দেরিতে।", "The bus", "late.", "is", { en: "One thing → is.", bn: "একটি জিনিস → is।" }),
  bridge("i-happy", "আমি খুশি।", "I", "happy.", "am", { en: "I → am.", bn: "I → am।" }, { pick: "is", hint: HINT.i }),
  bridge("they-home", "ওরা ঘরে আছে।", "They", "at home.", "are", { en: "They → are.", bn: "They → are।" }, { pick: "is", hint: HINT.they }),
  bridge("mother-busy", "আমার মা ব্যস্ত।", "My mother", "busy.", "is", { en: "One person → is.", bn: "একজন → is।" }),
  bridge(
    "children-park",
    "বাচ্চারা পার্কে।",
    "The children",
    "in the park.",
    "are",
    { en: "Children is Plural → are.", bn: "Children হলো Plural → are।" },
    { pick: "is", hint: { en: "Children is already Plural.", bn: "Children আগে থেকেই Plural।" } },
  ),
  bridge(
    "Abdullah-and-i",
    "আবদুল্লাহ আর আমি ক্লাসে।",
    "Abdullah and I",
    "in class.",
    "are",
    { en: "Two people → are.", bn: "দুজন → are।" },
    { pick: "am", hint: { en: "The Subject is two people, not just I.", bn: "Subject দুজন, শুধু I নয়।" } },
  ),
  bridge("fan-old", "ফ্যানটি পুরনো।", "The fan", "old.", "is", { en: "One thing → is.", bn: "একটি জিনিস → is।" }),
  bridge("books-new", "বইগুলো নতুন।", "The books", "new.", "are", { en: "More than one → are.", bn: "একাধিক → are।" }, { pick: "is", hint: HINT.plural }),
];

const BE_COMPLETE: BridgeItem[] = [
  bridge("father-teacher", "আমার বাবা একজন শিক্ষক।", "My father", "a teacher.", "is", {
    en: "Be + Noun (a teacher). One person → is.",
    bn: "Be + Noun (a teacher)। একজন → is।",
  }),
  bridge("i-tired", "আমি ক্লান্ত।", "I", "tired.", "am", { en: "Be + adjective (tired). I → am.", bn: "Be + adjective (tired)। I → am।" }, { pick: "is", hint: HINT.i }),
  bridge("they-park", "তারা পার্কে।", "They", "in the park.", "are", {
    en: "Be + place (in the park). They → are.",
    bn: "Be + জায়গা (in the park)। They → are।",
  }),
  bridge("Aisha-doctor", "আয়শা একজন ডাক্তার।", "Aisha", "a doctor.", "is", {
    en: "Be + Noun (a doctor). One person → is.",
    bn: "Be + Noun (a doctor)। একজন → is।",
  }),
  bridge("we-hungry", "আমরা ক্ষুধার্ত।", "We", "hungry.", "are", { en: "Be + adjective (hungry). We → are.", bn: "Be + adjective (hungry)। We → are।" }),
  bridge("shop-closed", "দোকানটি বন্ধ।", "The shop", "closed.", "is", {
    en: "Be + adjective (closed). One thing → is.",
    bn: "Be + adjective (closed)। একটি জিনিস → is।",
  }),
  bridge("you-friend", "তুমি আমার ভালো বন্ধু।", "You", "my good friend.", "are", {
    en: "Be + Noun phrase (my good friend). You → are.",
    bn: "Be + Noun phrase (my good friend)। You → are।",
  }, { pick: "is", hint: HINT.you }),
  bridge("Abdullah-karim-stadium", "আবদুল্লাহ আর ইউসুফ স্টেডিয়ামে।", "Abdullah and Yusuf", "at the stadium.", "are", {
    en: "Be + place (at the stadium). Two people → are.",
    bn: "Be + জায়গা (at the stadium)। দুজন → are।",
  }, { pick: "is", hint: HINT.and }),
  bridge("rice-cold", "ভাতটা ঠান্ডা।", "The rice", "cold.", "is", {
    en: "Be + adjective (cold). One thing → is.",
    bn: "Be + adjective (cold)। একটি জিনিস → is।",
  }),
  bridge("i-dhaka", "আমি ঢাকায়।", "I", "in Dhaka.", "am", { en: "Be + place (in Dhaka). I → am.", bn: "Be + জায়গা (in Dhaka)। I → am।" }, { pick: "is", hint: HINT.i }),
  bridge("uncle-farmer", "আমার চাচা একজন কৃষক।", "My uncle", "a farmer.", "is", {
    en: "Be + Noun (a farmer). One person → is.",
    bn: "Be + Noun (a farmer)। একজন → is।",
  }),
  bridge("girls-ready", "মেয়েরা প্রস্তুত।", "The girls", "ready.", "are", {
    en: "Be + adjective (ready). More than one → are.",
    bn: "Be + adjective (ready)। একাধিক → are।",
  }, { pick: "is", hint: HINT.plural }),
];

/** `[cure, wrongA, wrongB]`: the cure is moved to a slot taken from the id so it is not always first. */
function doctor(
  id: string,
  bangla: string,
  sick: string,
  diagnosis: Extract<Diagnosis, "verb" | "form">,
  [cure, wrongA, wrongB]: readonly [string, string, string],
  why: Bilingual,
): DoctorItem {
  const cures = [wrongA, wrongB];
  cures.splice(id.length % 3, 0, cure);
  return { id, bangla, sick, diagnosis, cures, cure, why };
}

const MISSING_BE: Bilingual = {
  en: "Bangla can skip the be Verb. English cannot: add am, is or are.",
  bn: "বাংলায় be Verb বাদ দেওয়া যায়। ইংরেজিতে যায় না: am, is বা are বসান।",
};

const WRONG_BE: Bilingual = {
  en: "The be Verb must match the Subject: I am, he, she, it is, you, we, they are.",
  bn: "be Verb Subject-এর সঙ্গে মিলতে হবে: I am, he, she, it is, you, we, they are।",
};

const BE_DOCTOR: DoctorItem[] = [
  doctor("student", "আমি একজন ছাত্র।", "I a student.", "verb", ["I am a student.", "I is a student.", "Me a student."], MISSING_BE),
  doctor("Aisha-kind", "আয়শা খুব দয়ালু।", "Aisha very kind.", "verb", ["Aisha is very kind.", "Aisha are very kind.", "Aisha am very kind."], MISSING_BE),
  doctor("they-bazar", "তারা বাজারে।", "They at the bazar.", "verb", ["They are at the bazar.", "They is at the bazar.", "They am at the bazar."], MISSING_BE),
  doctor("father-farmer", "আমার বাবা একজন কৃষক।", "My father a farmer.", "verb", ["My father is a farmer.", "My father are a farmer.", "My father a farmer is."], MISSING_BE),
  doctor("tea-hot", "চা খুব গরম।", "The tea very hot.", "verb", ["The tea is very hot.", "The tea are very hot.", "The tea am very hot."], MISSING_BE),
  doctor("we-ready", "আমরা প্রস্তুত।", "We ready.", "verb", ["We are ready.", "We is ready.", "We am ready."], MISSING_BE),
  doctor("they-happy", "তারা খুশি।", "They is happy.", "form", ["They are happy.", "They am happy.", "They be happy."], WRONG_BE),
  doctor("i-hungry", "আমার খিদে পেয়েছে।", "I is hungry.", "form", ["I am hungry.", "I are hungry.", "Me is hungry."], WRONG_BE),
  doctor("we-friends", "আমরা বন্ধু।", "We is friends.", "form", ["We are friends.", "We am friends.", "We is friend."], WRONG_BE),
  doctor("boys-field", "ছেলেরা মাঠে।", "The boys is in the field.", "form", [
    "The boys are in the field.",
    "The boys am in the field.",
    "The boy are in the field.",
  ], WRONG_BE),
  doctor("Abdullah-friend", "আবদুল্লাহ আমার বন্ধু।", "Abdullah are my friend.", "form", ["Abdullah is my friend.", "Abdullah am my friend.", "Abdullah be my friend."], WRONG_BE),
  doctor("you-late", "তুমি দেরি করেছ।", "You is late.", "form", ["You are late.", "You am late.", "You be late."], WRONG_BE),
  doctor("brother-and-i", "আমার ভাই আর আমি বাসায়।", "My brother and I is at home.", "form", [
    "My brother and I are at home.",
    "My brother and I am at home.",
    "My brother and me is at home.",
  ], WRONG_BE),
];

export const BE_PLAYGROUND: Playground = {
  id: "level-2-playground-be",
  afterStepId: "level-2-step-be",
  title: { en: "Am · Is · Are Playground", bn: "Am · Is · Are প্লেগ্রাউন্ড" },
  topic: { en: "Am · Is · Are", bn: "Am · Is · Are" },
  rounds: [
    {
      id: "be-wheel",
      kind: "fix-bridge",
      title: { en: "Be Wheel", bn: "Be চাকা" },
      goal: {
        en: "Look at the Subject, then spin to the right word: am, is or are.",
        bn: "Subject দেখুন, তারপর সঠিক শব্দে থামুন: am, is নাকি are।",
      },
      instruction: { en: "Pick am, is or are.", bn: "am, is নাকি are বেছে নিন।" },
      rule: {
        text: { en: "I am. He, she, it, one thing is. You, we, they, many are.", bn: "I-এর সঙ্গে am। He, she, it, একটি জিনিসের সঙ্গে is। You, we, they, একাধিকের সঙ্গে are।" },
        example: "Abdullah is my friend.",
        mark: "is",
      },
      pick: 6,
      items: BE_WHEEL,
    },
    {
      id: "be-complete",
      kind: "fix-bridge",
      title: { en: "Be Complete", bn: "Be সম্পূর্ণ করুন" },
      goal: {
        en: "After be you can add a Noun, an adjective or a place. First pick the right be.",
        bn: "be-এর পরে Noun, adjective বা জায়গা বসতে পারে। আগে সঠিক be বেছে নিন।",
      },
      instruction: { en: "Pick am, is or are.", bn: "am, is নাকি are বেছে নিন।" },
      rule: {
        text: { en: "Subject + be + Noun, adjective or place.", bn: "Subject + be + Noun, adjective বা জায়গা।" },
        example: "They are in the park.",
        mark: "are",
      },
      pick: 5,
      items: BE_COMPLETE,
    },
    {
      id: "be-doctor",
      kind: "sentence-doctor",
      title: { en: "Be Doctor", bn: "Be ডাক্তার" },
      goal: {
        en: "Two Bangla traps: the be Verb goes missing, or the wrong one sneaks in.",
        bn: "দুটি বাংলা ফাঁদ: be Verb বাদ পড়ে যায়, অথবা ভুল be ঢুকে পড়ে।",
      },
      instruction: { en: "What's wrong? Pick the fixed sentence.", bn: "কী ভুল? তারপর ঠিক বাক্যটি বেছে নিন।" },
      rule: {
        text: { en: "Every sentence needs a Verb, and the be Verb must match the Subject.", bn: "প্রতিটি বাক্যে Verb লাগে, আর be Verb Subject-এর সঙ্গে মিলতে হবে।" },
        example: "She is a teacher.",
        mark: "is",
      },
      pick: 5,
      items: BE_DOCTOR,
    },
  ],
  learned: [
    { en: "Am, is and are are forms of be. They link the Subject to information.", bn: "Am, is, are হলো be-এর রূপ। এরা Subject-কে তথ্যের সঙ্গে যোগ করে।" },
    { en: "I → am. He, she, it, one thing → is. You, we, they, many → are.", bn: "I → am। He, she, it, একটি জিনিস → is। You, we, they, একাধিক → are।" },
    { en: "After be: a Noun, an adjective or a place.", bn: "be-এর পরে: Noun, adjective বা জায়গা।" },
    { en: "Never skip be: She is a teacher, not She teacher.", bn: "be কখনো বাদ দেবেন না: She is a teacher, She teacher নয়।" },
  ],
  realLifeTip: {
    en: "{name}, say three sentences about your family today. Start each one with a Subject and use am, is or are.",
    bn: "{name}, আজ পরিবার নিয়ে তিনটি বাক্য বলুন। প্রতিটি শুরু করুন একটি Subject দিয়ে, আর am, is বা are ব্যবহার করুন।",
  },
  passMark: 0.8,
  collection: {
    title: { en: "My Be Sentences", bn: "আমার Be বাক্য" },
    sub: { en: "Real sentences about your own world, {name}!", bn: "{name}, নিজের দুনিয়া নিয়ে সত্যিকারের বাক্য!" },
  },
};
