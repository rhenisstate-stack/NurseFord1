"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  X,
  Target,
  BookOpen,
  ClipboardCheck,
  Layers,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { useCurrentSystemUser } from "@/lib/hooks/users/account/current/useCurrentSystemUser";
import NclexWorkspaceFrame from "./NclexWorkspaceFrame";
import type { NclexPanelSlug } from "./NclexArcherLeftSidebar";

type ChecklistStepId = "quiz" | "lesson" | "webinar" | "plan";

export default function NclexArcherHomeView({
  panelSlug,
}: {
  panelSlug: NclexPanelSlug;
}) {
  const { user, loading: isUserLoading } = useCurrentSystemUser();
  const firstName =
    user?.userName?.trim()?.split(" ")[0] || (isUserLoading ? "" : "Guest");
  const isRn = panelSlug === "nclex-rn";

  const checklistKey = `nurseford_trial_checklist_${panelSlug}`;
  const checklistDismissedKey = `nurseford_trial_checklist_hidden_${panelSlug}`;
  const welcomeSeenKey = "nurseford_trial_welcome_seen";

  const [completed, setCompleted] = useState<Record<ChecklistStepId, boolean>>({
    quiz: false,
    lesson: false,
    webinar: false,
    plan: false,
  });
  const [checklistVisible, setChecklistVisible] = useState(true);
  const [welcomeModalOpen, setWelcomeModalOpen] = useState(false);

  const [now] = useState(() => new Date());

  const { greeting, formattedDate } = useMemo(() => {
    const hour = now.getHours();
    const g =
      hour < 12
        ? "Good morning"
        : hour < 18
        ? "Good afternoon"
        : "Good evening";
    const d = now.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    return { greeting: g, formattedDate: d };
  }, [now]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(checklistKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          setCompleted((prev) => ({ ...prev, ...parsed }));
        }
      }
      if (localStorage.getItem(checklistDismissedKey) === "1") {
        setChecklistVisible(false);
      }
      if (!localStorage.getItem(welcomeSeenKey)) {
        setWelcomeModalOpen(true);
      }
    } catch {}
  }, [checklistKey, checklistDismissedKey]);

  const markStepDone = (id: ChecklistStepId) => {
    setCompleted((prev) => {
      const next = { ...prev, [id]: true };
      try {
        localStorage.setItem(checklistKey, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const dismissWelcomeModal = () => {
    setWelcomeModalOpen(false);
    try {
      localStorage.setItem(welcomeSeenKey, "1");
    } catch {}
  };

  const dismissChecklist = () => {
    setChecklistVisible(false);
    try {
      localStorage.setItem(checklistDismissedKey, "1");
    } catch {}
  };

  const doneCount = Object.values(completed).filter(Boolean).length;
  const strokeDashoffset = 88 - (88 * Math.round((doneCount / 4) * 100)) / 100;

  const steps: Array<{
    id: ChecklistStepId;
    title: string;
    desc: string;
    cta: string;
    href: string;
  }> = [
    {
      id: "quiz",
      title: "Take the Welcome Quiz",
      desc: "Practice high-yield NGN & clinical judgment questions",
      cta: "Start Quiz",
      href: `/dashboards/${panelSlug}/qbank?preset=welcome`,
    },
    {
      id: "lesson",
      title: "Watch a Sample Lesson",
      desc: "Review a high-yield clinical study module, free.",
      cta: "Open Library",
      href: `/dashboards/${panelSlug}/content-library`,
    },
    {
      id: "webinar",
      title: "Register for a Free Webinar",
      desc: "Ask nurse educators your questions, live.",
      cta: "Register",
      href: `/dashboards/${panelSlug}/live-events`,
    },
    {
      id: "plan",
      title: "Build Your Study Plan",
      desc: "Set your exam date. Get a plan for every day until then.",
      cta: "Build Plan",
      href: `/dashboards/${panelSlug}/study-plan`,
    },
  ];

  const quickTools = [
    {
      title: "Exam Readiness Overview",
      desc: "Track readiness predictions & score breakdown",
      href: `/dashboards/${panelSlug}/overview`,
      icon: Target,
      color: "bg-[#f3e8ff] text-[#7c3aed]",
    },
    {
      title: "Custom QBank Builder",
      desc: "Launch Tutor or Timed CAT clinical tests",
      href: `/dashboards/${panelSlug}/qbank`,
      icon: BookOpen,
      color: "bg-[#e0f2fe] text-[#0284c7]",
    },
    {
      title: "Practice Exams & Exit Exam",
      desc: "Readiness, CAT simulators & 150-Q Exit Exam",
      href: `/dashboards/${panelSlug}/practice-exams`,
      icon: ClipboardCheck,
      color: "bg-[#ecfdf5] text-[#059669]",
    },
    {
      title: "Flashcards & Study Notes",
      desc: "Flip high-yield decks & organize revision notes",
      href: `/dashboards/${panelSlug}/flashcards`,
      icon: Layers,
      color: "bg-[#fef3c7] text-[#d97706]",
    },
  ];

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      {/* Greeting */}
      <div className="pt-1 pb-1">
        <h1
          suppressHydrationWarning
          className="text-2xl sm:text-3xl font-extrabold text-[#2e1065] dark:text-white tracking-tight"
        >
          {greeting}
          {firstName ? `, ${firstName}` : ""}
        </h1>
        <p
          suppressHydrationWarning
          className="text-xs sm:text-sm text-slate-500 dark:text-purple-200/75 mt-0.5"
        >
          {formattedDate}
        </p>
      </div>

      {/* Explore Your Free Trial Checklist Card */}
      {checklistVisible && (
        <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] shadow-xs overflow-hidden">
          <div className="px-4 sm:px-5 py-3.5 border-b border-slate-100 dark:border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 36 36" className="w-8 h-8 -rotate-90 shrink-0">
                <circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  className="text-slate-200 dark:text-white/15"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeDasharray="88"
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="text-[#7c3aed] dark:text-[#2bb5ea] transition-all duration-300"
                />
              </svg>
              <div>
                <h2 className="text-sm sm:text-base font-extrabold text-[#2e1065] dark:text-white leading-tight">
                  Explore Your Free Trial
                </h2>
                <p className="text-xs text-slate-500 dark:text-purple-200/80">
                  {doneCount} of 4
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={dismissChecklist}
              aria-label="Hide checklist"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-white/10">
            {steps.map((step) => (
              <div
                key={step.id}
                className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => markStepDone(step.id)}
                    aria-label={`Mark ${step.title} complete`}
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                      completed[step.id]
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-100 dark:bg-white/10 text-slate-400"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-[#2e1065] dark:text-white truncate">
                      {step.title}
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-500 dark:text-purple-200/75 truncate">
                      {step.desc}
                    </div>
                  </div>
                </div>

                <Link
                  href={step.href}
                  onClick={() => markStepDone(step.id)}
                  className="px-4 py-1.5 rounded-lg border border-slate-200 dark:border-white/20 bg-white dark:bg-[#2d1261] hover:border-[#7c3aed] text-xs font-bold text-[#2e1065] dark:text-white shrink-0 transition-colors"
                >
                  {step.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Archer-Style Clean Quick Access Cards */}
      <div className="pt-2">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-purple-200/75 mb-3">
          {isRn ? "NCLEX-RN®" : "NCLEX-PN®"} Study Hub
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className="group rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 hover:border-[#7c3aed] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span
                    className={`inline-flex w-10 h-10 rounded-xl items-center justify-center mb-3 ${tool.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="text-sm font-extrabold text-[#2e1065] dark:text-white group-hover:text-[#7c3aed] dark:group-hover:text-[#c084fc]">
                    {tool.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-purple-200/75 mt-1 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#7c3aed] dark:text-[#38bdf8]">
                  <span>Open</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Live Events Teaser Bar */}
      <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span className="w-10 h-10 rounded-xl bg-[#f3e8ff] dark:bg-[#7c3aed]/25 text-[#7c3aed] dark:text-[#c084fc] flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-sm font-extrabold text-[#2e1065] dark:text-white">
              Live Review Sessions &amp; 3-Day Bootcamps
            </h3>
            <p className="text-xs text-slate-500 dark:text-purple-200/80">
              Reserve your seat for upcoming M/W/F educator Q-Bank breakdowns.
            </p>
          </div>
        </div>
        <Link
          href={`/dashboards/${panelSlug}/live-events`}
          className="px-4 py-2 rounded-xl bg-[#2e1065] hover:bg-[#4c1d95] dark:bg-[#7c3aed] text-white text-xs font-bold shrink-0 text-center transition-colors"
        >
          View Schedule
        </Link>
      </div>

      {/* First-Visit Modal */}
      {welcomeModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to Your Free Trial"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1a083b]/45 backdrop-blur-[2px]"
        >
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/15 p-6 shadow-2xl">
            <div className="flex items-center gap-2 text-[#7c3aed] dark:text-[#2bb5ea] text-xs font-extrabold uppercase tracking-wider mb-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{isRn ? "NCLEX-RN®" : "NCLEX-PN®"} Free Trial</span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#2e1065] dark:text-white">
              Welcome to Your Free Trial
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-purple-100/85 mt-2 leading-relaxed">
              We&apos;re glad you&apos;re here. The checklist on Home walks you through
              everything your free trial includes, one step at a time.
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={dismissWelcomeModal}
                className="px-5 py-2.5 rounded-xl bg-[#2e1065] hover:bg-[#4c1d95] dark:bg-[#7c3aed] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </NclexWorkspaceFrame>
  );
}
