"use client";

import { Suspense, useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Lock,
  Info,
  Play,
  Flag,
  FlaskConical,
  CheckCircle2,
  XCircle,
  Clock,
  RotateCcw,
  X,
  ArrowRight,
  SlidersHorizontal,
} from "lucide-react";
import NclexWorkspaceFrame from "./NclexWorkspaceFrame";
import {
  LOCAL_QBANK_QUESTIONS,
  LAB_REFERENCE_VALUES,
  getStoredQBankHistory,
  saveQBankTestRecord,
  type QBankQuestion,
  type StoredTestRecord,
} from "@/lib/data/nclex-workspace-data";
import type { NclexPanelSlug } from "./NclexArcherLeftSidebar";

interface BreakdownChild {
  name: string;
  filter: (q: QBankQuestion) => boolean;
}

interface BreakdownGroup {
  name: string;
  expandable: boolean;
  filter: (q: QBankQuestion) => boolean;
  children: BreakdownChild[];
}

const CLIENT_NEEDS_GROUPS: BreakdownGroup[] = [
  {
    name: "Safe and Effective Care Environment",
    expandable: true,
    filter: (q) =>
      ["Safe & Effective Care Environment", "Management of Care"].includes(
        q.clientNeed
      ),
    children: [
      {
        name: "Management of Care",
        filter: (q) => q.clientNeed === "Management of Care",
      },
      {
        name: "Safety and Infection Control",
        filter: (q) => q.clientNeed === "Safe & Effective Care Environment",
      },
    ],
  },
  {
    name: "Physiological Integrity",
    expandable: true,
    filter: (q) =>
      [
        "Physiological Adaptation",
        "Pharmacological & Parenteral Therapies",
        "Reduction of Risk Potential",
      ].includes(q.clientNeed),
    children: [
      {
        name: "Pharmacological & Parenteral Therapies",
        filter: (q) => q.clientNeed === "Pharmacological & Parenteral Therapies",
      },
      {
        name: "Reduction of Risk Potential",
        filter: (q) => q.clientNeed === "Reduction of Risk Potential",
      },
      {
        name: "Physiological Adaptation",
        filter: (q) => q.clientNeed === "Physiological Adaptation",
      },
    ],
  },
  {
    name: "Health Promotion and Maintenance",
    expandable: false,
    filter: (q) => q.clientNeed === "Health Promotion & Maintenance",
    children: [],
  },
  {
    name: "Psychosocial Integrity",
    expandable: false,
    filter: (q) => q.clientNeed === "Psychosocial Integrity",
    children: [],
  },
];

const SUBJECT_LESSON_GROUPS: BreakdownGroup[] = [
  {
    name: "Adult Health",
    expandable: true,
    filter: (q) => q.subject.startsWith("Med-Surg /"),
    children: [
      {
        name: "Cardiovascular & Hematology",
        filter: (q) =>
          q.subject === "Med-Surg / Adult Health" ||
          q.subject === "Med-Surg / Hematology",
      },
      {
        name: "Respiratory Disorders",
        filter: (q) => q.subject === "Med-Surg / Respiratory",
      },
      {
        name: "Endocrine & GI Systems",
        filter: (q) =>
          q.subject === "Med-Surg / Endocrine" || q.subject === "Med-Surg / GI",
      },
      {
        name: "Neurological & Musculoskeletal",
        filter: (q) => q.subject === "Med-Surg / Neuro",
      },
    ],
  },
  {
    name: "Child Health",
    expandable: true,
    filter: (q) => q.subject === "Pediatrics",
    children: [
      {
        name: "Pediatric Acute & Congenital Care",
        filter: (q) => q.subject === "Pediatrics",
      },
      {
        name: "Growth, Development & Immunizations",
        filter: (q) =>
          q.subject === "Pediatrics" || q.subject === "Maternal-Newborn",
      },
    ],
  },
  {
    name: "Critical Care",
    expandable: true,
    filter: (q) => q.subject === "Critical Care",
    children: [
      {
        name: "Shock, Sepsis & Hemodynamics",
        filter: (q) => q.subject === "Critical Care",
      },
      {
        name: "ABGs & Mechanical Ventilation",
        filter: (q) =>
          q.subject === "Critical Care" ||
          q.subject === "Med-Surg / Respiratory",
      },
    ],
  },
  {
    name: "Fundamentals",
    expandable: true,
    filter: (q) => q.subject === "Fundamentals of Nursing",
    children: [
      {
        name: "Safety, Mobility & Infection Control",
        filter: (q) => q.subject === "Fundamentals of Nursing",
      },
      {
        name: "Basic Care, Tubes & Oxygenation",
        filter: (q) =>
          q.subject === "Fundamentals of Nursing" ||
          q.subject === "Med-Surg / Respiratory",
      },
    ],
  },
  {
    name: "Leadership & Management",
    expandable: true,
    filter: (q) =>
      q.subject === "Prioritization & Delegation" ||
      q.subject === "Scope & Delegation",
    children: [
      {
        name: "Prioritization & Triage",
        filter: (q) => q.subject === "Prioritization & Delegation",
      },
      {
        name: "Delegation & Scope of Practice",
        filter: (q) => q.subject === "Scope & Delegation",
      },
    ],
  },
  {
    name: "Maternal & Newborn Health",
    expandable: true,
    filter: (q) => q.subject === "Maternal-Newborn",
    children: [
      {
        name: "Antepartum & High-Risk Pregnancy",
        filter: (q) => q.subject === "Maternal-Newborn",
      },
      {
        name: "Intrapartum, Postpartum & Newborn",
        filter: (q) => q.subject === "Maternal-Newborn",
      },
    ],
  },
  {
    name: "Mental Health",
    expandable: true,
    filter: (q) => q.subject === "Mental Health",
    children: [
      {
        name: "Mood, Anxiety & Thought Disorders",
        filter: (q) => q.subject === "Mental Health",
      },
      {
        name: "Therapeutic Communication & Pharmacology",
        filter: (q) =>
          q.subject === "Mental Health" || q.subject === "Pharmacology",
      },
    ],
  },
  {
    name: "Pharmacology",
    expandable: true,
    filter: (q) =>
      q.subject === "Pharmacology" || q.subject === "Dosage Calculation",
    children: [
      {
        name: "High-Alert & Toxicity Monitoring",
        filter: (q) => q.subject === "Pharmacology",
      },
      {
        name: "Dosage Calculations & IV Infusions",
        filter: (q) => q.subject === "Dosage Calculation",
      },
    ],
  },
  {
    name: "Nutrition",
    expandable: true,
    filter: (q) =>
      q.subject === "Med-Surg / GI" ||
      q.subject === "Med-Surg / Endocrine" ||
      /potassium|diet|glucose|insulin|pancreatitis|tpn/i.test(
        `${q.question} ${q.rationale}`
      ),
    children: [
      {
        name: "Therapeutic Diets & Fluids/Electrolytes",
        filter: (q) =>
          q.subject === "Med-Surg / GI" ||
          /potassium|diet|pancreatitis|electrolyte/i.test(
            `${q.question} ${q.rationale}`
          ),
      },
      {
        name: "Endocrine Nutrition & Metabolic Support",
        filter: (q) => q.subject === "Med-Surg / Endocrine",
      },
    ],
  },
];

function NclexQBankContent({ panelSlug }: { panelSlug: NclexPanelSlug }) {
  const searchParams = useSearchParams();
  const initialMode = searchParams.get("mode") || "tutor";
  const initialPreset = searchParams.get("preset") || "";
  const isRn = panelSlug === "nclex-rn";
  const trackLabel = isRn ? "NCLEX-RN" : "NCLEX-PN";

  const trackQuestions = useMemo(() => {
    const filtered = LOCAL_QBANK_QUESTIONS.filter((q) => q.track === trackLabel);
    return filtered.length >= 6 ? filtered : LOCAL_QBANK_QUESTIONS;
  }, [trackLabel]);

  const [mainTab, setMainTab] = useState<"practice" | "history">("practice");
  const [breakdownTab, setBreakdownTab] = useState<"clientNeeds" | "subjects">(
    "clientNeeds"
  );
  const [expandedNeeds, setExpandedNeeds] = useState<Record<string, boolean>>({});
  const [customModalOpen, setCustomModalOpen] = useState(false);

  const [phase, setPhase] = useState<"hub" | "running" | "results">(
    initialPreset === "welcome" ||
      initialMode === "cat" ||
      initialMode === "readiness" ||
      initialMode === "baseline"
      ? "running"
      : "hub"
  );

  // Builder state
  const [testMode, setTestMode] = useState<"tutor" | "timed">(
    initialMode === "timed" || initialMode === "cat" ? "timed" : "tutor"
  );
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [questionCount, setQuestionCount] = useState<number>(10);

  // Runner state
  const [activeTitle, setActiveTitle] = useState<string>("Welcome Quiz");
  const [activeQuestions, setActiveQuestions] = useState<QBankQuestion[]>(() =>
    trackQuestions.slice(0, 10)
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [labsOpen, setLabsOpen] = useState(false);
  const [history, setHistory] = useState<StoredTestRecord[]>([]);

  const bookmarkKey = `nurseford_qbank_bookmarks_${panelSlug}`;

  useEffect(() => {
    setHistory(getStoredQBankHistory(panelSlug));
    try {
      const saved = localStorage.getItem(bookmarkKey);
      if (saved) setFlaggedIds(JSON.parse(saved));
    } catch {}
  }, [panelSlug, bookmarkKey]);

  const statsSummary = useMemo(() => {
    let totalAnswered = 0;
    let totalCorrect = 0;
    const bySubject: Record<string, { total: number; correct: number }> = {};

    history.forEach((h) => {
      totalAnswered += h.total;
      totalCorrect += h.correct;
      Object.entries(h.bySubject || {}).forEach(([k, v]) => {
        if (!bySubject[k]) bySubject[k] = { total: 0, correct: 0 };
        bySubject[k].total += v.total;
        bySubject[k].correct += v.correct;
      });
    });

    const bankTotal = trackQuestions.length;
    const answeredUnique = Math.min(bankTotal, totalAnswered);
    const unusedCount = Math.max(0, bankTotal - answeredUnique);
    const missedCount = Math.max(0, totalAnswered - totalCorrect);
    const pctAnswered =
      bankTotal > 0 ? Math.round((answeredUnique / bankTotal) * 100) : 0;
    const bookmarkedCount = Object.values(flaggedIds).filter(Boolean).length;

    return {
      bankTotal,
      answeredUnique,
      unusedCount,
      missedCount,
      pctAnswered,
      bookmarkedCount,
      bySubject,
    };
  }, [history, trackQuestions.length, flaggedIds]);

  const launchQuizSet = (
    list: QBankQuestion[],
    title: string,
    mode: "tutor" | "timed"
  ) => {
    const finalQuestions =
      list.length > 0 ? list : trackQuestions.slice(0, Math.min(10, trackQuestions.length));
    setActiveTitle(title);
    setTestMode(mode);
    setActiveQuestions(finalQuestions);
    setCurrentIdx(0);
    setAnswers({});
    setRevealed({});
    setCustomModalOpen(false);
    setPhase("running");
  };

  const toggleFlag = (qId: string) => {
    setFlaggedIds((prev) => {
      const next = { ...prev, [qId]: !prev[qId] };
      try {
        localStorage.setItem(bookmarkKey, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleEndTest = () => {
    let correct = 0;
    const bySubject: Record<string, { total: number; correct: number }> = {};

    activeQuestions.forEach((q) => {
      if (!bySubject[q.subject]) bySubject[q.subject] = { total: 0, correct: 0 };
      bySubject[q.subject].total += 1;
      if (answers[q.id] === q.correctIndex) {
        correct += 1;
        bySubject[q.subject].correct += 1;
      }
    });

    const pct =
      activeQuestions.length > 0
        ? Math.round((correct / activeQuestions.length) * 100)
        : 0;

    saveQBankTestRecord(panelSlug, {
      id: `test-${Date.now()}`,
      mode: activeTitle,
      dateIso: new Date().toISOString(),
      total: activeQuestions.length,
      correct,
      pct,
      bySubject,
    });

    setHistory(getStoredQBankHistory(panelSlug));
    setPhase("results");
  };

  const currentQ = activeQuestions[currentIdx] ?? activeQuestions[0];
  const selectedOpt = currentQ ? answers[currentQ.id] : undefined;
  const isRevealed =
    !!currentQ && (testMode === "timed" ? phase === "results" : !!revealed[currentQ.id]);

  const getGroupMetrics = (groupQs: QBankQuestion[]) => {
    const uniqueSubjs = Array.from(new Set(groupQs.map((q) => q.subject)));
    let answered = 0;
    let correct = 0;
    uniqueSubjs.forEach((s) => {
      const st = statsSummary.bySubject[s];
      if (st) {
        answered += st.total;
        correct += st.correct;
      }
    });
    const clampedAnswered = Math.min(groupQs.length, answered);
    const pct =
      answered > 0 ? `${Math.round((correct / answered) * 100)}%` : "—";
    return { clampedAnswered, pct };
  };

  const activeBreakdownGroups =
    breakdownTab === "clientNeeds" ? CLIENT_NEEDS_GROUPS : SUBJECT_LESSON_GROUPS;

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      {phase === "hub" && (
        <div className="space-y-5">
          {/* 1. Breadcrumb + Page Title + Tabs */}
          <div>
            <Link
              href={`/dashboards/${panelSlug}`}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-purple-200/80 hover:text-[#7c3aed] mb-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{trackLabel}</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
              QBank
            </h1>

            <div className="mt-4 border-b border-slate-200 dark:border-white/10 flex items-center gap-6">
              <button
                type="button"
                onClick={() => setMainTab("practice")}
                className={`pb-2.5 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                  mainTab === "practice"
                    ? "border-[#2e1065] dark:border-[#c084fc] text-[#2e1065] dark:text-white"
                    : "border-transparent text-slate-500 dark:text-purple-200/70 hover:text-[#2e1065]"
                }`}
              >
                Practice
              </button>
              <button
                type="button"
                onClick={() => setMainTab("history")}
                className={`pb-2.5 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                  mainTab === "history"
                    ? "border-[#2e1065] dark:border-[#c084fc] text-[#2e1065] dark:text-white"
                    : "border-transparent text-slate-500 dark:text-purple-200/70 hover:text-[#2e1065]"
                }`}
              >
                Quiz History ({history.length})
              </button>
            </div>
          </div>

          {mainTab === "history" ? (
            <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] overflow-hidden shadow-xs">
              {history.length === 0 ? (
                <div className="p-10 text-center space-y-3">
                  <p className="text-sm font-semibold text-slate-500 dark:text-purple-200">
                    No QBank quizzes completed yet.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      launchQuizSet(trackQuestions.slice(0, 10), "Welcome Quiz", "tutor")
                    }
                    className="px-5 py-2.5 rounded-xl bg-[#2e1065] text-white text-xs font-bold cursor-pointer"
                  >
                    Take the Welcome Quiz
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-white/10">
                  {history.map((item) => (
                    <div
                      key={item.id}
                      className="px-5 py-4 flex items-center justify-between gap-4 text-xs sm:text-sm"
                    >
                      <div>
                        <div className="font-extrabold text-[#2e1065] dark:text-white">
                          {item.mode}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-purple-200/75 mt-0.5">
                          {new Date(item.dateIso).toLocaleString()} • {item.correct}/{item.total}{" "}
                          correct
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#f3e8ff] dark:bg-[#7c3aed]/25 text-[#7c3aed] dark:text-[#c084fc] font-extrabold">
                        {item.pct}%
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <>
              {/* 2. "Start with 25 questions" Welcome Strip Card */}
              <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs">
                <div className="max-w-xl">
                  <h2 className="text-base sm:text-lg font-extrabold text-[#2e1065] dark:text-white">
                    Start with {trackQuestions.length} clinical questions
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-purple-200/80 mt-1">
                    See which topics you&apos;re strong in and where to focus. Unlock the full
                    question bank to keep practicing.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      launchQuizSet(trackQuestions.slice(0, 10), "Welcome Quiz", "tutor")
                    }
                    className="px-4 py-2.5 rounded-xl bg-[#2e1065] hover:bg-[#4c1d95] dark:bg-[#7c3aed] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    Take the Welcome Quiz
                  </button>
                  <Link
                    href={`/dashboards/${panelSlug}/vista/subscriptions/items`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/20 hover:border-[#7c3aed] text-xs sm:text-sm font-bold text-[#2e1065] dark:text-white transition-colors"
                  >
                    <span>See plans</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* 3. Dark Royal Purple / Navy Drill + Counters Hero Card */}
              <div className="rounded-2xl bg-gradient-to-br from-[#170936] via-[#1c1045] to-[#0f172a] border border-white/10 p-6 sm:p-7 text-white shadow-xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Left Prompt + Action Buttons */}
                  <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 pr-0 lg:pr-6 lg:border-r lg:border-white/10">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs text-purple-200/80 mb-1.5">
                        <span>Recommended for You</span>
                        <Info className="w-3.5 h-3.5 opacity-75" />
                      </div>
                      <h2 className="text-lg sm:text-xl font-extrabold leading-snug">
                        Drill: 10 questions across every topic
                      </h2>
                    </div>

                    <div className="flex flex-col gap-2.5 shrink-0 min-w-[180px]">
                      <button
                        type="button"
                        onClick={() =>
                          launchQuizSet(trackQuestions.slice(0, 10), "Daily Mixed Drill", "tutor")
                        }
                        className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#2bb5ea] hover:bg-[#1a9fd4] text-[#0b132b] font-extrabold text-xs sm:text-sm transition-colors cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>Start Drill</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCustomModalOpen(true)}
                        className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                      >
                        <span>Build a Custom Quiz</span>
                      </button>
                    </div>
                  </div>

                  {/* Right Counters Box */}
                  <div className="lg:col-span-5 space-y-3">
                    <div className="text-xs text-purple-200/80">Answered</div>
                    <div className="text-2xl sm:text-3xl font-extrabold leading-none">
                      {statsSummary.pctAnswered}%
                    </div>
                    <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
                      <div
                        className="h-full bg-[#2bb5ea] rounded-full transition-all"
                        style={{ width: `${statsSummary.pctAnswered}%` }}
                      />
                    </div>
                    <div className="text-xs text-purple-200/80">
                      {statsSummary.answeredUnique} of {statsSummary.bankTotal} questions
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          launchQuizSet(trackQuestions, "Unused Questions", "tutor")
                        }
                        className="text-left group cursor-pointer"
                      >
                        <div className="text-[11px] text-purple-200/75">Unused</div>
                        <div className="text-sm font-extrabold inline-flex items-center gap-0.5 group-hover:text-[#38bdf8]">
                          <span>{statsSummary.unusedCount}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </div>
                      </button>

                      <div>
                        <div className="text-[11px] text-purple-200/75 inline-flex items-center gap-1">
                          <span>Missed</span>
                          <Info className="w-3 h-3 opacity-70" />
                        </div>
                        <div className="text-sm font-extrabold">{statsSummary.missedCount}</div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          const bm = trackQuestions.filter((q) => flaggedIds[q.id]);
                          if (bm.length > 0) {
                            launchQuizSet(bm, "Bookmarked Questions", "tutor");
                          }
                        }}
                        className="text-left cursor-pointer"
                      >
                        <div className="text-[11px] text-purple-200/75">Bookmarked</div>
                        <div className="text-sm font-extrabold">
                          {statsSummary.bookmarkedCount}
                        </div>
                      </button>
                    </div>

                    <div className="pt-1 border-t border-white/10 text-[11px] text-purple-200/75">
                      More CAT &amp; Exit tests are in{" "}
                      <Link
                        href={`/dashboards/${panelSlug}/practice-exams`}
                        className="underline font-bold text-white hover:text-[#38bdf8]"
                      >
                        Practice Exams
                      </Link>
                      .
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. Two-Column Practice Breakdown + Quick Setups */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Left: Practice Breakdown Card */}
                <div className="lg:col-span-8 rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 sm:p-6 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-1.5">
                      <h2 className="text-base sm:text-lg font-extrabold text-[#2e1065] dark:text-white">
                        Practice Breakdown
                      </h2>
                      <Info className="w-4 h-4 text-slate-400" />
                    </div>

                    <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-white/10">
                      <button
                        type="button"
                        onClick={() => setBreakdownTab("clientNeeds")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          breakdownTab === "clientNeeds"
                            ? "bg-[#2e1065] dark:bg-[#7c3aed] text-white shadow-xs"
                            : "text-slate-600 dark:text-purple-200"
                        }`}
                      >
                        Client Needs
                      </button>
                      <button
                        type="button"
                        onClick={() => setBreakdownTab("subjects")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          breakdownTab === "subjects"
                            ? "bg-[#2e1065] dark:bg-[#7c3aed] text-white shadow-xs"
                            : "text-slate-600 dark:text-purple-200"
                        }`}
                      >
                        Subject &amp; Lesson
                      </button>
                    </div>
                  </div>

                  {/* Table Header */}
                  <div className="grid grid-cols-12 pb-2.5 border-b border-slate-100 dark:border-white/10 text-[11px] font-bold text-slate-400 tracking-wide">
                    <div className="col-span-6">
                      {breakdownTab === "clientNeeds"
                        ? "Client Needs"
                        : "Subject & Lesson"}
                    </div>
                    <div className="col-span-2 text-center">% Correct</div>
                    <div className="col-span-2 text-center">Answered</div>
                    <div className="col-span-2 text-right" />
                  </div>

                  <div className="divide-y divide-slate-100 dark:divide-white/10">
                    {activeBreakdownGroups.map((group) => {
                      const groupQs = trackQuestions.filter(group.filter);
                      const groupStats = getGroupMetrics(groupQs);
                      const expandKey = `${breakdownTab}:${group.name}`;
                      const isExpanded = !!expandedNeeds[expandKey];
                      return (
                        <div key={expandKey}>
                          <div className="grid grid-cols-12 py-3.5 px-2 -mx-2 rounded-lg items-center text-xs sm:text-sm hover:bg-slate-50/90 dark:hover:bg-white/5 transition-colors group">
                            <div className="col-span-6 flex items-center gap-2 font-semibold text-[#2e1065] dark:text-white pr-2">
                              {group.expandable ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedNeeds((prev) => ({
                                      ...prev,
                                      [expandKey]: !prev[expandKey],
                                    }))
                                  }
                                  aria-label={`Toggle ${group.name}`}
                                  className="p-0.5 rounded hover:bg-slate-200/60 dark:hover:bg-white/10 text-slate-500 cursor-pointer shrink-0"
                                >
                                  {isExpanded ? (
                                    <ChevronDown className="w-4 h-4" />
                                  ) : (
                                    <ChevronRight className="w-4 h-4" />
                                  )}
                                </button>
                              ) : (
                                <span className="w-5 shrink-0" />
                              )}
                              <span
                                onClick={() => {
                                  if (group.expandable) {
                                    setExpandedNeeds((prev) => ({
                                      ...prev,
                                      [expandKey]: !prev[expandKey],
                                    }));
                                  }
                                }}
                                className={`truncate ${
                                  group.expandable ? "cursor-pointer" : ""
                                }`}
                              >
                                {group.name}
                              </span>
                            </div>
                            <div className="col-span-2 text-center text-slate-500 dark:text-purple-200">
                              {groupStats.pct}
                            </div>
                            <div className="col-span-2 text-center text-xs text-slate-500 dark:text-purple-200/80">
                              {groupStats.clampedAnswered} of {groupQs.length}
                            </div>
                            <div className="col-span-2 text-right">
                              <button
                                type="button"
                                onClick={() =>
                                  launchQuizSet(groupQs, group.name, "tutor")
                                }
                                className="text-xs font-extrabold text-[#7c3aed] group-hover:text-[#2e1065] dark:text-[#38bdf8] dark:group-hover:text-white hover:underline cursor-pointer"
                              >
                                Practice
                              </button>
                            </div>
                          </div>

                          {group.expandable && isExpanded && (
                            <div className="bg-[#faf8ff] dark:bg-white/5 border-t border-slate-100 dark:border-white/10 divide-y divide-slate-100 dark:divide-white/10">
                              {group.children.map((child) => {
                                const childQs = trackQuestions.filter(child.filter);
                                const childStats = getGroupMetrics(childQs);
                                return (
                                  <div
                                    key={child.name}
                                    className="grid grid-cols-12 py-2.5 pl-9 pr-2 items-center text-xs hover:bg-slate-100/70 dark:hover:bg-white/5 transition-colors"
                                  >
                                    <div className="col-span-6 text-slate-600 dark:text-purple-200 truncate pr-2">
                                      {child.name}
                                    </div>
                                    <div className="col-span-2 text-center text-slate-400 dark:text-purple-200/75">
                                      {childStats.pct}
                                    </div>
                                    <div className="col-span-2 text-center text-slate-500 dark:text-purple-200/75">
                                      {childStats.clampedAnswered} of {childQs.length}
                                    </div>
                                    <div className="col-span-2 text-right">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          launchQuizSet(
                                            childQs,
                                            `${group.name}: ${child.name}`,
                                            "tutor"
                                          )
                                        }
                                        className="font-bold text-[#7c3aed] dark:text-[#38bdf8] hover:underline cursor-pointer"
                                      >
                                        Practice
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Quick Setups Card */}
                <div className="lg:col-span-4 rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 sm:p-6 shadow-xs">
                  <h2 className="text-base sm:text-lg font-extrabold text-[#2e1065] dark:text-white mb-3">
                    Quick Setups
                  </h2>

                  <div className="divide-y divide-slate-100 dark:divide-white/10">
                    <button
                      type="button"
                      onClick={() =>
                        launchQuizSet(
                          trackQuestions.filter((q) => q.difficulty === "Hard"),
                          "Hard Questions",
                          "tutor"
                        )
                      }
                      className="w-full py-3.5 flex items-center justify-between text-left hover:bg-[#faf8ff] dark:hover:bg-white/5 px-1 rounded-lg transition-colors cursor-pointer group"
                    >
                      <div>
                        <div className="text-xs sm:text-sm font-bold text-[#2e1065] dark:text-white group-hover:text-[#7c3aed] dark:group-hover:text-[#c084fc]">
                          Hard Questions
                        </div>
                        <div className="text-[11px] sm:text-xs text-slate-500 dark:text-purple-200/75">
                          Any topic
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        launchQuizSet(trackQuestions.slice(0, 6), "Case Studies Only", "tutor")
                      }
                      className="w-full py-3.5 flex items-center justify-between text-left hover:bg-[#faf8ff] dark:hover:bg-white/5 px-1 rounded-lg transition-colors cursor-pointer group"
                    >
                      <div>
                        <div className="text-xs sm:text-sm font-bold text-[#2e1065] dark:text-white group-hover:text-[#7c3aed] dark:group-hover:text-[#c084fc]">
                          Case Studies Only
                        </div>
                        <div className="text-[11px] sm:text-xs text-slate-500 dark:text-purple-200/75">
                          Whole cases, each in order
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        launchQuizSet(trackQuestions.slice(0, 12), "Timed Quiz", "timed")
                      }
                      className="w-full py-3.5 flex items-center justify-between text-left hover:bg-[#faf8ff] dark:hover:bg-white/5 px-1 rounded-lg transition-colors cursor-pointer group"
                    >
                      <div>
                        <div className="text-xs sm:text-sm font-bold text-[#2e1065] dark:text-white group-hover:text-[#7c3aed] dark:group-hover:text-[#c084fc]">
                          Timed Quiz
                        </div>
                        <div className="text-[11px] sm:text-xs text-slate-500 dark:text-purple-200/75">
                          Exam pace, answers at the end
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* ── Build a Custom Quiz Modal ── */}
      {customModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Build a Custom Quiz"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1a083b]/55 backdrop-blur-xs"
        >
          <div className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/15 p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/10">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#7c3aed]" />
                <h2 className="text-lg font-extrabold text-[#2e1065] dark:text-white">
                  Build a Custom Quiz
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCustomModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {(["tutor", "timed"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setTestMode(m)}
                  className={`rounded-xl border p-3 text-left cursor-pointer ${
                    testMode === m
                      ? "border-[#7c3aed] bg-[#f6f3ff] dark:bg-[#7c3aed]/25"
                      : "border-slate-200 dark:border-white/15"
                  }`}
                >
                  <div className="text-xs sm:text-sm font-extrabold text-[#2e1065] dark:text-white">
                    {m === "tutor" ? "Tutor Mode" : "Timed CAT Mode"}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-purple-200">
                    {m === "tutor" ? "Instant rationales" : "Grade at finish"}
                  </div>
                </button>
              ))}
            </div>

            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                Filter Subjects (Optional)
              </div>
              <div className="flex flex-wrap gap-2">
                {SUBJECT_LESSON_GROUPS.map((group) => {
                  const active = selectedSubjects.includes(group.name);
                  return (
                    <button
                      key={group.name}
                      type="button"
                      onClick={() =>
                        setSelectedSubjects((prev) =>
                          prev.includes(group.name)
                            ? prev.filter((x) => x !== group.name)
                            : [...prev, group.name]
                        )
                      }
                      className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                        active
                          ? "bg-[#7c3aed] border-[#7c3aed] text-white"
                          : "border-slate-200 dark:border-white/15 text-[#2e1065] dark:text-white"
                      }`}
                    >
                      {group.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                Questions
              </div>
              <div className="flex gap-2">
                {[5, 10, 15, 25].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setQuestionCount(num)}
                    className={`px-3.5 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                      questionCount === num
                        ? "bg-[#2e1065] border-[#2e1065] text-white dark:bg-[#7c3aed]"
                        : "border-slate-200 dark:border-white/15 text-[#2e1065] dark:text-white"
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                const selectedGroups = SUBJECT_LESSON_GROUPS.filter((g) =>
                  selectedSubjects.includes(g.name)
                );
                const pool =
                  selectedGroups.length > 0
                    ? trackQuestions.filter((q) =>
                        selectedGroups.some((g) => g.filter(q))
                      )
                    : trackQuestions;
                launchQuizSet(
                  pool.slice(0, questionCount),
                  "Custom QBank Quiz",
                  testMode
                );
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-sm font-bold shadow-md cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Launch Quiz</span>
            </button>
          </div>
        </div>
      )}

      {/* ── Active Exam Runner View ── */}
      {phase === "running" && currentQ && (
        <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] overflow-hidden shadow-md">
          <div className="bg-[#170936] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3 font-bold">
              <button
                type="button"
                onClick={() => setPhase("hub")}
                className="inline-flex items-center gap-1 text-purple-200 hover:text-white cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>QBank</span>
              </button>
              <span className="text-white/40">|</span>
              <span>
                {activeTitle} — Item {currentIdx + 1} of {activeQuestions.length}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => toggleFlag(currentQ.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-bold cursor-pointer ${
                  flaggedIds[currentQ.id]
                    ? "bg-amber-500/20 border-amber-400 text-amber-300"
                    : "border-white/20 text-white/85 hover:bg-white/10"
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>{flaggedIds[currentQ.id] ? "Bookmarked" : "Bookmark"}</span>
              </button>

              <button
                type="button"
                onClick={() => setLabsOpen(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-white/20 text-white/90 hover:bg-white/10 text-xs font-bold cursor-pointer"
              >
                <FlaskConical className="w-3.5 h-3.5" />
                <span>Lab Values</span>
              </button>

              <button
                type="button"
                onClick={handleEndTest}
                className="px-3 py-1 rounded-lg bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold cursor-pointer"
              >
                End Test
              </button>
            </div>
          </div>

          <div className="p-5 sm:p-8 space-y-5">
            <div className="text-xs font-semibold text-slate-400 flex items-center justify-between">
              <span>{currentQ.clientNeed}</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{testMode === "timed" ? "Timed Mode" : "Tutor Mode"}</span>
              </span>
            </div>

            <p className="text-sm sm:text-base font-semibold text-[#2e1065] dark:text-white leading-relaxed">
              {currentQ.question}
            </p>

            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const selected = selectedOpt === idx;
                const isCorrect = idx === currentQ.correctIndex;

                let cls =
                  "border-slate-200 dark:border-white/15 bg-[#faf8ff] dark:bg-white/5 text-[#2e1065] dark:text-purple-100 hover:border-[#7c3aed]";
                if (isRevealed && isCorrect) {
                  cls =
                    "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold";
                } else if (isRevealed && selected && !isCorrect) {
                  cls =
                    "border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200";
                } else if (selected) {
                  cls =
                    "border-[#7c3aed] bg-[#f3e8ff] dark:bg-[#7c3aed]/25 text-[#2e1065] dark:text-white font-semibold";
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={isRevealed}
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }))
                    }
                    className={`w-full text-left rounded-xl border px-4 py-3 text-xs sm:text-sm flex items-start gap-3 transition-all cursor-pointer ${cls}`}
                  >
                    <span className="font-mono font-bold shrink-0">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span className="flex-1">{opt}</span>
                    {isRevealed && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                    {isRevealed && selected && !isCorrect && (
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {isRevealed && (
              <div className="rounded-xl border border-purple-100 dark:border-white/15 bg-[#f6f3ff] dark:bg-[#2d1261] p-4 space-y-1.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between font-extrabold text-[#7c3aed] dark:text-[#38bdf8]">
                  <span>Clinical Rationale</span>
                  <span>Peer Correct Rate: {currentQ.peerCorrectPct}%</span>
                </div>
                <p className="text-slate-700 dark:text-purple-100 leading-relaxed">
                  {currentQ.rationale}
                </p>
              </div>
            )}

            <div className="pt-3 border-t border-slate-100 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/15 text-xs font-bold disabled:opacity-40 cursor-pointer"
              >
                Previous
              </button>

              <div className="flex items-center gap-2.5">
                {testMode === "tutor" && !isRevealed && (
                  <button
                    type="button"
                    disabled={selectedOpt === undefined}
                    onClick={() =>
                      setRevealed((prev) => ({ ...prev, [currentQ.id]: true }))
                    }
                    className="px-5 py-2 rounded-xl bg-[#2bb5ea] hover:bg-[#1a9fd4] disabled:opacity-45 text-white text-xs font-bold cursor-pointer"
                  >
                    Submit Answer
                  </button>
                )}

                {currentIdx < activeQuestions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentIdx((i) =>
                        Math.min(activeQuestions.length - 1, i + 1)
                      )
                    }
                    className="px-5 py-2 rounded-xl bg-[#2e1065] hover:bg-[#4c1d95] dark:bg-[#7c3aed] text-white text-xs font-bold cursor-pointer"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleEndTest}
                    className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                  >
                    Finish &amp; Grade Test
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Results View ── */}
      {phase === "results" && (
        <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-6 sm:p-8 space-y-6">
          {(() => {
            const correct = activeQuestions.filter(
              (q) => answers[q.id] === q.correctIndex
            ).length;
            const pct = Math.round((correct / activeQuestions.length) * 100);
            return (
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100 dark:border-white/10">
                <div>
                  <h2 className="text-2xl font-extrabold text-[#2e1065] dark:text-white">
                    {activeTitle} — {pct}% Score
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-purple-200 mt-1">
                    {correct} of {activeQuestions.length} correct • Recorded in Quiz History
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPhase("hub")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Back to QBank</span>
                </button>
              </div>
            );
          })()}

          <div className="space-y-4">
            {activeQuestions.map((q, i) => {
              const ok = answers[q.id] === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 dark:border-white/15 p-4 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#7c3aed] dark:text-[#c084fc]">
                      Q{i + 1} • {q.subject}
                    </span>
                    <span className={ok ? "text-emerald-600" : "text-rose-500"}>
                      {ok ? "Correct" : "Incorrect"}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#2e1065] dark:text-white">
                    {q.question}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-purple-200">
                    <strong>Correct Answer:</strong>{" "}
                    {q.options[q.correctIndex]} — {q.rationale}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Lab Values Reference Modal */}
      {labsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Clinical Lab Reference Values"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/15 p-5 shadow-2xl max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 dark:border-white/10">
              <h3 className="text-base font-extrabold text-[#2e1065] dark:text-white">
                NCLEX Reference Lab Values
              </h3>
              <button
                type="button"
                onClick={() => setLabsOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4">
              {LAB_REFERENCE_VALUES.map((group) => (
                <div key={group.panel}>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#7c3aed] dark:text-[#38bdf8] mb-2">
                    {group.panel}
                  </h4>
                  <div className="divide-y divide-slate-100 dark:divide-white/10 text-xs">
                    {group.items.map((item) => (
                      <div key={item.name} className="py-1.5 flex justify-between">
                        <span className="font-medium text-[#2e1065] dark:text-white">
                          {item.name}
                        </span>
                        <span className="font-mono text-slate-600 dark:text-purple-200">
                          {item.range}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </NclexWorkspaceFrame>
  );
}

export default function NclexQBankView({
  panelSlug,
}: {
  panelSlug: NclexPanelSlug;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-28 flex justify-center text-sm font-bold text-[#7c3aed]">
          Loading QBank...
        </div>
      }
    >
      <NclexQBankContent panelSlug={panelSlug} />
    </Suspense>
  );
}
