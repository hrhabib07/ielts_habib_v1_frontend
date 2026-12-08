import { CertificationApplicationClient } from "@/src/components/certification/CertificationApplicationClient";
import { ReleaseOutlierGate } from "@/src/features/learner/components/ReleaseOutlierGate";

export const metadata = {
  title: "Certification · GAMLISH",
  description: "Apply for your Tense Graduation or Advanced certificate on GAMLISH.",
  robots: { index: false, follow: false },
};

/** Legacy Level 21 cert apply. Hidden from new release learners; camp users keep access. */
export default function CertificationPage() {
  return (
    <ReleaseOutlierGate>
      <CertificationApplicationClient />
    </ReleaseOutlierGate>
  );
}
