import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/src/lib/auth-server";
import { PRIMARY_STUDENT_HREF } from "@/src/lib/platform-config";

export const metadata: Metadata = {
  title: "Start playing on GAMLISH - The Game of English",
  description:
    "Create a free account to play GAMLISH levels. Placement test is available without login on /placement.",
  robots: { index: false, follow: true },
};

/** Guest play is closed. Guests register first; signed-in learners go to the player. */
export default async function PlayPage() {
  const user = await getCurrentUser();
  if (user) {
    redirect(PRIMARY_STUDENT_HREF);
  }
  redirect("/register?next=/player");
}
