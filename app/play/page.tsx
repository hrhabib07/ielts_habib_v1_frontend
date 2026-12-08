import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { buildMetadata } from "@/src/lib/seo/build-metadata";
import { getCurrentUser } from "@/src/lib/auth-server";
import { PRIMARY_STUDENT_HREF } from "@/src/lib/platform-config";

/** Sign-in gate. Own tags so this page does not inherit the homepage Open Graph. */
export const metadata: Metadata = buildMetadata({
  title: "Play the Free Levels - GAMLISH",
  description:
    "Sign in with Google to play the free GAMLISH levels. Levels 1-10 are free.",
  path: "/play",
  noindex: true,
});

/** Guest play is closed. Guests register first; signed-in learners go to the player. */
export default async function PlayPage() {
  const user = await getCurrentUser();
  if (user) {
    redirect(PRIMARY_STUDENT_HREF);
  }
  redirect("/register?next=/player");
}
