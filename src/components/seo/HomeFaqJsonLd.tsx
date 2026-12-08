import { TEST_LANDING_COPY } from "@/src/lib/test-landing-copy";

/** FAQPage from the same Bangla Q&As the homepage renders. */
export function HomeFaqJsonLd() {
  const payload = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: TEST_LANDING_COPY.bn.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
