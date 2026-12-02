"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { Target, BarChart3, CheckCircle2, ArrowRight } from "lucide-react";
import NclexWorkspaceFrame from "./NclexWorkspaceFrame";
import {
  getStoredQBankHistory,
  QBANK_SUBJECTS,
  type StoredTestRecord,
} from "@/lib/data/nclex-workspace-data";
import type { NclexPanelSlug } from "./NclexArcherLeftSidebar";

export default function NclexOverviewView({
  panelSlug,
}: {
  panelSlug: NclexPanelSlug;
}) {
  const [history, setHistory] = useState<StoredTestRecord[]>([]);
  const isRn = panelSlug === "nclex-rn";

  useEffect(() => {
    setHistory(getStoredQBankHistory(panelSlug));
  }, [panelSlug]);

  const stats = useMemo(() => {
    let totalQ = 0;
    let totalCorrect = 0;
    const subjectTotals: Record<string, { total: number; correct: number }> = {};

    history.forEach((h) => {
      totalQ += h.total;
      totalCorrect += h.correct;
      Object.entries(h.bySubject || {}).forEach(([subj, val]) => {
        if (!subjectTotals[subj]) {
          subjectTotals[subj] = { total: 0, correct: 0 };
        }
        subjectTotals[subj].total += val.total;
        subjectTotals[subj].correct += val.correct;
      });
    });

    const overallPct = totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) : 0;
    const signal =
      totalQ === 0
        ? "Not Assessed Yet"
        : overallPct >= 75
        ? "Very High Chance of Passing"
        : overallPct >= 62
        ? "High Chance of Passing"
        : overallPct >= 50
        ? "Borderline Readiness"
        : "Low Readiness — Keep Practicing";

    return { totalQ, totalCorrect, overallPct, signal, subjectTotals };
  }, [history]);

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
            Exam Readiness Overview
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-purple-200/80 mt-0.5">
            {isRn ? "NCLEX-RN®" : "NCLEX-PN®"} readiness signal, peer benchmark &amp; domain mastery
          </p>
        </div>
        <Link
          href={`/dashboards/${panelSlug}/qbank`}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold transition-colors"
        >
          <span>Launch QBank Test</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Top 3 Signal Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Readiness Signal
          </div>
          <div className="text-lg font-extrabold text-[#2e1065] dark:text-white mt-2 flex items-center gap-2">
            <Target className="w-5 h-5 text-[#7c3aed] dark:text-[#38bdf8] shrink-0" />
            <span>{stats.signal}</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-purple-200/75 mt-1">
            Goal: 4 consecutive High/Very High scores
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Overall Accuracy
          </div>
          <div className="text-3xl font-extrabold text-[#7c3aed] dark:text-[#c084fc] mt-1.5">
            {stats.overallPct}%
          </div>
          <p className="text-xs text-slate-500 dark:text-purple-200/75 mt-1">
            National peer avg benchmark: 58%
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Questions Completed
          </div>
          <div className="text-3xl font-extrabold text-[#2bb5ea] mt-1.5">
            {stats.totalQ}
          </div>
          <p className="text-xs text-slate-500 dark:text-purple-200/75 mt-1">
            {history.length} saved practice {history.length === 1 ? "session" : "sessions"}
          </p>
        </div>
      </div>

      {/* Subject Breakdown + Recent Sessions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 space-y-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#7c3aed]" />
            <h2 className="text-base font-extrabold text-[#2e1065] dark:text-white">
              Mastery by Clinical Subject
            </h2>
          </div>

          <div className="space-y-3">
            {QBANK_SUBJECTS.map((subj) => {
              const s = stats.subjectTotals[subj];
              const pct = s && s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
              return (
                <div key={subj} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#2e1065] dark:text-purple-100">{subj}</span>
                    <span className="text-slate-500 dark:text-purple-200">
                      {s ? `${s.correct}/${s.total} (${pct}%)` : "Not started"}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-purple-100 dark:bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#7c3aed] to-[#2bb5ea] rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 space-y-4">
          <h2 className="text-base font-extrabold text-[#2e1065] dark:text-white">
            Recent Test History
          </h2>
          {history.length === 0 ? (
            <div className="py-8 text-center space-y-2">
              <p className="text-xs text-slate-500 dark:text-purple-200">
                No completed quizzes yet. Start a QBank quiz to populate your live analytics.
              </p>
              <Link
                href={`/dashboards/${panelSlug}/qbank`}
                className="inline-block px-4 py-2 rounded-lg bg-[#2e1065] text-white text-xs font-bold"
              >
                Start First Quiz
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-white/10">
              {history.slice(0, 6).map((item) => (
                <div
                  key={item.id}
                  className="py-2.5 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-bold text-[#2e1065] dark:text-white flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{item.mode}</span>
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {new Date(item.dateIso).toLocaleDateString()} • {item.correct}/{item.total} correct
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#f3e8ff] dark:bg-[#7c3aed]/25 text-[#7c3aed] dark:text-[#c084fc] font-extrabold">
                    {item.pct}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </NclexWorkspaceFrame>
  );
}
