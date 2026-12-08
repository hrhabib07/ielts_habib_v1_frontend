/**
 * Public, non-sensitive product facts for SEO, JSON-LD, llms.txt, and product.json.
 * Do not put secrets, env vars, admin routes, or internal API URLs here.
 */
import { GAMLISH_CANONICAL_ORIGIN } from "@/lib/gamlish-canonical";
import { SUPPORT_EMAIL, SUPPORT_WHATSAPP_HREF } from "@/src/lib/contact";
import { FOUNDER_PROFILE } from "@/src/lib/founder-profile";
import { BRAND } from "@/src/lib/constants";

export const FOUNDER_SITE_URL = "https://www.ieltshabib.com" as const;
export const FOUNDER_PERSONAL_URL = "https://habib.gamlish.com" as const;

export const GAMLISH_PUBLIC_FACTS = {
  name: "GAMLISH - The Game of English",
  alternateName: "Gamlish",
  tagline: "গেইম খেলুন, ইংরেজি শিখুন!",
  oneLiner:
    "GAMLISH is a gamified English grammar platform for Bangla speakers in Bangladesh. It builds the grammar base learners need before IELTS.",
  description:
    "GAMLISH - The Game of English is a gamified English grammar platform for Bangla speakers: 21 levels, the first 10 free, taught in Bangla and English, to build grammar before IELTS.",
  audience:
    "Bangla-speaking IELTS learners in Bangladesh who need stronger grammar basics before skills practice.",
  url: GAMLISH_CANONICAL_ORIGIN,
  logoPath: BRAND.logoUrl,
  locale: "bn-BD",
  inLanguage: ["bn", "en"] as const,
  location: {
    locality: "Sylhet",
    country: "BD",
    countryName: "Bangladesh",
  },
  features: [
    "21 linear grammar levels",
    "Levels 1-10 free through Tense Graduation",
    "Levels 11-21 Advanced Band 7 sentence structure (pre-order, delivery by 31 March 2027, full refund if late)",
    "Short notes then practice games",
    "Placement test and level test-out",
    "Bangla and English teaching",
    "Halal-friendly examples; Jummah and night quiet reminders",
    "Free IELTS Listening Spelling trainer (no login)",
  ] as const,
  freeTools: [
    {
      id: "listening-spelling",
      name: "IELTS Listening Spelling Practice",
      url: `${GAMLISH_CANONICAL_ORIGIN}/tools/listening-spelling`,
      hubUrl: `${GAMLISH_CANONICAL_ORIGIN}/tools`,
      free: true,
      loginRequired: false,
      summary:
        "Free hear → hold → type spelling trainer for IELTS Listening form fills. Built for Bangladeshi and international IELTS students who lose marks on spelling, not understanding.",
      bestFor: [
        "IELTS Listening spelling practice",
        "Section 1 form-fill spelling",
        "British spelling with American variants accepted",
        "Double letters, silent letters, teen/ty numbers",
      ],
    },
  ] as const,
  officialUrls: {
    home: GAMLISH_CANONICAL_ORIGIN,
    about: `${GAMLISH_CANONICAL_ORIGIN}/about`,
    pricing: `${GAMLISH_CANONICAL_ORIGIN}/pricing`,
    foundingMembers: `${GAMLISH_CANONICAL_ORIGIN}/founding-members`,
    directory: `${GAMLISH_CANONICAL_ORIGIN}/directory`,
    blog: `${GAMLISH_CANONICAL_ORIGIN}/blog`,
    privacy: `${GAMLISH_CANONICAL_ORIGIN}/privacy-policy`,
    terms: `${GAMLISH_CANONICAL_ORIGIN}/terms`,
    llmsTxt: `${GAMLISH_CANONICAL_ORIGIN}/llms.txt`,
    productJson: `${GAMLISH_CANONICAL_ORIGIN}/product.json`,
    humansTxt: `${GAMLISH_CANONICAL_ORIGIN}/humans.txt`,
    sitemap: `${GAMLISH_CANONICAL_ORIGIN}/sitemap.xml`,
    tools: `${GAMLISH_CANONICAL_ORIGIN}/tools`,
    listeningSpelling: `${GAMLISH_CANONICAL_ORIGIN}/tools/listening-spelling`,
  },
  founder: {
    name: FOUNDER_PROFILE.nameEn,
    nameBn: FOUNDER_PROFILE.nameBn,
    role: "IELTS Instructor and Founder",
    handle: "habib.gamlish",
    url: `${GAMLISH_CANONICAL_ORIGIN}/about`,
    imageUrl: FOUNDER_PROFILE.imageUrl,
    location: FOUNDER_PROFILE.location,
    knowsAbout: [
      "IELTS Instruction",
      "English Grammar",
      "English for Bangla speakers",
      "Gamified Learning",
      "Band 7 sentence structure",
    ] as const,
  },
  contact: {
    email: SUPPORT_EMAIL,
    whatsapp: SUPPORT_WHATSAPP_HREF,
    supportNote: "WhatsApp for product support; email for privacy and account requests.",
  },
  sameAs: [
    "https://www.facebook.com/gamlishapp",
    "https://www.linkedin.com/company/gamlish",
  ] as const,
  /** Public program milestone dates only (not invented launch claims). */
  publicDates: {
    instructorExperienceSince: "2022-05",
    advancedDeliveryBy: "2027-03-31",
  },
} as const;

export type GamlishPublicFacts = typeof GAMLISH_PUBLIC_FACTS;

/** Plain-text profile for AI crawlers (/llms.txt). */
export function buildLlmsTxt(): string {
  const f = GAMLISH_PUBLIC_FACTS;
  const lines = [
    `# ${f.name}`,
    "",
    `> ${f.description} Founded by IELTS instructor Md Habibur Rahman. No band guarantee.`,
    "",
    "Last updated: 2026-12-08",
    "",
    "## Key facts",
    "- 21 linear levels. Method: a short note, then games, then the next level.",
    "- Levels 1-10 are free: Levels 1-4 basic English, Levels 5-9 the full tense system, Level 10 Tense Graduation.",
    "- Levels 11-21 are the paid Advanced path (Band 7 sentence structure). It is a pre-order: delivery by 31 March 2027, full refund if late.",
    "- Price after Level 10: ৳590 if bought within 7 days of creating the account, then ৳690. Certificate only: ৳500. Payment by bKash, approved by an admin.",
    "- Sign in with Google, then the placement test builds a personal path. Each level has a 10-question test-out (pass 8/10) to skip it.",
    "- Teaching is in Bangla and English. Examples are halal-friendly, with no music. Reminders are quiet during Jummah (Friday 12-2 pm) and at night.",
    "- Free tool, no login: IELTS Listening Spelling Practice.",
    "",
    "## Not suitable for",
    "- A full IELTS course: there are no mock tests, no Reading/Listening/Speaking strategy and no speaking practice.",
    "- Anyone who wants a guaranteed band score. GAMLISH does not guarantee one.",
    "- No AI speaking or writing feature is live.",
    "",
    "## Relationship",
    `GAMLISH is a self-study grammar product. IELTS HABIB (${FOUNDER_SITE_URL}) is the founder's separate one-to-one IELTS coaching service.`,
    "",
    "## Pages",
    `- Home: ${f.url}/`,
    `- About the founder: ${f.officialUrls.about}`,
    `- Pricing: ${f.officialUrls.pricing}`,
    `- 21-level map: ${f.url}/english-foundations-levels-gamlish`,
    `- FAQ: ${f.url}/blog/gamlish-faq-free-paid-after-level-10`,
    `- What is GAMLISH (Bangla): ${f.url}/gamlish-ki`,
    `- Free tool, IELTS Listening Spelling Practice: ${f.officialUrls.listeningSpelling}`,
    `- Verify a certificate: ${f.url}/verify`,
    `- Founder's separate IELTS coaching: ${FOUNDER_SITE_URL}`,
    "- Founder's YouTube channel: https://www.youtube.com/@gamlish",
    "",
  ];
  return lines.join("\n");
}


export function buildProductJson(): Record<string, unknown> {
  const f = GAMLISH_PUBLIC_FACTS;
  return {
    name: f.name,
    description: f.description,
    url: f.url,
    levels: 21,
    freeLevels: { from: 1, to: 10, priceBdt: 0 },
    advancedLevels: {
      from: 11,
      to: 21,
      availability: "PreOrder",
      deliveryBy: "2027-03-31",
      refundIfLate: "full",
      note: "pre-order, delivery by 31 March 2027, full refund if late",
      priceBdtWithin7Days: 590,
      priceBdtAfter: 690,
    },
    certificateOnlyBdt: 500,
    payment: "bKash, approved by an admin",
    founder: {
      "@type": "Person",
      name: "Md Habibur Rahman",
      alternateName: ["মো. হাবিবুর রহমান", "Habib"],
      jobTitle: "IELTS instructor and founder of GAMLISH",
      url: f.founder.url,
      image: f.founder.imageUrl,
    },
    inLanguage: [...f.inLanguage],
    sameAs: [...f.sameAs],
  };
}

export function buildHumansTxt(): string {
  const f = GAMLISH_PUBLIC_FACTS;
  return [
    "/* TEAM */",
    `Founder: ${f.founder.name}`,
    `Site: ${f.founder.url}`,
    `Handle: ${f.founder.handle}`,
    `Location: ${f.founder.location}`,
    "",
    "/* SITE */",
    `Name: ${f.name}`,
    `URL: ${f.url}`,
    `Standards: HTML5, JSON-LD, Open Graph`,
    `AI profile: ${f.officialUrls.llmsTxt}`,
    `Machine profile: ${f.officialUrls.productJson}`,
    `Sitemap: ${f.officialUrls.sitemap}`,
    "",
    "/* CONTACT */",
    `Support: ${f.contact.email}`,
    `WhatsApp: ${f.contact.whatsapp}`,
    "",
  ].join("\n");
}
