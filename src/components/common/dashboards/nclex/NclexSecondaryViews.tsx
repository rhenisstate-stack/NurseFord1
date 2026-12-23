"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Bookmark, Calendar, Check, ChevronDown, ChevronLeft, FileText, GraduationCap, Headphones, Lock, NotebookPen, Play, Search, X } from "lucide-react";
import NclexWorkspaceFrame from "./NclexWorkspaceFrame";
import type { NclexPanelSlug } from "./NclexArcherLeftSidebar";
import NclexActiveStudyPlanView from "./NclexActiveStudyPlanView";

const WEEK_DAYS = [
  { key: "Mon", label: "Mon" },
  { key: "Tue", label: "Tue" },
  { key: "Wed", label: "Wed" },
  { key: "Thu", label: "Thu" },
  { key: "Fri", label: "Fri" },
  { key: "Sat", label: "Sat" },
  { key: "Sun", label: "Sun" },
] as const;

type DayKey = (typeof WEEK_DAYS)[number]["key"];

const DEFAULT_DAYS: DayKey[] = ["Mon", "Tue", "Wed", "Thu", "Fri"];

interface SavedStudyPlanConfig {
  examDate: string;
  hoursPerDay: number;
  studyDays: DayKey[];
  created: boolean;
}

export function NclexStudyPlanView({
  panelSlug,
}: {
  panelSlug: NclexPanelSlug;
}) {
  const trackLabel = panelSlug === "nclex-rn" ? "NCLEX-RN" : "NCLEX-PN";
  const storageConfigKey = `nurseford_study_plan_cfg_${panelSlug}`;

  const [examDate, setExamDate] = useState("");
  const [hoursPerDay, setHoursPerDay] = useState<number>(2);
  const [studyDays, setStudyDays] = useState<DayKey[]>(DEFAULT_DAYS);
  const [planCreated, setPlanCreated] = useState(false);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  useEffect(() => {
    try {
      const cfgRaw = localStorage.getItem(storageConfigKey);
      if (cfgRaw) {
        const parsed: SavedStudyPlanConfig = JSON.parse(cfgRaw);
        setExamDate(parsed.examDate || "");
        setHoursPerDay(parsed.hoursPerDay || 2);
        setStudyDays(
          Array.isArray(parsed.studyDays) && parsed.studyDays.length > 0
            ? parsed.studyDays
            : DEFAULT_DAYS
        );
        setPlanCreated(!!parsed.created);
      }
    } catch {}
  }, [storageConfigKey]);

  const toggleWeekDay = (day: DayKey) => {
    setStudyDays((prev) => {
      if (prev.includes(day)) {
        if (prev.length === 1) return prev;
        return prev.filter((d) => d !== day);
      }
      return WEEK_DAYS.map((d) => d.key).filter(
        (k) => k === day || prev.includes(k)
      );
    });
  };

  const formattedDaysSummary = (() => {
    const ordered = WEEK_DAYS.map((d) => d.key).filter((k) =>
      studyDays.includes(k)
    );
    if (
      ordered.length === 5 &&
      ordered[0] === "Mon" &&
      ordered[4] === "Fri"
    ) {
      return "Mon–Fri";
    }
    if (ordered.length === 7) return "Every day";
    return ordered.join(", ");
  })();

  const formattedExamDate = examDate
    ? new Date(`${examDate}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";

  const handleCreatePlan = () => {
    setPlanCreated(true);
    setStatusBanner(null);
    try {
      const payload: SavedStudyPlanConfig = {
        examDate,
        hoursPerDay: Math.max(1, Number(hoursPerDay) || 2),
        studyDays,
        created: true,
      };
      localStorage.setItem(storageConfigKey, JSON.stringify(payload));
    } catch {}
  };

  const handleCancelReset = () => {
    setExamDate("");
    setHoursPerDay(2);
    setStudyDays(DEFAULT_DAYS);
    setPlanCreated(false);
    setStatusBanner("Study plan cleared.");
    try {
      localStorage.removeItem(storageConfigKey);
    } catch {}
  };

  if (planCreated) {
    return (
      <NclexActiveStudyPlanView
        panelSlug={panelSlug}
        examDate={examDate}
        hoursPerDay={hoursPerDay}
        scheduleDaysLabel={formattedDaysSummary}
        onEditPlan={() => setPlanCreated(false)}
      />
    );
  }

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      <div className="max-w-4xl space-y-6 pb-10">
        {/* Top Breadcrumb + Title */}
        <div className="space-y-1.5">
          <Link
            href={`/dashboards/${panelSlug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-purple-200/80 hover:text-slate-900 dark:hover:text-white"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>{trackLabel}</span>
          </Link>

          <h1 className="text-2xl sm:text-[32px] font-bold text-slate-900 dark:text-white tracking-tight">
            Build Your Study Plan
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 dark:text-purple-200/80 max-w-2xl leading-relaxed">
            Pick your exam date, or go on without one for now, and your study
            week. We&apos;ll build a day-by-day plan and recompute it as your
            readiness changes.
          </p>
        </div>

        {/* Main Builder Card */}
        <div className="rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 sm:p-6 shadow-2xs space-y-6">
          {/* Row 1: Target Exam Date + Hours per Study Day */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label
                htmlFor="target-exam-date"
                className="block text-xs font-bold text-slate-800 dark:text-white"
              >
                Target Exam Date
              </label>
              <input
                id="target-exam-date"
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#2d1261] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white outline-none focus:border-[#123c69] dark:focus:border-[#c084fc]"
              />
              <p className="text-[11px] text-slate-500 dark:text-purple-200/70">
                No date yet? Go on without one for a default plan.
              </p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="hours-per-day"
                className="block text-xs font-bold text-slate-800 dark:text-white"
              >
                Hours per Study Day
              </label>
              <input
                id="hours-per-day"
                type="number"
                min={1}
                max={12}
                value={hoursPerDay}
                onChange={(e) =>
                  setHoursPerDay(
                    Math.max(1, Math.min(12, Number(e.target.value) || 1))
                  )
                }
                className="w-full rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#2d1261] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white outline-none focus:border-[#123c69] dark:focus:border-[#c084fc]"
              />
              <p className="text-[11px] text-slate-500 dark:text-purple-200/70">
                {hoursPerDay}h
              </p>
            </div>
          </div>

          {/* Row 2: Study Days Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800 dark:text-white">
              Study Days
            </label>

            <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50/70 dark:bg-white/5 p-1">
              {WEEK_DAYS.map((day) => {
                const active = studyDays.includes(day.key);
                return (
                  <button
                    key={day.key}
                    type="button"
                    onClick={() => toggleWeekDay(day.key)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#123c69] text-white shadow-2xs"
                        : "text-slate-600 dark:text-purple-200/80 hover:bg-white dark:hover:bg-white/10"
                    }`}
                  >
                    {day.label}
                  </button>
                );
              })}
            </div>

            <p className="text-[11px] text-slate-500 dark:text-purple-200/70">
              Every other day is a day off. You can add single days off from the
              calendar later.
            </p>
          </div>

          {/* Row 3: Your Adaptive Plan Summary Box */}
          <div className="rounded-xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-white">
              <Calendar className="w-4 h-4 text-slate-500 dark:text-purple-200" />
              <span>Your adaptive plan</span>
            </div>

            <p className="text-xs text-slate-600 dark:text-purple-200/85 leading-relaxed">
              {examDate ? (
                <>
                  Targeting{" "}
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    {formattedExamDate}
                  </strong>
                  , studying{" "}
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    {formattedDaysSummary}, {hoursPerDay}h
                  </strong>{" "}
                  each. Your schedule paces your QBank, lessons, and readiness
                  assessments leading up to exam day.
                </>
              ) : (
                <>
                  No exam date yet, so a default plan, studying{" "}
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    {formattedDaysSummary}, {hoursPerDay}h
                  </strong>{" "}
                  each. Set your exam date when you know it and the plan moves
                  to it. It recomputes as your readiness shifts.
                </>
              )}
            </p>
          </div>

          {/* Footer Buttons */}
          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={handleCancelReset}
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-transparent text-xs font-semibold text-slate-700 dark:text-purple-100 hover:bg-slate-50 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleCreatePlan}
              className="px-4 py-2 rounded-lg bg-[#123c69] hover:bg-[#0d2d4f] text-white text-xs font-semibold transition-colors cursor-pointer shadow-2xs"
            >
              Create Plan
            </button>
          </div>
        </div>

        {/* Status Toast */}
        {statusBanner && (
          <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] px-4 py-2.5 text-xs text-slate-700 dark:text-purple-100 shadow-sm">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>{statusBanner}</span>
            </div>
            <button
              type="button"
              onClick={() => setStatusBanner(null)}
              aria-label="Dismiss notification"
              className="text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </NclexWorkspaceFrame>
  );
}

export function NclexFlashcardsView({
  panelSlug,
}: {
  panelSlug: NclexPanelSlug;
}) {
  const isRn = panelSlug === "nclex-rn";
  const trackLabel = isRn ? "NCLEX-RN" : "NCLEX-PN";
  const altTrackLabel = isRn ? "NCLEX-PN" : "NCLEX-RN";
  const altSlug = isRn ? "nclex-pn" : "nclex-rn";

  const [openModal, setOpenModal] = useState(false);
  const [cycle, setCycle] = useState<"3months" | "monthly">("3months");
  const [plan, setPlan] = useState<"surepass" | "surepass_plus">("surepass_plus");

  const prices =
    cycle === "3months"
      ? {
          surepass: 189,
          surepass_plus: 249,
          days: "90 Days of Access",
          subPass: "Save 29% vs. monthly",
          subPlus: "Save 40% vs. monthly",
        }
      : {
          surepass: 89,
          surepass_plus: 139,
          days: "30 Days of Access",
          subPass: "Monthly billing",
          subPlus: "Monthly billing",
        };

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      <div className="min-w-0 space-y-4">
      <div>
        <a
          href={`/dashboards/${panelSlug}`}
          className="text-xs font-medium text-slate-500 hover:text-slate-800"
        >
          &lt; {trackLabel}
        </a>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
          Flashcards
        </h1>
      </div>

      <div className="flex min-h-[430px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
        <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Decks
        </div>
        <h2 className="text-lg font-bold text-slate-900">Build Your First Deck</h2>
        <p className="mt-2 max-w-md text-sm text-slate-600">
          Personal decks let you drill the concepts you keep slipping on. Start one here,
          then ask AI to populate it from a topic, or write the cards yourself.
        </p>
        <button
          type="button"
          onClick={() => setOpenModal(true)}
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#163a5f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e4d7b]"
        >
          Create a deck
        </button>
      </div>

      <div className="relative z-10 flex w-full min-w-0 items-start gap-2 pb-8 text-xs text-slate-500">
  <span className="shrink-0 font-semibold text-slate-600">Tip:</span>
  <p className="min-w-0 flex-1 break-words">
    open a deck and use <strong className="text-indigo-600">AI generate</strong> to draft cards from a topic.
  </p>
</div>

      {openModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setOpenModal(false)}
        >
          <div
            className="grid w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-[1fr_1.35fr]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#123c63] p-7 text-white">
              <h2 className="text-xl font-bold">Unlock flashcards</h2>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-sky-200">
                Every Plan Includes
              </p>
              <ul className="mt-3 space-y-2 text-xs text-slate-100">
                <li>3,100+ question NGN QBank with standalone and unfolding case studies</li>
                <li>7 readiness assessments + 4 CAT exams</li>
                <li>Performance analytics and readiness check</li>
                <li>High-yield on-demand content review</li>
                <li>Video-enhanced rationales</li>
                <li>3-Day Live NCLEX Review + e-workbook</li>
              </ul>
            </div>

            <div className="p-7">
              <div className="inline-flex rounded-lg bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setCycle("3months")}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                    cycle === "3months" ? "bg-[#163a5f] text-white" : "text-slate-600"
                  }`}
                >
                  3 months
                </button>
                <button
                  type="button"
                  onClick={() => setCycle("monthly")}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                    cycle === "monthly" ? "bg-[#163a5f] text-white" : "text-slate-600"
                  }`}
                >
                  Monthly
                </button>
              </div>

              <div className="mt-4 space-y-3">
                <button
                  type="button"
                  onClick={() => setPlan("surepass")}
                  className={`flex w-full items-center justify-between rounded-xl border p-4 text-left ${
                    plan === "surepass" ? "border-[#163a5f] ring-1 ring-[#163a5f]" : "border-slate-200"
                  }`}
                >
                  <span className="text-sm font-bold text-slate-900">Sure PASS</span>
                  <span className="text-right text-xs text-slate-500">
                    <strong className="text-sm text-slate-900">${prices.surepass}</strong> / {prices.days}
                    <br />
                    <span className="text-sky-700">{prices.subPass}</span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setPlan("surepass_plus")}
                  className={`flex w-full items-center justify-between rounded-xl border p-4 text-left ${
                    plan === "surepass_plus" ? "border-[#163a5f] ring-1 ring-[#163a5f]" : "border-slate-200"
                  }`}
                >
                  <span className="text-sm font-bold text-slate-900">Sure PASS+</span>
                  <span className="text-right text-xs text-slate-500">
                    <strong className="text-sm text-slate-900">${prices.surepass_plus}</strong> / {prices.days}
                    <br />
                    <span className="text-sky-700">{prices.subPlus}</span>
                  </span>
                </button>
              </div>

              <a
                href={`/dashboards/${panelSlug}/checkout?plan=${plan}&cycle=${cycle}`}
                className="mt-5 flex w-full items-center justify-between rounded-lg bg-[#163a5f] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1e4d7b]"
              >
                <span>Get {plan === "surepass_plus" ? "Sure PASS+" : "Sure PASS"} for {trackLabel}</span>
                <span>${prices[plan]} -&gt;</span>
              </a>

              <p className="mt-3 text-center text-xs text-slate-500">
                One payment. No renewal. Taking the {altTrackLabel} instead?{" "}
                <a href={`/dashboards/${altSlug}/flashcards`} className="font-semibold underline">
                  Switch
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
    </NclexWorkspaceFrame>
  );
}

export function NclexContentLibraryView({
  panelSlug,
}: {
  panelSlug: NclexPanelSlug;
}) {
  type LibraryTab = "all" | "videos" | "podcasts" | "documents" | "saved";
  type VideoItem = { id: string; code: string; title: string; category: string; minutes: number; locked: boolean; tone: string };
  type PodcastItem = { id: string; title: string; minutes: number; coverTone: string };
  type DocumentItem = { id: string; title: string; pages: number; domain: string };

  const trackLabel = panelSlug === "nclex-rn" ? "NCLEX-RN" : "NCLEX-PN";
  const base = `/dashboards/${panelSlug}`;

  const videos: VideoItem[] = [
    { id: "v-1-1", code: "1.1", title: "Testing Strategies", category: "Foundations", minutes: 41, locked: true, tone: "from-[#334155] to-[#64748b]" },
    { id: "v-1-2a", code: "1.2", title: "All about NGN", category: "On-Demand Courses", minutes: 51, locked: false, tone: "from-[#475569] to-[#94a3b8]" },
    { id: "v-1-2b", code: "1.2", title: "Next Gen NCLEX Testing Strategies", category: "Foundations", minutes: 41, locked: false, tone: "from-[#3f3f46] to-[#71717a]" },
    { id: "v-1-3", code: "1.3", title: "2026 NCLEX® Updates", category: "Foundations", minutes: 30, locked: true, tone: "from-[#1e3a5f] to-[#3b82a0]" },
  ];

  const podcasts: PodcastItem[] = [
    { id: "p-93", title: "EP 93 - Blood Transfusion Reactions", minutes: 22, coverTone: "from-[#1e3a8a] to-[#60a5fa]" },
    { id: "p-92", title: "EP 92 - Pheochromocytoma", minutes: 18, coverTone: "from-[#0f766e] to-[#5eead4]" },
    { id: "p-91", title: "EP 91 - What to Do to Get Ready for Clinicals", minutes: 11, coverTone: "from-[#7c3aed] to-[#c4b5fd]" },
    { id: "p-90", title: "EP 90 - Meningitis", minutes: 14, coverTone: "from-[#be123c] to-[#fda4af]" },
  ];

  const documents: DocumentItem[] = [
    { id: "d-1-1", title: "1.1 Testing Strategies", pages: 7, domain: "Physiological Adaptation" },
    { id: "d-1-3", title: "1.3 2026 NCLEX-® Updates", pages: 7, domain: "Physiological Adaptation" },
    { id: "d-1-4", title: "1.4 Tips for the Week of Your NCLEX", pages: 7, domain: "Physiological Adaptation" },
    { id: "d-2-1", title: "2.1 Hematology & Coagulation Labs", pages: 9, domain: "Reduction of Risk Potential" },
  ];

  const [activeTab, setActiveTab] = useState<LibraryTab>("all");
  const [search, setSearch] = useState("");
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});

  const toggleSaved = (id: string) => {
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const q = search.trim().toLowerCase();
  const matches = (text: string) => !q || text.toLowerCase().includes(q);

  const filteredVideos = videos.filter((v) => {
    const inSearch = matches(`${v.code} ${v.title} ${v.category}`);
    const inSaved = activeTab !== "saved" || !!savedIds[v.id];
    return inSearch && inSaved;
  });
  const filteredPodcasts = podcasts.filter((p) => {
    const inSearch = matches(`${p.title} Podcasts`);
    const inSaved = activeTab !== "saved" || !!savedIds[p.id];
    return inSearch && inSaved;
  });
  const filteredDocuments = documents.filter((d) => {
    const inSearch = matches(`${d.title} ${d.domain}`);
    const inSaved = activeTab !== "saved" || !!savedIds[d.id];
    return inSearch && inSaved;
  });

  const showVideos = (activeTab === "all" || activeTab === "videos" || activeTab === "saved") && filteredVideos.length > 0;
  const showPodcasts = (activeTab === "all" || activeTab === "podcasts" || activeTab === "saved") && filteredPodcasts.length > 0;
  const showDocuments = (activeTab === "all" || activeTab === "documents" || activeTab === "saved") && filteredDocuments.length > 0;
  const noResults = !showVideos && !showPodcasts && !showDocuments;

  const tabs: Array<{ id: LibraryTab; label: string }> = [
    { id: "all", label: "All" },
    { id: "videos", label: "Videos" },
    { id: "podcasts", label: "Podcasts" },
    { id: "documents", label: "Documents" },
    { id: "saved", label: `Saved${Object.values(savedIds).filter(Boolean).length ? ` (${Object.values(savedIds).filter(Boolean).length})` : ""}` },
  ];

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      <div className="space-y-6 pb-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <Link href={base} className="inline-flex items-center text-sm font-medium text-slate-500 dark:text-purple-200/75 hover:text-slate-800 dark:hover:text-white">
              &lt; {trackLabel}
            </Link>
            <h1 className="mt-2 text-2xl sm:text-[32px] font-extrabold tracking-tight text-slate-900 dark:text-white">Content Library</h1>
          </div>

          <div className="relative w-full lg:w-[320px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search the library"
              aria-label="Search the library"
              className="w-full rounded-full border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-purple-200/45 outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/10"
            />
          </div>
        </div>

        <div className="border-b border-slate-200 dark:border-white/15">
          <div className="flex items-center gap-6 overflow-x-auto">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pb-3 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${active ? "text-slate-900 dark:text-white" : "text-slate-500 hover:text-slate-800 dark:text-purple-200/70 dark:hover:text-white"}`}
                >
                  {tab.label}
                  {active && <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-[#123c69] dark:bg-[#c084fc]" />}
                </button>
              );
            })}
          </div>
        </div>

        {showVideos && (
          <section className="space-y-4">
            <div className="flex items-end justify-between gap-3">
              <div className="flex items-baseline gap-2">
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Videos</h2>
                <span className="text-sm font-semibold text-slate-400 dark:text-purple-200/60">273</span>
              </div>
              <button type="button" onClick={() => setActiveTab("videos")} className="text-sm font-bold text-[#123c69] dark:text-[#7dd3fc] hover:underline cursor-pointer">
                See all 273 videos &gt;
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {filteredVideos.map((video) => {
                const saved = !!savedIds[video.id];
                return (
                  <div key={video.id} className="group rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] overflow-hidden shadow-xs hover:shadow-md hover:border-[#7c3aed]/35 transition-all">
                    <div className={`relative aspect-video bg-gradient-to-br ${video.tone}`}>
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.22),transparent_45%)]" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="w-12 h-12 rounded-full bg-black/25 border border-white/25 text-white flex items-center justify-center backdrop-blur-[2px]">
                          <Play className="w-5 h-5 ml-0.5 fill-white" />
                        </span>
                      </div>
                      <div className="absolute top-3 left-3">
                        <span className="inline-flex items-center justify-center min-w-8 h-8 px-2 rounded-lg bg-white/15 border border-white/20 text-white text-[11px] font-extrabold backdrop-blur-[2px]">
                          {video.code}
                        </span>
                      </div>
                      <button
                        type="button"
                        aria-label={saved ? `Remove ${video.title} from saved` : `Save ${video.title}`}
                        onClick={() => toggleSaved(video.id)}
                        className={`absolute top-3 right-3 w-8 h-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${saved ? "bg-[#7c3aed] border-[#7c3aed] text-white" : "bg-black/20 hover:bg-black/35 border-white/15 text-white"}`}
                      >
                        <Bookmark className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
                      </button>
                      <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-black/60 text-white text-[11px] font-semibold">
                        {video.locked ? <Lock className="w-3 h-3" /> : <Play className="w-3 h-3 fill-white" />}
                        <span>{video.minutes} min</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug group-hover:text-[#7c3aed] dark:group-hover:text-[#c084fc] transition-colors">
                        {video.code} {video.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-500 dark:text-purple-200/70">{video.category}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {(showPodcasts || showDocuments) && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {showPodcasts && (
              <section className="space-y-4">
                <div className="flex items-end justify-between gap-3">
                  <div className="flex items-baseline gap-2">
                    <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Podcasts</h2>
                    <span className="text-sm font-semibold text-slate-400 dark:text-purple-200/60">84</span>
                  </div>
                  <button type="button" onClick={() => setActiveTab("podcasts")} className="text-sm font-bold text-[#123c69] dark:text-[#7dd3fc] hover:underline cursor-pointer">
                    See all 84 episodes &gt;
                  </button>
                </div>
                <div className="space-y-3">
                  {filteredPodcasts.map((pod) => {
                    const saved = !!savedIds[pod.id];
                    return (
                      <div key={pod.id} className="flex items-center gap-4 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-3 shadow-xs">
                        <div className={`relative h-16 w-16 shrink-0 rounded-lg bg-gradient-to-br ${pod.coverTone} overflow-hidden`}>
                          <div className="absolute inset-0 flex items-center justify-center text-white/90">
                            <Headphones className="w-6 h-6" />
                          </div>
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">{pod.title}</h3>
                          <p className="mt-1 text-xs text-slate-500 dark:text-purple-200/70">{pod.minutes} min &middot; Podcasts</p>
                        </div>
                        <button
                          type="button"
                          aria-label={saved ? `Remove ${pod.title} from saved` : `Save ${pod.title}`}
                          onClick={() => toggleSaved(pod.id)}
                          className={`shrink-0 p-2 rounded-lg transition-colors cursor-pointer ${saved ? "text-[#7c3aed] dark:text-[#c084fc] bg-[#f3e8ff] dark:bg-[#7c3aed]/15" : "text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-white dark:hover:bg-white/10"}`}
                        >
                          <Bookmark className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {showDocuments && (
              <section className="space-y-4">
                <div className="flex items-end justify-between gap-3">
                  <div className="flex items-baseline gap-2">
                    <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Documents</h2>
                    <span className="text-sm font-semibold text-slate-400 dark:text-purple-200/60">1763</span>
                  </div>
                  <button type="button" onClick={() => setActiveTab("documents")} className="text-sm font-bold text-[#123c69] dark:text-[#7dd3fc] hover:underline cursor-pointer">
                    See all 1763 documents &gt;
                  </button>
                </div>
                <div className="space-y-3">
                  {filteredDocuments.map((doc) => {
                    const saved = !!savedIds[doc.id];
                    return (
                      <div key={doc.id} className="flex items-center gap-4 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-3 shadow-xs">
                        <div className="h-16 w-14 shrink-0 rounded-md border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 p-1.5 flex flex-col gap-1">
                          <div className="h-1.5 w-8 rounded bg-slate-300 dark:bg-white/20" />
                          <div className="h-1 w-full rounded bg-slate-200 dark:bg-white/10" />
                          <div className="h-1 w-full rounded bg-slate-200 dark:bg-white/10" />
                          <div className="h-1 w-3/4 rounded bg-slate-200 dark:bg-white/10" />
                          <div className="mt-auto flex items-center justify-center text-slate-400 dark:text-purple-200/50">
                            <FileText className="w-4 h-4" />
                          </div>
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">{doc.title}</h3>
                          <p className="mt-1 text-xs text-slate-500 dark:text-purple-200/70">{doc.pages} pages &middot; {doc.domain}</p>
                        </div>
                        <button
                          type="button"
                          aria-label={saved ? `Remove ${doc.title} from saved` : `Save ${doc.title}`}
                          onClick={() => toggleSaved(doc.id)}
                          className={`shrink-0 p-2 rounded-lg transition-colors cursor-pointer ${saved ? "text-[#7c3aed] dark:text-[#c084fc] bg-[#f3e8ff] dark:bg-[#7c3aed]/15" : "text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-white dark:hover:bg-white/10"}`}
                        >
                          <Bookmark className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        )}

        {noResults && (
          <div className="rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] py-16 px-6 text-center">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">No results found</h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-purple-200/75">
              {activeTab === "saved"
                ? "No saved items match your search. Bookmark videos, podcasts, or documents to see them here."
                : "Try a different search term or tab."}
            </p>
          </div>
        )}
      </div>
    </NclexWorkspaceFrame>
  );
}

export function NclexLiveEventsView({
  panelSlug,
}: {
  panelSlug: NclexPanelSlug;
}) {
  const trackLabel = panelSlug === "nclex-rn" ? "NCLEX-RN" : "NCLEX-PN";

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      <div className="space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#7c3aed] dark:text-[#c084fc]">
            {trackLabel}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#2e1065] dark:text-white">
            Live Events
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-purple-200/80">
            Join live review sessions, webinars, and bootcamps led by nurse educators.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-6 shadow-xs">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#f3e8ff] dark:bg-[#7c3aed]/25 text-[#7c3aed] dark:text-[#c084fc] flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#2e1065] dark:text-white">Upcoming live sessions</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-purple-200/80">
                Live events for {trackLabel} will appear here. Check back soon for M/W/F educator Q-Bank breakdowns, 3-day bootcamps, and free webinars.
              </p>
              <Link
                href={`/dashboards/${panelSlug}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7c3aed] dark:text-[#c084fc] hover:underline"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </NclexWorkspaceFrame>
  );
}

export function NclexTutoringView({
  panelSlug,
}: {
  panelSlug: NclexPanelSlug;
}) {
  const trackLabel = panelSlug === "nclex-rn" ? "NCLEX-RN" : "NCLEX-PN";

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      <div className="space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#7c3aed] dark:text-[#c084fc]">
            {trackLabel}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#2e1065] dark:text-white">
            1:1 Tutoring
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-purple-200/80">
            Personalized coaching with a nurse educator focused on your {trackLabel} goals.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-6 shadow-xs">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#e0f2fe] dark:bg-[#2bb5ea]/20 text-[#0284c7] dark:text-[#7dd3fc] flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#2e1065] dark:text-white">Book a 1:1 session</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-purple-200/80">
                Work one-on-one with an expert tutor to review weak areas, build a custom study strategy, and get your questions answered in real time.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href={`/dashboards/${panelSlug}/live-events`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#2e1065] hover:bg-[#4c1d95] dark:bg-[#7c3aed] px-4 py-2 text-xs font-bold text-white transition-colors"
                >
                  See Live Events
                </Link>
                <Link
                  href={`/dashboards/${panelSlug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/20 px-4 py-2 text-xs font-bold text-[#2e1065] dark:text-white hover:bg-slate-50 dark:hover:bg-white/10 transition-colors"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </NclexWorkspaceFrame>
  );
}

export function NclexNotesView({
  panelSlug,
}: {
  panelSlug: NclexPanelSlug;
}) {
  type NoteItem = {
    id: string;
    title: string;
    body: string;
    tags: string[];
    bookmarked: boolean;
    createdAt: string;
  };

  const [notes] = useState<NoteItem[]>([]);
  const [query, setQuery] = useState("");
  const [tagFilter, setTagFilter] = useState("all");
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);

  const availableTags = Array.from(new Set(notes.flatMap((n) => n.tags))).sort();

  const filteredNotes = notes.filter((note) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      note.title.toLowerCase().includes(q) ||
      note.body.toLowerCase().includes(q) ||
      note.tags.some((tag) => tag.toLowerCase().includes(q));
    const matchesTag = tagFilter === "all" || note.tags.includes(tagFilter);
    const matchesBookmarked = !bookmarkedOnly || note.bookmarked;
    return matchesQuery && matchesTag && matchesBookmarked;
  });

  const countLabel = `${notes.length} ${notes.length === 1 ? "note" : "notes"}`;

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      <div className="space-y-5 pb-6">
        <div>
          <h1 className="text-2xl sm:text-[32px] font-extrabold tracking-tight text-slate-900 dark:text-white">
            My Notes
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-purple-200/75">{countLabel}</p>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1 min-w-0">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your notes"
              aria-label="Search your notes"
              className="w-full rounded-full border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-purple-200/45 outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/10 transition-shadow"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="relative w-full sm:w-[180px]">
              <select
                value={tagFilter}
                onChange={(e) => setTagFilter(e.target.value)}
                aria-label="Filter by tag"
                className="w-full appearance-none rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] px-4 py-2.5 pr-10 text-sm font-medium text-slate-700 dark:text-purple-100 outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/10 cursor-pointer"
              >
                <option value="all">All tags</option>
                {availableTags.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>

            <label className="inline-flex items-center gap-3 cursor-pointer select-none shrink-0">
              <button
                type="button"
                role="switch"
                aria-checked={bookmarkedOnly}
                aria-label="Bookmarked only"
                onClick={() => setBookmarkedOnly((v) => !v)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#7c3aed]/20 ${bookmarkedOnly ? "bg-[#123c69] dark:bg-[#7c3aed]" : "bg-slate-200 dark:bg-white/15"}`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${bookmarkedOnly ? "translate-x-6" : "translate-x-1"}`}
                />
              </button>
              <span className="text-sm font-medium text-slate-700 dark:text-purple-100">Bookmarked only</span>
            </label>
          </div>
        </div>

        {filteredNotes.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] py-20 px-6 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center text-slate-400 dark:text-purple-200/50">
              <NotebookPen className="h-12 w-12" strokeWidth={1.5} />
            </div>
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {notes.length === 0 ? "No Notes Yet" : "No matching notes"}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-500 dark:text-purple-200/75">
              {notes.length === 0
                ? "Notes you take on questions and videos, and text you highlight, are kept here."
                : "Try a different search, tag, or turn off Bookmarked only."}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredNotes.map((note) => (
              <article
                key={note.id}
                className="rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{note.title}</h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-purple-200/80">{note.body}</p>
                  </div>
                  {note.bookmarked && (
                    <span className="shrink-0 rounded-full bg-amber-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
                      Bookmarked
                    </span>
                  )}
                </div>
                {note.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {note.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-100 dark:bg-white/10 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:text-purple-100/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </NclexWorkspaceFrame>
  );
}
