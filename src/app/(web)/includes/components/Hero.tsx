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
import TryFreeDemoModal from "./TryFreeDemoModal";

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

const HERO_PILLARS = [
  {
    tag: "01 • NGN",
    title: "NGN-Caliber Questions",
    description:
      "Unfolding case studies, SATA, bow-tie, and clinical judgment rationales.",
    icon: CheckCircle2,
    topBar: "from-[#7c3aed] via-[#9333ea] to-[#c084fc]",
    iconBox:
      "bg-gradient-to-br from-[#7c3aed] to-[#9333ea] text-white shadow-md shadow-[#7c3aed]/25",
    pillClass:
      "bg-[#f3e8ff] text-[#7c3aed] dark:bg-[#7c3aed]/25 dark:text-[#d8b4fe]",
  },
  {
    tag: "02 • CAT",
    title: "Adaptive CAT Simulators",
    description:
      "Experience Pearson VUE-style Computer Adaptive Testing pacing & difficulty.",
    icon: Clock,
    topBar: "from-[#0284c7] via-[#0ea5e9] to-[#38bdf8]",
    iconBox:
      "bg-gradient-to-br from-[#0284c7] to-[#2bb5ea] text-white shadow-md shadow-[#0284c7]/25",
    pillClass:
      "bg-[#e0f2fe] text-[#0284c7] dark:bg-[#2bb5ea]/20 dark:text-[#7dd3fc]",
  },
  {
    tag: "03 • SurePASS",
    title: "Readiness Pass Predictors",
    description:
      "Identify weak Client Needs domains and validate High/Very High pass odds.",
    icon: BarChart3,
    topBar: "from-[#4f46e5] via-[#6d28d9] to-[#a855f7]",
    iconBox:
      "bg-gradient-to-br from-[#4f46e5] to-[#7c3aed] text-white shadow-md shadow-[#4f46e5]/25",
    pillClass:
      "bg-[#ede9fe] text-[#6d28d9] dark:bg-[#6d28d9]/30 dark:text-[#ddd6fe]",
  },
  {
    tag: "04 • 24/7",
    title: "Study Anywhere, Anytime",
    description:
      "Seamless Tutor & Timed modes across desktop, tablet, and mobile devices.",
    icon: Smartphone,
    topBar: "from-[#db2777] via-[#9333ea] to-[#7c3aed]",
    iconBox:
      "bg-gradient-to-br from-[#db2777] to-[#9333ea] text-white shadow-md shadow-[#db2777]/25",
    pillClass:
      "bg-[#fce7f3] text-[#be185d] dark:bg-[#db2777]/25 dark:text-[#fbcfe8]",
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [demoOpen, setDemoOpen] = useState(false);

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
    const timer = setTimeout(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearTimeout(timer);
  }, [activeSlide]);

  const activeStats = FLOATING_STATS[activeSlide] ?? FLOATING_STATS[0];

  const handleOpenDemo = () => {
    setDemoOpen(true);
    if (window.location.hash !== "#demo") {
      window.history.replaceState(null, "", "#demo");
    }
  };

  const handleCloseDemo = () => {
    setDemoOpen(false);
    if (window.location.hash === "#demo") {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
  };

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
        className="relative pt-24 sm:pt-28 lg:pt-32 pb-20 sm:pb-24 lg:pb-28 overflow-hidden"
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

                <button
                  type="button"
                  onClick={handleOpenDemo}
                  className="inline-flex items-center justify-center px-7 sm:px-8 py-3.5 rounded-xl text-sm sm:text-base font-bold bg-[#2bb5ea] hover:bg-[#1a9fd4] text-white shadow-lg shadow-[#2bb5ea]/30 transition-all duration-200 active:scale-[0.98] cursor-pointer"
                >
                  Try Free
                </button>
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

      {/* ── Elevated Floating 4-Pillar Feature Cards ── */}
      <div className="bg-gradient-to-b from-[#faf8ff] to-white dark:from-[#160633] dark:to-[#1a083b] pb-12 sm:pb-14 pt-2 border-b border-purple-100/70 dark:border-white/10">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-10 relative z-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {HERO_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="group relative rounded-2xl border border-purple-200/75 dark:border-white/15 bg-white/95 dark:bg-[#2d1261]/95 backdrop-blur-md shadow-[0_14px_38px_-12px_rgba(46,16,101,0.16)] hover:shadow-[0_22px_48px_-12px_rgba(124,58,237,0.28)] hover:border-[#7c3aed]/50 dark:hover:border-[#c084fc]/50 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  {/* Top Gradient Accent Bar */}
                  <div className={`h-1.5 w-full bg-gradient-to-r ${pillar.topBar}`} />

                  <div className="p-5 sm:p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${pillar.iconBox} group-hover:scale-105 transition-transform duration-300`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <span
                        className={`text-[10.5px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full ${pillar.pillClass}`}
                      >
                        {pillar.tag}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-[1.05rem] font-extrabold text-[#2e1065] dark:text-white group-hover:text-[#7c3aed] dark:group-hover:text-[#c084fc] transition-colors mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <TryFreeDemoModal
        open={demoOpen}
        onClose={handleCloseDemo}
        initialCourse={activeSlide === 1 ? "nclex-pn" : "nclex-rn"}
      />
    </section>
  );
}
