"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Circle,
  Lock,
  Plus,
} from "lucide-react";
import NclexWorkspaceFrame from "./NclexWorkspaceFrame";
import type { NclexPanelSlug } from "./NclexArcherLeftSidebar";

interface StudyTask {
  id: string;
  kind: "Watch" | "Drill";
  title: string;
  topic: string;
  duration: string;
  badge?: string;
  primaryCta?: boolean;
  href: string;
}

interface LiveSessionItem {
  id: string;
  tag: string;
  title: string;
  priceText: string;
  dayLabel: string;
  timeRange: string;
}

const TODAY_TASKS: StudyTask[] = [
  {
    id: "t-15-7",
    kind: "Watch",
    title: "15.7 Delegation",
    topic: "Management of Care",
    duration: "9m",
    primaryCta: true,
    href: "content-library",
  },
  {
    id: "t-15-1",
    kind: "Watch",
    title: "15.1 Documentation, Consent & Information Systems",
    topic: "Management of Care",
    duration: "14m",
    href: "content-library",
  },
  {
    id: "t-31-14",
    kind: "Watch",
    title: "31.14 Safety & Abuse Concerns",
    topic: "Safety and Infection Prevention and Control",
    duration: "4m",
    badge: "Free",
    href: "content-library",
  },
  {
    id: "t-8-1",
    kind: "Watch",
    title: "8.1 Infection Control",
    topic: "Safety and Infection Prevention and Control",
    duration: "15m",
    href: "content-library",
  },
  {
    id: "t-33-2",
    kind: "Watch",
    title: "33.2 General Cancer Signs & Treatment Precautions",
    topic: "Health Promotion and Maintenance",
    duration: "9m",
    href: "content-library",
  },
  {
    id: "t-14-1",
    kind: "Watch",
    title: "14.1 Health Promotion & Disease Prevention Overview",
    topic: "Health Promotion and Maintenance",
    duration: "15m",
    href: "content-library",
  },
  {
    id: "d-mgmt",
    kind: "Drill",
    title: "Management of Care",
    topic: "Practice Drill",
    duration: "18m",
    href: "qbank",
  },
  {
    id: "d-safety",
    kind: "Drill",
    title: "Safety and Infection Prevention and Control",
    topic: "Practice Drill",
    duration: "18m",
    href: "qbank",
  },
  {
    id: "d-hpm",
    kind: "Drill",
    title: "Health Promotion and Maintenance",
    topic: "Practice Drill",
    duration: "18m",
    href: "qbank",
  },
];

const LIVE_SESSIONS: LiveSessionItem[] = [
  {
    id: "ls-1",
    tag: "LIVE REVIEW",
    title: "NCLEX® Live 3-Day Rapid NGN Review Webinar Sure PASS",
    priceText: "$99 · Buy a Seat",
    dayLabel: "Day 3 of 3",
    timeRange: "6 PM–1 AM",
  },
  {
    id: "ls-2",
    tag: "CASE STUDY",
    title: "Day 3 of 3: Respiratory Unfolding Case Study",
    priceText: "$39 · Buy a Seat",
    dayLabel: "Day 3 of 3",
    timeRange: "9–10 PM",
  },
];

const WEEK_DAYS_STRIP = [
  { label: "Sun", dateNum: 29, rest: false, dots: 0 },
  { label: "Mon", dateNum: 30, rest: false, dots: 0 },
  { label: "Tue", dateNum: 1, rest: false, dots: 0 },
  { label: "Wed", dateNum: 2, rest: false, dots: 0 },
  { label: "Thu", dateNum: 3, rest: false, dots: 0 },
  { label: "Fri", dateNum: 4, rest: false, dots: 9 },
  { label: "Sat", dateNum: 5, rest: true, dots: 0 },
];

const MONTH_GRID_DAYS = Array.from({ length: 31 }, (_, idx) => idx + 1);

export default function NclexActiveStudyPlanView({
  panelSlug,
  examDate = "",
  hoursPerDay = 2,
  scheduleDaysLabel = "Mon–Fri",
  onEditPlan,
}: {
  panelSlug: NclexPanelSlug;
  examDate?: string;
  hoursPerDay?: number;
  scheduleDaysLabel?: string;
  onEditPlan?: () => void;
}) {
  const trackLabel = panelSlug === "nclex-rn" ? "NCLEX-RN" : "NCLEX-PN";
  const base = `/dashboards/${panelSlug}`;

  const [viewMode, setViewMode] = useState<"Week" | "Month">("Week");
  const [selectedDayNum, setSelectedDayNum] = useState<number>(4);
  const [showWhyThese, setShowWhyThese] = useState(false);

  const formattedExam = useMemo(() => {
    if (!examDate) return "Not Set";
    try {
      return new Date(`${examDate}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return "Not Set";
    }
  }, [examDate]);

  const selectedDayMeta =
    WEEK_DAYS_STRIP.find((d) => d.dateNum === selectedDayNum) ??
    WEEK_DAYS_STRIP[5];

  const headingDateText =
    selectedDayNum === 4
      ? "Today, Friday, Dec 4"
      : `${selectedDayMeta.label}, Dec ${selectedDayNum}`;

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      <div className="space-y-5 pb-12">
        {/* Top Breadcrumb + Title */}
        <div className="space-y-1">
          <Link
            href={base}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-purple-200/80 hover:text-slate-900 dark:hover:text-white"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>{trackLabel}</span>
          </Link>

          <h1 className="text-2xl sm:text-[32px] font-bold text-slate-900 dark:text-white tracking-tight">
            Study Plan
          </h1>
        </div>

        {/* Default 90-Day Plan Info Banner */}
        <div className="rounded-xl border border-sky-200/90 dark:border-sky-400/25 bg-sky-50/75 dark:bg-sky-950/35 px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full border border-sky-700 dark:border-sky-300 text-[10px] font-bold text-sky-800 dark:text-sky-200 shrink-0">
              i
            </span>
            <div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                Default 90-Day Plan
              </div>
              <p className="text-xs text-slate-600 dark:text-purple-200/80 mt-0.5">
                Your plan runs to a default date until you set your exam date.
                Set it and we&apos;ll plan every day up to it.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onEditPlan}
            className="shrink-0 self-start sm:self-center px-3.5 py-2 rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-[#1e0b42] text-xs font-semibold text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            Set Exam Date
          </button>
        </div>

        {/* Summary Metrics Row (Progress / Exam / Schedule + Edit Plan) */}
        <div className="rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] px-5 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 flex-1">
            <div>
              <div className="text-[11px] font-medium text-slate-400">
                Progress
              </div>
              <Link
                href={`${base}/overview`}
                className="text-sm font-bold text-slate-900 dark:text-white hover:underline mt-0.5 inline-block"
              >
                Week 1 of 14 &gt;
              </Link>
              <div className="text-[11px] text-slate-500 dark:text-purple-200/75 mt-0.5">
                0 study days done
              </div>
            </div>

            <div>
              <div className="text-[11px] font-medium text-slate-400">
                Exam
              </div>
              <button
                type="button"
                onClick={onEditPlan}
                className="text-sm font-bold text-slate-900 dark:text-white hover:underline mt-0.5 inline-block cursor-pointer text-left"
              >
                {formattedExam} &gt;
              </button>
              <div className="text-[11px] text-slate-500 dark:text-purple-200/75 mt-0.5">
                Default 90-Day Plan
              </div>
            </div>

            <div>
              <div className="text-[11px] font-medium text-slate-400">
                Schedule
              </div>
              <button
                type="button"
                onClick={onEditPlan}
                className="text-sm font-bold text-slate-900 dark:text-white hover:underline mt-0.5 inline-block cursor-pointer text-left"
              >
                {hoursPerDay}h a day &gt;
              </button>
              <div className="text-[11px] text-slate-500 dark:text-purple-200/75 mt-0.5">
                {scheduleDaysLabel}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onEditPlan}
            className="self-start lg:self-center px-3.5 py-2 rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-transparent text-xs font-semibold text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            Edit Plan
          </button>
        </div>

        {/* Week / Month Calendar Strip Card */}
        <div className="rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedDayNum(4)}
                className="px-3 py-1 rounded-lg border border-slate-200 dark:border-white/15 text-xs font-semibold text-slate-700 dark:text-purple-100 hover:bg-slate-50 dark:hover:bg-white/10 cursor-pointer"
              >
                Today
              </button>
              <button
                type="button"
                aria-label="Previous week"
                onClick={() =>
                  setSelectedDayNum((n) => (n > 29 ? n - 1 : 4))
                }
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next week"
                onClick={() =>
                  setSelectedDayNum((n) => (n < 5 ? n + 1 : 4))
                }
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                Week 1 · Dec 4 to Dec 5
              </span>
            </div>

            <div className="inline-flex rounded-lg border border-slate-200 dark:border-white/15 p-0.5 bg-slate-50 dark:bg-white/5">
              {(["Week", "Month"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewMode(mode)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    viewMode === mode
                      ? "bg-[#123c69] text-white"
                      : "text-slate-600 dark:text-purple-200/80"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {viewMode === "Week" ? (
            <div className="grid grid-cols-2 sm:grid-cols-7 gap-2.5">
              {WEEK_DAYS_STRIP.map((day) => {
                const isSelected = selectedDayNum === day.dateNum;
                return (
                  <button
                    key={day.label}
                    type="button"
                    onClick={() => setSelectedDayNum(day.dateNum)}
                    className={`rounded-xl border p-3 min-h-[96px] flex flex-col items-center justify-between text-center transition-colors cursor-pointer ${
                      isSelected
                        ? "border-2 border-[#123c69] dark:border-[#38bdf8] bg-slate-50/70 dark:bg-white/5"
                        : "border-slate-100 dark:border-white/10 hover:border-slate-300"
                    }`}
                  >
                    <span className="text-[11px] font-medium text-slate-500 dark:text-purple-200/75">
                      {day.label}
                    </span>

                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                        isSelected
                          ? "bg-[#123c69] text-white"
                          : "text-slate-800 dark:text-white"
                      }`}
                    >
                      {day.dateNum}
                    </span>

                    {day.rest ? (
                      <span className="text-[10px] font-medium text-slate-400">
                        Rest day
                      </span>
                    ) : day.dots > 0 ? (
                      <span
                        className="flex items-center gap-0.5"
                        aria-hidden="true"
                      >
                        {Array.from({ length: day.dots }).map((_, i) => (
                          <span
                            key={i}
                            className="w-1 h-1 rounded-full bg-slate-400"
                          />
                        ))}
                      </span>
                    ) : (
                      <span className="h-2" />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-7 gap-1.5 text-center">
              {MONTH_GRID_DAYS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDayNum(d)}
                  className={`py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                    selectedDayNum === d
                      ? "bg-[#123c69] text-white"
                      : "text-slate-700 dark:text-purple-100 hover:bg-slate-100 dark:hover:bg-white/10"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Lower 2-Column Section: Today's Tasks (Left) + Coming Up & Live Sessions (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Today, Friday, Dec 4 Tasks */}
          <section className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {headingDateText}
                </h2>
                <p className="text-xs text-slate-500 dark:text-purple-200/75 mt-0.5">
                  {hoursPerDay}h left
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowWhyThese((prev) => !prev)}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-purple-200 hover:text-slate-900 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Why these?</span>
              </button>
            </div>

            {showWhyThese && (
              <div className="rounded-lg bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 p-3 text-xs text-slate-600 dark:text-purple-200/85">
                These lessons and drills target high-weight NCLEX test plan
                areas (Management of Care, Safety &amp; Infection Control, and
                Health Promotion) for Week 1.
              </div>
            )}

            <div className="divide-y divide-slate-100 dark:divide-white/10">
              {TODAY_TASKS.map((task) => (
                <div
                  key={task.id}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <Circle className="w-3.5 h-3.5 text-slate-400 mt-1 shrink-0" />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-800 dark:text-purple-100">
                        <span>{task.kind}</span>
                        {task.badge && (
                          <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-[10px] font-medium text-slate-600 dark:text-purple-200">
                            {task.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-purple-200/75 mt-0.5 truncate">
                        {task.title} · {task.topic} · {task.duration}
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`${base}/${task.href}`}
                    className={
                      task.primaryCta
                        ? "shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#123c69] hover:bg-[#0d2d4f] text-white text-xs font-semibold transition-colors"
                        : "shrink-0 inline-flex items-center gap-1 text-xs font-medium text-slate-700 dark:text-purple-100 hover:text-slate-950"
                    }
                  >
                    <Lock className="w-3 h-3 opacity-80" />
                    <span>
                      {task.kind === "Drill"
                        ? "Start Drill >"
                        : task.primaryCta
                        ? "Watch"
                        : "Watch >"}
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Right: Coming Up + Live Sessions */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Coming Up
                </h2>
                <Link
                  href={`${base}/overview`}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-purple-200"
                >
                  Plan History
                </Link>
              </div>
              <p className="text-xs text-slate-500 dark:text-purple-200/75 py-2">
                No key dates coming up.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 space-y-4">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Live Sessions
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-purple-200/75 mt-0.5">
                  Times in East Africa Time
                </p>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-white/10">
                {LIVE_SESSIONS.map((session) => (
                  <div key={session.id} className="py-3.5 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                      <span>{session.tag}</span>
                      <span>
                        {session.dayLabel} · {session.timeRange}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                      {session.title}
                    </div>
                    <Link
                      href={`${base}/live-events`}
                      className="inline-block text-[11px] font-medium text-slate-500 dark:text-purple-200/80 hover:underline"
                    >
                      {session.priceText}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </NclexWorkspaceFrame>
  );
}