import { FOUNDER_PROFILE } from "@/src/lib/founder-profile";
import { SITE_URL } from "@/lib/gamlish-canonical";
import { BRAND } from "@/src/lib/constants";

export const ORG_ID = `${SITE_URL}/#organization`;
export const FOUNDER_ID = `${SITE_URL}/#founder`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const COURSE_FREE_ID = `${SITE_URL}/#course-free`;
export const COURSE_ADVANCED_ID = `${SITE_URL}/#course-advanced`;

const EN_SHORT =
  "GAMLISH - The Game of English is a gamified English grammar platform for Bangla speakers: 21 levels, the first 10 free, taught in Bangla and English, to build grammar before IELTS.";

export type JsonLdNode = { [key: string]: unknown };

export function organizationNode(): JsonLdNode {
  return {
    "@type": ["Organization", "EducationalOrganization"],
    "@id": ORG_ID,
    name: "GAMLISH - The Game of English",
    alternateName: ["GAMLISH", "Gamlish"],
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}${BRAND.logoUrl}`,
    },
    description: EN_SHORT,
    email: "support@gamlish.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Sylhet",
      addressCountry: "BD",
    },
    founder: { "@id": FOUNDER_ID },
    sameAs: [
      "https://www.facebook.com/gamlishapp",
      "https://www.linkedin.com/company/gamlish",
    ],
  };
}

export function personNode(): JsonLdNode {
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: "Md Habibur Rahman",
    alternateName: ["মো. হাবিবুর রহমান", "Habib"],
    jobTitle: "IELTS instructor and founder of GAMLISH",
    description:
      "IELTS instructor since May 2022 (CEFR C1). Founder of GAMLISH - The Game of English. Runs IELTS HABIB, one-to-one IELTS coaching.",
    url: `${SITE_URL}/about`,
    image: FOUNDER_PROFILE.imageUrl,
    worksFor: [
      { "@id": ORG_ID },
      {
        "@type": "Organization",
        "@id": "https://www.ieltshabib.com/#organization",
        name: "IELTS HABIB",
        url: "https://www.ieltshabib.com",
      },
    ],
    knowsAbout: ["English grammar", "IELTS preparation"],
    sameAs: [
      "https://www.ieltshabib.com/about-md-habibur-rahman",
      "https://www.linkedin.com/in/mdhabibur-hr7/",
      "https://www.youtube.com/@gamlish",
    ],
  };
}

export function websiteNode(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "GAMLISH - The Game of English",
    url: SITE_URL,
    publisher: { "@id": ORG_ID },
    inLanguage: ["bn", "en"],
  };
}

export function courseFreeNode(): JsonLdNode {
  return {
    "@type": "Course",
    "@id": COURSE_FREE_ID,
    name: "GAMLISH Levels 1-10: Basic English and Tenses (Free)",
    description:
      "Levels 1-4 basic English, Levels 5-9 the full tense system, Level 10 Tense Graduation. Short notes, then games, then the next level, in Bangla and English.",
    provider: { "@id": ORG_ID },
    inLanguage: ["bn", "en"],
    educationalLevel: "Beginner",
    isAccessibleForFree: true,
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "online" },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "BDT",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/play`,
    },
  };
}

export function courseAdvancedNode(): JsonLdNode {
  return {
    "@type": "Course",
    "@id": COURSE_ADVANCED_ID,
    name: "GAMLISH Levels 11-21: Advanced Band 7 Sentence Structure (Pre-order)",
    description: `Paid Advanced path, a pre-order: delivery by 31 March 2027, full refund if late.`,
    provider: { "@id": ORG_ID },
    inLanguage: ["bn", "en"],
    educationalLevel: "Intermediate",
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "online" },
    offers: [
      {
        "@type": "AggregateOffer",
        lowPrice: "590",
        highPrice: "690",
        priceCurrency: "BDT",
        offerCount: 2,
        availability: "https://schema.org/PreOrder",
        url: `${SITE_URL}/pricing`,
        description: `590 BDT within 7 days of account creation, 690 BDT after; delivery by 31 March 2027; full refund if late`,
      },
      {
        "@type": "Offer",
        name: "Certificate only",
        price: "500",
        priceCurrency: "BDT",
        url: `${SITE_URL}/pricing`,
      },
    ],
  };
}

export function breadcrumbNode(
  id: string,
  items: readonly { name: string; url: string }[],
): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function jsonLdGraph(nodes: readonly JsonLdNode[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": nodes,
  });
}
