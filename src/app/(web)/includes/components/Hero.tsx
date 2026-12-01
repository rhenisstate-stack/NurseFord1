"use client";

import { useState, useEffect, type MouseEvent } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  BarChart3,
  Smartphone,
  ShieldCheck,
} from "lucide-react";
import HeroVisualShowcase, { HERO_SLIDES } from "./HeroVisualShowcase";

const FLOATING_STATS = [
  {
    topValue: "4,200+",
    topLabel: "NCLEX-RN & PN Q-Banks",
    bottomValue: "300,000+",
    bottomLabel: "Future Nurses Prepared",
  },
  {
    topValue: "98.98%",
    topLabel: "SurePASS Pass Rate",
    bottomValue: "RN & PN",
    bottomLabel: "NGN & CAT Readiness",
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearTimeout(timer);
  }, [activeSlide]);

  const activeStats = FLOATING_STATS[activeSlide] ?? FLOATING_STATS[0];

  const handleViewProducts = (e: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("nurseford-courses");
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.location.hash !== "#nurseford-courses") {
        window.history.replaceState(null, "", "#nurseford-courses");
      }
    }
  };

  return (
    <section className="relative overflow-hidden">
      {/* ── Purple Hero Backdrop with Radial Blue-to-White Top-Left Glow ── */}
      <div
        className="relative pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-24 overflow-hidden"
        style={{
          backgroundColor: "#3b0764",
          backgroundImage:
            "radial-gradient(58% 64% at 0% 10%, rgba(255, 255, 255, 0.90) 0%, rgba(191, 219, 254, 0.72) 18%, rgba(37, 99, 235, 0.58) 42%, rgba(88, 28, 135, 0.22) 72%, rgba(59, 7, 100, 0) 100%), linear-gradient(135deg, #2e1065 0%, #4c1d95 52%, #3b0764 100%)",
        }}
      >
        {/* Decorative Translucent Curved Lavender & Sky Arcs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-10 w-[560px] h-[560px] rounded-full bg-[#a855f7]/20 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-20 w-[440px] h-[440px] rounded-full border-[42px] border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 w-72 h-72 rounded-full bg-[#38bdf8]/15 blur-3xl"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Hero Headline & Dual Colored CTAs */}
            <div className="lg:col-span-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-semibold text-[#e9d5ff] mb-5 backdrop-blur-xs">
                <span className="w-2 h-2 rounded-full bg-[#c084fc] animate-pulse" />
                <span>Next-Gen NCLEX-RN® &amp; NCLEX-PN® Prep</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-[3.35rem] font-extrabold leading-[1.12] tracking-tight text-white mb-5 drop-shadow-xs">
                Your All-in-One Solution for{" "}
                <span className="text-[#c084fc]">NCLEX Exam</span> Success
              </h1>

              <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl mb-8">
                Built by <strong className="text-white font-semibold">nurse educators</strong>. Trusted by learners. Designed for{" "}
                <strong className="text-white font-semibold">NCLEX-RN®</strong>,{" "}
                <strong className="text-white font-semibold">NCLEX-PN®</strong>, Next-Gen NGN case studies, and{" "}
                <strong className="text-white font-semibold">CAT readiness assessments</strong>.
              </p>

              {/* Dual Primary CTA Buttons matching Archer Review ("View Products" + "Try Free") */}
              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="#nurseford-courses"
                  onClick={handleViewProducts}
                  className="inline-flex items-center justify-center px-7 sm:px-8 py-3.5 rounded-xl text-sm sm:text-base font-bold bg-[#7c3aed] hover:bg-[#6d28d9] text-white shadow-lg shadow-[#7c3aed]/35 border border-white/15 transition-all duration-200 active:scale-[0.98]"
                >
                  View Products
                </Link>

                <Link
                  href="/pages/sample-questions"
                  className="inline-flex items-center justify-center px-7 sm:px-8 py-3.5 rounded-xl text-sm sm:text-base font-bold bg-[#2bb5ea] hover:bg-[#1a9fd4] text-white shadow-lg shadow-[#2bb5ea]/30 transition-all duration-200 active:scale-[0.98]"
                >
                  Try Free
                </Link>
              </div>

              {/* Subtle Trust Metrics Row */}
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/80">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#c084fc]" />
                  <span>98.98% Pass Rate with SurePASS</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#38bdf8]" />
                  <span>NGN &amp; CAT Aligned</span>
                </span>
              </div>

              {/* Archer Review Style 2-Slide Rotation Indicator Dots */}
              <div
                className="mt-7 flex items-center gap-2"
                role="tablist"
                aria-label="Hero showcase slides"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show slide ${idx + 1}: ${slide.facultyName}`}
                      onClick={() => setActiveSlide(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "w-7 bg-[#c084fc] shadow-sm shadow-[#c084fc]/50"
                          : "w-2.5 bg-white/35 hover:bg-white/65"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Right Column: Rotating Nurse Educator Portraits + Floating Stat Cards */}
            <div className="lg:col-span-6 relative">
              <div className="hidden sm:flex items-center gap-3 absolute -top-5 -right-2 xl:-right-4 z-30 rounded-2xl bg-white/95 dark:bg-[#2d1261]/95 backdrop-blur-md px-4 py-3 shadow-2xl border border-slate-100 dark:border-white/10 transition-all duration-500">
                <span className="w-10 h-10 rounded-full bg-[#f3e8ff] text-[#7c3aed] dark:bg-[#7c3aed]/25 dark:text-[#d8b4fe] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </span>
                <div className="leading-tight">
                  <div className="text-base font-extrabold text-[#2e1065] dark:text-white">
                    {activeStats.topValue}
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-purple-200">
                    {activeStats.topLabel}
                  </div>
                </div>
              </div>

              <HeroVisualShowcase activeSlide={activeSlide} />

              <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-2 xl:-left-4 z-30 rounded-2xl bg-white/95 dark:bg-[#2d1261]/95 backdrop-blur-md px-4 py-3 shadow-2xl border border-slate-100 dark:border-white/10 transition-all duration-500">
                <span className="w-10 h-10 rounded-full bg-[#e0f2fe] text-[#2563eb] dark:bg-[#3b82f6]/20 dark:text-[#93c5fd] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <div className="leading-tight">
                  <div className="text-base font-extrabold text-[#2e1065] dark:text-white">
                    {activeStats.bottomValue}
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-purple-200">
                    {activeStats.bottomLabel}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Clean 4-Pillar Feature Strip Below Hero ── */}
      <div className="bg-white dark:bg-[#1a083b] py-10 sm:py-12 border-b border-slate-100 dark:border-white/10">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            <div className="rounded-2xl border border-purple-100 dark:border-white/10 bg-white dark:bg-[#2d1261] p-5 flex flex-col items-start shadow-xs hover:shadow-md transition-all">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#f3e8ff] text-[#7c3aed] mb-3.5">
                <CheckCircle2 className="w-5 h-5" />
              </span>
              <h3 className="text-sm sm:text-base font-bold text-[#2e1065] dark:text-white mb-1">
                NGN-Caliber Questions
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed">
                Unfolding case studies, SATA, bow-tie, and clinical judgment rationales.
              </p>
            </div>

            <div className="rounded-2xl border border-purple-100 dark:border-white/10 bg-white dark:bg-[#2d1261] p-5 flex flex-col items-start shadow-xs hover:shadow-md transition-all">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#e0f2fe] text-[#0284c7] mb-3.5">
                <Clock className="w-5 h-5" />
              </span>
              <h3 className="text-sm sm:text-base font-bold text-[#2e1065] dark:text-white mb-1">
                Adaptive CAT Simulators
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed">
                Experience Pearson VUE-style Computer Adaptive Testing pacing &amp; difficulty.
              </p>
            </div>

            <div className="rounded-2xl border border-purple-100 dark:border-white/10 bg-white dark:bg-[#2d1261] p-5 flex flex-col items-start shadow-xs hover:shadow-md transition-all">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#ede9fe] text-[#6d28d9] mb-3.5">
                <BarChart3 className="w-5 h-5" />
              </span>
              <h3 className="text-sm sm:text-base font-bold text-[#2e1065] dark:text-white mb-1">
                Readiness Pass Predictors
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed">
                Identify weak Client Needs domains and validate High/Very High pass odds.
              </p>
            </div>

            <div className="rounded-2xl border border-purple-100 dark:border-white/10 bg-white dark:bg-[#2d1261] p-5 flex flex-col items-start shadow-xs hover:shadow-md transition-all">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#fce7f3] text-[#db2777] mb-3.5">
                <Smartphone className="w-5 h-5" />
              </span>
              <h3 className="text-sm sm:text-base font-bold text-[#2e1065] dark:text-white mb-1">
                Study Anywhere, Anytime
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed">
                Seamless Tutor &amp; Timed modes across desktop, tablet, and mobile devices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
