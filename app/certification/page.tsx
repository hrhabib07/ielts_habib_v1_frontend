import { CertificationApplicationClient } from "@/src/components/certification/CertificationApplicationClient";
import { ReleaseOutlierGate } from "@/src/features/learner/components/ReleaseOutlierGate";

export const metadata = {
  title: "Certification · Gamlish",
  description: "Apply for your Fundamental English certificate after completing Level 21.",
};

/** Legacy Level 21 cert apply. Hidden from new release learners; camp users keep access. */
export default function CertificationPage() {
  return (
    <ReleaseOutlierGate>
      <CertificationApplicationClient />
    </ReleaseOutlierGate>
  );
}
