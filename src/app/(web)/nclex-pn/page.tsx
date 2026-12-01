import type { Metadata } from "next";
import NclexTrackLanding from "@/app/(web)/includes/components/NclexTrackLanding";
import { APP_NAME } from "@/lib/config/config";

export const metadata: Metadata = {
  title: `NCLEX-PN® Prep: Q-Bank, CAT & 2026 NGN Updates | ${APP_NAME}`,
  description:
    "Prepare for the NCLEX-PN with focused Practical Nurse Q-Banks, NGN case studies, CAT simulators, and readiness predictors.",
};

export default function NclexPnPage() {
  return <NclexTrackLanding track="nclex-pn" />;
}
