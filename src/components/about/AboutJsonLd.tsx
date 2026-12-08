import { FOUNDER_PROFILE } from "@/src/lib/founder-profile";
import { BRAND } from "@/src/lib/constants";
import { getAppOrigin } from "@/src/lib/api-base-url";
import { GAMLISH_SOCIAL_LINKS } from "@/src/lib/social";
import { ABOUT_PAGE_COPY, ABOUT_SEO } from "@/src/lib/about-page-copy";
import { FOUNDER_SITE_URL } from "@/src/lib/seo/gamlish-public-facts";

type JsonLdRecord = { [key: string]: unknown };

/**
 * EducationalOrganization + AboutPage + FAQPage JSON-LD for /about.
 * Uses EN FAQ for crawl clarity; on-page FAQ remains locale-aware.
 */
export function AboutJsonLd() {
  const origin = getAppOrigin();
  const aboutUrl = `${origin}/about`;
  const logoUrl = `${origin}${BRAND.logoUrl}`;
  const faq = ABOUT_PAGE_COPY.en.faq;

  const graph: JsonLdRecord[] = [
    {
      "@type": "EducationalOrganization",
      "@id": `${origin}/#organization`,
      name: "GAMLISH - The Game of English",
      url: origin,
      logo: logoUrl,
      description:
        "Gamified English grammar for Bangla speakers. Levels 1-10 free. Built by IELTS instructor Md Habibur Rahman.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sylhet",
        addressCountry: "BD",
      },
      founder: {
        "@type": "Person",
        "@id": `${origin}/#founder`,
        name: FOUNDER_PROFILE.nameEn,
        jobTitle: "IELTS Instructor and Founder",
        url: FOUNDER_SITE_URL,
        image: FOUNDER_PROFILE.imageUrl,
        sameAs: [FOUNDER_SITE_URL, "https://habib.gamlish.com"],
        worksFor: [
          { "@type": "Organization", name: "IELTS HABIB", url: FOUNDER_SITE_URL },
          { "@type": "Organization", name: "GAMLISH - The Game of English", url: origin },
        ],
        knowsAbout: [
          "IELTS Instruction",
          "English Grammar",
          "Gamified Learning",
          "English for Bangla speakers",
        ],
        description:
          "IELTS instructor since May 2022 with C1 Advanced English. Founder of GAMLISH - The Game of English and IELTS HABIB one-to-one coaching.",
      },
      sameAs: [
        ...GAMLISH_SOCIAL_LINKS.map((link) => link.href),
        "https://www.linkedin.com/company/gamlish",
        FOUNDER_SITE_URL,
      ],
    },
    {
      "@type": "AboutPage",
      "@id": `${aboutUrl}/#webpage`,
      url: aboutUrl,
      name: ABOUT_SEO.title,
      description: ABOUT_SEO.description,
      inLanguage: ["en", "bn"],
      about: { "@id": `${origin}/#organization` },
      isPartOf: {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        name: "GAMLISH - The Game of English",
        url: origin,
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${aboutUrl}/#faq`,
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${aboutUrl}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: origin,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: ABOUT_SEO.h1,
          item: aboutUrl,
        },
      ],
    },
  ];

  const payload = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
