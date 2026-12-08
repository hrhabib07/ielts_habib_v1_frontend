import { jsonLdGraph, type JsonLdNode } from "@/src/lib/seo/schema-nodes";

export function JsonLdScript({ nodes }: { nodes: readonly JsonLdNode[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdGraph(nodes) }}
    />
  );
}
