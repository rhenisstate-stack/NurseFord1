"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  HelpCircle,
  X,
  Sparkles,
  Send,
  Search,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface HelpArticle {
  id: string;
  question: string;
  answer: string;
}

interface HelpSection {
  category: string;
  items: HelpArticle[];
}

const HELP_SECTIONS: HelpSection[] = [
  {
    category: "SIGNING IN",
    items: [
      {
        id: "sign-in",
        question: "How do I sign in?",
        answer:
          "Use the email and password you registered with on the Login page, or launch a trial demo session directly from the NurseFord home page.",
      },
      {
        id: "passwordless",
        question: "Can I sign in without a password?",
        answer:
          "Yes — during trial signup or account verification, you can use email verification links or PIN-based sign-in when enabled on your profile.",
      },
      {
        id: "social-auth",
        question: "Can I sign in with Google or Apple?",
        answer:
          "Select Continue with Google on the Sign In or Free Trial page to authenticate using the same email attached to your NurseFord profile.",
      },
      {
        id: "school-sso",
        question: "I sign in through my school or employer",
        answer:
          "Use the institutional email provided by your nursing cohort when signing in so your cohort license and study benchmarks stay linked.",
      },
      {
        id: "old-account",
        question: "I logged in and see my old account",
        answer:
          "Sign out from the bottom-left account menu and log back in with the email address associated with your active NCLEX-RN or NCLEX-PN plan.",
      },
      {
        id: "wrong-password",
        question: "I can't sign in to the NurseFord app (it says wrong password)",
        answer:
          "Double-check Caps Lock or reset your password from the Login screen using Forgot Password. If you signed up with Google, click Continue with Google instead.",
      },
    ],
  },
  {
    category: "YOUR ACCOUNT",
    items: [
      {
        id: "change-email",
        question: "How do I change my email?",
        answer:
          "Click your profile name at the bottom-left of the sidebar to open Account Settings, update your primary email address, and confirm the verification link.",
      },
      {
        id: "reset-stats",
        question: "How do I reset my QBank performance or study plan?",
        answer:
          "Each QBank drill, Practice Exam, Study Plan day, and Note saves locally in your workspace so you can start a fresh drill or custom quiz anytime.",
      },
      {
        id: "manage-plan",
        question: "How do I upgrade or manage my NurseFord subscription?",
        answer:
          "Click View Plans in the sidebar card or header banner to compare NCLEX-RN and NCLEX-PN QBank, CAT Exam, and SurePASS bundles.",
      },
    ],
  },
  {
    category: "QBANK & EXAMS",
    items: [
      {
        id: "cat-threshold",
        question: "How does the CAT Practice Exam pass threshold work?",
        answer:
          "Our Computer Adaptive Testing simulator adjusts item difficulty across 85–150 questions until a 95% confidence passing probability is reached.",
      },
      {
        id: "tutor-vs-timed",
        question: "What is the difference between Tutor Mode and Timed Mode?",
        answer:
          "Tutor Mode reveals full clinical rationales immediately after each question, while Timed Mode simulates real exam pacing and scores everything at finish.",
      },
      {
        id: "saved-bookmarks",
        question: "Where do my bookmarked questions and notes go?",
        answer:
          "Bookmarked QBank questions appear in your QBank Bookmarked counter, and your study notes are organized inside My Notes in the left sidebar.",
      },
    ],
  },
];

interface NclexHelpDrawerProps {
  open: boolean;
  onClose: () => void;
  panelSlug: "nclex-rn" | "nclex-pn";
}

export default function NclexHelpDrawer({
  open,
  onClose,
  panelSlug,
}: NclexHelpDrawerProps) {
  const [questionInput, setQuestionInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [quickAnswer, setQuickAnswer] = useState<{
    prompt: string;
    reply: string;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return HELP_SECTIONS;
    return HELP_SECTIONS.map((sec) => ({
      ...sec,
      items: sec.items.filter(
        (item) =>
          item.question.toLowerCase().includes(q) ||
          item.answer.toLowerCase().includes(q)
      ),
    })).filter((sec) => sec.items.length > 0);
  }, [searchQuery]);

  if (!open) return null;

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = questionInput.trim();
    if (!text) return;
    const lower = text.toLowerCase();

    const matchedArticle = HELP_SECTIONS.flatMap((s) => s.items).find(
      (item) =>
        item.question.toLowerCase().includes(lower) ||
        lower
          .split(/\s+/)
          .filter((w) => w.length > 3)
          .some((w) => item.question.toLowerCase().includes(w))
    );

    setQuickAnswer({
      prompt: text,
      reply:
        matchedArticle?.answer ??
        "Open Account Settings from the bottom-left menu to update your profile, or choose a topic below. Need live faculty assistance? Visit Support anytime.",
    });
    setQuestionInput("");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Help"
      className="fixed inset-0 z-[70] flex justify-end bg-[#0f0524]/45 backdrop-blur-2xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] h-full bg-white dark:bg-[#170936] text-[#2e1065] dark:text-white shadow-2xl border-l border-slate-200/80 dark:border-white/15 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="px-5 py-4 border-b border-slate-200/80 dark:border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#2e1065] dark:text-[#38bdf8]" />
            <h2 className="text-base font-extrabold tracking-tight">Help</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close help panel"
            className="p-1.5 rounded-lg text-slate-400 hover:text-[#2e1065] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Ask a Question Card */}
          <form
            onSubmit={handleAskSubmit}
            className="rounded-2xl bg-[#f3efff] dark:bg-[#2d1261] border border-purple-200/75 dark:border-white/15 p-4 space-y-3"
          >
            <div className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#2e1065] dark:text-white">
              <Sparkles className="w-4 h-4 text-[#7c3aed] dark:text-[#38bdf8]" />
              <span>Ask a Question</span>
            </div>

            <div className="flex items-end gap-2">
              <textarea
                rows={2}
                value={questionInput}
                onChange={(e) => setQuestionInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleAskSubmit(e);
                  }
                }}
                placeholder="How do I change my email?"
                className="flex-1 resize-none rounded-xl border border-slate-200 dark:border-white/20 bg-white dark:bg-[#170936] px-3.5 py-2.5 text-xs sm:text-sm text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none focus:border-[#7c3aed]"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="w-9 h-9 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] dark:bg-[#2bb5ea] dark:text-[#0b132b] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            {quickAnswer && (
              <div className="rounded-xl bg-white dark:bg-[#170936] border border-purple-100 dark:border-white/15 p-3 text-xs space-y-1">
                <div className="font-bold text-[#7c3aed] dark:text-[#38bdf8]">
                  {quickAnswer.prompt}
                </div>
                <p className="text-slate-600 dark:text-purple-100/90 leading-relaxed">
                  {quickAnswer.reply}
                </p>
              </div>
            )}
          </form>

          {/* Search Help Articles */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search help articles"
              className="w-full rounded-full border border-slate-300/90 dark:border-white/20 bg-white dark:bg-[#1e0b42] pl-10 pr-4 py-2 text-xs sm:text-sm text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none focus:border-[#7c3aed]"
            />
          </div>

          {/* Categorized Help Articles */}
          <div className="space-y-5">
            {filteredSections.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-purple-200/75 text-center py-6">
                No help articles matched &ldquo;{searchQuery}&rdquo;.
              </p>
            ) : (
              filteredSections.map((section) => (
                <div key={section.category} className="space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
                    {section.category}
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-white/10 rounded-xl border border-slate-100 dark:border-white/10 bg-white dark:bg-[#1e0b42]">
                    {section.items.map((item) => {
                      const isOpen = expandedId === item.id;
                      return (
                        <div key={item.id}>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedId((prev) =>
                                prev === item.id ? null : item.id
                              )
                            }
                            aria-expanded={isOpen}
                            className="w-full px-3.5 py-3 flex items-center justify-between gap-3 text-left text-xs sm:text-[13px] font-semibold text-[#2e1065] dark:text-white hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer"
                          >
                            <span>{item.question}</span>
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                            )}
                          </button>
                          {isOpen && (
                            <div className="px-3.5 pb-3 text-xs text-slate-600 dark:text-purple-100/85 leading-relaxed">
                              {item.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer Support Link */}
        <div className="px-5 py-3.5 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between text-xs bg-slate-50/70 dark:bg-[#12072b] shrink-0">
          <Link
            href={`/dashboards/${panelSlug}/auth/account/edit`}
            onClick={onClose}
            className="font-bold text-[#7c3aed] dark:text-[#38bdf8] hover:underline"
          >
            Account Settings
          </Link>
          <Link
            href="/support"
            onClick={onClose}
            className="font-bold text-slate-500 dark:text-purple-200 hover:text-[#2e1065] dark:hover:text-white"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
