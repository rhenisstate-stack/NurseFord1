"use client";

import { useState, useEffect, type FormEvent } from "react";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Play,
  Flag,
  Clock,
  Smartphone,
  X,
  ArrowRight,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { submitSupportIssue } from "@/lib/services/auth/supportService";
import { useCurrentSystemUser } from "@/lib/hooks/users/account/current/useCurrentSystemUser";

type ProgramKey = "usmle" | "comlex" | "pance";

interface ProgramConfig {
  key: ProgramKey;
  topLabel: string;
  title: string;
  features: string[];
}

const PROGRAMS: ProgramConfig[] = [
  {
    key: "usmle",
    topLabel: "Prep for USMLE®",
    title: "MD Program",
    features: [
      "Access to the complete library of Preclinical and Clinical content",
      "Comprehensive Step 1 and Step 2 prep resources",
      "600+ whiteboard video lessons",
      "3,000+ illustrated notes pages",
      "3,300+ Q-Bank questions",
      "Essentials courses: Learning How to Learn, Biostatistics, and Food as Medicine",
    ],
  },
  {
    key: "comlex",
    topLabel: "Prep for COMLEX-USA®",
    title: "DO Program",
    features: [
      "Access to the complete library of Preclinical and Clinical content",
      "Level 1 and Level 2 prep resources",
      "OMM content created by DOs specifically for DO students",
      "600+ whiteboard video lessons",
      "3,000+ illustrated notes pages",
      "3,300+ Q-Bank questions",
      "Essentials courses: Learning How to Learn, Biostatistics, and Food as Medicine",
    ],
  },
  {
    key: "pance",
    topLabel: "Prep for PANCE/PANRE®",
    title: "PA Program",
    features: [
      "300+ whiteboard video lessons from our trusted clinical library",
      "1,500+ illustrated note pages",
      "2,800+ Q-Bank questions",
      "Bonus courses: Learning How to Learn, Biostatistics, and Food as Medicine",
    ],
  },
];

const PRICING_TIERS = [
  {
    id: "annual",
    name: "Annual",
    monthlyPrice: "$30",
    billingNote: "$360 billed annually",
    recommended: true,
  },
  {
    id: "6months",
    name: "6 Months",
    monthlyPrice: "$48",
    billingNote: "$288 billed every 6 months",
    recommended: false,
  },
  {
    id: "monthly",
    name: "Monthly",
    monthlyPrice: "$79",
    billingNote: "$79 billed every month",
    recommended: false,
  },
] as const;

const STUDENT_STORIES = [
  {
    id: "yara",
    name: "Yara S.",
    role: "MS3 • USMLE® Step 1 & Step 2",
    quote:
      "Having whiteboard videos, concise illustrated notes, and 3,300+ Q-Bank questions inside one platform saved me hours every week during clerkships.",
    accent: "from-[#2e1065] via-[#4c1d95] to-[#7c3aed]",
  },
  {
    id: "andrew",
    name: "Andrew L.",
    role: "DO Student • COMLEX-USA® Level 1 & 2",
    quote:
      "The integrated OMM lessons paired directly with clinical vignettes finally made board prep click without juggling three different subscriptions.",
    accent: "from-[#1e1b4b] via-[#312e81] to-[#2bb5ea]",
  },
  {
    id: "ome3",
    name: "Rachel M.",
    role: "3rd Year Medical Student",
    quote:
      "Hi! I'm a 3rd year medical student and NurseFordMed kept my internal medicine and surgery shelf scores consistently above benchmark.",
    accent: "from-[#4c1d95] via-[#7c3aed] to-[#db2777]",
  },
  {
    id: "ome4",
    name: "Devon K.",
    role: "MD Graduate • Step 2 CK Passer",
    quote:
      "Hi! I used NurseFordMed to study for Step 2. The high-yield schemas make differentials effortless to recall under timed exam pressure.",
    accent: "from-[#2e1065] via-[#6d28d9] to-[#2bb5ea]",
  },
];

const MEDICAL_FAQS = [
  {
    q: "What is NurseFordMed Exam Prep Solutions?",
    a: "Over a decade of whiteboard clinical teaching philosophy combined with a modern adaptive platform for MD, DO, and PA students. Everything — foundational videos, illustrated notes, and board-style Q-Banks — works together inside one unified exam preparation system.",
  },
  {
    q: "What makes NurseFordMed different from juggling multiple tools?",
    a: "Most students prepare with a patchwork of disconnected subscriptions: videos in one tool, notes in another, and questions elsewhere. NurseFordMed connects every layer in one workflow — Videos teach the concept, Illustrated Notes reinforce it, and Q-Bank items test your clinical application.",
  },
  {
    q: "What exams does NurseFordMed support?",
    a: "NurseFordMed supports major medical and clinical board exams: USMLE® (Step 1 & Step 2) for MD students, COMLEX-USA® (Level 1 & Level 2 with DO-created OMM content) for DO students, and PANCE/PANRE® for Physician Assistant students and practitioners.",
  },
  {
    q: "How do I reach support or get help choosing a plan?",
    a: "Our support team is ready to help via support@nurseford.com or the bottom-right Chat with us widget, and you can sample whiteboard concepts + board questions anytime using the Try Free demo.",
  },
];

const HERO_BULLETS = [
  "Access to the complete library of Preclinical and Clinical content",
  "Comprehensive exam prep resources",
  "600+ whiteboard video lessons",
  "3,000+ illustrated notes pages",
  "3,300+ Q-Bank questions",
  "Essentials courses: Learning How to Learn, Biostatistics, and Food as Medicine included",
];

const DEMO_COUNTRY_CODES = ["+1", "+44", "+254", "+234", "+91", "+61"];

const Q_OPTIONS = [
  { key: "A", text: "Immediate packed RBC & platelet transfusion alone", pct: "6%" },
  { key: "B", text: "Hypocellular bone marrow with adipose infiltration", pct: "81%", correct: true },
  { key: "C", text: "Hypercellular marrow with ringed sideroblasts", pct: "7%" },
  { key: "D", text: "Myelofibrosis with teardrop poikilocytes", pct: "4%" },
  { key: "E", text: "Auer rod blasts > 20% on peripheral smear", pct: "2%" },
];

export default function MedicalPrepView() {
  const { user } = useCurrentSystemUser();
  const [selectedProgram, setSelectedProgram] = useState<ProgramKey>("usmle");
  const [storyOffset, setStoryOffset] = useState(0);
  const [activeStoryQuote, setActiveStoryQuote] = useState<string | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Interactive Laptop Q-Bank Mockup State
  const [selectedChoice, setSelectedChoice] = useState<string>("B");
  const [answerRevealed, setAnswerRevealed] = useState(true);

  // Try Free (#demo) Modal State
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoName, setDemoName] = useState("");
  const [demoEmail, setDemoEmail] = useState("");
  const [demoCountryCode, setDemoCountryCode] = useState("+1");
  const [demoPhone, setDemoPhone] = useState("");
  const [demoCourse, setDemoCourse] = useState<"USMLE®" | "COMLEX-USA®" | "PANCE/PANRE®">(
    "USMLE®"
  );
  const [demoSubmitting, setDemoSubmitting] = useState(false);
  const [demoError, setDemoError] = useState("");
  const [demoSuccess, setDemoSuccess] = useState(false);

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === "#demo") {
        setDemoOpen(true);
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    if (user?.email && !demoEmail) {
      setDemoEmail(user.email);
    }
  }, [user?.email, demoEmail]);

  const activeProgram =
    PROGRAMS.find((p) => p.key === selectedProgram) ?? PROGRAMS[0];
  const visibleStories = STUDENT_STORIES.slice(storyOffset, storyOffset + 3);
  const canPrevStory = storyOffset > 0;
  const canNextStory = storyOffset + 3 < STUDENT_STORIES.length;

  const handleDemoSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (demoSubmitting) return;
    setDemoError("");

    if (!demoName.trim() || !demoEmail.trim()) {
      setDemoError("Please fill in your name and email address.");
      return;
    }

    setDemoSubmitting(true);
    try {
      const cleanDigits = demoPhone.trim().replace(/[\s()-]/g, "");
      const formattedPhone = cleanDigits ? `${demoCountryCode}${cleanDigits}` : "";

      const response = await submitSupportIssue({
        userGuidId: user?.guidId,
        userName: demoName.trim(),
        email: demoEmail.trim(),
        phone: formattedPhone,
        category: "medical-demo-request",
        title: `Medical Demo Request (${demoCourse})`,
        message: `Requested NurseFordMed interactive demo for ${demoCourse}.`,
      });

      if (response.error) {
        setDemoError(response.error);
        return;
      }
      setDemoSuccess(true);
    } catch (err: unknown) {
      setDemoError(
        err instanceof Error ? err.message : "Unable to start demo request right now."
      );
    } finally {
      setDemoSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-16 sm:pt-[68px] bg-white dark:bg-[#1a083b] transition-colors">
      {/* ── 1. Split Hero (Matches doctors.archerreview.com Hero + Laptop Mockup) ── */}
      <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20 bg-[#fdf8f1] dark:from-[#2e1065] dark:via-[#240c4f] dark:to-[#1a083b] dark:bg-gradient-to-br">
        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy, 6 Bullets & Dual CTAs */}
            <div className="lg:col-span-6 text-left">
              <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight leading-[1.12] mb-1.5">
                <span className="text-slate-400 dark:text-purple-200/75 font-bold">
                  NurseFord
                </span>
                <span className="text-[#2bb5ea]">Med</span>{" "}
                <span className="text-[#0e1633] dark:text-white">
                  Exam Prep Solutions
                </span>
              </h1>

              <p className="text-sm sm:text-base italic font-medium text-slate-500 dark:text-purple-200/80 mb-5">
                Powered by NurseFord
              </p>

              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0e1633] dark:text-white leading-snug mb-3.5">
                Built by doctors, Trusted by students.
              </h2>

              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-purple-100/85 leading-relaxed mb-5">
                Welcome to the new NurseFordMed, built for medical school excellence. Trusted clinical
                education designed for MD, DO, and PA students — now an all-in-one exam prep
                solution!
              </p>

              <p className="text-xs sm:text-sm font-bold text-[#0e1633] dark:text-[#c084fc] mb-3">
                Everything you need, nothing you don&apos;t. Our MD and DO program subscriptions
                include:
              </p>

              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-purple-100/90 mb-8">
                {HERO_BULLETS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#7c3aed] dark:text-[#c084fc] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#medical-programs"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-bold bg-[#7c3aed] hover:bg-[#6d28d9] text-white shadow-lg shadow-[#7c3aed]/25 transition-all active:scale-[0.98]"
                >
                  <span>Get Started with NurseFordMed</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setDemoSuccess(false);
                    setDemoOpen(true);
                  }}
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-sm sm:text-base font-bold bg-[#2bb5ea] hover:bg-[#1a9fd4] text-white shadow-lg shadow-[#2bb5ea]/25 transition-all active:scale-[0.98] cursor-pointer"
                >
                  Try Free
                </button>
              </div>
            </div>

            {/* Right Column: Laptop Q-Bank Frame + Floating Correct Breakdown Card */}
            <div className="lg:col-span-6 relative pb-10 sm:pb-12">
              <div className="rounded-t-2xl border-4 border-[#1e1b4b] bg-white dark:bg-[#2d1261] shadow-2xl overflow-hidden">
                {/* Q-Bank Window Top Bar */}
                <div className="bg-[#1e1b4b] text-white px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
                  <div className="flex items-center gap-2 font-bold">
                    <span>Item 35 of 40</span>
                    <span className="text-white/50">|</span>
                    <span className="text-sky-300">QID: 27183</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-white/85">
                    <span className="inline-flex items-center gap-1">
                      <Flag className="w-3 h-3 text-amber-400" />
                      <span>Mark</span>
                    </span>
                    <span>Lab Values</span>
                    <span>Notes</span>
                  </div>
                </div>

                {/* Inner Q-Bank Split (Navigator Strip + Vignette + Petechiae Visual) */}
                <div className="grid grid-cols-12 min-h-[260px]">
                  {/* Left Item Rail */}
                  <div className="col-span-2 bg-[#f3e8ff]/70 dark:bg-[#1a083b] border-r border-purple-100 dark:border-white/10 py-2 flex flex-col items-center gap-1 text-[10px] font-bold">
                    {[31, 32, 33, 34, 35, 36, 37, 38].map((num) => (
                      <span
                        key={num}
                        className={`w-7 py-0.5 rounded text-center ${
                          num === 35
                            ? "bg-[#7c3aed] text-white"
                            : "text-slate-500 dark:text-purple-200/70"
                        }`}
                      >
                        {num}
                      </span>
                    ))}
                  </div>

                  {/* Center Vignette */}
                  <div className="col-span-10 p-3.5 sm:p-4 space-y-2.5">
                    <div className="flex items-center justify-between text-[10px] text-slate-400">
                      <span>Hematology • Pancytopenia Workup</span>
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Clock className="w-3 h-3" />
                        <span>01:23:15</span>
                      </span>
                    </div>

                    <p className="text-[11px] sm:text-xs font-medium text-[#0e1633] dark:text-white leading-relaxed">
                      A 24-year-old man presents with progressive fatigue, mucosal bleeding, and
                      diffuse petechiae 6 weeks after initiating chloramphenicol. CBC shows Hb 7.2
                      g/dL, WBC 1,400/mm³, platelets 18,000/mm³. Which marrow finding is expected?
                    </p>

                    <div className="space-y-1">
                      {Q_OPTIONS.map((opt) => {
                        const active = selectedChoice === opt.key;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => setSelectedChoice(opt.key)}
                            className={`w-full text-left px-2.5 py-1.5 rounded-lg border text-[11px] flex items-center gap-2 transition-colors cursor-pointer ${
                              active
                                ? "border-[#7c3aed] bg-[#f6f3ff] dark:bg-[#7c3aed]/25 text-[#2e1065] dark:text-white font-semibold"
                                : "border-slate-200 dark:border-white/10 text-slate-600 dark:text-purple-100/80"
                            }`}
                          >
                            <span className="font-mono font-bold">{opt.key}.</span>
                            <span className="truncate">{opt.text}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="pt-1 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setAnswerRevealed((prev) => !prev)}
                        className="px-3 py-1 rounded-lg bg-[#2bb5ea] hover:bg-[#1a9fd4] text-white text-[10.5px] font-bold cursor-pointer"
                      >
                        {answerRevealed ? "Hide Answer" : "Reveal Answer"}
                      </button>
                      <span className="text-[10px] font-bold text-slate-300 dark:text-white/25 tracking-wider">
                        NurseFordMed
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Laptop Hinge Base */}
              <div className="h-3 mx-3 rounded-b-xl bg-gradient-to-b from-slate-300 to-slate-400 dark:from-slate-600 dark:to-slate-800 shadow-md" />

              {/* Overlapping Floating Correct Answer Breakdown Card */}
              {answerRevealed && (
                <div className="hidden sm:block absolute bottom-0 right-2 sm:right-4 w-[285px] rounded-2xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/15 p-3.5 shadow-2xl">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold text-[#0e1633] dark:text-white truncate">
                      Expected Marrow Histology
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold">
                      Correct
                    </span>
                  </div>
                  <div className="space-y-1.5 text-[10.5px]">
                    <div className="rounded-lg bg-emerald-50 dark:bg-emerald-500/20 px-2.5 py-1.5 flex items-center justify-between text-emerald-800 dark:text-emerald-200 font-bold">
                      <span className="truncate">B. Hypocellular w/ adipose</span>
                      <span>81%</span>
                    </div>
                    <div className="rounded-lg bg-slate-50 dark:bg-white/5 px-2.5 py-1 flex items-center justify-between text-slate-500 dark:text-purple-200">
                      <span className="truncate">C. Ringed sideroblasts</span>
                      <span>7%</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Our Successful Students (3-Up Carousel on Pure White) ── */}
      <section className="py-14 sm:py-18 bg-white dark:bg-[#1a083b] transition-colors">
        <div className="mx-auto w-full max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-extrabold text-[#0e1633] dark:text-white tracking-tight">
              Our Successful Students
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-purple-100/80 mt-2">
              Hear firsthand from students how NurseFordMed supports your medical education journey
            </p>
          </div>

          <div className="relative">
            <button
              type="button"
              disabled={!canPrevStory}
              onClick={() => setStoryOffset((prev) => Math.max(0, prev - 1))}
              aria-label="Previous testimonial"
              className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/20 shadow-lg items-center justify-center text-[#2e1065] dark:text-white disabled:opacity-35 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {visibleStories.map((story) => {
                const isExpanded = activeStoryQuote === story.id;
                return (
                  <article
                    key={story.id}
                    className={`group relative rounded-2xl overflow-hidden bg-gradient-to-br ${story.accent} text-white shadow-lg min-h-[290px] p-6 flex flex-col justify-between`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-[11px] font-bold">
                        {story.role}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveStoryQuote(isExpanded ? null : story.id)
                        }
                        aria-label={`Play story from ${story.name}`}
                        className="w-11 h-11 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center transition-all cursor-pointer"
                      >
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </button>
                    </div>

                    <div className="space-y-3 pt-6">
                      <p className="text-sm sm:text-[15px] font-medium leading-relaxed text-white/95">
                        &ldquo;{story.quote}&rdquo;
                      </p>
                      <div className="pt-2 border-t border-white/15 flex items-center justify-between">
                        <span className="font-extrabold text-sm">{story.name}</span>
                        <span className="text-[11px] text-white/80 font-semibold">
                          Verified Student
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <button
              type="button"
              disabled={!canNextStory}
              onClick={() =>
                setStoryOffset((prev) =>
                  Math.min(STUDENT_STORIES.length - 3, prev + 1)
                )
              }
              aria-label="Next testimonial"
              className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/20 shadow-lg items-center justify-center text-[#2e1065] dark:text-white disabled:opacity-35 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="flex md:hidden justify-center gap-3 mt-5">
              <button
                type="button"
                disabled={!canPrevStory}
                onClick={() => setStoryOffset((prev) => Math.max(0, prev - 1))}
                className="px-4 py-2 rounded-full border border-purple-200 text-xs font-bold disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={!canNextStory}
                onClick={() =>
                  setStoryOffset((prev) =>
                    Math.min(STUDENT_STORIES.length - 3, prev + 1)
                  )
                }
                className="px-4 py-2 rounded-full border border-purple-200 text-xs font-bold disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Programs & Pricing Section (#medical-programs on Cream Surface) ── */}
      <section
        id="medical-programs"
        className="py-14 sm:py-20 bg-[#fdf8f1] dark:bg-[#240c4f] transition-colors scroll-mt-20"
      >
        <div className="mx-auto w-full max-w-[1260px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.4rem] font-extrabold text-[#0e1633] dark:text-white tracking-tight">
              Your All-In-One Solution for Medical Exam Success
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-purple-100/80 mt-3 leading-relaxed">
              Stop piecing together your study plan and start mastering medical concepts.
              NurseFordMed gives you a complete, physician-built path from foundational knowledge
              to exam-ready confidence, built for the way medicine is actually learned.
            </p>
          </div>

          <div className="rounded-3xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/15 p-5 sm:p-8 shadow-xl">
            {/* 3 Program Tabs */}
            <div
              role="tablist"
              aria-label="Medical Program Tracks"
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8"
            >
              {PROGRAMS.map((prog) => {
                const active = prog.key === selectedProgram;
                return (
                  <button
                    key={prog.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedProgram(prog.key)}
                    className={`text-left rounded-2xl px-5 py-4 transition-all cursor-pointer border-b-[5px] ${
                      active
                        ? "bg-[#f6f3ff] dark:bg-[#7c3aed]/25 border-b-[#7c3aed] dark:border-b-[#c084fc] shadow-sm"
                        : "bg-slate-100/80 dark:bg-white/5 border-b-transparent hover:bg-slate-100 dark:hover:bg-white/10"
                    }`}
                  >
                    <div className="text-[11px] font-bold text-[#7c3aed] dark:text-[#c084fc] uppercase tracking-wider">
                      {prog.topLabel}
                    </div>
                    <div className="text-base sm:text-lg font-extrabold text-[#0e1633] dark:text-white mt-0.5">
                      {prog.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* 3 Pricing Tier Cards for Active Program */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {PRICING_TIERS.map((tier) => (
                <article
                  key={`${activeProgram.key}-${tier.id}`}
                  className={`relative overflow-hidden rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all ${
                    tier.recommended
                      ? "border-2 border-[#2bb5ea] bg-white dark:bg-[#1e0b42] shadow-lg"
                      : "border border-purple-100 dark:border-white/15 bg-[#faf8ff]/70 dark:bg-[#1a083b]/60"
                  }`}
                >
                  {tier.recommended && (
                    <span className="absolute top-3.5 -right-9 w-36 rotate-45 bg-gradient-to-r from-[#ff7f22] to-[#ffda55] text-[#2e1065] text-[10px] font-extrabold uppercase tracking-wider py-1 text-center shadow-sm">
                      Recommended
                    </span>
                  )}

                  <div>
                    <div className="text-sm font-bold text-slate-500 dark:text-purple-200 uppercase tracking-wider">
                      {tier.name}
                    </div>

                    <div className="mt-2 flex items-baseline gap-1.5">
                      <span className="text-3xl sm:text-4xl font-extrabold text-[#2bb5ea]">
                        {tier.monthlyPrice}
                      </span>
                      <span className="text-xs font-bold text-slate-500 dark:text-purple-200">
                        / month
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-slate-500 dark:text-purple-200/80 mt-1 mb-5">
                      {tier.billingNote}
                    </p>

                    <Link
                      href={`/dashboards/nclex-rn/vista/subscriptions/items?track=${activeProgram.key}&billing=${tier.id}`}
                      className="w-full inline-flex items-center justify-center py-3 px-4 rounded-xl bg-[#2bb5ea] hover:bg-[#1a9fd4] text-white text-sm font-bold shadow-sm transition-all mb-6"
                    >
                      Subscribe Now
                    </Link>

                    <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-600 dark:text-purple-100/90">
                      {activeProgram.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#7c3aed] dark:text-[#c084fc] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Frequently Asked Questions (White Background, Single-Open Accordion) ── */}
      <section className="py-14 sm:py-18 bg-white dark:bg-[#1a083b] transition-colors">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0e1633] dark:text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-500 dark:text-purple-200/80 mt-2">
              Need Answers? Find them here...
            </p>
          </div>

          <div className="space-y-3">
            {MEDICAL_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl transition-all ${
                    isOpen
                      ? "bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/15 shadow-lg p-5 sm:p-6"
                      : "border-b border-purple-100 dark:border-white/10 px-4 py-4"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span
                      className={`text-sm sm:text-base font-bold transition-colors ${
                        isOpen
                          ? "text-[#7c3aed] dark:text-[#c084fc]"
                          : "text-[#0e1633] dark:text-white"
                      }`}
                    >
                      {faq.q}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#7c3aed] text-white"
                          : "bg-[#f3e8ff] dark:bg-white/10 text-[#7c3aed] dark:text-[#c084fc]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-purple-100/85 leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. Mobile App Banner (Above Global Minimal Footer) ── */}
      <section className="pb-16 pt-4 bg-white dark:bg-[#1a083b] transition-colors">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#2e1065] via-[#3b1c7a] to-[#1e1b4b] p-7 sm:p-12 text-white shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Dual Phone Mockups */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3 items-center">
              <div className="-rotate-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-3.5 space-y-2">
                <div className="text-[10px] font-bold text-[#38bdf8]">
                  1 of 50 · Tutorial
                </div>
                <div className="text-[11px] font-bold leading-snug">
                  QID: 6386 • Step 2 CK Acute Care
                </div>
                <div className="space-y-1">
                  <div className="h-4 rounded bg-white/15" />
                  <div className="h-4 rounded bg-emerald-400/35 border border-emerald-300/40" />
                  <div className="h-4 rounded bg-white/10" />
                </div>
              </div>

              <div className="rounded-2xl bg-white/95 text-[#2e1065] p-3.5 shadow-xl space-y-2">
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#7c3aed]">
                  Preclinical Foundations
                </div>
                {[
                  { label: "General Physiology", pct: "63%", w: "w-[63%]" },
                  { label: "Biochemistry", pct: "48%", w: "w-[48%]" },
                  { label: "Antibacterials", pct: "82%", w: "w-[82%]" },
                ].map((mod) => (
                  <div key={mod.label} className="space-y-0.5">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span>{mod.label}</span>
                      <span>{mod.pct}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-purple-100 overflow-hidden">
                      <div className={`h-full ${mod.w} bg-[#7c3aed] rounded-full`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right App Copy + Store Badges */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-[#38bdf8] text-xs font-bold">
                <Smartphone className="w-3.5 h-3.5" />
                <span>Mobile Companion</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                NurseFordMed Mobile App
              </h3>

              <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed max-w-xl">
                Get ready to study smarter, wherever you are. Our mobile app brings powerful
                Medical exam prep right to your fingertips — anytime, anywhere.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/auth/register"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-purple-50 text-[#2e1065] text-xs sm:text-sm font-extrabold shadow-md transition-all"
                >
                  <span>GET IT ON Google Play</span>
                </Link>
                <Link
                  href="/dashboards/nclex-rn"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#111827] hover:bg-black border border-white/20 text-white text-xs sm:text-sm font-extrabold transition-all"
                >
                  <span>Available on App Store</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Try Free (#demo) Interactive Modal ── */}
      {demoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Try Free Medical Demo"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0e1633]/65 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-md rounded-3xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/15 p-6 sm:p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setDemoOpen(false)}
              aria-label="Close demo modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 flex items-center justify-center text-slate-500 dark:text-purple-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg sm:text-xl font-extrabold text-[#0e1633] dark:text-white pr-8 leading-snug">
              Explore whiteboard-style videos and high-yield questions
            </h3>

            {demoSuccess ? (
              <div className="mt-5 rounded-2xl border border-emerald-200 dark:border-emerald-400/25 bg-emerald-50/70 dark:bg-emerald-500/15 p-5 text-center space-y-3">
                <CheckCircle2 className="w-9 h-9 text-emerald-600 dark:text-emerald-300 mx-auto" />
                <p className="text-sm font-bold text-[#0e1633] dark:text-white">
                  Demo Access Ready for {demoCourse}!
                </p>
                <p className="text-xs text-slate-600 dark:text-purple-100/80">
                  We registered {demoEmail}. Launch our clinical practice workbench below.
                </p>
                <Link
                  href="/pages/sample-questions"
                  onClick={() => setDemoOpen(false)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold transition-colors"
                >
                  <span>Start Practice Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              <form onSubmit={handleDemoSubmit} className="mt-5 space-y-3.5">
                <input
                  type="text"
                  required
                  value={demoName}
                  onChange={(e) => setDemoName(e.target.value)}
                  placeholder="Enter Name*"
                  className="w-full rounded-xl border border-purple-200 dark:border-white/15 bg-[#f8f6ff] dark:bg-[#1e0b42] px-4 py-2.5 text-sm text-[#0e1633] dark:text-white outline-none focus:border-[#7c3aed]"
                />
                <input
                  type="email"
                  required
                  value={demoEmail}
                  onChange={(e) => setDemoEmail(e.target.value)}
                  placeholder="Enter Email ID*"
                  className="w-full rounded-xl border border-purple-200 dark:border-white/15 bg-[#f8f6ff] dark:bg-[#1e0b42] px-4 py-2.5 text-sm text-[#0e1633] dark:text-white outline-none focus:border-[#7c3aed]"
                />
                <div className="flex gap-2">
                  <select
                    value={demoCountryCode}
                    onChange={(e) => setDemoCountryCode(e.target.value)}
                    className="w-24 rounded-xl border border-purple-200 dark:border-white/15 bg-[#f8f6ff] dark:bg-[#1e0b42] px-2.5 py-2.5 text-sm text-[#0e1633] dark:text-white outline-none"
                  >
                    {DEMO_COUNTRY_CODES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    required
                    value={demoPhone}
                    onChange={(e) => setDemoPhone(e.target.value)}
                    placeholder="Contact Number*"
                    className="flex-1 rounded-xl border border-purple-200 dark:border-white/15 bg-[#f8f6ff] dark:bg-[#1e0b42] px-4 py-2.5 text-sm text-[#0e1633] dark:text-white outline-none focus:border-[#7c3aed]"
                  />
                </div>

                <div>
                  <div className="text-xs font-bold text-[#0e1633] dark:text-purple-200 mb-2">
                    Choose your Course for Demo*
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(["USMLE®", "COMLEX-USA®", "PANCE/PANRE®"] as const).map(
                      (c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setDemoCourse(c)}
                          className={`py-2 px-2 rounded-xl border text-[11px] font-bold transition-all cursor-pointer ${
                            demoCourse === c
                              ? "border-[#7c3aed] bg-[#7c3aed] text-white"
                              : "border-purple-200 dark:border-white/15 text-[#0e1633] dark:text-purple-100"
                          }`}
                        >
                          {c}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {demoError && (
                  <div className="flex items-start gap-2 rounded-xl bg-rose-50 dark:bg-rose-500/15 px-3 py-2 text-xs text-rose-700 dark:text-rose-200">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{demoError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={demoSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#2bb5ea] hover:bg-[#1a9fd4] text-white text-sm font-bold shadow-md transition-all cursor-pointer"
                >
                  {demoSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Preparing Demo...</span>
                    </>
                  ) : (
                    <>
                      <span>Access Demo</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-center text-slate-400">
                  By trying our demo, you agree to the{" "}
                  <Link href="/pages/terms" className="underline">
                    Terms &amp; Conditions
                  </Link>{" "}
                  and{" "}
                  <Link href="/pages/privacy-policy" className="underline">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
