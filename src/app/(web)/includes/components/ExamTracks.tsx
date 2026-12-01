"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const studyPills = [
  { label: "NCLEX-RN®", href: "/nclex-rn" },
  { label: "NCLEX-PN®", href: "/nclex-pn" },
  { label: "Q-Bank Catalog", href: "/nclex" },
  { label: "Free Practice", href: "/pages/sample-questions" },
];

export default function ExamTracks() {
  return (
    <section
      id="nurseford-courses"
      className="scroll-mt-20 py-16 sm:py-20 bg-white dark:bg-[#1a083b] transition-colors"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#2e1065] dark:text-white tracking-tight">
            NurseFord{" "}
            <span className="text-[#7c3aed] dark:text-[#c084fc]">Courses</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-purple-100/80 leading-relaxed">
            Conquer your NCLEX-RN® and NCLEX-PN® exams with NurseFord. We&apos;re committed to
            making your nursing licensure dreams a successful reality.
          </p>
        </div>

        {/* 2x2 Quadrant Grid with Clean Dashed Dividers */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Quadrant 1: Top-Left — NCLEX-RN® */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 sm:p-10 border-b border-dashed border-purple-200/80 dark:border-white/15 md:border-r">
            <div className="flex-1 text-left">
              <h3 className="text-2xl font-extrabold text-[#2e1065] dark:text-white tracking-tight mb-3">
                NCLEX-RN®
              </h3>
              <p className="text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed mb-6 max-w-xs">
                Fuel your nursing career with 3,100+ NGN questions, realistic CAT exams, and
                readiness assessments to pass the NCLEX-RN on the first try.
              </p>
              <Link
                href="/nclex-rn"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7c3aed] dark:text-[#c084fc] hover:text-[#6d28d9] pb-1 border-b border-[#7c3aed]/40 hover:border-[#7c3aed] transition-colors group"
              >
                <span>Learn more</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <div className="relative w-44 h-48 sm:w-48 sm:h-52 shrink-0 flex items-end justify-center">
              <div
                aria-hidden="true"
                className="absolute bottom-4 w-40 h-40 rounded-full bg-[#f3e8ff] dark:bg-white/5"
              />
              <div className="relative w-full h-full overflow-hidden rounded-t-full">
                <Image
                  src="/images/pages/exams/rn-nursing/hero.png"
                  alt="NCLEX-RN Course"
                  fill
                  sizes="192px"
                  className="object-contain object-bottom"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white dark:from-[#1a083b] to-transparent" />
              </div>
            </div>
          </div>

          {/* Quadrant 2: Top-Right — NCLEX-PN® */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 sm:p-10 border-b border-dashed border-purple-200/80 dark:border-white/15">
            <div className="flex-1 text-left">
              <h3 className="text-2xl font-extrabold text-[#2e1065] dark:text-white tracking-tight mb-3">
                NCLEX-PN®
              </h3>
              <p className="text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed mb-6 max-w-xs">
                Build practical nursing mastery with 1,100+ focused NCLEX-PN questions, safe
                medication drills, and adaptive CAT simulations.
              </p>
              <Link
                href="/nclex-pn"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7c3aed] dark:text-[#c084fc] hover:text-[#6d28d9] pb-1 border-b border-[#7c3aed]/40 hover:border-[#7c3aed] transition-colors group"
              >
                <span>Learn more</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <div className="relative w-44 h-48 sm:w-48 sm:h-52 shrink-0 flex items-end justify-center">
              <div
                aria-hidden="true"
                className="absolute bottom-4 w-40 h-40 rounded-full bg-[#eef2ff] dark:bg-white/5"
              />
              <div className="relative w-40 h-48 overflow-hidden rounded-t-full">
                <Image
                  src="/images/pages/exams/rn-nursing/rnnursing.PNG"
                  alt="NCLEX-PN Course"
                  fill
                  sizes="192px"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white dark:from-[#1a083b] to-transparent" />
              </div>
            </div>
          </div>

          {/* Quadrant 3: Bottom-Left — Study Modes & Practice Pills */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 sm:p-10 border-b md:border-b-0 md:border-r border-dashed border-purple-200/80 dark:border-white/15">
            <div className="flex-1 text-left">
              <h3 className="text-2xl font-extrabold text-[#2e1065] dark:text-white tracking-tight mb-3">
                NCLEX Practice
              </h3>
              <p className="text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed mb-6 max-w-xs">
                Dedicated Q-Bank modes and educator-written clinical rationales across every NCLEX
                Client Needs domain to get you across the finish line.
              </p>

              <div className="grid grid-cols-2 gap-2.5 max-w-[270px]">
                {studyPills.map((pill) => (
                  <Link
                    key={pill.label}
                    href={pill.href}
                    className="inline-flex items-center justify-center px-3.5 py-2.5 rounded-full bg-white dark:bg-[#2d1261] text-xs font-bold text-[#2e1065] dark:text-white shadow-[0_6px_20px_rgba(46,16,101,0.09)] border border-purple-100 dark:border-white/10 hover:border-[#7c3aed] hover:text-[#7c3aed] dark:hover:text-[#c084fc] transition-all text-center whitespace-nowrap"
                  >
                    {pill.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="relative w-44 h-48 sm:w-48 sm:h-52 shrink-0 flex items-end justify-center">
              <div
                aria-hidden="true"
                className="absolute bottom-4 w-40 h-40 rounded-full bg-[#f3e8ff] dark:bg-white/5"
              />
              <div className="relative w-40 h-48 overflow-hidden rounded-t-full">
                <Image
                  src="/images/cards/rn-nursing-core.jpg"
                  alt="NCLEX Practice and Study Modes"
                  fill
                  sizes="192px"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white dark:from-[#1a083b] to-transparent" />
              </div>
            </div>
          </div>

          {/* Quadrant 4: Bottom-Right — SurePASS & Plans */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 sm:p-10">
            <div className="flex-1 text-left">
              <h3 className="text-2xl font-extrabold text-[#2e1065] dark:text-white tracking-tight mb-3">
                SurePASS &amp; Plans
              </h3>
              <p className="text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed mb-6 max-w-xs">
                Unlock unlimited CAT exams, readiness pass predictors, and full NCLEX-RN® &amp;
                NCLEX-PN® analytics in one affordable plan.
              </p>
              <Link
                href="/pages/subscription/package"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7c3aed] dark:text-[#c084fc] hover:text-[#6d28d9] pb-1 border-b border-[#7c3aed]/40 hover:border-[#7c3aed] transition-colors group"
              >
                <span>Learn more</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <div className="relative w-44 h-48 sm:w-48 sm:h-52 shrink-0 flex items-end justify-center">
              <div
                aria-hidden="true"
                className="absolute bottom-4 w-40 h-40 rounded-full bg-[#eef2ff] dark:bg-white/5"
              />
              <div className="relative w-40 h-48 overflow-hidden rounded-t-full">
                <Image
                  src="/images/cards/pn-nursing-core.jpg"
                  alt="NurseFord SurePASS Plans"
                  fill
                  sizes="192px"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white dark:from-[#1a083b] to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
