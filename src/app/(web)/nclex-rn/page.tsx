import type { Metadata } from "next";
import NclexTrackLanding from "@/app/(web)/includes/components/NclexTrackLanding";
import { APP_NAME } from "@/lib/config/config";

export const metadata: Metadata = {
  title: `NCLEX-RN® Prep: Q-Bank, CAT & 2026 NGN Updates | ${APP_NAME}`,
  description:
    "Pass the NCLEX-RN the first time with Next Generation NCLEX (NGN) Q-Banks, Computer Adaptive Testing (CAT), and Readiness Assessments.",
};

export default function NclexRnPage() {
  return <NclexTrackLanding track="nclex-rn" />;
}
