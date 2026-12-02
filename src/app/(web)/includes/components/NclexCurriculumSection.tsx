"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Layers,
  Target,
  Search,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { useExamCourses, type DashboardCourse } from "@/lib/hooks/home/useExamCourses";

export type NclexTrackSlug = "nclex-rn" | "nclex-pn";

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
      href: `/dashboards/nclex-rn/exams/nclex-rn-standalone-exams/${STANDALONE_COURSE_IDS["nclex-rn"]}`,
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
      href: `/dashboards/nclex-pn/exams/nclex-pn-standalone-exams/${STANDALONE_COURSE_IDS["nclex-pn"]}`,
      badge: "2026 NGN",
    },
  ],
};

interface NclexCurriculumSectionProps {
  track: NclexTrackSlug;
  surface?: "lavender" | "white";
}

export default function NclexCurriculumSection({
  track,
  surface = "lavender",
}: NclexCurriculumSectionProps) {
  const isRn = track === "nclex-rn";
  const { courses, status, error, examBuilderStats, reload } =
    useExamCourses(track);

  const [activeCategory, setActiveCategory] = useState<"subject" | "clientNeed">(
    "subject"
  );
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
    if (
      course.category === "subject" &&
      (course.guidId || course.backendSubjectGuid)
    ) {
      const subId = course.backendSubjectGuid || course.guidId;
      const standaloneId = STANDALONE_COURSE_IDS[track];
      const slug = `${track}-standalone-exams`;
      return `/dashboards/${track}/exams/${slug}/${standaloneId}/exams/${subId}?subjectName=${encodeURIComponent(
        course.title
      )}`;
    }
    return `/dashboards/${track}?action=custom`;
  };

  const bankCardClass =
    surface === "white"
      ? "bg-[#f6f3ff] dark:bg-[#2d1261]"
      : "bg-white dark:bg-[#2d1261]";
  const filterBarBg =
    surface === "white"
      ? "bg-[#f6f3ff] dark:bg-[#2d1261]"
      : "bg-white dark:bg-[#2d1261]";

  return (
    <section
      className={`py-12 sm:py-16 transition-colors ${
        surface === "white"
          ? "bg-white dark:bg-[#1a083b]"
          : "bg-[#f6f3ff] dark:bg-[#240c4f]"
      }`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Quick Exam Banks Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {QUICK_BANKS[track].map((bank) => (
            <Link
              key={bank.href}
              href={bank.href}
              className={`group rounded-2xl border border-purple-100 dark:border-white/10 ${bankCardClass} p-5 hover:border-[#7c3aed] hover:shadow-md transition-all flex items-center justify-between gap-4`}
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

        {/* Section Header + Live Stats + Search + Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-purple-200/70 dark:border-white/10 pb-5 mb-7">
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
                Showing {examBuilderStats.totalDomains}{" "}
                {isRn ? "NCLEX-RN" : "NCLEX-PN"} domains •{" "}
                {examBuilderStats.totalExams} exams •{" "}
                {examBuilderStats.totalQuestions.toLocaleString()} live questions
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className={`flex items-center gap-2 rounded-xl border border-purple-100 dark:border-white/15 ${filterBarBg} px-3 py-2`}
            >
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Filter ${isRn ? "NCLEX-RN" : "NCLEX-PN"} subjects...`}
                className="bg-transparent text-xs sm:text-sm text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none w-48 sm:w-56"
              />
            </div>

            {clientNeedCourses.length > 0 && (
              <div
                className={`inline-flex p-1 rounded-xl ${filterBarBg} border border-purple-100 dark:border-white/10`}
              >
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
              {error ||
                `Unable to load ${isRn ? "NCLEX-RN" : "NCLEX-PN"} courses right now.`}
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

        {/* Empty Filter State */}
        {status === "ready" && visibleCourses.length === 0 && (
          <div className="rounded-2xl border border-dashed border-purple-200 dark:border-white/15 p-10 text-center max-w-lg mx-auto">
            <BookOpen className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-bold text-[#2e1065] dark:text-white">
              No {isRn ? "NCLEX-RN" : "NCLEX-PN"} courses matched &ldquo;
              {searchQuery}&rdquo;
            </p>
          </div>
        )}

        {/* Live Course Cards Grid */}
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
                Filter by unused questions, difficulty level, and NCSBN Client
                Needs in your dashboard.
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
  );
}
