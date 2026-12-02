import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getDailySampleQuestions } from "@/lib/data/sample-questions";
import SampleQuestionsClient from "./SampleQuestionsClient";
import JsonLd, {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildQuizSchema,
} from "@/components/seo/JsonLd";
import { APP_NAME, SEO } from "@/lib/config/config";

export const dynamic = "force-dynamic";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || SEO.siteUrl || "https://nurseford.com")
  .trim()
  .replace(/\/+$/, "");
const pageUrl = `${siteUrl}/pages/sample-questions`;

const SAMPLE_FAQS = [
  {
    question: "How many free NCLEX sample questions are available each day?",
    answer:
      "NurseFord unlocks 4 fresh NCLEX sample questions every day from a 28-question 7-day clinical rotation, guaranteeing every new day gives you questions completely different from yesterday.",
  },
  {
    question: "Do the daily sample questions include both NCLEX-RN and NCLEX-PN?",
    answer:
      "Yes. Each daily 4-question set includes 2 NCLEX-RN and 2 NCLEX-PN clinical scenarios covering Pharmacology, Dosage Calculation, Med-Surg, Critical Care, Pediatrics, Maternal-Newborn, and Scope of Practice.",
  },
  {
    question: "Are step-by-step clinical rationales included for every answer?",
    answer:
      "Yes. Every question reveals the verified correct option and a detailed nursing clinical rationale explaining why the priority intervention applies and why distractors are incorrect.",
  },
];

export const metadata: Metadata = {
  title: "Free Daily NCLEX Sample Questions (4 Questions Daily)",
  description:
    "Practice 4 fresh NCLEX-RN & NCLEX-PN sample questions every day from a 28-question 7-day cycle with step-by-step clinical rationales on NurseFord.",
  keywords: [
    "NCLEX-RN sample questions",
    "NCLEX-PN sample questions",
    "free daily NCLEX questions",
    "Next-Gen NGN practice questions",
    "nursing clinical rationales",
    "NCLEX pharmacology practice",
    "NCLEX dosage calculation practice",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  alternates: { canonical: pageUrl },
  openGraph: {
    title: `Free Daily NCLEX Sample Questions (4 Questions/Day) | ${APP_NAME}`,
    description:
      "Get 4 fresh NCLEX-RN & NCLEX-PN questions every day across a 28-question 7-day clinical rotation with detailed nursing rationales.",
    url: pageUrl,
    siteName: APP_NAME,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: `${siteUrl}/logo/logo.png`,
        width: 512,
        height: 512,
        alt: `${APP_NAME} Free Daily NCLEX Sample Questions`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Free Daily NCLEX-RN & NCLEX-PN Sample Questions | ${APP_NAME}`,
    description:
      "Practice 4 fresh NCLEX questions every day from our 28-question 7-day bank with clinical rationales.",
    images: [`${siteUrl}/logo/logo.png`],
  },
};

export default function SampleQuestionsPage() {
  const initialDaySet = getDailySampleQuestions();
  const quizJsonLd = buildQuizSchema(initialDaySet.questions);
  const breadcrumbJsonLd = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "NCLEX Sample Questions", path: "/pages/sample-questions" },
  ]);
  const faqJsonLd = buildFaqPageSchema(SAMPLE_FAQS);

  return (
    <main style={{ backgroundColor: "var(--content-bg)" }} className="min-h-screen">
      <JsonLd data={[quizJsonLd, breadcrumbJsonLd, faqJsonLd]} />

      <section className="mx-auto max-w-4xl px-4 sm:px-6 pt-24 sm:pt-28 pb-16">
        {/* Visible Breadcrumb Navigation for SEO & UX */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500 dark:text-purple-200/80"
        >
          <Link href="/" className="hover:text-[#7c3aed] dark:hover:text-[#c084fc] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          <span className="text-[#2e1065] dark:text-white font-semibold" aria-current="page">
            Daily NCLEX Sample Questions
          </span>
        </nav>

        {/* Header */}
        <header className="text-center mb-8 sm:mb-10 space-y-3">
          <span className="inline-block font-mono text-xs tracking-widest uppercase text-[#7c3aed] dark:text-[#c084fc] font-bold">
            Free Daily NCLEX® Practice • 4 Questions / Day
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
            Today&apos;s 4 Free NCLEX Sample Questions
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-purple-100/80 max-w-2xl mx-auto leading-relaxed">
            Practice 4 brand-new NCLEX-RN® and NCLEX-PN® clinical questions every day across our 7-day, 28-question rotation—never repeating yesterday&apos;s set.
          </p>
        </header>

        {/* Client Component with daily rotation, answer selection, and score stats */}
        <SampleQuestionsClient initialDaySet={initialDaySet} />

        {/* Crawl-accessible FAQ Summary matching FAQPage JSON-LD */}
        <section
          aria-labelledby="sample-faq-heading"
          className="mt-10 rounded-2xl border border-purple-100 dark:border-white/10 bg-[#faf8ff] dark:bg-[#240c4f] p-6 sm:p-8"
        >
          <h2
            id="sample-faq-heading"
            className="text-lg sm:text-xl font-extrabold text-[#2e1065] dark:text-white mb-4"
          >
            About NurseFord Daily Sample Questions
          </h2>
          <dl className="space-y-4">
            {SAMPLE_FAQS.map((item) => (
              <div key={item.question} className="border-b border-purple-100/80 dark:border-white/10 last:border-b-0 pb-3.5 last:pb-0">
                <dt className="text-sm font-bold text-[#2e1065] dark:text-white mb-1">
                  {item.question}
                </dt>
                <dd className="text-xs sm:text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </section>
    </main>
  );
}
