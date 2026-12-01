"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  RotateCcw,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  CalendarDays,
  Clock,
} from "lucide-react";
import {
  getDailySampleQuestions,
  type DailySampleSet,
} from "@/lib/data/sample-questions";
import SampleQuestionCard from "./SampleQuestionCard";

function formatCountdownToMidnight(now: Date): string {
  const tomorrow = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    0,
    0,
    0
  );
  const diffMs = Math.max(0, tomorrow.getTime() - now.getTime());
  const hours = Math.floor(diffMs / 3_600_000);
  const minutes = Math.floor((diffMs % 3_600_000) / 60_000);
  return `${hours}h ${minutes}m`;
}

export default function SampleQuestionsClient({
  initialDaySet,
}: {
  initialDaySet: DailySampleSet;
}) {
  const [daySet, setDaySet] = useState<DailySampleSet>(initialDaySet);
  const [countdown, setCountdown] = useState<string>("");
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    const syncDailySet = () => {
      const now = new Date();
      const localSet = getDailySampleQuestions(now);
      setDaySet((prev) => {
        if (prev.dayNumber !== localSet.dayNumber) {
          setUserAnswers({});
        }
        return localSet;
      });
      setCountdown(formatCountdownToMidnight(now));
    };

    syncDailySet();
    const timer = setInterval(syncDailySet, 60_000);
    return () => clearInterval(timer);
  }, []);

  const questions = daySet.questions;

  const handleSelectAnswer = (questionId: string, optionIndex: number) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const resetAllAnswers = () => {
    setUserAnswers({});
  };

  const totalQuestions = questions.length;
  const answeredIds = Object.keys(userAnswers);
  const totalAnswered = answeredIds.length;
  const correctCount = answeredIds.reduce((count, qId) => {
    const q = questions.find((item) => item.id === qId);
    if (q && userAnswers[qId] === q.correctIndex) {
      return count + 1;
    }
    return count;
  }, 0);

  const scorePercentage =
    totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* ─── Daily Rotation Banner ─── */}
      <div className="rounded-2xl border border-purple-200/80 dark:border-white/15 bg-gradient-to-r from-[#2e1065] via-[#4c1d95] to-[#3b0764] p-4 sm:p-5 text-white shadow-lg flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/15 text-[#e9d5ff] shrink-0">
            <CalendarDays className="w-5 h-5" />
          </span>
          <div>
            <div className="text-sm font-extrabold flex flex-wrap items-center gap-2">
              <span>Daily Set • Day {daySet.dayNumber} of {daySet.totalDays}</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#7c3aed] text-white border border-white/20">
                8 Questions Today
              </span>
            </div>
            <p className="text-xs text-white/80">
              Different from yesterday&apos;s set ({daySet.totalPoolSize}-question weekly cycle).
            </p>
          </div>
        </div>

        {countdown && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#e9d5ff]">
            <Clock className="w-3.5 h-3.5 text-[#38bdf8]" />
            <span>Next 8 in {countdown}</span>
          </div>
        )}
      </div>

      {/* ─── Control Bar: Live Score & Practice Stats ─── */}
      <div className="rounded-2xl border border-purple-100 dark:border-white/10 bg-white dark:bg-[#2d1261] p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3 sm:gap-5 flex-wrap">
          <span className="text-slate-600 dark:text-purple-200 font-medium">
            Today&apos;s Questions:{" "}
            <strong className="text-[#2e1065] dark:text-white font-bold">
              {totalQuestions}
            </strong>
          </span>
          <span className="text-slate-600 dark:text-purple-200 font-medium">
            Answered:{" "}
            <strong className="text-[#2e1065] dark:text-white font-bold">
              {totalAnswered} / {totalQuestions}
            </strong>
          </span>
          {totalAnswered > 0 && (
            <span className="inline-flex items-center gap-1 font-bold px-2.5 py-0.5 rounded-lg bg-[#f3e8ff] dark:bg-[#7c3aed]/25 text-[#7c3aed] dark:text-[#d8b4fe] border border-[#7c3aed]/20">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>
                Score: {correctCount} / {totalAnswered} ({scorePercentage}%)
              </span>
            </span>
          )}
        </div>

        {totalAnswered > 0 && (
          <button
            type="button"
            onClick={resetAllAnswers}
            className="inline-flex items-center gap-1 text-slate-500 dark:text-purple-200 hover:text-rose-600 dark:hover:text-rose-400 font-semibold cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Answers</span>
          </button>
        )}
      </div>

      {/* ─── Today's 8 Question Cards List ─── */}
      <div className="space-y-5">
        {questions.map((item, idx) => (
          <SampleQuestionCard
            key={item.id}
            item={item}
            index={idx}
            selectedAnswer={userAnswers[item.id] ?? null}
            onSelectAnswer={(optIdx) => handleSelectAnswer(item.id, optIdx)}
          />
        ))}
      </div>

      {/* ─── Full Practice Call To Action ─── */}
      <div className="rounded-2xl border border-purple-200/70 dark:border-white/15 bg-gradient-to-br from-[#f6f3ff] via-[#f3e8ff]/60 to-[#e0f2fe]/60 dark:from-[#2e1065] dark:to-[#1e0944] p-6 sm:p-8 text-center shadow-xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#7c3aed] dark:text-[#d8b4fe] bg-[#f3e8ff] dark:bg-white/10 mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Full Board-Standard Preparation</span>
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2e1065] dark:text-white mb-2">
          Want More Than 8 Questions Today?
        </h2>
        <p className="text-sm text-slate-600 dark:text-purple-100/80 max-w-xl mx-auto mb-6">
          Unlock thousands of NCLEX-RN® and NCLEX-PN® Q-Bank items, unfolding NGN case studies, timed CAT exams, and readiness pass predictors.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboards/nclex-rn"
            className="rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-semibold text-xs sm:text-sm px-5 py-2.5 shadow-sm transition"
          >
            Start NCLEX-RN® Practice
          </Link>
          <Link
            href="/dashboards/nclex-pn"
            className="rounded-xl bg-[#2bb5ea] hover:bg-[#1a9fd4] text-white font-semibold text-xs sm:text-sm px-5 py-2.5 shadow-sm transition"
          >
            Start NCLEX-PN® Practice
          </Link>
          <Link
            href="/nclex"
            className="rounded-xl border border-purple-200 dark:border-white/20 hover:bg-white dark:hover:bg-white/10 text-[#2e1065] dark:text-white font-semibold text-xs sm:text-sm px-5 py-2.5 transition flex items-center gap-1.5"
          >
            <span>Explore Full Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
