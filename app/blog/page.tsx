import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedBlogPosts } from "@/lib/blog-data";
import { BlogBrandFooter } from "@/src/components/blog/BlogBrandFooter";
import { BlogIndexJsonLd } from "@/src/components/seo/BlogJsonLd";
import { buildMetadata } from "@/src/lib/seo/build-metadata";

/** Revalidate so scheduled posts appear on their publishedAt without a redeploy. */
export const revalidate = 300;

export const metadata: Metadata = buildMetadata({
  title: "Blog - GAMLISH",
  description:
    "Guides for Bangla-speaking learners: grammar before IELTS, free Levels 1-10, and how GAMLISH works.",
  path: "/blog",
});

export default function BlogIndexPage() {
  const posts = getPublishedBlogPosts();

  return (
    <>
      <BlogIndexJsonLd />
      <main className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <header className="mb-10 border-b border-border pb-8">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            GAMLISH · Blog
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            English learning guides for Bangladesh
          </h1>
          <p className="mt-4 text-muted-foreground">
            Practical articles for Bangla-speaking learners. Levels 1-10 are free.
            Advanced Levels 11-21 are a pre-order: delivery by 31 March 2027, full refund if late.
          </p>
        </header>
        <ul className="space-y-8">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-border/70 pb-8">
              <p className="text-xs text-muted-foreground">
                {post.publishedAt} · {post.readingMinutes} min read
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-primary underline-offset-4 hover:underline"
                >
                  {post.h1}
                </Link>
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">{post.description}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-3 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                Read article
              </Link>
            </li>
          ))}
        </ul>
        <BlogBrandFooter compact />
      </main>
    </>
  );
}
