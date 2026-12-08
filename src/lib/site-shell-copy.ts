import type { UiLocale } from "@/src/lib/ui-locale";

export interface SiteShellCopy {
  readonly play: string;
  readonly squad: string;
  readonly leaderboard: string;
  readonly myProfile: string;
  readonly plansPricing: string;
  readonly home: string;
  readonly howItWorks: string;
  readonly terms: string;
  readonly about: string;
  readonly privacy: string;
  readonly support: string;
  readonly product: string;
  readonly account: string;
  readonly login: string;
  readonly register: string;
  readonly getStarted: string;
  readonly dashboard: string;
  readonly profileSettings: string;
  readonly subscriptionPlans: string;
  readonly logOut: string;
  readonly language: string;
  readonly foundersWall: string;
  readonly termsPolicies: string;
  readonly footerBlurb: string;
  readonly footerTagline: string;
  readonly footerRights: (year: number) => string;
  readonly footerSupport: string;
  readonly footerSupportReading: string;
  readonly followGamlish: string;
  readonly whatsappOnlyNote: string;
  readonly reading: string;
  readonly publicPlansPricing: string;
}

export const SITE_SHELL_COPY: Record<UiLocale, SiteShellCopy> = {
  bn: {
    play: "খেলা",
    squad: "স্কোয়াড",
    leaderboard: "লিডারবোর্ড",
    myProfile: "আমার প্রোফাইল",
    plansPricing: "প্ল্যান ও মূল্য",
    home: "হোম",
    howItWorks: "কীভাবে কাজ করে",
    terms: "শর্তাবলি",
    about: "আমাদের সম্পর্কে",
    privacy: "গোপনীয়তা",
    support: "সহায়তা",
    product: "প্রোডাক্ট",
    account: "অ্যাকাউন্ট",
    login: "লগইন",
    register: "রেজিস্টার",
    getStarted: "শুরু করুন",
    dashboard: "ড্যাশবোর্ড",
    profileSettings: "প্রোফাইল সেটিংস",
    subscriptionPlans: "সাবস্ক্রিপশন প্ল্যান",
    logOut: "লগ আউট",
    language: "ভাষা",
    foundersWall: "Founders' Wall",
    termsPolicies: "শর্তাবলি ও নীতিমালা",
    footerBlurb:
      "GAMLISH - The Game of English · বাংলা ও ইংরেজিতে ২১টি গেইম লেভেল। লেভেল ১-১০ ফ্রি।",
    footerTagline: "গেইম খেলুন, ইংরেজি শিখুন!",
    footerRights: (year) => `© ${year} GAMLISH. সকল অধিকার সংরক্ষিত।`,
    footerSupport:
      "অ্যাক্সেস, পেমেন্ট বা Gamlish নিয়ে প্রশ্ন? WhatsApp এ লিখুন।",
    footerSupportReading:
      "অ্যাক্সেস, বিলিং বা Gamlish কীভাবে কাজ করে: WhatsApp এ মেসেজ করুন। আমরা শুধু চ্যাটে রিপ্লাই দিই; এই নম্বরে কল করবেন না।",
    followGamlish: "Follow Gamlish",
    whatsappOnlyNote: "শুধু WhatsApp · আমরা মেসেজে রিপ্লাই দিই",
    reading: "Reading",
    publicPlansPricing: "প্ল্যান ও মূল্য",
  },
  en: {
    play: "Play",
    squad: "Squad",
    leaderboard: "Leaderboard",
    myProfile: "My profile",
    plansPricing: "Plans & pricing",
    home: "Home",
    howItWorks: "How it works",
    terms: "Terms",
    about: "About",
    privacy: "Privacy",
    support: "Support",
    product: "Product",
    account: "Account",
    login: "Log in",
    register: "Register",
    getStarted: "Get started",
    dashboard: "Dashboard",
    profileSettings: "Profile settings",
    subscriptionPlans: "Subscription plans",
    logOut: "Log out",
    language: "Language",
    foundersWall: "Founders' Wall",
    termsPolicies: "Terms & policies",
    footerBlurb:
      "GAMLISH - The Game of English · 21 game levels in Bangla and English. Levels 1-10 free.",
    footerTagline: "Play the game, learn English.",
    footerRights: (year) => `© ${year} GAMLISH. All rights reserved.`,
    footerSupport:
      "Questions about access, payments, or Gamlish? Message us on WhatsApp.",
    footerSupportReading:
      "Need help with access, billing, or how Gamlish works? Message us on WhatsApp only. We reply in chat; please do not call this number.",
    followGamlish: "Follow Gamlish",
    whatsappOnlyNote: "WhatsApp only · we reply to messages",
    reading: "Reading",
    publicPlansPricing: "Plans & pricing",
  },
} as const;

/** @deprecated Use SITE_SHELL_COPY via useSiteShellCopy() */
export const BD_UI = SITE_SHELL_COPY.bn;
