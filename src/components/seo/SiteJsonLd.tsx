import {
  jsonLdGraph,
  organizationNode,
  personNode,
  websiteNode,
} from "@/src/lib/seo/schema-nodes";

/** Site-wide Organization, founder Person, and WebSite. One @id set. */
export function SiteJsonLd() {
  const payload = jsonLdGraph([organizationNode(), personNode(), websiteNode()]);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: payload }}
    />
  );
}
