"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronUp,
  Circle,
  Lock,
} from "lucide-react";
import NclexWorkspaceFrame from "./NclexWorkspaceFrame";
import {
  getStoredQBankHistory,
  type StoredTestRecord,
} from "@/lib/data/nclex-workspace-data";
import type { NclexPanelSlug } from "./NclexArcherLeftSidebar";

interface TodayTaskItem {
  id: string;
  type: "Watch" | "Drill";
  title: string;
  subtitle: string;
  badge?: string;
  ctaLabel: string;
  href: string;
}

interface BreakdownArea {
  name: string;
  examPctText: string;
  subjectKey: string;
}

interface BreakdownCategory {
  category: string;
  totalExamPctText: string;
  areas: BreakdownArea[];
}

const TODAY_PLAN_ITEMS: TodayTaskItem[] = [
  {
    id: "w-15-7",
    type: "Watch",
    title: "15.7 Delegation",
    subtitle: "Management of Care",
    ctaLabel: "Watch",
    href: "content-library",
  },
  {
    id: "w-15-1",
    type: "Watch",
    title: "15.1 Documentation, Consent & Information Systems",
    subtitle: "Management of Care",
    ctaLabel: "Watch >",
    href: "content-library",
  },
  {
    id: "w-31-14",
    type: "Watch",
    title: "31.14 Safety & Abuse Concerns",
    subtitle: "Safety and Infection Prevention and Control",
    badge: "Free",
    ctaLabel: "Watch >",
    href: "content-library",
  },
  {
    id: "w-8-1",
    type: "Watch",
    title: "8.1 Infection Control",
    subtitle: "Safety and Infection Prevention and Control",
    ctaLabel: "Watch >",
    href: "content-library",
  },
  {
    id: "w-33-2",
    type: "Watch",
    title: "33.2 General Cancer Signs & Treatment Precautions",
    subtitle: "Health Promotion and Maintenance",
    ctaLabel: "Watch >",
    href: "content-library",
  },
  {
    id: "w-14-1",
    type: "Watch",
    title: "14.1 Health Promotion & Disease Prevention Overview",
    subtitle: "Health Promotion and Maintenance",
    ctaLabel: "Watch >",
    href: "content-library",
  },
  {
    id: "d-mgmt",
    type: "Drill",
    title: "Management of Care",
    subtitle: "Practice Drill",
    ctaLabel: "Start Drill >",
    href: "qbank",
  },
  {
    id: "d-safety",
    type: "Drill",
    title: "Safety and Infection Prevention and Control",
    subtitle: "Practice Drill",
    ctaLabel: "Start Drill >",
    href: "qbank",
  },
  {
    id: "d-hpm",
    type: "Drill",
    title: "Health Promotion and Maintenance",
    subtitle: "Practice Drill",
    ctaLabel: "Start Drill >",
    href: "qbank",
  },
];

const BREAKDOWN_CATEGORIES: BreakdownCategory[] = [
  {
    category: "Safe and Effective Care Environment",
    totalExamPctText: "31% of exam",
    areas: [
      {
        name: "Management of Care",
        examPctText: "18% of exam",
        subjectKey: "Management of Care",
      },
      {
        name: "Safety and Infection Prevention and Control",
        examPctText: "13% of exam",
        subjectKey: "Safety and Infection Prevention and Control",
      },
    ],
  },
  {
    category: "Physiological Integrity",
    totalExamPctText: "51% of exam",
    areas: [
      {
        name: "Basic Care and Comfort",
        examPctText: "9% of exam",
        subjectKey: "Basic Care and Comfort",
      },
      {
        name: "Pharmacological and Parenteral Therapies",
        examPctText: "16% of exam",
        subjectKey: "Pharmacological and Parenteral Therapies",
      },
      {
        name: "Reduction of Risk Potential",
        examPctText: "12% of exam",
        subjectKey: "Reduction of Risk Potential",
      },
      {
        name: "Physiological Adaptation",
        examPctText: "14% of exam",
        subjectKey: "Physiological Adaptation",
      },
    ],
  },
  {
    category: "Health Promotion and Maintenance",
    totalExamPctText: "9% of exam",
    areas: [
      {
        name: "Health Promotion and Maintenance",
        examPctText: "9% of exam",
        subjectKey: "Health Promotion and Maintenance",
      },
    ],
  },
  {
    category: "Psychosocial Integrity",
    totalExamPctText: "9% of exam",
    areas: [
      {
        name: "Psychosocial Integrity",
        examPctText: "9% of exam",
        subjectKey: "Psychosocial Integrity",
      },
    ],
  },
];

export default function NclexOverviewView({
  panelSlug,
}: {
  panelSlug: NclexPanelSlug;
}) {
  const [history, setHistory] = useState<StoredTestRecord[]>([]);
  const [openChecks, setOpenChecks] = useState<Record<string, boolean>>({});
  const isRn = panelSlug === "nclex-rn";
  const base = `/dashboards/${panelSlug}`;

  useEffect(() => {
    setHistory(getStoredQBankHistory(panelSlug));
  }, [panelSlug]);

  const toggleCheck = (key: string) => {
    setOpenChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const areaStats = useMemo(() => {
    const map: Record<string, { answered: number; correct: number }> = {};
    for (const h of history) {
      for (const [subj, val] of Object.entries(h.bySubject || {})) {
        if (!map[subj]) {
          map[subj] = { answered: 0, correct: 0 };
        }
        map[subj].answered += val.total;
        map[subj].correct += val.correct;
      }
    }
    return map;
  }, [history]);

  const coveredAreasCount = useMemo(() => {
    return BREAKDOWN_CATEGORIES.flatMap((c) => c.areas).filter(
      (a) => (areaStats[a.subjectKey]?.answered ?? 0) >= 30
    ).length;
  }, [areaStats]);

  const levelLabel = useMemo(() => {
    const totalAnswered = Object.values(areaStats).reduce(
      (acc, v) => acc + v.answered,
      0
    );
    if (totalAnswered === 0) return "Level pending";
    const totalCorrect = Object.values(areaStats).reduce(
      (acc, v) => acc + v.correct,
      0
    );
    const pct = Math.round((totalCorrect / totalAnswered) * 100);
    if (pct >= 75) return "Advanced";
    if (pct >= 62) return "Developing";
    return "Foundational";
  }, [areaStats]);

  const readinessChecks = [
    {
      key: "perf",
      title: "Performance Level",
      subtitle: "Advanced or better",
      rightText: levelLabel,
      detail:
        "Calculated from your recent QBank and assessment accuracy relative to passing standards.",
    },
    {
      key: "coverage",
      title: "Test Plan Coverage",
      subtitle: "All 8 areas at Developing or better, practiced recently",
      rightText: `${coveredAreasCount} of 8`,
      detail:
        "Complete at least 30 questions in each test plan area within the last 90 days.",
    },
    {
      key: "weak",
      title: "Weak Spots",
      subtitle: "No open weak spots",
      rightText: "Tracked from Developing",
      detail:
        "Areas scoring below target are flagged here until you build consistent mastery.",
    },
    {
      key: "assessments",
      title: "Readiness Assessments",
      subtitle: "3 results at Advanced or better, including your latest",
      rightText: "0 of 3",
      detail:
        "Complete Readiness Assessments and achieve Advanced or better on your latest attempts.",
    },
  ];

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      <div className="space-y-6 pb-10">
        {/* Page Title */}
        <div>
          <h1 className="text-2xl sm:text-[28px] font-bold text-slate-900 dark:text-white tracking-tight">
            {isRn ? "NCLEX-RN" : "NCLEX-PN"} (2026 Test Plan) Overview
          </h1>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column (Today's Plan + Performance Over Time + Performance Breakdown) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Today's Plan Card */}
            <section className="rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 sm:p-6 shadow-2xs">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    Today&apos;s Plan
                  </h2>
                  <span
                    title="Daily tasks generated from your active study plan"
                    className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-slate-400 text-[10px] font-semibold text-slate-500"
                  >
                    i
                  </span>
                </div>
                <Link
                  href={`${base}/study-plan`}
                  className="text-xs font-medium text-slate-600 dark:text-purple-200 hover:text-slate-900 dark:hover:text-white"
                >
                  View Full Study Plan &gt;
                </Link>
              </div>

              <p className="text-xs text-slate-500 dark:text-purple-200/75 mt-1">
                Week 1 of 14
              </p>

              <div className="mt-5">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                  Today
                </h3>

                <div className="divide-y divide-slate-100 dark:divide-white/10">
                  {TODAY_PLAN_ITEMS.map((item) => {
                    const isPrimaryButton = item.ctaLabel === "Watch";
                    return (
                      <div
                        key={item.id}
                        className="py-3.5 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <Circle className="w-3.5 h-3.5 text-slate-400 mt-1 shrink-0" />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-800 dark:text-purple-100">
                              <span>{item.type}</span>
                              {item.badge && (
                                <span className="px-1.5 py-0.5 text-[10px] font-medium rounded bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-purple-200 border border-slate-200 dark:border-white/15">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-purple-200/75 mt-0.5 truncate">
                              {item.title} · {item.subtitle}
                            </div>
                          </div>
                        </div>

                        <Link
                          href={`${base}/${item.href}`}
                          className={
                            isPrimaryButton
                              ? "shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#123c69] hover:bg-[#0d2d4f] text-white text-xs font-semibold transition-colors"
                              : "shrink-0 inline-flex items-center gap-1 text-xs font-medium text-slate-700 dark:text-purple-100 hover:text-slate-950 dark:hover:text-white"
                          }
                        >
                          <Lock className="w-3 h-3 opacity-80" />
                          <span>{item.ctaLabel}</span>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Performance Over Time Card */}
            <section className="rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 sm:p-6 shadow-2xs">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Performance Over Time
              </h2>

              <div className="mt-4 relative h-44 rounded-lg border border-slate-100 dark:border-white/10 bg-slate-50/70 dark:bg-white/5 overflow-hidden flex items-center justify-center p-4">
                {/* Subtle chart grid & sample baseline curve */}
                <svg
                  viewBox="0 0 500 160"
                  className="w-full h-full opacity-45"
                  aria-hidden="true"
                >
                  <line x1="20" y1="35" x2="480" y2="35" stroke="#cbd5e1" strokeDasharray="3 3" />
                  <line x1="20" y1="75" x2="480" y2="75" stroke="#cbd5e1" strokeDasharray="3 3" />
                  <line x1="20" y1="115" x2="480" y2="115" stroke="#cbd5e1" strokeDasharray="3 3" />
                  <path
                    d="M 30 125 L 130 92 L 230 105 L 340 68 L 460 45"
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="2"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 bg-white/60 dark:bg-[#1e0b42]/70 backdrop-blur-[1px]">
                  <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-purple-100">
                    Your line starts with the Baseline Assessment, part of full access.
                  </p>
                  <Link
                    href={`${base}/practice-exams`}
                    className="mt-2 text-xs font-semibold text-slate-900 dark:text-white hover:underline"
                  >
                    View Plans &gt;
                  </Link>
                </div>
              </div>
            </section>

            {/* Performance Breakdown Card */}
            <section className="rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 sm:p-6 shadow-2xs">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      Performance Breakdown
                    </h2>
                    <span
                      title="Breakdown across all 8 NCLEX test plan areas"
                      className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-slate-400 text-[10px] font-semibold text-slate-500"
                    >
                      i
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-purple-200/75 mt-1">
                    {coveredAreasCount} of 8 areas covered. Each needs Developing or better and 30 answers in the last 90 days.
                  </p>
                </div>

                <Link
                  href={`${base}/qbank`}
                  className="shrink-0 text-xs font-medium text-slate-600 dark:text-purple-200 hover:text-slate-900 dark:hover:text-white"
                >
                  Start Practicing &gt;
                </Link>
              </div>

              <div className="mt-6">
                <div className="grid grid-cols-12 text-[11px] font-medium text-slate-400 pb-2 border-b border-slate-100 dark:border-white/10">
                  <div className="col-span-5">Area</div>
                  <div className="col-span-4">Level</div>
                  <div className="col-span-3">Covered</div>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-white/10">
                  {BREAKDOWN_CATEGORIES.map((cat) => (
                    <div key={cat.category} className="py-4 space-y-4">
                      <div className="text-xs font-semibold text-slate-600 dark:text-purple-200">
                        {cat.category} · {cat.totalExamPctText}
                      </div>

                      {cat.areas.map((area) => {
                        const answered = areaStats[area.subjectKey]?.answered ?? 0;
                        const remaining = Math.max(0, 30 - answered);
                        const hasLevel = answered >= 30;
                        const correct = areaStats[area.subjectKey]?.correct ?? 0;
                        const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;

                        return (
                          <div
                            key={area.name}
                            className="grid grid-cols-12 items-center gap-2 text-xs"
                          >
                            <div className="col-span-5 pr-2">
                              <div className="font-semibold text-slate-800 dark:text-white leading-snug">
                                {area.name}
                              </div>
                              <div className="text-[11px] text-slate-400 mt-0.5">
                                {area.examPctText}
                              </div>
                            </div>

                            <div className="col-span-4 flex items-center gap-2">
                              <span className="h-3.5 w-0.5 bg-slate-700 dark:bg-purple-200 shrink-0" />
                              <span className="flex items-center gap-1">
                                <span className="h-1.5 w-3 rounded-full bg-slate-300 dark:bg-white/20" />
                                <span className="h-1.5 w-3 rounded-full bg-slate-300 dark:bg-white/20" />
                                <span className="h-1.5 w-3 rounded-full bg-slate-300 dark:bg-white/20" />
                              </span>
                              <span className="text-[11px] text-slate-400">
                                {hasLevel ? `${pct}%` : "Not placed yet"}
                              </span>
                            </div>

                            <div className="col-span-3 text-[11px] text-slate-500 dark:text-purple-200/75">
                              {remaining > 0
                                ? `${remaining} more answers`
                                : `${answered} answers`}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Right Column (Dark Performance Level & Readiness Checks Card) */}
          <aside className="lg:col-span-4 rounded-xl bg-[#0e2946] text-white p-5 sm:p-6 shadow-md space-y-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white">
                  Performance Level
                </h2>
                <span
                  title="Overall readiness level based on test plan coverage and accuracy"
                  className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-white/40 text-[10px] font-semibold text-white/80"
                >
                  i
                </span>
              </div>
              <Link
                href={`${base}/qbank`}
                className="text-xs text-slate-300 hover:text-white"
              >
                See Breakdown &gt;
              </Link>
            </div>

            {/* Level Pending + Target Gauge */}
            <div className="space-y-2 pb-4 border-b border-white/10">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-2xl font-bold text-white">
                  {levelLabel}
                </span>
                <span className="text-[11px] text-slate-300">
                  Target: Advanced
                </span>
              </div>

              <div className="relative pt-1">
                <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full bg-sky-400/80 transition-all"
                    style={{
                      width:
                        levelLabel === "Level pending"
                          ? "0%"
                          : levelLabel === "Advanced"
                          ? "100%"
                          : "65%",
                    }}
                  />
                </div>
                <div
                  className="mt-1 flex justify-end text-[10px] text-slate-300"
                  aria-hidden="true"
                >
                  <span className="mr-4">|</span>
                </div>
              </div>
            </div>

            {/* Readiness Checks */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">
                  Readiness Checks
                </h3>
                <span
                  title="Criteria required to meet readiness target"
                  className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-white/40 text-[10px] font-semibold text-white/80"
                >
                  i
                </span>
              </div>

              <div className="divide-y divide-white/10">
                {readinessChecks.map((check) => {
                  const isOpen = !!openChecks[check.key];
                  return (
                    <div key={check.key} className="py-3.5">
                      <button
                        type="button"
                        onClick={() => toggleCheck(check.key)}
                        className="w-full text-left flex items-start justify-between gap-3 cursor-pointer"
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span className="mt-0.5 text-slate-300 shrink-0">
                            ✓
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white">
                              {check.title}
                            </div>
                            <div className="text-[11px] text-slate-300/85 mt-0.5 leading-snug">
                              {check.subtitle}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0 text-xs text-slate-200">
                          <span>{check.rightText}</span>
                          {isOpen ? (
                            <ChevronUp className="w-3.5 h-3.5 text-slate-300" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-slate-300" />
                          )}
                        </div>
                      </button>

                      {isOpen && (
                        <p className="mt-2 ml-6 text-[11px] text-slate-300/90 leading-relaxed">
                          {check.detail}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </NclexWorkspaceFrame>
  );
}