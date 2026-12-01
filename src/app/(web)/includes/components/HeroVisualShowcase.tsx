"use client";

import Image from "next/image";
import { ShieldCheck, Sparkles } from "lucide-react";

export type ShowcaseStep = "homepage" | "dashboard" | "subscription" | "exam";
export type ProgramTrack = "NCLEX-RN" | "NCLEX-PN";

export default function HeroVisualShowcase() {
  return (
    <div className="relative w-full aspect-[5/4] max-h-[470px] mx-auto select-none flex items-end justify-center">
      {/* Archer-style soft rounded geometric backing card behind lower torso */}
      <div
        aria-hidden="true"
        className="absolute inset-x-3 sm:inset-x-6 bottom-0 top-14 sm:top-16 rounded-3xl bg-gradient-to-br from-[#3b1578]/85 via-[#24134d]/90 to-[#130b30]/95 border border-white/20 shadow-2xl overflow-hidden"
      >
        {/* Subtle geometric highlight lines */}
        <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-[#60a5fa]/20 blur-2xl" />
        <div className="absolute -left-10 bottom-0 w-56 h-56 rounded-full bg-[#c084fc]/20 blur-2xl" />
        <div className="absolute inset-4 rounded-2xl border border-white/10" />
      </div>

      {/* Floating tilted educator quote bubble (top-left, clear of top-right & bottom-left stat cards) */}
      <div className="hidden sm:block absolute top-2 left-2 sm:left-4 z-20 max-w-[230px]">
        <div className="-rotate-2 rounded-2xl bg-[#2e1065]/95 backdrop-blur-md border border-white/20 px-4 py-2.5 shadow-xl">
          <p className="text-[11.5px] font-semibold italic text-white leading-snug">
            &ldquo;NurseFord is built for nurses by nurse educators.&rdquo;
          </p>
          <p className="text-[10.5px] font-bold text-[#fbbf24] mt-1">
            — Clinical Faculty Team
          </p>
        </div>
        {/* Small curved accent arrow pointing toward nurse */}
        <svg
          aria-hidden="true"
          viewBox="0 0 48 36"
          className="w-9 h-7 ml-14 mt-1 text-[#fbbf24]/90"
          fill="none"
        >
          <path
            d="M8 4 C 14 22, 28 28, 42 26"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M36 20 L 43 26 L 35 31"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Crisp transparent-background studio portrait */}
      <div className="relative z-10 w-full h-full flex items-end justify-center px-3 sm:px-6 overflow-hidden rounded-b-3xl">
        <Image
          src="/images/pages/exams/rn-nursing/hero.png"
          alt="NurseFord clinical nurse educator prepared for NCLEX-RN and NCLEX-PN tutoring"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain object-bottom drop-shadow-[0_18px_35px_rgba(0,0,0,0.45)]"
        />
      </div>

      {/* Subtle bottom nameplate bar overlapping lower frame edge (Archer Review style) */}
      <div className="hidden sm:flex items-center justify-between gap-3 absolute bottom-3 right-4 sm:right-8 z-20 rounded-xl bg-[#1e0944]/90 backdrop-blur-md border border-white/20 px-3.5 py-2 shadow-xl">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#c084fc] shrink-0" />
          <div className="leading-tight">
            <div className="text-[11px] font-bold text-white flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#c084fc]" />
              <span>NurseFord Educators</span>
            </div>
            <div className="text-[10px] text-white/70">
              NCLEX-RN® &amp; NCLEX-PN® Prep
            </div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#7c3aed]/25 border border-[#c084fc]/35 text-[10px] font-bold text-[#e9d5ff] shrink-0">
          <ShieldCheck className="w-3 h-3" />
          NGN 2026
        </span>
      </div>
    </div>
  );
}
