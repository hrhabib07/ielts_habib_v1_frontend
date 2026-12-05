import type { BlogPost } from "@/lib/blog-data";
import generated from "@/lib/blog/generated-posts.json";

/**
 * IELTS grammar series posts (and any future markdown-sourced posts).
 * Source of truth for editing: content/blog/*.md
 * Bundled for deploy: lib/blog/generated-posts.json
 * Regenerate with: py scripts/generate-blog-json.py
 */
export function loadMarkdownBlogPosts(): readonly BlogPost[] {
  return generated as BlogPost[];
}
