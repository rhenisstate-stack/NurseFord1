import type { Metadata } from "next";
import { getDailySampleQuestions } from "@/lib/data/sample-questions";
import SampleQuestionsClient from "./SampleQuestionsClient";
import JsonLd, { buildQuizSchema } from "@/components/seo/JsonLd";
import { APP_NAME, SEO } from "@/lib/config/config";

export const dynamic = "force-dynamic";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || SEO.siteUrl || "https://nurseford.com").trim().replace(/\/+$/, "");
const pageUrl = `${siteUrl}/pages/sample-questions`;

export const metadata: Metadata = {
  title: "Daily NCLEX Sample Questions (8 Fresh Questions Every Day)",
  description:
    "Practice 8 fresh NCLEX-RN and NCLEX-PN sample questions every day across a 56-question 7-day rotation with step-by-step clinical rationales.",
  keywords: [
    "NCLEX-RN practice questions",
    "NCLEX-PN sample questions",
    "daily NCLEX questions",
    "Next-Gen NGN practice questions",
    "Med-Surg sample questions",
    "pharmacology practice questions",
    "nursing clinical rationales",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: `Daily NCLEX Sample Questions | ${APP_NAME}`,
    description:
      "Get 8 fresh board-standard NCLEX-RN & NCLEX-PN questions daily with step-by-step clinical rationales.",
    url: pageUrl,
    siteName: APP_NAME,
    type: "website",
    images: [
      {
        url: `${siteUrl}/logo/logo.png`,
        width: 800,
        height: 600,
        alt: `${APP_NAME} Daily NCLEX Sample Questions`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Daily NCLEX-RN & NCLEX-PN Sample Questions | ${APP_NAME}`,
    description:
      "Practice 8 new NCLEX questions every day from our 56-question weekly clinical bank.",
    images: [`${siteUrl}/logo/logo.png`],
  },
};

export default function SampleQuestionsPage() {
  const initialDaySet = getDailySampleQuestions();
  const quizJsonLd = buildQuizSchema(initialDaySet.questions);

  return (
    <main style={{ backgroundColor: "var(--content-bg)" }} className="min-h-screen">
      <JsonLd data={quizJsonLd} />

      <section className="mx-auto max-w-4xl px-4 sm:px-6 pt-24 sm:pt-28 pb-16">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 space-y-3">
          <span className="inline-block font-mono text-xs tracking-widest uppercase text-[#7c3aed] dark:text-[#c084fc] font-bold">
            Free Daily NCLEX® Practice • 8 Questions / Day
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
            Today&apos;s 8 Free NCLEX Sample Questions
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-purple-100/80 max-w-2xl mx-auto leading-relaxed">
            Receive a brand-new set of 8 high-yield NCLEX-RN® &amp; NCLEX-PN® questions every day across our 7-day, 56-question clinical rotation—never repeating yesterday&apos;s set.
          </p>
        </div>

        {/* Client Component with daily rotation, answer selection, and score stats */}
        <SampleQuestionsClient initialDaySet={initialDaySet} />
      </section>
    </main>
  );
}
