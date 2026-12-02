import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import NclexCurriculumSection from "@/app/(web)/includes/components/NclexCurriculumSection";
import { APP_NAME } from "@/lib/config/config";

export const metadata: Metadata = {
  title: `NCLEX-RN® Courses & Clinical Subjects | ${APP_NAME}`,
  description:
    "Browse live NCLEX-RN® Q-Banks, Readiness Assessments, Standalone NGN case studies, and clinical subjects filtered by domain or NCSBN Client Needs.",
};

export default function NclexRnSubjectsPage() {
  return (
    <main className="min-h-screen pt-16 sm:pt-[68px] bg-[#f6f3ff] dark:bg-[#240c4f]">
      <div className="border-b border-purple-200/70 dark:border-white/10 bg-white/80 dark:bg-[#2e1065]/70 backdrop-blur-sm">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <Link
            href="/nclex-rn"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#7c3aed] dark:text-[#c084fc] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to NCLEX-RN® Prep</span>
          </Link>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-purple-200">
            NCLEX-RN® Curriculum &amp; Q-Bank Directory
          </span>
        </div>
      </div>

      <NclexCurriculumSection track="nclex-rn" surface="lavender" />
    </main>
  );
}
