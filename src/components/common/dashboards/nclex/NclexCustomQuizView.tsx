"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Clock,
  Check,
  Play,
  BookmarkCheck,
} from "lucide-react";
import NclexWorkspaceFrame from "./NclexWorkspaceFrame";
import type { NclexPanelSlug } from "./NclexArcherLeftSidebar";
import {
  LOCAL_QBANK_QUESTIONS,
  CLIENT_NEEDS_GROUPS,
  SUBJECT_LESSON_GROUPS,
  filterCustomQuizQuestions,
  type QuestionPoolOption,
  type DifficultyOption,
} from "@/lib/data/nclex-workspace-data";

const POOL_OPTIONS: Array<{
  key: QuestionPoolOption;
  label: string;
  helper: string;
}> = [
  {
    key: "all",
    label: "All",
    helper: "Every question, whatever your history.",
  },
  {
    key: "incorrect",
    label: "Previously incorrect",
    helper: "Focus only on items you missed in earlier sessions.",
  },
  {
    key: "unused",
    label: "Unused",
    helper: "Questions you have not attempted yet.",
  },
  {
    key: "correct",
    label: "Previously correct",
    helper: "Reinforce items you answered correctly before.",
  },
  {
    key: "bookmarked",
    label: "Bookmarked",
    helper: "Only questions you flagged for later review.",
  },
  {
    key: "skipped",
    label: "Skipped",
    helper: "Questions left unanswered in past quizzes.",
  },
];

const QUESTION_TYPE_OPTIONS = [
  {
    key: "mc",
    label: "Multiple choice",
    description: "One correct answer.",
  },
  {
    key: "sata",
    label: "Select all that apply",
    description: "Pick every correct answer.",
  },
  {
    key: "ordered",
    label: "Ordered response",
    description: "Put the steps in order.",
  },
  {
    key: "cjmm",
    label: "Matrix, bow-tie, cloze & highlight",
    description: "Standalone clinical-judgment items, not case study steps.",
  },
] as const;

export default function NclexCustomQuizView({
  panelSlug,
}: {
  panelSlug: NclexPanelSlug;
}) {
  const router = useRouter();
  const isRn = panelSlug === "nclex-rn";
  const trackLabel = isRn ? "NCLEX-RN" : "NCLEX-PN";
  const setupStorageKey = `nurseford_custom_setup_${panelSlug}`;

  const trackQuestions = useMemo(() => {
    const filtered = LOCAL_QBANK_QUESTIONS.filter((q) => q.track === trackLabel);
    return filtered.length >= 6 ? filtered : LOCAL_QBANK_QUESTIONS;
  }, [trackLabel]);

  const [needsOpen, setNeedsOpen] = useState(false);
  const [subjectsOpen, setSubjectsOpen] = useState(false);
  const [moreOptionsOpen, setMoreOptionsOpen] = useState(true);
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [caseStudies, setCaseStudies] = useState<"none" | "mixed" | "only">(
    "none"
  );
  const [quizMode, setQuizMode] = useState<"tutor" | "timed">("tutor");
  const [timingStyle, setTimingStyle] = useState<"untimed" | "timed">(
    "untimed"
  );
  const [poolMode, setPoolMode] = useState<QuestionPoolOption>("all");
  const [difficulty, setDifficulty] = useState<DifficultyOption>("Any");
  const [selectedTypes, setSelectedTypes] = useState<string[]>(
    QUESTION_TYPE_OPTIONS.map((t) => t.key)
  );
  const [bookmarkedIds, setBookmarkedIds] = useState<Record<string, boolean>>(
    {}
  );
  const [setupSavedMsg, setSetupSavedMsg] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`nurseford_qbank_bookmarks_${panelSlug}`);
      if (saved) setBookmarkedIds(JSON.parse(saved));

      const savedSetup = localStorage.getItem(setupStorageKey);
      if (savedSetup) {
        const parsed = JSON.parse(savedSetup);
        if (Array.isArray(parsed.selectedNeeds)) setSelectedNeeds(parsed.selectedNeeds);
        if (Array.isArray(parsed.selectedSubjects))
          setSelectedSubjects(parsed.selectedSubjects);
        if (parsed.caseStudies) setCaseStudies(parsed.caseStudies);
        if (parsed.quizMode) setQuizMode(parsed.quizMode);
        if (parsed.timingStyle) setTimingStyle(parsed.timingStyle);
        if (parsed.poolMode) setPoolMode(parsed.poolMode);
        if (parsed.difficulty) setDifficulty(parsed.difficulty);
        if (Array.isArray(parsed.selectedTypes)) setSelectedTypes(parsed.selectedTypes);
      }
    } catch {}
  }, [panelSlug, setupStorageKey]);

  const matchingQuestions = useMemo(
    () =>
      filterCustomQuizQuestions(trackQuestions, {
        clientNeeds: selectedNeeds,
        subjects: selectedSubjects,
        caseStudies,
        pool: poolMode,
        difficulty,
        bookmarkedIds,
      }),
    [
      trackQuestions,
      selectedNeeds,
      selectedSubjects,
      caseStudies,
      poolMode,
      difficulty,
      bookmarkedIds,
    ]
  );

  const maxAvailable = Math.max(1, matchingQuestions.length);
  const [questionCount, setQuestionCount] = useState<number>(
    Math.min(20, trackQuestions.length)
  );

  useEffect(() => {
    setQuestionCount((prev) =>
      matchingQuestions.length === 0
        ? 0
        : Math.min(Math.max(1, prev || maxAvailable), matchingQuestions.length)
    );
  }, [matchingQuestions.length, maxAvailable]);

  const toggleItem = (
    list: string[],
    setter: (v: string[]) => void,
    item: string
  ) => {
    setter(
      list.includes(item) ? list.filter((x) => x !== item) : [...list, item]
    );
  };

  const allTypesChecked = selectedTypes.length === QUESTION_TYPE_OPTIONS.length;

  const toggleAllTypes = () => {
    setSelectedTypes(
      allTypesChecked ? [] : QUESTION_TYPE_OPTIONS.map((t) => t.key)
    );
  };

  const finalCount =
    matchingQuestions.length === 0
      ? 0
      : Math.min(questionCount, matchingQuestions.length);
  const estMinutes = Math.max(1, finalCount * 2);

  const needsSummary =
    selectedNeeds.length === 0 ? "All" : selectedNeeds.join(", ");
  const subjectsSummary =
    selectedSubjects.length === 0 ? "All" : selectedSubjects.join(", ");
  const modeSummary = `${
    quizMode === "tutor" ? "Tutor" : "Answers at the End"
  } · ${timingStyle === "timed" ? "Timed" : "Untimed"}`;
  const caseSummary =
    caseStudies === "none"
      ? "None"
      : caseStudies === "mixed"
        ? "Mixed In"
        : "Case Studies Only";
  const activePoolObj =
    POOL_OPTIONS.find((p) => p.key === poolMode) ?? POOL_OPTIONS[0];
  const typesSummary = allTypesChecked
    ? "All question types"
    : selectedTypes.length === 0
      ? "No question types selected"
      : `${selectedTypes.length} question type${
          selectedTypes.length === 1 ? "" : "s"
        }`;
  const moreOptionsSummary = `${
    difficulty === "Any" ? "Any difficulty" : `${difficulty} difficulty`
  } · ${typesSummary}`;

  const handleSaveSetup = () => {
    try {
      localStorage.setItem(
        setupStorageKey,
        JSON.stringify({
          selectedNeeds,
          selectedSubjects,
          caseStudies,
          quizMode,
          timingStyle,
          poolMode,
          difficulty,
          selectedTypes,
        })
      );
      setSetupSavedMsg(true);
      setTimeout(() => setSetupSavedMsg(false), 2500);
    } catch {}
  };

  const handleStartQuiz = () => {
    const params = new URLSearchParams({
      preset: "custom",
      mode: timingStyle === "timed" || quizMode === "timed" ? "timed" : "tutor",
      count: String(Math.max(1, finalCount)),
      cases: caseStudies,
      pool: poolMode,
      difficulty,
    });
    if (selectedNeeds.length > 0) params.set("needs", selectedNeeds.join("|"));
    if (selectedSubjects.length > 0)
      params.set("subjects", selectedSubjects.join("|"));
    router.push(`/dashboards/${panelSlug}/qbank?${params.toString()}`);
  };

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      {/* Breadcrumb & Header */}
      <div>
        <Link
          href={`/dashboards/${panelSlug}/qbank`}
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-purple-200/80 hover:text-[#7c3aed] mb-1"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>QBank</span>
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
          Custom Quiz
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-purple-200/80 mt-0.5">
          Pick your topics, length, mode, and pool.
        </p>
      </div>

      {/* 2-Column Builder + Sticky Right Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column */}
        <div className="lg:col-span-8 space-y-5">
          {/* 1. Topics Card */}
          <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 sm:p-6 shadow-xs space-y-4">
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-[#2e1065] dark:text-white">
                Topics
              </h2>
              <p className="text-xs text-slate-500 dark:text-purple-200/75 mt-0.5">
                Pick from either list. Picking from both keeps only questions that match both.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-white/15 divide-y divide-slate-200 dark:divide-white/15 overflow-hidden">
              {/* Client Needs Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setNeedsOpen((prev) => !prev)}
                  className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-xs sm:text-sm">
                    <span className="font-bold text-[#2e1065] dark:text-white">
                      Client Needs
                    </span>
                    <span className="text-slate-400 font-medium">
                      {selectedNeeds.length === 0
                        ? "All"
                        : `${selectedNeeds.length} selected`}
                    </span>
                  </div>
                  {needsOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </button>

                {needsOpen && (
                  <div className="px-4 pb-4 pt-2 bg-[#faf8ff] dark:bg-white/5 border-t border-slate-100 dark:border-white/10 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#7c3aed] dark:text-[#38bdf8] mb-1">
                      <span>Filter by NCSBN Client Needs</span>
                      {selectedNeeds.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setSelectedNeeds([])}
                          className="hover:underline cursor-pointer"
                        >
                          Reset to All
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {CLIENT_NEEDS_GROUPS.map((g) => {
                        const checked = selectedNeeds.includes(g.name);
                        const cnt = trackQuestions.filter(g.filter).length;
                        return (
                          <button
                            key={g.name}
                            type="button"
                            onClick={() =>
                              toggleItem(selectedNeeds, setSelectedNeeds, g.name)
                            }
                            className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-left text-xs font-semibold cursor-pointer transition-colors ${
                              checked
                                ? "border-[#7c3aed] bg-white dark:bg-[#2d1261] text-[#2e1065] dark:text-white"
                                : "border-slate-200 dark:border-white/15 bg-white/80 dark:bg-white/5 text-slate-600 dark:text-purple-100"
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <span
                                className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                                  checked
                                    ? "bg-[#7c3aed] border-[#7c3aed] text-white"
                                    : "border-slate-300 dark:border-white/30"
                                }`}
                              >
                                {checked && <Check className="w-3 h-3" />}
                              </span>
                              <span className="truncate">{g.name}</span>
                            </span>
                            <span className="text-[11px] text-slate-400 shrink-0">
                              {cnt}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Subject & Lesson Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setSubjectsOpen((prev) => !prev)}
                  className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-xs sm:text-sm">
                    <span className="font-bold text-[#2e1065] dark:text-white">
                      Subject &amp; Lesson
                    </span>
                    <span className="text-slate-400 font-medium">
                      {selectedSubjects.length === 0
                        ? "All"
                        : `${selectedSubjects.length} selected`}
                    </span>
                  </div>
                  {subjectsOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </button>

                {subjectsOpen && (
                  <div className="px-4 pb-4 pt-2 bg-[#faf8ff] dark:bg-white/5 border-t border-slate-100 dark:border-white/10 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#7c3aed] dark:text-[#38bdf8] mb-1">
                      <span>Select clinical subjects</span>
                      {selectedSubjects.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setSelectedSubjects([])}
                          className="hover:underline cursor-pointer"
                        >
                          Reset to All
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {SUBJECT_LESSON_GROUPS.map((g) => {
                        const checked = selectedSubjects.includes(g.name);
                        const cnt = trackQuestions.filter(g.filter).length;
                        return (
                          <button
                            key={g.name}
                            type="button"
                            onClick={() =>
                              toggleItem(
                                selectedSubjects,
                                setSelectedSubjects,
                                g.name
                              )
                            }
                            className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-left text-xs font-semibold cursor-pointer transition-colors ${
                              checked
                                ? "border-[#7c3aed] bg-white dark:bg-[#2d1261] text-[#2e1065] dark:text-white"
                                : "border-slate-200 dark:border-white/15 bg-white/80 dark:bg-white/5 text-slate-600 dark:text-purple-100"
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <span
                                className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                                  checked
                                    ? "bg-[#7c3aed] border-[#7c3aed] text-white"
                                    : "border-slate-300 dark:border-white/30"
                                }`}
                              >
                                {checked && <Check className="w-3 h-3" />}
                              </span>
                              <span className="truncate">{g.name}</span>
                            </span>
                            <span className="text-[11px] text-slate-400 shrink-0">
                              {cnt}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 2. Length and Mode Card */}
          <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 sm:p-6 shadow-xs space-y-5">
            <h2 className="text-sm sm:text-base font-extrabold text-[#2e1065] dark:text-white">
              Length and Mode
            </h2>

            {/* Questions Count Row */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start">
              <div className="sm:col-span-3 text-xs sm:text-sm font-semibold text-slate-600 dark:text-purple-200 pt-2">
                Questions
              </div>
              <div className="sm:col-span-9 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="inline-flex flex-wrap items-center rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#170936] p-1 gap-0.5">
                    {[
                      ...[10, 20, 30, 40, 60].map((n) => ({
                        label: String(n),
                        value: n,
                        disabled:
                          matchingQuestions.length === 0 ||
                          n > matchingQuestions.length,
                      })),
                      {
                        label: `Max ${Math.min(150, matchingQuestions.length)}`,
                        value: Math.min(150, matchingQuestions.length),
                        disabled: matchingQuestions.length === 0,
                      },
                    ].map((preset) => {
                      const active =
                        !preset.disabled && finalCount === preset.value;
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          disabled={preset.disabled}
                          onClick={() => setQuestionCount(preset.value)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                            active
                              ? "bg-[#2e1065] text-white dark:bg-[#7c3aed] shadow-2xs cursor-pointer"
                              : preset.disabled
                                ? "text-slate-300 dark:text-white/25 cursor-not-allowed"
                                : "text-[#2e1065] dark:text-purple-100 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>

                  <input
                    type="number"
                    min={matchingQuestions.length > 0 ? 1 : 0}
                    max={matchingQuestions.length}
                    value={finalCount}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (!Number.isNaN(val)) {
                        setQuestionCount(
                          Math.max(0, Math.min(matchingQuestions.length, val))
                        );
                      }
                    }}
                    aria-label="Number of questions"
                    className="w-16 rounded-xl border border-slate-200 dark:border-white/20 bg-white dark:bg-[#2d1261] px-3 py-2 text-xs font-bold text-[#2e1065] dark:text-white text-center outline-none focus:border-[#7c3aed]"
                  />

                  <span className="text-xs text-slate-500 dark:text-purple-200/75">
                    of {matchingQuestions.length}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Up to {Math.min(150, matchingQuestions.length)} per session.
                </p>
              </div>
            </div>

            {/* Answers Row */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start">
              <div className="sm:col-span-3 text-xs sm:text-sm font-semibold text-slate-600 dark:text-purple-200 pt-2">
                Answers
              </div>
              <div className="sm:col-span-9 space-y-1.5">
                <div className="inline-flex rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#170936] p-1 gap-0.5">
                  {(
                    [
                      { key: "tutor", label: "Tutor" },
                      { key: "timed", label: "Answers at the End" },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setQuizMode(item.key)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        quizMode === item.key
                          ? "bg-[#2e1065] dark:bg-[#7c3aed] text-white shadow-2xs"
                          : "text-[#2e1065] dark:text-purple-100 hover:bg-slate-100 dark:hover:bg-white/10"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400">
                  {quizMode === "tutor"
                    ? "See the answer and rationale after every question."
                    : "Review answers and rationales together after finishing."}
                </p>
              </div>
            </div>

            {/* Timing Row */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start">
              <div className="sm:col-span-3 text-xs sm:text-sm font-semibold text-slate-600 dark:text-purple-200 pt-2">
                Timing
              </div>
              <div className="sm:col-span-9 space-y-1.5">
                <div className="inline-flex rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#170936] p-1 gap-0.5">
                  {(
                    [
                      { key: "untimed", label: "Untimed" },
                      { key: "timed", label: "Timed" },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setTimingStyle(item.key)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        timingStyle === item.key
                          ? "bg-[#2e1065] dark:bg-[#7c3aed] text-white shadow-2xs"
                          : "text-[#2e1065] dark:text-purple-100 hover:bg-slate-100 dark:hover:bg-white/10"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400">
                  {timingStyle === "untimed"
                    ? "Practice at your own pace without a countdown timer."
                    : "Simulate real NCLEX exam pacing with a timer."}
                </p>
              </div>
            </div>

            {/* Case Studies Row */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
              <div className="sm:col-span-3 text-xs sm:text-sm font-semibold text-slate-600 dark:text-purple-200">
                Case Studies
              </div>
              <div className="sm:col-span-9 inline-flex flex-wrap rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#170936] p-1 gap-0.5 w-fit">
                {(
                  [
                    { key: "none", label: "None" },
                    { key: "mixed", label: "Mixed In" },
                    { key: "only", label: "Case Studies Only" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setCaseStudies(item.key)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      caseStudies === item.key
                        ? "bg-[#2e1065] dark:bg-[#7c3aed] text-white shadow-2xs"
                        : "text-[#2e1065] dark:text-purple-100 hover:bg-slate-100 dark:hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Question Pool Card (2-column radio list matching Archer) */}
          <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 sm:p-6 shadow-xs space-y-4">
            <h2 className="text-sm sm:text-base font-extrabold text-[#2e1065] dark:text-white">
              Question Pool
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {POOL_OPTIONS.map((opt) => {
                const selected = poolMode === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setPoolMode(opt.key)}
                    className="flex items-center gap-2.5 text-left py-1 text-xs sm:text-sm cursor-pointer group"
                  >
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center border shrink-0 transition-colors ${
                        selected
                          ? "border-[#2e1065] dark:border-[#7c3aed] bg-[#2e1065] dark:bg-[#7c3aed]"
                          : "border-slate-300 dark:border-white/30 group-hover:border-[#7c3aed]"
                      }`}
                    >
                      {selected && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </span>
                    <span
                      className={
                        selected
                          ? "font-bold text-[#2e1065] dark:text-white"
                          : "font-medium text-slate-700 dark:text-purple-200"
                      }
                    >
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-slate-400 pt-1 border-t border-slate-100 dark:border-white/10">
              {activePoolObj.helper}
            </p>
          </div>

          {/* 4. More Options Collapsible Card (Difficulty + Question Types) */}
          <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 sm:p-6 shadow-xs space-y-4">
            <button
              type="button"
              onClick={() => setMoreOptionsOpen((prev) => !prev)}
              className="w-full flex items-center justify-between gap-2 text-left cursor-pointer"
            >
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm sm:text-base font-extrabold text-[#2e1065] dark:text-white">
                  More Options
                </h2>
                <span className="text-xs text-slate-400">
                  {moreOptionsSummary}
                </span>
              </div>
              {moreOptionsOpen ? (
                <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
              )}
            </button>

            {moreOptionsOpen && (
              <div className="space-y-5 pt-2">
                {/* Difficulty */}
                <div className="space-y-2">
                  <div className="text-xs sm:text-sm font-bold text-[#2e1065] dark:text-white">
                    Difficulty
                  </div>
                  <div className="inline-flex rounded-xl border border-slate-200 dark:border-white/15 overflow-hidden">
                    {(["Any", "Easy", "Medium", "Hard"] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setDifficulty(lvl)}
                        className={`px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                          difficulty === lvl
                            ? "bg-[#2e1065] dark:bg-[#7c3aed] text-white"
                            : "bg-white dark:bg-[#1e0b42] text-slate-600 dark:text-purple-200 hover:bg-slate-50 dark:hover:bg-white/5"
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Question Types */}
                <div className="space-y-3">
                  <div className="text-xs sm:text-sm font-bold text-[#2e1065] dark:text-white">
                    Question Types
                  </div>

                  <button
                    type="button"
                    onClick={toggleAllTypes}
                    className="flex items-center gap-2.5 text-left text-xs sm:text-sm font-bold text-[#2e1065] dark:text-white cursor-pointer"
                  >
                    <span
                      className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                        allTypesChecked
                          ? "bg-[#2e1065] border-[#2e1065] dark:bg-[#7c3aed] dark:border-[#7c3aed] text-white"
                          : "border-slate-300 dark:border-white/30"
                      }`}
                    >
                      {allTypesChecked && <Check className="w-3 h-3" />}
                    </span>
                    <span>All Question Types</span>
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                    {QUESTION_TYPE_OPTIONS.map((t) => {
                      const checked = selectedTypes.includes(t.key);
                      return (
                        <button
                          key={t.key}
                          type="button"
                          onClick={() =>
                            toggleItem(selectedTypes, setSelectedTypes, t.key)
                          }
                          className="flex items-start gap-2.5 text-left cursor-pointer group"
                        >
                          <span
                            className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                              checked
                                ? "bg-[#2e1065] border-[#2e1065] dark:bg-[#7c3aed] dark:border-[#7c3aed] text-white"
                                : "border-slate-300 dark:border-white/30 group-hover:border-[#7c3aed]"
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" />}
                          </span>
                          <span className="min-w-0">
                            <span className="block text-xs sm:text-sm font-semibold text-[#2e1065] dark:text-white">
                              {t.label}
                            </span>
                            <span className="block text-[11px] text-slate-400 leading-snug mt-0.5">
                              {t.description}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Sticky Live Summary Card */}
        <div className="lg:col-span-4 lg:sticky lg:top-20 rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div className="text-xs sm:text-sm font-bold text-[#2e1065] dark:text-white leading-snug">
              {matchingQuestions.length > 0
                ? `${finalCount} clinical ${
                    finalCount === 1 ? "question" : "questions"
                  } ready for this quiz`
                : "No questions match this filter combination"}
            </div>
            <div className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 shrink-0">
              <Clock className="w-3.5 h-3.5" />
              <span>~ {estMinutes} min</span>
            </div>
          </div>

          <button
            type="button"
            disabled={finalCount === 0}
            onClick={handleStartQuiz}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#2e1065] hover:bg-[#4c1d95] disabled:opacity-45 dark:bg-[#7c3aed] dark:hover:bg-[#6d28d9] text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Start {finalCount}-Question Quiz</span>
          </button>

          <div className="pt-2 border-t border-slate-100 dark:border-white/10 space-y-3 text-xs">
            <div>
              <div className="text-slate-400 font-medium">Client Needs</div>
              <div className="font-bold text-[#2e1065] dark:text-white mt-0.5 leading-snug">
                {needsSummary}
              </div>
            </div>

            <div>
              <div className="text-slate-400 font-medium">Subject &amp; Lesson</div>
              <div className="font-bold text-[#2e1065] dark:text-white mt-0.5 leading-snug">
                {subjectsSummary}
              </div>
            </div>

            <div>
              <div className="text-slate-400 font-medium">Mode</div>
              <div className="font-bold text-[#2e1065] dark:text-white mt-0.5">
                {modeSummary}
              </div>
            </div>

            <div>
              <div className="text-slate-400 font-medium">Case Studies</div>
              <div className="font-bold text-[#2e1065] dark:text-white mt-0.5">
                {caseSummary}
              </div>
            </div>

            <div>
              <div className="text-slate-400 font-medium">Question Pool</div>
              <div className="font-bold text-[#2e1065] dark:text-white mt-0.5">
                {activePoolObj.label}
              </div>
            </div>

            <div>
              <div className="text-slate-400 font-medium">More Options</div>
              <div className="font-bold text-[#2e1065] dark:text-white mt-0.5 leading-snug">
                {moreOptionsSummary}
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-white/10">
            <button
              type="button"
              onClick={handleSaveSetup}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#7c3aed] dark:text-[#38bdf8] hover:underline cursor-pointer"
            >
              {setupSavedMsg && <BookmarkCheck className="w-3.5 h-3.5 text-emerald-500" />}
              <span>{setupSavedMsg ? "Setup saved!" : "Save this setup"}</span>
            </button>
          </div>
        </div>
      </div>
    </NclexWorkspaceFrame>
  );
}
