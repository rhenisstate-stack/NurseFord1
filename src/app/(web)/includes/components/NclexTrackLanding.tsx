"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Users,
  BookOpen,
  Layers,
  Target,
  Zap,
  Stethoscope,
  GraduationCap,
  Search,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useExamCourses, type DashboardCourse } from "@/lib/hooks/home/useExamCourses";

export type NclexTrackSlug = "nclex-rn" | "nclex-pn";

interface NclexTrackLandingProps {
  track: NclexTrackSlug;
  showTrackSwitcher?: boolean;
  onTrackSwitch?: (track: NclexTrackSlug) => void;
}

const STANDALONE_COURSE_IDS: Record<NclexTrackSlug, string> = {
  "nclex-rn": "8ceb8bea-c04b-4a55-94ba-5d6368bdcaaa",
  "nclex-pn": "3f25e1cf-dc97-4c77-a8be-1c2472dae993",
};

const QUICK_BANKS: Record<
  NclexTrackSlug,
  Array<{ label: string; description: string; href: string; badge: string }>
> = {
  "nclex-rn": [
    {
      label: "NCLEX-RN Practice Exams",
      description: "Full-length timed & tutor mode practice sets",
      href: "/dashboards/nclex-rn/exams/nclex-rn-practice-exams/c05ca275-d7a1-402a-958f-642db853f2df",
      badge: "Q-Bank",
    },
    {
      label: "NCLEX-RN Readiness Assessments",
      description: "Predict High / Very High pass likelihood",
      href: "/dashboards/nclex-rn/exams/nclex-rn-readiness-assessment-tests/243a4f96-c974-4150-9cb5-c46c14723850",
      badge: "Predictor",
    },
    {
      label: "NCLEX-RN Standalone & NGN",
      description: "Topic-focused & unfolding NGN case studies",
      href: "/dashboards/nclex-rn/exams/nclex-rn-standalone-exams/8ceb8bea-c04b-4a55-94ba-5d6368bdcaaa",
      badge: "2026 NGN",
    },
  ],
  "nclex-pn": [
    {
      label: "NCLEX-PN Practice Exams",
      description: "Full-length practical nurse practice sets",
      href: "/dashboards/nclex-pn/exams/nclex-pn-practice-exams/1cb41630-1203-42ae-8844-92afa60eea9b",
      badge: "Q-Bank",
    },
    {
      label: "NCLEX-PN Readiness Assessments",
      description: "Gauge pass readiness & CAT pacing",
      href: "/dashboards/nclex-pn/exams/nclex-pn-readiness-assessment-tests/176de88a-d9de-48d3-a76f-24f1e71f016c",
      badge: "Predictor",
    },
    {
      label: "NCLEX-PN Standalone & NGN",
      description: "Focused PN specialties & NGN items",
      href: "/dashboards/nclex-pn/exams/nclex-pn-standalone-exams/3f25e1cf-dc97-4c77-a8be-1c2472dae993",
      badge: "2026 NGN",
    },
  ],
};

export default function NclexTrackLanding({
  track,
  showTrackSwitcher = false,
  onTrackSwitch,
}: NclexTrackLandingProps) {
  const isRn = track === "nclex-rn";
  const { courses, status, error, examBuilderStats, reload } = useExamCourses(track);

  const [activeCategory, setActiveCategory] = useState<"subject" | "clientNeed">("subject");
  const [searchQuery, setSearchQuery] = useState("");

  const subjectCourses = useMemo(
    () => courses.filter((c) => c.category === "subject"),
    [courses]
  );
  const clientNeedCourses = useMemo(
    () => courses.filter((c) => c.category === "clientNeed"),
    [courses]
  );

  const visibleCourses = useMemo(() => {
    const pool =
      activeCategory === "clientNeed" && clientNeedCourses.length > 0
        ? clientNeedCourses
        : subjectCourses.length > 0
        ? subjectCourses
        : courses;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return pool;
    return pool.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.subCategories?.some((sc) => sc.title.toLowerCase().includes(q))
    );
  }, [activeCategory, clientNeedCourses, subjectCourses, courses, searchQuery]);

  const getCourseHref = (course: DashboardCourse) => {
    if (course.category === "subject" && (course.guidId || course.backendSubjectGuid)) {
      const subId = course.backendSubjectGuid || course.guidId;
      const standaloneId = STANDALONE_COURSE_IDS[track];
      const slug = `${track}-standalone-exams`;
      return `/dashboards/${track}/exams/${slug}/${standaloneId}/exams/${subId}?subjectName=${encodeURIComponent(
        course.title
      )}`;
    }
    return `/dashboards/${track}?action=custom`;
  };

  return (
    <div className="min-h-screen pt-16 sm:pt-[68px]">
      {/* ── Optional Unified Switcher Bar (on /nclex) ── */}
      {showTrackSwitcher && (
        <div className="bg-white dark:bg-[#2e1065] border-b border-purple-100 dark:border-white/10 py-3 px-4">
          <div className="mx-auto max-w-[1440px] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-purple-200">
              Select NCLEX Course Track
            </span>
            <div className="inline-flex p-1 rounded-xl bg-[#f6f3ff] dark:bg-[#2d1261] border border-purple-100 dark:border-white/10">
              <button
                type="button"
                onClick={() => onTrackSwitch?.("nclex-rn")}
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  isRn
                    ? "bg-[#7c3aed] text-white shadow-xs"
                    : "text-slate-600 dark:text-purple-200 hover:text-[#2e1065] dark:hover:text-white"
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>NCLEX-RN®</span>
              </button>
              <button
                type="button"
                onClick={() => onTrackSwitch?.("nclex-pn")}
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  !isRn
                    ? "bg-[#2bb5ea] text-white shadow-xs"
                    : "text-slate-600 dark:text-purple-200 hover:text-[#2e1065] dark:hover:text-white"
                }`}
              >
                <Stethoscope className="w-4 h-4" />
                <span>NCLEX-PN®</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Purple Track Hero Section ── */}
      <section
        className={`relative overflow-hidden py-12 sm:py-16 lg:py-20 transition-colors ${
          isRn
            ? "bg-gradient-to-br from-[#f3e8ff] via-[#f6f3ff] to-[#e0f2fe] dark:from-[#2e1065] dark:via-[#3b0764] dark:to-[#1e0944]"
            : "bg-gradient-to-br from-[#fdf2f8] via-[#faf5ff] to-[#f3e8ff] dark:from-[#2e1065] dark:via-[#3b0764] dark:to-[#1e0944]"
        }`}
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Seal + 2026 Updates + Headline + CTAs */}
            <div className="lg:col-span-6 text-left">
              {/* Seal + Title + 2026 Updates Pill */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-full bg-[#2e1065] text-white flex items-center justify-center shadow-md shrink-0">
                  {isRn ? (
                    <GraduationCap className="w-5 h-5 text-[#c084fc]" />
                  ) : (
                    <Stethoscope className="w-5 h-5 text-[#38bdf8]" />
                  )}
                </div>
                <span className="text-xl sm:text-2xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
                  {isRn ? "NCLEX-RN®" : "NCLEX-PN®"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 dark:bg-white/10 border border-purple-200 dark:border-white/20 text-[#7c3aed] dark:text-[#d8b4fe] text-xs font-semibold italic shadow-2xs">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>With 2026 Updates</span>
                </span>
              </div>

              {/* Main Headline */}
              {isRn ? (
                <h1 className="text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold text-[#2e1065] dark:text-white leading-[1.12] tracking-tight mb-5">
                  Pass the <span className="text-[#7c3aed] dark:text-[#c084fc]">NCLEX-RN</span> the First Time
                </h1>
              ) : (
                <h1 className="text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold text-[#2e1065] dark:text-white leading-[1.12] tracking-tight mb-5">
                  Preparing for the <span className="text-[#2bb5ea]">NCLEX-PN®</span> Just Got Easier
                </h1>
              )}

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-slate-600 dark:text-purple-100/80 leading-relaxed max-w-xl mb-8">
                {isRn
                  ? "Over 1,086,000 nurses trust structured Q-Bank and CAT preparation to get ready for the NCLEX-RN. Personalized study plans, NGN case studies, readiness assessments, and a 98.98% pass rate."
                  : "With a clear three-step approach, we prioritize high-yield clinical judgment, safe medication administration, and LPN/LVN scope mastery to elevate your NCLEX-PN exam results."}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href={`/dashboards/${track}`}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-bold bg-[#7c3aed] hover:bg-[#6d28d9] text-white shadow-lg shadow-[#7c3aed]/25 transition-all active:scale-[0.98]"
                >
                  <span>Open {isRn ? "NCLEX-RN" : "NCLEX-PN"} Q-Bank</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/pages/sample-questions"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-bold bg-[#2bb5ea] hover:bg-[#1a9fd4] text-white shadow-lg shadow-[#2bb5ea]/25 transition-all active:scale-[0.98]"
                >
                  <span>Try Free</span>
                </Link>

                <Link
                  href={`/dashboards/${track}/vista/subscriptions/items`}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-xl text-sm font-bold border border-purple-200 dark:border-white/20 bg-white/80 dark:bg-white/5 hover:border-[#7c3aed] text-[#2e1065] dark:text-white transition-all"
                >
                  <span>View Plans</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Visual Card + Floating Badges */}
            <div className="lg:col-span-6 relative">
              {/* Top Floating Quote Pill */}
              <div className="hidden sm:inline-flex items-center gap-2.5 absolute -top-4 left-4 lg:left-8 z-20 rounded-2xl bg-[#3b0764] text-white px-5 py-3 shadow-xl -rotate-2">
                <span className="text-xs sm:text-sm font-bold italic">
                  {isRn
                    ? '"Built for nurses, by nurses."'
                    : '"Focused LPN/LVN scope & NGN prep."'}
                </span>
              </div>

              <div
                className={`relative rounded-3xl p-4 sm:p-5 shadow-xl ${
                  isRn
                    ? "bg-[#e9d5ff] dark:bg-[#2d1261]"
                    : "bg-[#f3e8ff] dark:bg-[#2d1261]"
                }`}
              >
                <div className="relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden bg-[#2e1065]">
                  <Image
                    src={
                      isRn
                        ? "/images/cards/rn-nursing-core.jpg"
                        : "/images/cards/pn-nursing-core.jpg"
                    }
                    alt={isRn ? "NCLEX-RN Preparation" : "NCLEX-PN Preparation"}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2e1065]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <div>
                      <div className="text-sm font-extrabold">
                        {isRn ? "NCLEX-RN® 2026 Blueprint" : "NCLEX-PN® 2026 Blueprint"}
                      </div>
                      <div className="text-xs text-white/80">
                        Live Backend Q-Bank &amp; CAT Simulator
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#7c3aed] text-white text-xs font-bold">
                      Live
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom-Right Floating Stat Card */}
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-4 right-4 lg:-right-2 z-20 rounded-2xl bg-white/95 dark:bg-[#2d1261]/95 backdrop-blur-md px-4 py-3 shadow-2xl border border-purple-100 dark:border-white/10">
                <span className="w-10 h-10 rounded-full bg-[#f3e8ff] text-[#7c3aed] dark:bg-[#7c3aed]/25 dark:text-[#d8b4fe] flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </span>
                <div className="leading-tight">
                  <div className="text-base font-extrabold text-[#2e1065] dark:text-white">
                    143,000+
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-purple-200">
                    NCLEX Students in 2026
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Live Fetched NCLEX-RN or NCLEX-PN Exam Banks & Subjects ── */}
      <section className="py-12 sm:py-16 bg-white dark:bg-[#1a083b]">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          {/* Quick Exam Banks Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {QUICK_BANKS[track].map((bank) => (
              <Link
                key={bank.href}
                href={bank.href}
                className="group rounded-2xl border border-purple-100 dark:border-white/10 bg-[#f6f3ff] dark:bg-[#2d1261] p-5 hover:border-[#7c3aed] hover:shadow-md transition-all flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#f3e8ff] text-[#7c3aed] mb-2">
                    {bank.badge}
                  </span>
                  <h3 className="text-base font-bold text-[#2e1065] dark:text-white group-hover:text-[#7c3aed] dark:group-hover:text-[#c084fc] transition-colors">
                    {bank.label}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-purple-100/80 mt-1">
                    {bank.description}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-[#7c3aed] dark:text-[#c084fc] shrink-0 group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>

          {/* Section Header + Live Stats + Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-purple-100 dark:border-white/10 pb-5 mb-7">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7c3aed] dark:text-[#c084fc] mb-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Live {isRn ? "NCLEX-RN" : "NCLEX-PN"} Curriculum</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2e1065] dark:text-white">
                {isRn ? "NCLEX-RN®" : "NCLEX-PN®"} Courses &amp; Clinical Subjects
              </h2>
              {examBuilderStats && (
                <p className="text-xs sm:text-sm text-slate-500 dark:text-purple-200 mt-1">
                  Showing {examBuilderStats.totalDomains} {isRn ? "NCLEX-RN" : "NCLEX-PN"} domains •{" "}
                  {examBuilderStats.totalExams} exams •{" "}
                  {examBuilderStats.totalQuestions.toLocaleString()} live questions
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Search inside track */}
              <div className="flex items-center gap-2 rounded-xl border border-purple-100 dark:border-white/15 bg-[#f6f3ff] dark:bg-[#2d1261] px-3 py-2">
                <Search className="w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Filter ${isRn ? "NCLEX-RN" : "NCLEX-PN"} subjects...`}
                  className="bg-transparent text-xs sm:text-sm text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none w-48 sm:w-56"
                />
              </div>

              {/* Tabs: Subject vs Client Needs */}
              {clientNeedCourses.length > 0 && (
                <div className="inline-flex p-1 rounded-xl bg-[#f6f3ff] dark:bg-[#2d1261] border border-purple-100 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setActiveCategory("subject")}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                      activeCategory === "subject"
                        ? "bg-[#7c3aed] text-white shadow-xs"
                        : "text-slate-600 dark:text-purple-200"
                    }`}
                  >
                    By Subject ({subjectCourses.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveCategory("clientNeed")}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                      activeCategory === "clientNeed"
                        ? "bg-[#2bb5ea] text-white shadow-xs"
                        : "text-slate-600 dark:text-purple-200"
                    }`}
                  >
                    Client Needs ({clientNeedCourses.length})
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Loading State */}
          {status === "loading" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-purple-100 dark:border-white/10 bg-white dark:bg-[#2d1261] p-5 animate-pulse space-y-3"
                >
                  <div className="h-4 w-24 bg-purple-100 dark:bg-white/10 rounded" />
                  <div className="h-5 w-3/4 bg-purple-100 dark:bg-white/10 rounded" />
                  <div className="h-4 w-1/2 bg-purple-100 dark:bg-white/10 rounded" />
                </div>
              ))}
            </div>
          )}

          {/* Error State */}
          {status === "error" && (
            <div className="rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-rose-50 dark:bg-rose-950/20 p-8 text-center max-w-lg mx-auto space-y-3">
              <p className="text-sm font-bold text-rose-700 dark:text-rose-300">
                {error || `Unable to load ${isRn ? "NCLEX-RN" : "NCLEX-PN"} courses right now.`}
              </p>
              <button
                type="button"
                onClick={reload}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>
            </div>
          )}

          {/* Live Course Grid */}
          {status === "ready" && visibleCourses.length === 0 && (
            <div className="rounded-2xl border border-dashed border-purple-200 dark:border-white/15 p-10 text-center max-w-lg mx-auto">
              <BookOpen className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-sm font-bold text-[#2e1065] dark:text-white">
                No {isRn ? "NCLEX-RN" : "NCLEX-PN"} courses matched &ldquo;{searchQuery}&rdquo;
              </p>
            </div>
          )}

          {status === "ready" && visibleCourses.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleCourses.map((course) => (
                <Link
                  key={`${course.category}-${course.id}-${course.guidId ?? course.title}`}
                  href={getCourseHref(course)}
                  className="group rounded-2xl border border-purple-100 dark:border-white/10 bg-white dark:bg-[#2d1261] p-5 sm:p-6 shadow-xs hover:shadow-lg hover:border-[#7c3aed] hover:-translate-y-0.5 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          isRn
                            ? "bg-[#f3e8ff] text-[#7c3aed]"
                            : "bg-[#e0f2fe] text-[#0284c7]"
                        }`}
                      >
                        <Layers className="w-3 h-3" />
                        <span>{isRn ? "NCLEX-RN" : "NCLEX-PN"}</span>
                      </span>

                      <span className="text-xs font-semibold text-slate-500 dark:text-purple-200">
                        {course.examCount} {course.examCount === 1 ? "Exam" : "Exams"}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-[#2e1065] dark:text-white group-hover:text-[#7c3aed] dark:group-hover:text-[#c084fc] transition-colors leading-snug mb-2">
                      {course.title}
                    </h3>

                    {course.subCategories && course.subCategories.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {course.subCategories.slice(0, 3).map((sc) => (
                          <span
                            key={sc.id}
                            className="text-[11px] px-2 py-0.5 rounded-md bg-[#f6f3ff] dark:bg-white/10 text-slate-600 dark:text-purple-200 truncate max-w-[160px]"
                          >
                            {sc.title}
                          </span>
                        ))}
                        {course.subCategories.length > 3 && (
                          <span className="text-[11px] px-2 py-0.5 rounded-md bg-[#f6f3ff] dark:bg-white/10 text-slate-500 dark:text-purple-200 font-semibold">
                            +{course.subCategories.length - 3} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="pt-3.5 border-t border-purple-50 dark:border-white/10 flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-600 dark:text-purple-200 inline-flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5 text-[#7c3aed] dark:text-[#c084fc]" />
                      <span>{course.questionCount} Questions</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#7c3aed] dark:text-[#c084fc] group-hover:translate-x-0.5 transition-transform">
                      <span>Practice</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Bottom Custom Test Builder Callout */}
          <div className="mt-10 rounded-2xl bg-gradient-to-r from-[#2e1065] via-[#4c1d95] to-[#3b0764] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span className="w-11 h-11 rounded-full bg-[#7c3aed]/30 text-[#d8b4fe] flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-base sm:text-lg font-extrabold">
                  Build a Custom {isRn ? "NCLEX-RN" : "NCLEX-PN"} CAT or Tutor Test
                </h3>
                <p className="text-xs sm:text-sm text-white/80">
                  Filter by unused questions, difficulty level, and NCSBN Client Needs in your dashboard.
                </p>
              </div>
            </div>
            <Link
              href={`/dashboards/${track}?action=custom`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] border border-white/15 text-white text-sm font-bold shrink-0 transition-all"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Launch Test Builder</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
