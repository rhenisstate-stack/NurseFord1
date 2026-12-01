"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import type { SampleQuestion } from "@/lib/data/sample-questions";

export default function SampleQuestionCard({
  item,
  index,
  selectedAnswer,
  onSelectAnswer,
}: {
  item: SampleQuestion;
  index: number;
  selectedAnswer?: number | null;
  onSelectAnswer?: (idx: number) => void;
}) {
  const [internalSelected, setInternalSelected] = useState<number | null>(null);

  const selected = selectedAnswer !== undefined ? selectedAnswer : internalSelected;
  const answered = selected !== null;

  const handleSelect = (idx: number) => {
    if (onSelectAnswer) {
      onSelectAnswer(idx);
    } else {
      setInternalSelected(idx);
    }
  };

  const difficultyColors = {
    Easy: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-500/30",
    Medium: "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border-amber-500/30",
    Hard: "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 border-rose-500/30",
  };

  return (
    <article className="rounded-2xl border border-purple-100 dark:border-white/10 bg-white dark:bg-[#2d1261] p-5 sm:p-6 shadow-xs transition-all">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#f3e8ff] dark:bg-[#7c3aed]/25 border border-[#7c3aed]/25 px-2.5 py-0.5 text-[#7c3aed] dark:text-[#d8b4fe] font-bold">
            Question {index + 1}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 font-bold ${
              item.track === "NCLEX-RN"
                ? "bg-[#ede9fe] dark:bg-indigo-500/20 text-[#5b21b6] dark:text-indigo-200"
                : "bg-[#e0f2fe] dark:bg-[#2bb5ea]/20 text-[#0284c7] dark:text-[#7dd3fc]"
            }`}
          >
            {item.track}®
          </span>
          <span className="rounded-full border border-purple-100 dark:border-white/15 px-2.5 py-0.5 text-slate-700 dark:text-purple-100 font-medium">
            {item.subject}
          </span>
        </div>

        {item.difficulty && (
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
              difficultyColors[item.difficulty] || difficultyColors.Medium
            }`}
          >
            {item.difficulty}
          </span>
        )}
      </div>

      <h3 className="text-base sm:text-[17px] font-semibold text-[#2e1065] dark:text-white leading-relaxed mb-4">
        {item.question}
      </h3>

      <div className="space-y-2.5">
        {item.options.map((opt, idx) => {
          const isCorrect = idx === item.correctIndex;
          const isSelected = idx === selected;

          let style =
            "border-purple-100 dark:border-white/10 bg-[#faf8ff] dark:bg-white/5 text-[#2e1065] dark:text-white hover:border-[#7c3aed]/60 hover:bg-[#f3e8ff]/40 dark:hover:bg-white/10";

          if (answered && isCorrect) {
            style =
              "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-semibold ring-1 ring-emerald-500/30";
          } else if (answered && isSelected && !isCorrect) {
            style =
              "border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 ring-1 ring-rose-500/30";
          }

          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleSelect(idx)}
              className={`w-full text-left rounded-xl border px-4 py-3 text-sm transition-all flex items-start gap-3 cursor-pointer ${style}`}
            >
              <span className="font-mono font-bold shrink-0 mt-0.5">
                {String.fromCharCode(65 + idx)}.
              </span>
              <span className="flex-1">{opt}</span>

              {answered && isCorrect && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              )}
              {answered && isSelected && !isCorrect && (
                <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {/* Native <details> ensures clinical rationale remains accessible */}
      <details
        open={answered}
        className="mt-4 rounded-xl bg-[#f6f3ff] dark:bg-[#1e0944]/70 border border-purple-100 dark:border-white/10 p-4 transition-all"
      >
        <summary className="cursor-pointer text-xs font-bold uppercase tracking-wider text-[#2e1065] dark:text-purple-100 select-none flex items-center justify-between">
          <span>Answer &amp; Clinical Rationale</span>
          <span className="text-[11px] font-normal normal-case text-slate-500 dark:text-purple-200/80">
            {answered ? "Detailed rationale" : "Click to reveal answer"}
          </span>
        </summary>
        <div className="mt-2.5 pt-2.5 border-t border-purple-200/50 dark:border-white/10 text-sm text-slate-700 dark:text-purple-100/90 leading-relaxed space-y-1.5">
          <p>
            <strong className="text-emerald-700 dark:text-emerald-400 font-bold">
              Correct Answer: {String.fromCharCode(65 + item.correctIndex)}
            </strong>{" "}
            — {item.options[item.correctIndex]}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-purple-100/80">
            {item.rationale}
          </p>
        </div>
      </details>
    </article>
  );
}
