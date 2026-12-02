"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Calendar,
  Check,
  Clock,
  BookOpen,
  RotateCw,
  Shuffle,
  Plus,
  Trash2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import NclexWorkspaceFrame from "./NclexWorkspaceFrame";
import {
  CONTENT_MODULES,
  FLASHCARD_DECKS,
  LIVE_EVENTS_SCHEDULE,
} from "@/lib/data/nclex-workspace-data";
import type { NclexPanelSlug } from "./NclexArcherLeftSidebar";

/* ─── 1. Study Plan Builder ─── */
const DAILY_PLAN_TRACKS = [
  { day: 1, focus: "Fundamentals, Prioritization & Delegation Rules", goal: "45 QBank Qs + 2 Lessons" },
  { day: 2, focus: "Cardiovascular Disorders & Emergency Rhythm Recognition", goal: "50 QBank Qs + 2 Lessons" },
  { day: 3, focus: "Pharmacology Core: Anticoagulants, Cardiac & Electrolytes", goal: "50 QBank Qs + 1 Deck" },
  { day: 4, focus: "Respiratory Failure, ABGs & Ventilator Alarms", goal: "55 QBank Qs + Readiness #1" },
  { day: 5, focus: "Maternal & Newborn Care (VEAL CHOP & Preeclampsia)", goal: "45 QBank Qs + 1 Lesson" },
  { day: 6, focus: "Pediatrics Airway Emergencies & Congenital Milestones", goal: "45 QBank Qs + 1 Lesson" },
  { day: 7, focus: "Mental Health, Lithium & Psychosocial Crisis Safety", goal: "85-Q CAT Practice Exam" },
];

export function NclexStudyPlanView({ panelSlug }: { panelSlug: NclexPanelSlug }) {
  const storageKey = `nurseford_study_plan_${panelSlug}`;
  const [examDate, setExamDate] = useState("2026-12-28");
  const [hoursPerDay, setHoursPerDay] = useState(3);
  const [completedDays, setCompletedDays] = useState<Record<number, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setCompletedDays(JSON.parse(raw));
    } catch {}
  }, [storageKey]);

  const toggleDay = (day: number) => {
    setCompletedDays((prev) => {
      const next = { ...prev, [day]: !prev[day] };
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      <div>
        <h1 className="text-2xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
          Personal NCLEX Study Plan
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-purple-200/80 mt-0.5">
          Set your target exam date and daily study budget to pace your NGN review.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 flex flex-wrap items-center gap-6">
        <div>
          <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
            Target Exam Date
          </label>
          <input
            type="date"
            value={examDate}
            onChange={(e) => setExamDate(e.target.value)}
            className="rounded-xl border border-purple-200 dark:border-white/20 bg-[#faf8ff] dark:bg-[#2d1261] px-3 py-2 text-xs font-bold text-[#2e1065] dark:text-white outline-none"
          />
        </div>
        <div>
          <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
            Daily Commitment ({hoursPerDay} hrs/day)
          </label>
          <input
            type="range"
            min={1}
            max={8}
            value={hoursPerDay}
            onChange={(e) => setHoursPerDay(Number(e.target.value))}
            className="w-44 accent-[#7c3aed] cursor-pointer"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] divide-y divide-slate-100 dark:divide-white/10">
        {DAILY_PLAN_TRACKS.map((item) => {
          const done = !!completedDays[item.day];
          return (
            <div
              key={item.day}
              className="px-5 py-4 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <button
                  type="button"
                  onClick={() => toggleDay(item.day)}
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                    done
                      ? "bg-emerald-500 text-white"
                      : "bg-purple-100 dark:bg-white/10 text-[#7c3aed] dark:text-purple-200"
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                </button>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold uppercase text-[#7c3aed] dark:text-[#38bdf8]">
                    Day {item.day} • {item.goal}
                  </div>
                  <div
                    className={`text-sm font-bold truncate ${
                      done
                        ? "line-through text-slate-400"
                        : "text-[#2e1065] dark:text-white"
                    }`}
                  >
                    {item.focus}
                  </div>
                </div>
              </div>
              <Link
                href={`/dashboards/${panelSlug}/qbank`}
                className="px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/20 text-xs font-bold text-[#2e1065] dark:text-white hover:border-[#7c3aed] shrink-0"
              >
                Practice
              </Link>
            </div>
          );
        })}
      </div>
    </NclexWorkspaceFrame>
  );
}

/* ─── 2. Content Library ─── */
export function NclexContentLibraryView({ panelSlug }: { panelSlug: NclexPanelSlug }) {
  const storageKey = `nurseford_lessons_done_${panelSlug}`;
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [activeModId, setActiveModId] = useState<string>(CONTENT_MODULES[0].id);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setCompleted(JSON.parse(raw));
    } catch {}
  }, [storageKey]);

  const toggleDone = (id: string) => {
    setCompleted((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const activeModule =
    CONTENT_MODULES.find((m) => m.id === activeModId) ?? CONTENT_MODULES[0];

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      <div>
        <h1 className="text-2xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
          On-Demand Content Library
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-purple-200/80 mt-0.5">
          High-yield clinical lesson outlines, pathophysiology takeaways &amp; exam traps.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-5 space-y-2.5">
          {CONTENT_MODULES.map((mod) => {
            const active = mod.id === activeModule.id;
            const done = !!completed[mod.id];
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveModId(mod.id)}
                className={`w-full text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                  active
                    ? "border-[#7c3aed] bg-[#f6f3ff] dark:bg-[#2d1261] shadow-sm"
                    : "border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42]"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="text-[#7c3aed] dark:text-[#38bdf8]">
                    {mod.subject}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Clock className="w-3 h-3" />
                    <span>{mod.duration}</span>
                  </span>
                </div>
                <div className="text-sm font-extrabold text-[#2e1065] dark:text-white mt-1 flex items-center justify-between gap-2">
                  <span>{mod.title}</span>
                  {done && <Check className="w-4 h-4 text-emerald-500 shrink-0" />}
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-6 space-y-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-white/10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#2bb5ea]">
                {activeModule.subject} • {activeModule.duration}
              </span>
              <h2 className="text-xl font-extrabold text-[#2e1065] dark:text-white mt-1">
                {activeModule.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => toggleDone(activeModule.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                completed[activeModule.id]
                  ? "bg-emerald-500 text-white"
                  : "bg-[#f3e8ff] text-[#7c3aed] dark:bg-[#7c3aed]/25 dark:text-[#c084fc]"
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              <span>
                {completed[activeModule.id] ? "Completed" : "Mark Complete"}
              </span>
            </button>
          </div>

          <p className="text-sm text-slate-600 dark:text-purple-100/85 leading-relaxed">
            {activeModule.summary}
          </p>

          <div className="rounded-xl bg-[#faf8ff] dark:bg-[#2d1261] border border-purple-100 dark:border-white/10 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#7c3aed] dark:text-[#c084fc]">
              <BookOpen className="w-4 h-4" />
              <span>High-Yield Exam Takeaways</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#2e1065] dark:text-purple-100">
              {activeModule.keyTakeaways.map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href={`/dashboards/${panelSlug}/qbank`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2e1065] hover:bg-[#4c1d95] dark:bg-[#7c3aed] text-white text-xs font-bold"
          >
            <span>Quiz This Topic in QBank</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </NclexWorkspaceFrame>
  );
}

/* ─── 3. Interactive Flashcards ─── */
export function NclexFlashcardsView({ panelSlug }: { panelSlug: NclexPanelSlug }) {
  const [deckIdx, setDeckIdx] = useState(0);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = FLASHCARD_DECKS[deckIdx] ?? FLASHCARD_DECKS[0];
  const card = deck.cards[cardIdx] ?? deck.cards[0];

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      <div>
        <h1 className="text-2xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
          NCLEX Active-Recall Flashcards
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-purple-200/80 mt-0.5">
          Tap any card to flip between clinical cue and gold-standard intervention.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {FLASHCARD_DECKS.map((d, idx) => (
          <button
            key={d.id}
            type="button"
            onClick={() => {
              setDeckIdx(idx);
              setCardIdx(0);
              setFlipped(false);
            }}
            className={`px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
              idx === deckIdx
                ? "bg-[#7c3aed] border-[#7c3aed] text-white"
                : "bg-white dark:bg-[#1e0b42] border-slate-200 dark:border-white/15 text-[#2e1065] dark:text-white"
            }`}
          >
            {d.title}
          </button>
        ))}
      </div>

      <div className="max-w-2xl mx-auto pt-4 space-y-4">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="w-full min-h-[250px] rounded-3xl border-2 border-purple-200 dark:border-white/20 bg-white dark:bg-[#1e0b42] p-8 shadow-lg flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:border-[#7c3aed]"
        >
          <span className="px-3 py-1 rounded-full bg-[#f3e8ff] dark:bg-[#7c3aed]/25 text-[#7c3aed] dark:text-[#38bdf8] text-[11px] font-extrabold uppercase tracking-wider mb-4">
            {flipped ? "Answer / Rationale" : `${deck.category} • Prompt`}
          </span>
          <p className="text-lg sm:text-xl font-extrabold text-[#2e1065] dark:text-white leading-snug">
            {flipped ? card.back : card.front}
          </p>
          <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
            <RotateCw className="w-3.5 h-3.5" />
            <span>Click card to flip</span>
          </span>
        </button>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              setFlipped(false);
              setCardIdx((i) => (i === 0 ? deck.cards.length - 1 : i - 1));
            }}
            className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] text-xs font-bold cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>

          <span className="text-xs font-bold text-slate-500 dark:text-purple-200">
            Card {cardIdx + 1} of {deck.cards.length}
          </span>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx(Math.floor(Math.random() * deck.cards.length));
              }}
              aria-label="Shuffle card"
              className="p-2 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i + 1) % deck.cards.length);
              }}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#2e1065] dark:bg-[#7c3aed] text-white text-xs font-bold cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </NclexWorkspaceFrame>
  );
}

/* ─── 4. My Notes Notebook ─── */
interface StudyNote {
  id: string;
  title: string;
  tag: string;
  body: string;
}

export function NclexNotesView({ panelSlug }: { panelSlug: NclexPanelSlug }) {
  const storageKey = `nurseford_notes_${panelSlug}`;
  const [notes, setNotes] = useState<StudyNote[]>([
    {
      id: "default-1",
      title: "Lithium Toxicity Rules",
      tag: "Mental Health",
      body: "Normal therapeutic range: 0.6–1.2 mEq/L. Educate client to maintain normal sodium intake & hydrate during exercise; NSAIDs and hyponatremia precipitate toxicity.",
    },
  ]);
  const [title, setTitle] = useState("");
  const [tag, setTag] = useState("Pharmacology");
  const [body, setBody] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) setNotes(parsed);
      }
    } catch {}
  }, [storageKey]);

  const persist = (next: StudyNote[]) => {
    setNotes(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {}
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    persist([
      { id: `n-${Date.now()}`, title: title.trim(), tag, body: body.trim() },
      ...notes,
    ]);
    setTitle("");
    setBody("");
  };

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      <div>
        <h1 className="text-2xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
          My Study Notes
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-purple-200/80 mt-0.5">
          Save missed-question pearls &amp; medication reminders locally for fast exam-week review.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <form
          onSubmit={handleAddNote}
          className="lg:col-span-5 rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 space-y-3"
        >
          <div className="text-sm font-extrabold text-[#2e1065] dark:text-white">
            Add New Note
          </div>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Topic / Pearl title"
            className="w-full rounded-xl border border-purple-200 dark:border-white/15 bg-[#faf8ff] dark:bg-[#2d1261] px-3.5 py-2.5 text-xs text-[#2e1065] dark:text-white outline-none"
          />
          <select
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="w-full rounded-xl border border-purple-200 dark:border-white/15 bg-[#faf8ff] dark:bg-[#2d1261] px-3.5 py-2.5 text-xs text-[#2e1065] dark:text-white outline-none"
          >
            <option>Pharmacology</option>
            <option>Med-Surg / Adult Health</option>
            <option>Maternal &amp; Newborn</option>
            <option>Pediatrics</option>
            <option>Mental Health</option>
            <option>Fundamentals &amp; Safety</option>
          </select>
          <textarea
            rows={4}
            required
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write key rationale, normal range, or nursing priority..."
            className="w-full rounded-xl border border-purple-200 dark:border-white/15 bg-[#faf8ff] dark:bg-[#2d1261] px-3.5 py-2.5 text-xs text-[#2e1065] dark:text-white outline-none"
          />
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Save Note</span>
          </button>
        </form>

        <div className="lg:col-span-7 space-y-3">
          {notes.map((n) => (
            <div
              key={n.id}
              className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#f3e8ff] dark:bg-[#7c3aed]/25 text-[#7c3aed] dark:text-[#38bdf8] text-[10px] font-extrabold">
                    {n.tag}
                  </span>
                  <h3 className="text-sm font-extrabold text-[#2e1065] dark:text-white">
                    {n.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => persist(notes.filter((x) => x.id !== n.id))}
                  aria-label="Delete note"
                  className="p-1.5 text-slate-400 hover:text-rose-500 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-purple-100/85 leading-relaxed">
                {n.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </NclexWorkspaceFrame>
  );
}

/* ─── 5. Live Events & Webinars ─── */
export function NclexLiveEventsView({ panelSlug }: { panelSlug: NclexPanelSlug }) {
  const storageKey = `nurseford_events_${panelSlug}`;
  const [registered, setRegistered] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setRegistered(JSON.parse(raw));
    } catch {}
  }, [storageKey]);

  const toggleRegister = (id: string) => {
    setRegistered((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      <div>
        <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#7c3aed] dark:text-[#38bdf8] mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Nurse Educator Live Sessions</span>
        </div>
        <h1 className="text-2xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
          Live Events &amp; Review Webinars
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-purple-200/80 mt-0.5">
          Reserve your spot for interactive Q-Bank walkthroughs &amp; 3-Day Live NCLEX reviews.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {LIVE_EVENTS_SCHEDULE.map((evt) => {
          const isReg = !!registered[evt.id];
          return (
            <article
              key={evt.id}
              className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-6 flex flex-col justify-between shadow-xs"
            >
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#e0f2fe] text-[#0284c7] text-[10px] font-extrabold uppercase mb-3">
                  {evt.badge}
                </span>
                <h2 className="text-base font-extrabold text-[#2e1065] dark:text-white leading-snug">
                  {evt.title}
                </h2>
                <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-[#7c3aed] dark:text-[#c084fc]">
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  <span>{evt.cadence}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-purple-100/80 mt-3 leading-relaxed">
                  {evt.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleRegister(evt.id)}
                className={`mt-5 w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  isReg
                    ? "bg-emerald-500 text-white"
                    : "bg-[#2e1065] hover:bg-[#4c1d95] dark:bg-[#7c3aed] text-white"
                }`}
              >
                {isReg ? "Registered ✓" : "Register Free"}
              </button>
            </article>
          );
        })}
      </div>
    </NclexWorkspaceFrame>
  );
}
