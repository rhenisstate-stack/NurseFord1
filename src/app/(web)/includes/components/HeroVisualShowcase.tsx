"use client";

import Image from "next/image";
import { ShieldCheck, Sparkles } from "lucide-react";

export type ShowcaseStep = "homepage" | "dashboard" | "subscription" | "exam";
export type ProgramTrack = "NCLEX-RN" | "NCLEX-PN";

export interface HeroSlideData {
  id: number;
  src: string;
  alt: string;
  quote: string;
  quoteAuthor: string;
  facultyName: string;
  facultySub: string;
  badgeText: string;
}

export const HERO_SLIDES: HeroSlideData[] = [
  {
    id: 0,
    src: "/images/hero-nurse-male.png",
    alt: "NurseFord male registered nurse educator in clinical white coat with stethoscope",
    quote: "NurseFord is built for nurses by nurse educators.",
    quoteAuthor: "RN Clinical Faculty",
    facultyName: "NurseFord RN Faculty",
    facultySub: "NCLEX-RN® Blueprint",
    badgeText: "NGN 2026",
  },
  {
    id: 1,
    src: "/images/pages/exams/rn-nursing/hero.png",
    alt: "NurseFord female nurse educator holding NCLEX clinical review notes",
    quote: "Master Next-Gen clinical judgment & pass on your first attempt.",
    quoteAuthor: "PN Faculty Team",
    facultyName: "NurseFord PN Faculty",
    facultySub: "NCLEX-PN® Blueprint",
    badgeText: "98.98% Pass",
  },
];

interface HeroVisualShowcaseProps {
  activeSlide?: number;
}

export default function HeroVisualShowcase({ activeSlide = 0 }: HeroVisualShowcaseProps) {
  const slide = HERO_SLIDES[activeSlide] ?? HERO_SLIDES[0];

  return (
    <div className="relative w-full aspect-[5/4] max-h-[470px] mx-auto select-none flex items-end justify-center">
      {/* Archer-style soft rounded geometric backing card behind lower torso */}
      <div
        aria-hidden="true"
        className="absolute inset-x-3 sm:inset-x-6 bottom-0 top-14 sm:top-16 rounded-3xl bg-gradient-to-br from-[#3b1578]/85 via-[#24134d]/90 to-[#130b30]/95 border border-white/20 shadow-2xl overflow-hidden"
      >
        <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-[#60a5fa]/20 blur-2xl" />
        <div className="absolute -left-10 bottom-0 w-56 h-56 rounded-full bg-[#c084fc]/20 blur-2xl" />
        <div className="absolute inset-4 rounded-2xl border border-white/10" />
      </div>

      {/* Floating tilted educator quote bubble (updates cleanly with active slide) */}
      <div className="hidden sm:block absolute top-2 left-2 sm:left-4 z-20 max-w-[235px]">
        <div className="-rotate-2 rounded-2xl bg-[#2e1065]/95 backdrop-blur-md border border-white/20 px-4 py-2.5 shadow-xl transition-all duration-500">
          <p className="text-[11.5px] font-semibold italic text-white leading-snug">
            &ldquo;{slide.quote}&rdquo;
          </p>
          <p className="text-[10.5px] font-bold text-[#fbbf24] mt-1">
            — {slide.quoteAuthor}
          </p>
        </div>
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

      {/* Crossfading 2 transparent studio portraits */}
      <div className="relative z-10 w-full h-full flex items-end justify-center px-3 sm:px-6 overflow-hidden rounded-b-3xl">
        {HERO_SLIDES.map((item, idx) => {
          const isActive = idx === activeSlide;
          return (
            <div
              key={item.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 px-3 sm:px-6 transition-all duration-700 ease-out ${
                isActive
                  ? "opacity-100 scale-100 translate-y-0"
                  : "opacity-0 scale-[0.97] translate-y-2 pointer-events-none"
              }`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                priority={idx === 0}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain object-bottom drop-shadow-[0_18px_35px_rgba(0,0,0,0.45)]"
              />
            </div>
          );
        })}
      </div>

      {/* Bottom nameplate bar matching active educator slide */}
      <div className="hidden sm:flex items-center justify-between gap-3 absolute bottom-3 right-4 sm:right-8 z-20 rounded-xl bg-[#1e0944]/90 backdrop-blur-md border border-white/20 px-3.5 py-2 shadow-xl transition-all duration-500">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#c084fc] shrink-0" />
          <div className="leading-tight">
            <div className="text-[11px] font-bold text-white flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#c084fc]" />
              <span>{slide.facultyName}</span>
            </div>
            <div className="text-[10px] text-white/70">
              {slide.facultySub}
            </div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#7c3aed]/25 border border-[#c084fc]/35 text-[10px] font-bold text-[#e9d5ff] shrink-0">
          <ShieldCheck className="w-3 h-3" />
          {slide.badgeText}
        </span>
      </div>
    </div>
  );
}
