import { MissionOneLab } from "@/src/components/player/MissionOneLab";
import { ReleaseOutlierGate } from "@/src/features/learner/components/ReleaseOutlierGate";

export const metadata = {
  title: "Mission 01 Curriculum Lab · Gamlish",
  robots: { index: false, follow: false },
};

export default function MissionOneLabPage() {
  return (
    <ReleaseOutlierGate>
      <MissionOneLab />
    </ReleaseOutlierGate>
  );
}
