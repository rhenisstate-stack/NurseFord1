"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Calendar, Check, ChevronLeft, X } from "lucide-react";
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
  const trackLabel = panelSlug === "nclex-rn" ? "NCLEX-RN" : "NCLEX-PN";

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          {trackLabel}
        </p>
        <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
          Flashcards
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Deck review for {trackLabel} is coming soon.
        </p>
      </div>
    </div>
  );
}

export function NclexContentLibraryView({
  panelSlug,
}: {
  panelSlug: NclexPanelSlug;
}) {
  const trackLabel = panelSlug === "nclex-rn" ? "NCLEX-RN" : "NCLEX-PN";

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          {trackLabel}
        </p>
        <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
          Content Library
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Study guides and reference materials for {trackLabel} are coming soon.
        </p>
      </div>
    </div>
  );
}

export function NclexLiveEventsView({
  panelSlug,
}: {
  panelSlug: NclexPanelSlug;
}) {
  const trackLabel = panelSlug === "nclex-rn" ? "NCLEX-RN" : "NCLEX-PN";

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          {trackLabel}
        </p>
        <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
          Live Events
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Upcoming webinars and review sessions for {trackLabel} are coming soon.
        </p>
      </div>
    </div>
  );
}

export function NclexNotesView({
  panelSlug,
}: {
  panelSlug: NclexPanelSlug;
}) {
  const trackLabel = panelSlug === "nclex-rn" ? "NCLEX-RN" : "NCLEX-PN";

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          {trackLabel}
        </p>
        <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
          Notes
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Personal study notes for {trackLabel} are coming soon.
        </p>
      </div>
    </div>
  );
}
