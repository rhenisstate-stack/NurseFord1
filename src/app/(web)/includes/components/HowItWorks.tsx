"use client";

import Link from "next/link";
import {
  BookOpenCheck,
  PlayCircle,
  BarChart3,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const surePassSteps = [
  {
    number: "01",
    title: "Learn High-Yield Core Content",
    description:
      "Focus on what the NCLEX® actually tests across Adult Health, Pharmacology, Maternal-Newborn, Pediatrics, Mental Health, and Fundamentals.",
    icon: BookOpenCheck,
    iconBg: "bg-[#f3e8ff] text-[#7c3aed]",
    badgeText: "Step 1 • Foundation",
    link: {
      label: "Browse NCLEX Subjects",
      href: "/subjects?track=rn",
    },
  },
  {
    number: "02",
    title: "Practice Daily in Tutor & Timed Modes",
    description:
      "Build clinical judgment with NGN unfolding case studies and standalone items. Review step-by-step rationales for every single option.",
    icon: PlayCircle,
    iconBg: "bg-[#e0f2fe] text-[#0284c7]",
    badgeText: "Step 2 • Q-Bank Mastery",
    link: {
      label: "Try Free Sample Questions",
      href: "/pages/sample-questions",
    },
  },
  {
    number: "03",
    title: "Assess with CAT & Readiness Predictors",
    description:
      "Take Computer Adaptive Tests (CAT) and Readiness Assessments. Achieving consecutive High or Very High scores predicts a 98.98% pass rate.",
    icon: BarChart3,
    iconBg: "bg-[#ede9fe] text-[#6d28d9]",
    badgeText: "Step 3 • Pass Readiness",
    link: {
      label: "View Progress Tracker",
      href: "/dashboards/nclex-rn/vista/stats/progress",
    },
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-14 sm:py-18 bg-white dark:bg-[#1a083b] transition-colors"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#e0f2fe] dark:bg-[#2bb5ea]/15 text-[#0284c7] dark:text-[#38bdf8] text-xs font-bold tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Proven 3-Step Method</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#2e1065] dark:text-white tracking-tight leading-tight">
            How Our <span className="text-[#7c3aed] dark:text-[#c084fc]">SurePASS</span> Strategy Works
          </h2>

          <p className="mt-3.5 text-sm sm:text-base text-slate-600 dark:text-purple-100/80 leading-relaxed">
            A structured, data-driven study system engineered to take you from day one to passing your NCLEX-RN® or NCLEX-PN®.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {surePassSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="rounded-2xl border border-purple-100 dark:border-white/10 bg-white dark:bg-[#2d1261] p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${step.iconBg} group-hover:scale-105 transition-transform`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#f6f3ff] dark:bg-white/10 text-[#4c1d95] dark:text-purple-200">
                      {step.badgeText}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#2e1065] dark:text-white mb-2.5 leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed mb-5">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-purple-50 dark:border-white/10">
                  <Link
                    href={step.link.href}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#7c3aed] dark:text-[#c084fc] hover:text-[#6d28d9] transition-colors"
                  >
                    <span>{step.link.label}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Deep Purple Highlight Strip */}
        <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-r from-[#2e1065] via-[#4c1d95] to-[#5b21b6] p-7 sm:p-10 text-white shadow-xl relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#c084fc]/20 blur-2xl"
          />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d8b4fe]">
                <ShieldCheck className="w-4 h-4" />
                <span>SurePASS Readiness Guarantee</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Know You&apos;re Ready Before Exam Day
              </h3>
              <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
                Students who achieve 4 consecutive &ldquo;High&rdquo; or &ldquo;Very High&rdquo; Readiness Assessment scores pass the NCLEX® at a 98.98% rate.
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-xs sm:text-sm text-white/90">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#d8b4fe]" />
                  <span>NCLEX-RN® Plans</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#38bdf8]" />
                  <span>NCLEX-PN® Plans</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#d8b4fe]" />
                  <span>Instant Analytics</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <Link
                href="/dashboards/nclex-rn/vista/subscriptions/items"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] border border-white/15 text-white text-sm font-bold shadow-lg transition-all"
              >
                <span>View NCLEX-RN Plans</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/dashboards/nclex-pn/vista/subscriptions/items"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2bb5ea] hover:bg-[#1a9fd4] text-white text-sm font-bold shadow-lg transition-all"
              >
                <span>View NCLEX-PN Plans</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
