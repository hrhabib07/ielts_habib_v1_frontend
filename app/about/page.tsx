import type { Metadata } from "next";
import { AboutContent } from "./AboutContent";
import { AboutJsonLd } from "@/src/components/about/AboutJsonLd";
import { buildMetadata } from "@/src/lib/seo/build-metadata";

// TODO: Designer About build
export const metadata: Metadata = buildMetadata({
  title: "About GAMLISH: Why IELTS Instructor Md Habibur Rahman Built It - GAMLISH",
  description:
    "IELTS instructor Md Habibur Rahman built GAMLISH - The Game of English after seeing capable students held back by weak basics. 21 levels, Levels 1-10 free.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutJsonLd />
      <AboutContent />
    </>
  );
}
