"use client";

import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Users,
  Stethoscope,
  GraduationCap,
} from "lucide-react";
import NclexCurriculumSection, {
  type NclexTrackSlug,
} from "./NclexCurriculumSection";

export type { NclexTrackSlug };

interface NclexTrackLandingProps {
  track: NclexTrackSlug;
  showTrackSwitcher?: boolean;
  onTrackSwitch?: (track: NclexTrackSlug) => void;
}

export default function NclexTrackLanding({
  track,
  showTrackSwitcher = false,
  onTrackSwitch,
}: NclexTrackLandingProps) {
  const isRn = track === "nclex-rn";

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
      <NclexCurriculumSection track={track} surface="white" />
    </div>
  );
}
