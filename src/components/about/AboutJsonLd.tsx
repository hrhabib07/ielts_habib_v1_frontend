import { ABOUT_SEO } from "@/src/lib/about-page-copy";
import { SITE_URL } from "@/lib/gamlish-canonical";
import {
  breadcrumbNode,
  FOUNDER_ID,
  jsonLdGraph,
  ORG_ID,
} from "@/src/lib/seo/schema-nodes";

/**
 * About page nodes only. Organization and Person are the sitewide graph.
 * TODO: Designer About build
 */
export function AboutJsonLd() {
  const aboutUrl = `${SITE_URL}/about`;
  const payload = jsonLdGraph([
    {
      "@type": "AboutPage",
      "@id": `${aboutUrl}#webpage`,
      url: aboutUrl,
      name: ABOUT_SEO.title,
      description: ABOUT_SEO.description,
      inLanguage: ["en", "bn"],
      about: { "@id": FOUNDER_ID },
      mainEntity: { "@id": FOUNDER_ID },
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publisher: { "@id": ORG_ID },
    },
    breadcrumbNode(`${aboutUrl}#breadcrumb`, [
      { name: "Home", url: `${SITE_URL}/` },
      { name: "About", url: aboutUrl },
    ]),
  ]);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: payload }}
    />
  );
}
