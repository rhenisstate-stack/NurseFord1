"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Play,
  X,
} from "lucide-react";
import { useCurrentSystemUser } from "@/lib/hooks/users/account/current/useCurrentSystemUser";
import NclexWorkspaceFrame from "./NclexWorkspaceFrame";
import type { NclexPanelSlug } from "./NclexArcherLeftSidebar";

type ChecklistStepId = "quiz" | "video" | "webinar" | "plan";

const CHECKLIST_STEPS: Array<{
  id: ChecklistStepId;
  title: string;
  desc: string;
  cta: string;
  href: (base: string) => string;
}> = [
  {
    id: "quiz",
    title: "Take the Welcome Quiz",
    desc: "25 questions. See your strongest and weakest topics.",
    cta: "Start Quiz",
    href: (base) => `${base}/qbank?preset=welcome`,
  },
  {
    id: "video",
    title: "Watch a Sample Video",
    desc: "Try a video lesson, free.",
    cta: "Watch",
    href: (base) => `${base}/content-library`,
  },
  {
    id: "webinar",
    title: "Register for a Free Webinar",
    desc: "Ask an instructor your questions, live.",
    cta: "Register",
    href: (base) => `${base}/live-events`,
  },
  {
    id: "plan",
    title: "Build Your Study Plan",
    desc: "Set your exam date. Get a plan for every day until then.",
    cta: "Build Plan",
    href: (base) => `${base}/study-plan`,
  },
];

const WEEK_BARS = [
  { day: "Sun", value: 18 },
  { day: "Mon", value: 10 },
  { day: "Tue", value: 12 },
  { day: "Wed", value: 14 },
  { day: "Thu", value: 0 },
  { day: "Fri", value: 0 },
  { day: "Sat", value: 0 },
];

const LIVE_EVENTS = [
  {
    id: "maternity-week",
    month: "Jan",
    day: "4",
    category: "Live Series",
    title: "Maternity Week Live Event Series",
    schedule: "Sun, Jan 4 – Fri, Jan 9 · 1:00 PM CST",
    cta: "Buy a Seat · $39",
    hrefSuffix: "/live-events",
    accent: "bg-[#7c3aed]",
  },
  {
    id: "study-smarter",
    month: "Jan",
    day: "6",
    category: "Webinar",
    title: "How to Study Smarter, Not Harder in Nursing School",
    schedule: "Tue, Jan 6 · 5:00 PM CST",
    cta: "Register · Free",
    hrefSuffix: "/live-events",
    accent: "bg-[#0ea5e9]",
  },
];

const FREE_VIDEOS = [
  { id: "v1", code: "1.4", title: "Tips for the Week of Your NCLEX", minutes: 10, topic: "Foundations", tone: "from-[#1e3a5f] to-[#2d5a87]" },
  { id: "v2", code: "15.5", title: "Prioritization Part 1", minutes: 34, topic: "Client Need Areas", tone: "from-[#334155] to-[#64748b]" },
  { id: "v3", code: "15.6", title: "Prioritization Part 2", minutes: 21, topic: "Client Need Areas", tone: "from-[#3f3f46] to-[#71717a]" },
  { id: "v4", code: "31.14", title: "Safety & Abuse Concerns", minutes: 4, topic: "Nursing Specialities", tone: "from-[#374151] to-[#6b7280]" },
];

function getGreeting(date: Date): string {
  const hour = date.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function formatLongDate(date: Date): string {
  return date.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
}

function getShortWeekday(date: Date): string {
  return date.toLocaleDateString("en-US", { weekday: "short" });
}

function ClipboardCheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="m9 14 2 2 4-4" />
    </svg>
  );
}

export default function NclexArcherHomeView({ panelSlug }: { panelSlug: NclexPanelSlug }) {
  const { user, loading: isUserLoading } = useCurrentSystemUser();
  const firstName = user?.userName?.trim()?.split(" ")[0] || (isUserLoading ? "" : "there");
  const isRn = panelSlug === "nclex-rn";
  const trackLabel = isRn ? "NCLEX-RN" : "NCLEX-PN";
  const base = `/dashboards/${panelSlug}`;

  const checklistKey = `nurseford_trial_checklist_${panelSlug}`;
  const checklistDismissedKey = `nurseford_trial_checklist_hidden_${panelSlug}`;

  const [completed, setCompleted] = useState<Record<ChecklistStepId, boolean>>({ quiz: false, video: false, webinar: false, plan: false });
  const [checklistVisible, setChecklistVisible] = useState(true);
  const [now] = useState(() => new Date());

  useEffect(() => {
    try {
      const raw = localStorage.getItem(checklistKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Record<ChecklistStepId, boolean>>;
        if (parsed && typeof parsed === "object") setCompleted((prev) => ({ ...prev, ...parsed }));
      }
      if (localStorage.getItem(checklistDismissedKey) === "1") setChecklistVisible(false);
    } catch {}
  }, [checklistKey, checklistDismissedKey]);

  const markStepDone = (id: ChecklistStepId) => {
    setCompleted((prev) => {
      const next = { ...prev, [id]: true };
      try { localStorage.setItem(checklistKey, JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const dismissChecklist = () => {
    setChecklistVisible(false);
    try { localStorage.setItem(checklistDismissedKey, "1"); } catch {}
  };

  const doneCount = Object.values(completed).filter(Boolean).length;
  const totalSteps = CHECKLIST_STEPS.length;
  const percent = Math.round((doneCount / totalSteps) * 100);
  const strokeDashoffset = 88 - (88 * percent) / 100;
  const todayLabel = useMemo(() => getShortWeekday(now), [now]);
  const greeting = useMemo(() => getGreeting(now), [now]);
  const formattedDate = useMemo(() => formatLongDate(now), [now]);
  const maxBar = Math.max(...WEEK_BARS.map((b) => b.value), 1);

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      <div className="space-y-6 pb-6">
        {/* Greeting */}
        <div className="pt-1">
          <h1 suppressHydrationWarning className="text-2xl sm:text-[32px] font-extrabold tracking-tight text-slate-900 dark:text-white">
            {greeting}, {firstName}
          </h1>
          <p suppressHydrationWarning className="mt-1 text-sm text-slate-500 dark:text-purple-200/75">{formattedDate}</p>
        </div>

        {/* Explore Your Free Trial */}
        {checklistVisible && (
          <div className="rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] shadow-xs overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 dark:border-white/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <svg viewBox="0 0 36 36" className="w-9 h-9 -rotate-90 shrink-0" aria-hidden="true">
                  <circle cx="18" cy="18" r="14" fill="none" stroke="currentColor" strokeWidth="3.5" className="text-slate-200 dark:text-white/15" />
                  <circle cx="18" cy="18" r="14" fill="none" stroke="currentColor" strokeWidth="3.5" strokeDasharray="88" strokeDashoffset={strokeDashoffset} strokeLinecap="round" className="text-[#7c3aed] dark:text-[#c084fc] transition-all duration-300" />
                </svg>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white leading-tight">Explore Your Free Trial</h2>
                  <p className="text-xs text-slate-500 dark:text-purple-200/75">{doneCount} of {totalSteps}</p>
                </div>
              </div>
              <button type="button" onClick={dismissChecklist} aria-label="Dismiss checklist" className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-white dark:hover:bg-white/10 transition-colors cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-white/10">
              {CHECKLIST_STEPS.map((step) => {
                const done = completed[step.id];
                return (
                  <div key={step.id} className="px-5 py-4 flex items-center justify-between gap-4">
                    <div className="flex items-start gap-3 min-w-0">
                      <button type="button" onClick={() => markStepDone(step.id)} aria-label={`Mark ${step.title} complete`} className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${done ? "bg-emerald-500 text-white" : "bg-slate-100 dark:bg-white/10 text-slate-400 border border-slate-200 dark:border-white/15"}`}>
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <div className="min-w-0">
                        <div className={`text-sm font-bold ${done ? "text-slate-500 dark:text-purple-200/60 line-through decoration-slate-300" : "text-slate-900 dark:text-white"}`}>{step.title}</div>
                        <div className="text-xs text-slate-500 dark:text-purple-200/75 mt-0.5">{step.desc}</div>
                      </div>
                    </div>
                    {done && step.id === "plan" ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-emerald-700 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-500/10 shrink-0"><CheckCircle2 className="w-3.5 h-3.5" />Done</span>
                    ) : (
                      <Link href={step.href(base)} onClick={() => markStepDone(step.id)} className="px-4 py-2 rounded-lg border border-slate-200 dark:border-white/20 bg-white dark:bg-[#2d1261] hover:border-[#7c3aed] hover:text-[#7c3aed] dark:hover:text-[#c084fc] text-xs font-bold text-slate-800 dark:text-white shrink-0 transition-colors">{step.cta}</Link>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Main two-column grid */}
        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] gap-5">
          {/* Left column */}
          <div className="space-y-5 min-w-0">
            {/* Hero card */}
            <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#162845] to-[#123a63] text-white shadow-sm border border-[#1e3a5f]">
              <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-bold tracking-wide uppercase text-sky-100">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
                    {trackLabel}
                  </div>
                  <p className="mt-5 text-sm font-medium text-sky-100/90">Start with the Welcome Quiz</p>
                  <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">See where you stand before you study.</h2>
                  <p className="mt-3 text-sm text-slate-200/85 max-w-lg leading-relaxed">25 high-yield questions to reveal your strongest and weakest topics, so your plan starts in the right place.</p>
                  <Link href={`${base}/qbank?preset=welcome`} onClick={() => markStepDone("quiz")} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#38bdf8] hover:bg-[#7dd3fc] text-[#08243f] px-5 py-2.5 text-sm font-bold transition-colors">
                    Take the Welcome Quiz
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="hidden md:flex items-end gap-2 shrink-0 opacity-90" aria-hidden="true">
                  {[28, 44, 36, 62, 48, 74, 56].map((h, i) => (
                    <div key={i} className="w-3 rounded-t-md bg-white/20" style={{ height: `${h}px` }} />
                  ))}
                </div>
              </div>
            </div>

            {/* This Week */}
            <div className="rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 shadow-xs">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">This Week</h3>
                  <p className="text-xs text-slate-500 dark:text-purple-200/75 mt-0.5">Your daily study activity</p>
                </div>
                <Link href={`${base}/study-plan`} className="text-xs font-bold text-[#123c69] dark:text-[#7dd3fc] hover:underline shrink-0">View Plan</Link>
              </div>
              <div className="mt-6 flex items-end justify-between gap-2 sm:gap-4 h-44">
                {WEEK_BARS.map((bar) => {
                  const isToday = bar.day === todayLabel;
                  const barHeight = bar.value > 0 ? Math.max(10, (bar.value / maxBar) * 120) : 8;
                  return (
                    <div key={bar.day} className="flex-1 flex flex-col items-center gap-2 min-w-0">
                      <div className="w-full flex items-end justify-center h-[128px]">
                        <div className={`w-full max-w-[44px] rounded-t-lg transition-all ${bar.value > 0 ? (isToday ? "bg-[#123c69] dark:bg-[#7c3aed]" : "bg-slate-200 dark:bg-white/20") : "bg-slate-100 dark:bg-white/5 border border-dashed border-slate-200 dark:border-white/10"}`} style={{ height: `${barHeight}px` }} aria-label={`${bar.day} activity`} />
                      </div>
                      <div className="text-center">
                        <div className={`text-[11px] font-semibold ${isToday ? "text-[#123c69] dark:text-[#c084fc]" : "text-slate-500 dark:text-purple-200/70"}`}>
                          {isToday ? <span className="inline-flex px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/10">Today</span> : bar.day}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Today */}
            <div className="rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 shadow-xs">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Today</h3>
                  <p className="text-xs text-slate-500 dark:text-purple-200/75 mt-0.5">Your next recommended step</p>
                </div>
              </div>
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-white/5 p-4">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="mt-0.5 w-9 h-9 rounded-lg bg-[#123c69]/10 dark:bg-[#7c3aed]/20 text-[#123c69] dark:text-[#c084fc] flex items-center justify-center shrink-0">
                    <ClipboardCheckIcon />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">Baseline Assessment</span>
                      <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300 text-[10px] font-bold uppercase tracking-wide">Recommended</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 dark:text-purple-200/75">A quick check to calibrate your study plan and readiness.</p>
                  </div>
                </div>
                <Link href={`${base}/overview`} className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#123c69] hover:bg-[#0d2d4f] text-white px-4 py-2.5 text-xs font-bold transition-colors shrink-0">
                  Start Assessment
                </Link>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-5 min-w-0">
            <div className="rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 shadow-xs">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Readiness Checks</h3>
                  <p className="text-xs text-slate-500 dark:text-purple-200/75 mt-0.5">Know when you&apos;re ready</p>
                </div>
                <Link href={`${base}/overview`} className="text-xs font-bold text-[#123c69] dark:text-[#7dd3fc] hover:underline shrink-0">View Details</Link>
              </div>
              <div className="mt-4 space-y-4">
                {[
                  { label: "Performance Level", value: "Not started", hint: "Complete a quiz to see your level" },
                  { label: "Test Plan Coverage", value: "0%", hint: "Cover all client needs areas" },
                  { label: "Weak Spots", value: "—", hint: "We’ll surface topics to revisit" },
                  { label: "Readiness Assessments", value: "0 / 4", hint: "Build confidence before exam day" },
                ].map((row) => (
                  <div key={row.label} className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-800 dark:text-white">{row.label}</div>
                      <div className="text-[11px] text-slate-500 dark:text-purple-200/70 mt-0.5">{row.hint}</div>
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-purple-100 shrink-0">{row.value}</div>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 p-3">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-purple-200/70 mb-2">
                  <span>Overall readiness</span>
                  <span>Getting started</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                  <div className="h-full w-[8%] rounded-full bg-[#7c3aed]" />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 shadow-xs">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Coming Up</h3>
                  <p className="text-xs text-slate-500 dark:text-purple-200/75 mt-0.5">What&apos;s next on your schedule</p>
                </div>
                <Link href={`${base}/study-plan`} className="text-xs font-bold text-[#123c69] dark:text-[#7dd3fc] hover:underline shrink-0">View All</Link>
              </div>
              <div className="mt-4 rounded-xl border border-dashed border-slate-200 dark:border-white/15 bg-slate-50/70 dark:bg-white/[0.03] p-5 text-center">
                <div className="mx-auto w-10 h-10 rounded-xl bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-400 flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
                <p className="mt-3 text-sm font-medium text-slate-700 dark:text-purple-100">Nothing scheduled yet</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-purple-200/70 leading-relaxed max-w-[260px] mx-auto">
                  Assessments, live sessions you register for, and your exam day show up here.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Live Events */}
        <section className="space-y-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Live Events</h2>
              <p className="text-sm text-slate-500 dark:text-purple-200/75 mt-0.5">Learn live with nurse educators and fellow students.</p>
            </div>
            <Link href={`${base}/live-events`} className="text-sm font-bold text-[#123c69] dark:text-[#7dd3fc] hover:underline shrink-0">View All</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LIVE_EVENTS.map((event) => (
              <div key={event.id} className="rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 shadow-xs flex gap-4">
                <div className="shrink-0 w-14 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 overflow-hidden text-center self-start">
                  <div className={`${event.accent} text-white text-[10px] font-extrabold uppercase tracking-wider py-1`}>{event.month}</div>
                  <div className="py-2 text-xl font-extrabold text-slate-900 dark:text-white leading-none">{event.day}</div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-purple-200/70">{event.category}</div>
                  <h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white leading-snug">{event.title}</h3>
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500 dark:text-purple-200/75">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{event.schedule}</span>
                  </div>
                  <Link href={`${base}${event.hrefSuffix}`} className="mt-4 inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-transparent px-4 py-2 text-xs font-bold text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-white/10 transition-colors">
                    {event.cta}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Free Videos */}
        <section className="space-y-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Free Videos</h2>
              <p className="text-sm text-slate-500 dark:text-purple-200/75 mt-0.5">High-yield lessons to build confidence, one topic at a time.</p>
            </div>
            <Link href={`${base}/content-library`} className="text-sm font-bold text-[#123c69] dark:text-[#7dd3fc] hover:underline shrink-0">See all 273 videos &gt;</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {FREE_VIDEOS.map((video) => (
              <Link key={video.id} href={`${base}/content-library`} className="group rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] overflow-hidden shadow-xs hover:shadow-md hover:border-[#7c3aed]/40 transition-all">
                <div className={`relative aspect-video bg-gradient-to-br ${video.tone}`}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.22),transparent_45%)]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-black/30 border border-white/25 text-white flex items-center justify-center backdrop-blur-[2px] group-hover:scale-105 transition-transform">
                      <Play className="w-5 h-5 ml-0.5 fill-white" />
                    </span>
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/15 border border-white/20 text-white text-[11px] font-extrabold backdrop-blur-[2px]">
                      {video.code.split(".")[0]}
                    </span>
                  </div>
                  <button type="button" aria-label={`Bookmark ${video.title}`} onClick={(e) => { e.preventDefault(); }} className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/20 hover:bg-black/35 border border-white/15 text-white flex items-center justify-center transition-colors">
                    <Bookmark className="w-4 h-4" />
                  </button>
                  <div className="absolute bottom-3 right-3 px-2 py-1 rounded-md bg-black/55 text-white text-[11px] font-semibold">{video.minutes} min</div>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug group-hover:text-[#7c3aed] dark:group-hover:text-[#c084fc] transition-colors">{video.code} {video.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-purple-200/70">{video.topic}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </NclexWorkspaceFrame>
  );
}
