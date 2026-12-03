"use client";

import Link from "next/link";
import {
  Clock,
  Database,
  Lock,
  Target,
  ChevronRight,
  Dna,
} from "lucide-react";
import NclexWorkspaceFrame from "./NclexWorkspaceFrame";
import { openNclexPlansModal } from "./NclexPlansModal";
import type { NclexPanelSlug } from "./NclexArcherLeftSidebar";

export default function NclexPracticeExamsView({
  panelSlug,
}: {
  panelSlug: NclexPanelSlug;
}) {
  const isRn = panelSlug === "nclex-rn";
  const label = isRn ? "RN" : "PN";

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-1">
        {/* Card 1: Readiness Assessment */}
        <article className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-6 flex flex-col justify-between shadow-xs">
          <div>
            <h2 className="text-xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
              Readiness Assessment
            </h2>
            <p className="text-sm text-slate-600 dark:text-purple-100/80 mt-2 leading-relaxed">
              Evaluate how prepared you are to pass your exam with an instant High or Very High
              pass likelihood score.
            </p>
            <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] text-slate-600 dark:text-purple-200/85">
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                <span>85 questions · Timed assessment</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Target className="w-4 h-4 text-slate-400 shrink-0" />
                <span>4 consecutive High/Very High scores = 98.98% pass rate*</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">
              Ready to start
            </span>
            <Link
              href={`/dashboards/${panelSlug}/qbank?mode=readiness`}
              className="px-5 py-2.5 rounded-xl bg-[#2e1065] hover:bg-[#4c1d95] dark:bg-[#7c3aed] text-white text-xs font-bold transition-colors"
            >
              Start
            </Link>
          </div>
        </article>

        {/* Card 2: Baseline Diagnostic */}
        <article className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-6 flex flex-col justify-between shadow-xs">
          <div>
            <h2 className="text-xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
              Baseline Diagnostic &amp; NGN
            </h2>
            <p className="text-sm text-slate-600 dark:text-purple-100/80 mt-2 leading-relaxed">
              Benchmark your starting clinical judgment across unfolding NGN case studies and core
              nursing topics.
            </p>
            <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] text-slate-600 dark:text-purple-200/85">
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Unfolding NGN case studies &amp; priority items</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Database className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Maps strengths by NCSBN Client Needs domain</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">
              Available anytime
            </span>
            <Link
              href={`/dashboards/${panelSlug}/qbank?mode=baseline`}
              className="px-5 py-2.5 rounded-xl bg-[#2e1065] hover:bg-[#4c1d95] dark:bg-[#7c3aed] text-white text-xs font-bold transition-colors"
            >
              Start
            </Link>
          </div>
        </article>

        {/* Card 3: CAT Practice Exam */}
        <article className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-6 flex flex-col justify-between shadow-xs">
          <div>
            <h2 className="text-xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
              CAT Practice Exam
            </h2>
            <p className="text-sm text-slate-600 dark:text-purple-100/80 mt-2 leading-relaxed">
              An exam simulation that adapts to you as you answer, picking each question from
              your answers so far.
            </p>
            <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] text-slate-600 dark:text-purple-200/85">
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                <span>85–150 questions · 300 min</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Database className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Questions reserved for this test</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">
              Not taken yet
            </span>
            <Link
              href={`/dashboards/${panelSlug}/qbank?mode=cat`}
              className="px-5 py-2.5 rounded-xl bg-[#2e1065] hover:bg-[#4c1d95] dark:bg-[#7c3aed] text-white text-xs font-bold transition-colors"
            >
              Start
            </Link>
          </div>
        </article>

        {/* Card 4: Exit Exam */}
        <article className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-6 flex flex-col justify-between shadow-xs">
          <div>
            <h2 className="text-xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
              Exit Exam
            </h2>
            <p className="text-sm text-slate-600 dark:text-purple-100/80 mt-2 leading-relaxed">
              Take this near the end of your program. It&apos;s a fresh set of questions you
              haven&apos;t seen in practice, so it shows how ready you really are.
            </p>
            <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] text-slate-600 dark:text-purple-200/85">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>
                  150 questions, including 3 unfolding case studies · 300 min · Forward only
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Dna className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Questions unique to this exam</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Target className="w-4 h-4 text-slate-400 shrink-0" />
                <span>1 attempt</span>
              </li>
            </ul>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/10 space-y-3">
            <div className="space-y-1">
              <div className="text-xs text-slate-400">Not taken yet</div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#2e1065] dark:text-purple-100">
                <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span>
                  This assessment isn&apos;t included in your plan. It&apos;s sold separately.
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openNclexPlansModal(panelSlug)}
              className="w-full flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-white/15 bg-[#faf8ff] dark:bg-[#2d1261] px-4 py-3 hover:border-[#7c3aed] transition-colors group text-left cursor-pointer"
            >
              <div>
                <div className="text-sm font-extrabold text-[#2e1065] dark:text-white group-hover:text-[#7c3aed] dark:group-hover:text-[#c084fc]">
                  Exit Exam ({label})
                </div>
                <div className="text-xs text-slate-500 dark:text-purple-200/80">
                  NCLEX-{label} · Exit Exam Standalone
                </div>
              </div>
              <span className="px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/20 bg-white dark:bg-[#1a083b] text-sm font-extrabold text-[#2e1065] dark:text-white shrink-0">
                $59
              </span>
            </button>
          </div>
        </article>
      </div>

      {/* Bottom QBank Link */}
      <div className="pt-2 text-xs sm:text-sm text-slate-500 dark:text-purple-200/80">
        Not ready yet?{" "}
        <Link
          href={`/dashboards/${panelSlug}/qbank`}
          className="inline-flex items-center gap-0.5 font-bold text-[#7c3aed] dark:text-[#38bdf8] hover:underline"
        >
          <span>Practice in QBank</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </NclexWorkspaceFrame>
  );
}
