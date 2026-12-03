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
  Bookmark,
  Lock,
  Play,
  Headphones,
  FileText,
  Search,
  X,
  SquarePen,
} from "lucide-react";
import NclexWorkspaceFrame from "./NclexWorkspaceFrame";
import {
  CONTENT_VIDEOS,
  CONTENT_PODCASTS,
  CONTENT_DOCUMENTS,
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

/* ─── 2. Content Library (Archer-style Videos + Podcasts + Documents) ─── */
type LibraryModalItem = {
  id: string;
  kind: "Video Lesson" | "Podcast" | "Document";
  title: string;
  subtitle: string;
  summary: string;
  keyTakeaways: string[];
};

export function NclexContentLibraryView({ panelSlug }: { panelSlug: NclexPanelSlug }) {
  const trackLabel = panelSlug === "nclex-rn" ? "NCLEX-RN" : "NCLEX-PN";
  const storageDoneKey = `nurseford_lessons_done_${panelSlug}`;
  const storageBookmarkKey = `nurseford_library_bookmarks_${panelSlug}`;

  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<
    "all" | "videos" | "podcasts" | "documents" | "bookmarked"
  >("all");
  const [showAllPodcasts, setShowAllPodcasts] = useState(false);
  const [showAllDocuments, setShowAllDocuments] = useState(false);
  const [showAllVideos, setShowAllVideos] = useState(false);
  const [previewItem, setPreviewItem] = useState<LibraryModalItem | null>(null);

  useEffect(() => {
    try {
      const doneRaw = localStorage.getItem(storageDoneKey);
      if (doneRaw) setCompleted(JSON.parse(doneRaw));
      const bmRaw = localStorage.getItem(storageBookmarkKey);
      if (bmRaw) setBookmarks(JSON.parse(bmRaw));
    } catch {}
  }, [storageDoneKey, storageBookmarkKey]);

  const toggleDone = (id: string) => {
    setCompleted((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(storageDoneKey, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(storageBookmarkKey, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const q = searchQuery.trim().toLowerCase();
  const matchesFilter = (id: string, title: string, sub: string) => {
    const matchesSearch =
      !q || title.toLowerCase().includes(q) || sub.toLowerCase().includes(q);
    const matchesBm = activeFilter !== "bookmarked" || !!bookmarks[id];
    return matchesSearch && matchesBm;
  };

  const filteredVideos = CONTENT_VIDEOS.filter((v) =>
    matchesFilter(v.id, v.title, v.category)
  );
  const visibleVideos = showAllVideos ? filteredVideos : filteredVideos.slice(0, 4);

  const filteredPodcasts = CONTENT_PODCASTS.filter((p) =>
    matchesFilter(p.id, p.title, p.category)
  );
  const visiblePodcasts =
    showAllPodcasts || activeFilter === "podcasts"
      ? filteredPodcasts
      : filteredPodcasts.slice(0, 4);

  const filteredDocuments = CONTENT_DOCUMENTS.filter((d) =>
    matchesFilter(d.id, d.title, d.clientNeed)
  );
  const visibleDocuments =
    showAllDocuments || activeFilter === "documents"
      ? filteredDocuments
      : filteredDocuments.slice(0, 4);

  const showVideosSection =
    activeFilter === "all" || activeFilter === "videos" || activeFilter === "bookmarked";
  const showPodcastsSection =
    activeFilter === "all" || activeFilter === "podcasts" || activeFilter === "bookmarked";
  const showDocumentsSection =
    activeFilter === "all" || activeFilter === "documents" || activeFilter === "bookmarked";

  const bookmarkedCount = Object.values(bookmarks).filter(Boolean).length;

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      {/* Breadcrumb + Heading + Search & Tabs */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Link
              href={`/dashboards/${panelSlug}`}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-purple-200/80 hover:text-[#7c3aed] mb-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{trackLabel}</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
              Content Library
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-purple-200/80 mt-0.5">
              On-demand video lessons, clinical podcasts &amp; downloadable study documents.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search lessons, podcasts, docs..."
              className="w-full rounded-xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] pl-9 pr-3.5 py-2 text-xs sm:text-sm text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none focus:border-[#7c3aed]"
            />
          </div>
        </div>

        <div className="border-b border-slate-200 dark:border-white/10 flex flex-wrap items-center gap-5">
          {(
            [
              { key: "all", label: "All Resources" },
              { key: "videos", label: "Video Lessons" },
              { key: "podcasts", label: "Podcasts (84)" },
              { key: "documents", label: "Documents (1,763)" },
              { key: "bookmarked", label: `Bookmarked (${bookmarkedCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveFilter(tab.key)}
              className={`pb-2.5 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                activeFilter === tab.key
                  ? "border-[#2e1065] dark:border-[#c084fc] text-[#2e1065] dark:text-white"
                  : "border-transparent text-slate-500 dark:text-purple-200/70 hover:text-[#2e1065]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Video Lessons 4-Card Row */}
      {showVideosSection && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <h2 className="text-base sm:text-lg font-extrabold text-[#2e1065] dark:text-white">
                Video Lessons
              </h2>
              <span className="text-xs font-bold text-slate-400">
                {CONTENT_VIDEOS.length}
              </span>
            </div>
            {filteredVideos.length > 4 && (
              <button
                type="button"
                onClick={() => setShowAllVideos((prev) => !prev)}
                className="inline-flex items-center gap-0.5 text-xs font-bold text-[#0284c7] dark:text-[#38bdf8] hover:underline cursor-pointer"
              >
                <span>
                  {showAllVideos
                    ? "Show top 4 videos"
                    : `See all ${filteredVideos.length} videos`}
                </span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {visibleVideos.length === 0 ? (
            <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-6 text-center text-xs text-slate-500 dark:text-purple-200/75">
              No video lessons match your current filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {visibleVideos.map((video) => {
                const isSaved = !!bookmarks[video.id];
                const isDone = !!completed[video.id];
                return (
                  <div
                    key={video.id}
                    className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] overflow-hidden shadow-xs hover:shadow-md hover:border-[#7c3aed]/40 transition-all flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewItem({
                          id: video.id,
                          kind: "Video Lesson",
                          title: video.title,
                          subtitle: `${video.category} • ${video.duration}`,
                          summary: video.summary,
                          keyTakeaways: video.keyTakeaways,
                        })
                      }
                      className="text-left cursor-pointer group"
                    >
                      {/* Slide-style thumbnail preview matching Archer */}
                      <div className="relative aspect-[16/9] bg-gradient-to-br from-[#f5f3ff] via-[#eef2ff] to-[#e0f2fe] dark:from-[#2d1261] dark:via-[#24104e] dark:to-[#170936] p-3.5 border-b border-slate-100 dark:border-white/10 flex flex-col justify-between overflow-hidden">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-white/90 dark:bg-white/10 text-[9px] font-extrabold tracking-wider text-[#7c3aed] dark:text-[#38bdf8] border border-purple-100 dark:border-white/15">
                            {video.slideTag}
                          </span>
                          {isDone && (
                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[9px] font-bold">
                              <Check className="w-2.5 h-2.5" />
                              Done
                            </span>
                          )}
                        </div>

                        <div className="space-y-1 my-auto py-1">
                          <div className="text-[11px] font-extrabold text-[#2e1065] dark:text-white leading-tight line-clamp-1">
                            {video.slideHeading}
                          </div>
                          <ul className="space-y-0.5 text-[9.5px] text-slate-600 dark:text-purple-200/80">
                            {video.slideBullets.map((b) => (
                              <li key={b} className="truncate">
                                • {b}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <span className="absolute right-2.5 bottom-2.5 px-2 py-0.5 rounded-md bg-[#1e1b4b]/85 text-white text-[10px] font-bold">
                          {video.duration}
                        </span>

                        <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute inset-0 bg-[#2e1065]/15 flex items-center justify-center">
                          <span className="w-9 h-9 rounded-full bg-[#2e1065] text-white flex items-center justify-center shadow-lg">
                            <Play className="w-4 h-4 fill-current ml-0.5" />
                          </span>
                        </span>
                      </div>
                    </button>

                    <div className="p-3.5 flex items-start justify-between gap-2 flex-1">
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewItem({
                            id: video.id,
                            kind: "Video Lesson",
                            title: video.title,
                            subtitle: `${video.category} • ${video.duration}`,
                            summary: video.summary,
                            keyTakeaways: video.keyTakeaways,
                          })
                        }
                        className="text-left min-w-0 cursor-pointer"
                      >
                        <div className="text-xs sm:text-sm font-extrabold text-[#2e1065] dark:text-white leading-snug hover:text-[#7c3aed] transition-colors">
                          {video.title}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-purple-200/75 mt-1">
                          {video.category}
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleBookmark(video.id)}
                        aria-label={`Bookmark ${video.title}`}
                        className={`p-1 rounded-lg transition-colors cursor-pointer shrink-0 ${
                          isSaved
                            ? "text-[#7c3aed] dark:text-[#38bdf8]"
                            : "text-slate-400 hover:text-[#2e1065] dark:hover:text-white"
                        }`}
                      >
                        <Bookmark
                          className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`}
                        />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* 2. Two-Column Podcasts (Left) + Documents (Right) */}
      {(showPodcastsSection || showDocumentsSection) && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Podcasts 84 */}
          {showPodcastsSection && (
            <section className="lg:col-span-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <h2 className="text-base sm:text-lg font-extrabold text-[#2e1065] dark:text-white">
                    Podcasts
                  </h2>
                  <span className="text-xs font-bold text-slate-400">84</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllPodcasts((prev) => !prev)}
                  className="inline-flex items-center gap-0.5 text-xs font-bold text-[#0284c7] dark:text-[#38bdf8] hover:underline cursor-pointer"
                >
                  <span>
                    {showAllPodcasts ? "Show fewer episodes" : "See all 84 episodes"}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {visiblePodcasts.length === 0 ? (
                <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-6 text-center text-xs text-slate-500">
                  No matching podcast episodes found.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {visiblePodcasts.map((pod) => {
                    const isSaved = !!bookmarks[pod.id];
                    return (
                      <div
                        key={pod.id}
                        className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] px-3.5 py-3 flex items-center justify-between gap-3 shadow-xs hover:border-[#7c3aed]/40 transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewItem({
                              id: pod.id,
                              kind: "Podcast",
                              title: pod.title,
                              subtitle: `${pod.duration} • ${pod.category}`,
                              summary: pod.summary,
                              keyTakeaways: pod.keyTakeaways,
                            })
                          }
                          className="flex items-center gap-3.5 min-w-0 flex-1 text-left cursor-pointer group"
                        >
                          {/* Clinical Podcast Square Artwork */}
                          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#2bb5ea] via-[#6366f1] to-[#4c1d95] p-1.5 flex flex-col items-center justify-center text-white shrink-0 shadow-xs">
                            <span className="text-[8px] font-black tracking-widest uppercase leading-none text-sky-100">
                              NCLEX
                            </span>
                            <Headphones className="w-4 h-4 my-0.5" />
                            <span className="text-[9px] font-extrabold leading-none">
                              {pod.episode}
                            </span>
                          </div>

                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-extrabold text-[#2e1065] dark:text-white truncate group-hover:text-[#7c3aed] transition-colors">
                              {pod.title}
                            </div>
                            <div className="text-[11px] sm:text-xs text-slate-500 dark:text-purple-200/75 mt-0.5">
                              {pod.duration} • {pod.category}
                            </div>
                          </div>
                        </button>

                        <div className="flex items-center gap-2 shrink-0">
                          {pod.locked && (
                            <span
                              title="Full audio included in Pro plans — click to preview notes"
                              className="w-7 h-7 rounded-full border border-slate-200 dark:border-white/15 text-slate-400 flex items-center justify-center"
                            >
                              <Lock className="w-3.5 h-3.5" />
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleBookmark(pod.id)}
                            aria-label={`Bookmark ${pod.title}`}
                            className={`p-1 rounded-lg transition-colors cursor-pointer ${
                              isSaved
                                ? "text-[#7c3aed] dark:text-[#38bdf8]"
                                : "text-slate-400 hover:text-[#2e1065] dark:hover:text-white"
                            }`}
                          >
                            <Bookmark
                              className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`}
                            />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* Right: Documents 1763 */}
          {showDocumentsSection && (
            <section className="lg:col-span-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <h2 className="text-base sm:text-lg font-extrabold text-[#2e1065] dark:text-white">
                    Documents
                  </h2>
                  <span className="text-xs font-bold text-slate-400">1763</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllDocuments((prev) => !prev)}
                  className="inline-flex items-center gap-0.5 text-xs font-bold text-[#0284c7] dark:text-[#38bdf8] hover:underline cursor-pointer"
                >
                  <span>
                    {showAllDocuments
                      ? "Show fewer documents"
                      : "See all 1,763 documents"}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {visibleDocuments.length === 0 ? (
                <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-6 text-center text-xs text-slate-500">
                  No matching documents found.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {visibleDocuments.map((doc) => {
                    const isSaved = !!bookmarks[doc.id];
                    return (
                      <div
                        key={doc.id}
                        className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] px-3.5 py-3 flex items-center justify-between gap-3 shadow-xs hover:border-[#7c3aed]/40 transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewItem({
                              id: doc.id,
                              kind: "Document",
                              title: doc.title,
                              subtitle: `${doc.clientNeed} • ${doc.pages}`,
                              summary: doc.summary,
                              keyTakeaways: doc.keyTakeaways,
                            })
                          }
                          className="flex items-center gap-3.5 min-w-0 flex-1 text-left cursor-pointer group"
                        >
                          {/* Document Miniature Sheet Preview */}
                          <div className="w-14 h-14 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 p-2 flex flex-col justify-between shrink-0">
                            <div className="flex items-center justify-between">
                              <span className="h-1.5 w-6 rounded-full bg-[#7c3aed]/60" />
                              <FileText className="w-3 h-3 text-[#2bb5ea]" />
                            </div>
                            <div className="space-y-1">
                              <div className="h-1 w-full rounded-full bg-slate-300 dark:bg-white/25" />
                              <div className="h-1 w-4/5 rounded-full bg-slate-200 dark:bg-white/20" />
                              <div className="h-1 w-3/4 rounded-full bg-slate-200 dark:bg-white/20" />
                            </div>
                          </div>

                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-extrabold text-[#2e1065] dark:text-white truncate group-hover:text-[#7c3aed] transition-colors">
                              {doc.title}
                            </div>
                            <div className="text-[11px] sm:text-xs text-slate-500 dark:text-purple-200/75 mt-0.5 truncate">
                              {doc.clientNeed}
                            </div>
                          </div>
                        </button>

                        <div className="flex items-center gap-2 shrink-0">
                          {doc.locked && (
                            <span
                              title="Full PDF study sheet included in Pro plans — click to preview key takeaways"
                              className="w-7 h-7 rounded-full border border-slate-200 dark:border-white/15 text-slate-400 flex items-center justify-center"
                            >
                              <Lock className="w-3.5 h-3.5" />
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleBookmark(doc.id)}
                            aria-label={`Bookmark ${doc.title}`}
                            className={`p-1 rounded-lg transition-colors cursor-pointer ${
                              isSaved
                                ? "text-[#7c3aed] dark:text-[#38bdf8]"
                                : "text-slate-400 hover:text-[#2e1065] dark:hover:text-white"
                            }`}
                          >
                            <Bookmark
                              className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`}
                            />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}
        </div>
      )}

      {/* Interactive Study Outline / Preview Modal */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1a083b]/55 backdrop-blur-xs"
        >
          <div className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#1e0b42] border border-purple-100 dark:border-white/15 p-6 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 dark:border-white/10">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2bb5ea]">
                  {previewItem.kind} • {previewItem.subtitle}
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#2e1065] dark:text-white mt-1">
                  {previewItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-purple-100/85 leading-relaxed">
              {previewItem.summary}
            </p>

            <div className="rounded-xl bg-[#faf8ff] dark:bg-[#2d1261] border border-purple-100 dark:border-white/10 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#7c3aed] dark:text-[#c084fc]">
                <BookOpen className="w-4 h-4" />
                <span>High-Yield Exam Takeaways</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#2e1065] dark:text-purple-100">
                {previewItem.keyTakeaways.map((tip) => (
                  <li key={tip} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleDone(previewItem.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                    completed[previewItem.id]
                      ? "bg-emerald-500 text-white"
                      : "bg-[#f3e8ff] text-[#7c3aed] dark:bg-[#7c3aed]/25 dark:text-[#c084fc]"
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>
                    {completed[previewItem.id] ? "Completed" : "Mark Complete"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleBookmark(previewItem.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/15 text-xs font-bold text-[#2e1065] dark:text-white cursor-pointer"
                >
                  <Bookmark
                    className={`w-3.5 h-3.5 ${
                      bookmarks[previewItem.id] ? "fill-current text-[#7c3aed]" : ""
                    }`}
                  />
                  <span>
                    {bookmarks[previewItem.id] ? "Bookmarked" : "Bookmark"}
                  </span>
                </button>
              </div>

              <Link
                href={`/dashboards/${panelSlug}/qbank`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2e1065] hover:bg-[#4c1d95] dark:bg-[#7c3aed] text-white text-xs font-bold"
              >
                <span>Practice in QBank</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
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

/* ─── 4. My Notes Notebook (Archer-style) ─── */
interface StudyNote {
  id: string;
  title: string;
  tag: string;
  body: string;
  bookmarked?: boolean;
  createdAt?: string;
}

const NOTE_TAGS = [
  "Pharmacology",
  "Adult Health",
  "Critical Care",
  "Maternal & Newborn",
  "Pediatrics",
  "Mental Health",
  "Fundamentals",
  "Leadership",
];

export function NclexNotesView({ panelSlug }: { panelSlug: NclexPanelSlug }) {
  const storageKey = `nurseford_notes_v2_${panelSlug}`;
  const [notes, setNotes] = useState<StudyNote[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("all");
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [tag, setTag] = useState(NOTE_TAGS[0]);
  const [body, setBody] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setNotes(parsed);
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
      {
        id: `n-${Date.now()}`,
        title: title.trim(),
        tag,
        body: body.trim(),
        bookmarked: false,
        createdAt: new Date().toISOString(),
      },
      ...notes,
    ]);
    setTitle("");
    setBody("");
    setComposerOpen(false);
  };

  const toggleNoteBookmark = (id: string) => {
    persist(
      notes.map((n) => (n.id === id ? { ...n, bookmarked: !n.bookmarked } : n))
    );
  };

  const filteredNotes = notes.filter((n) => {
    const matchesTag = selectedTag === "all" || n.tag === selectedTag;
    const matchesBookmark = !bookmarkedOnly || !!n.bookmarked;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      n.title.toLowerCase().includes(q) ||
      n.body.toLowerCase().includes(q) ||
      n.tag.toLowerCase().includes(q);
    return matchesTag && matchesBookmark && matchesSearch;
  });

  return (
    <NclexWorkspaceFrame panelSlug={panelSlug}>
      {/* Title + Count */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
            My Notes
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-purple-200/80 mt-0.5">
            {filteredNotes.length} {filteredNotes.length === 1 ? "note" : "notes"}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setComposerOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2e1065] hover:bg-[#4c1d95] dark:bg-[#7c3aed] text-white text-xs font-bold cursor-pointer transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Note</span>
        </button>
      </div>

      {/* Archer-style Toolbar: Pill Search + All Tags Dropdown + Bookmarked Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search your notes"
            className="w-full rounded-full border border-slate-300/90 dark:border-white/20 bg-white dark:bg-[#1e0b42] pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none focus:border-[#7c3aed]"
          />
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <select
            aria-label="Filter notes by tag"
            value={selectedTag}
            onChange={(e) => setSelectedTag(e.target.value)}
            className="min-w-[145px] rounded-xl border border-slate-300/90 dark:border-white/20 bg-white dark:bg-[#1e0b42] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#2e1065] dark:text-white outline-none focus:border-[#7c3aed] cursor-pointer"
          >
            <option value="all">All tags</option>
            {NOTE_TAGS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <button
            type="button"
            role="switch"
            aria-checked={bookmarkedOnly}
            onClick={() => setBookmarkedOnly((prev) => !prev)}
            className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#2e1065] dark:text-purple-100 cursor-pointer select-none"
          >
            <span
              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                bookmarkedOnly
                  ? "bg-[#7c3aed]"
                  : "bg-slate-200 dark:bg-white/20"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                  bookmarkedOnly ? "translate-x-4" : "translate-x-0.5"
                }`}
              />
            </span>
            <span>Bookmarked only</span>
          </button>
        </div>
      </div>

      {/* Main Container: Archer-style Empty Card or Note List */}
      {filteredNotes.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] min-h-[340px] p-8 flex flex-col items-center justify-center text-center shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-white/10 text-slate-500 dark:text-purple-200 flex items-center justify-center mb-3">
            <SquarePen className="w-5 h-5" />
          </div>
          <h2 className="text-base sm:text-lg font-extrabold text-[#2e1065] dark:text-white">
            {notes.length === 0 ? "No Notes Yet" : "No Matching Notes"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-purple-200/75 max-w-md mt-1 leading-relaxed">
            {notes.length === 0
              ? "Notes you take on questions and videos, and text you highlight, are kept here."
              : "Try clearing your search, tag filter, or bookmarked-only switch."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredNotes.map((n) => (
            <div
              key={n.id}
              className="rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#1e0b42] p-5 space-y-2.5 shadow-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1 min-w-0">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#f3e8ff] dark:bg-[#7c3aed]/25 text-[#7c3aed] dark:text-[#38bdf8] text-[10px] font-extrabold">
                    {n.tag}
                  </span>
                  <h3 className="text-sm font-extrabold text-[#2e1065] dark:text-white">
                    {n.title}
                  </h3>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleNoteBookmark(n.id)}
                    aria-label={`Bookmark ${n.title}`}
                    className={`p-1.5 rounded-lg cursor-pointer ${
                      n.bookmarked
                        ? "text-[#7c3aed] dark:text-[#38bdf8]"
                        : "text-slate-400 hover:text-[#2e1065]"
                    }`}
                  >
                    <Bookmark
                      className={`w-4 h-4 ${n.bookmarked ? "fill-current" : ""}`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => persist(notes.filter((x) => x.id !== n.id))}
                    aria-label="Delete note"
                    className="p-1.5 text-slate-400 hover:text-rose-500 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-purple-100/85 leading-relaxed">
                {n.body}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* New Note Modal */}
      {composerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Create New Study Note"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1a083b]/55 backdrop-blur-xs"
        >
          <form
            onSubmit={handleAddNote}
            className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#1e0b42] border border-purple-100 dark:border-white/15 p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/10">
              <h2 className="text-lg font-extrabold text-[#2e1065] dark:text-white">
                New Study Note
              </h2>
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Topic / Clinical Pearl title"
              className="w-full rounded-xl border border-purple-200 dark:border-white/15 bg-[#faf8ff] dark:bg-[#2d1261] px-3.5 py-2.5 text-xs sm:text-sm text-[#2e1065] dark:text-white outline-none"
            />
            <select
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              className="w-full rounded-xl border border-purple-200 dark:border-white/15 bg-[#faf8ff] dark:bg-[#2d1261] px-3.5 py-2.5 text-xs sm:text-sm text-[#2e1065] dark:text-white outline-none"
            >
              {NOTE_TAGS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <textarea
              rows={5}
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write key rationale, normal range, or nursing priority..."
              className="w-full rounded-xl border border-purple-200 dark:border-white/15 bg-[#faf8ff] dark:bg-[#2d1261] px-3.5 py-2.5 text-xs sm:text-sm text-[#2e1065] dark:text-white outline-none"
            />
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/15 text-xs font-bold text-slate-600 dark:text-purple-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Save Note</span>
              </button>
            </div>
          </form>
        </div>
      )}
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
