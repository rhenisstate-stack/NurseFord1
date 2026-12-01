"use client";

import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function ClosingCTA() {
  return (
    <section className="py-12 sm:py-16 bg-white dark:bg-[#1a083b] transition-colors">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div
          className="max-w-5xl mx-auto rounded-3xl p-8 sm:p-12 text-center shadow-2xl relative overflow-hidden border border-white/15"
          style={{
            backgroundColor: "#3b0764",
            backgroundImage:
              "radial-gradient(55% 65% at 0% 0%, rgba(255, 255, 255, 0.35) 0%, rgba(147, 197, 253, 0.32) 22%, rgba(59, 130, 246, 0.28) 45%, transparent 78%), linear-gradient(135deg, #2e1065 0%, #4c1d95 52%, #3b0764 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#38bdf8]/20 blur-3xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#c084fc]/20 blur-3xl pointer-events-none"
          />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/20 text-[#e9d5ff] text-xs font-bold tracking-wider uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ready to Pass on Your First Try?</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
              Pass the <span className="text-[#c084fc]">NCLEX®</span> with Confidence
            </h2>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl mx-auto mb-8">
              Choose NCLEX-RN® or NCLEX-PN® and get instant access to Next-Gen NGN Q-Banks,
              Computer Adaptive Testing (CAT), and predictive Readiness Assessments.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-8">
              <Link
                href="/auth/register"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm font-bold bg-[#7c3aed] hover:bg-[#6d28d9] border border-white/20 text-white shadow-lg shadow-[#7c3aed]/30 transition-all duration-200 active:scale-[0.98]"
              >
                <span>Sign Up &amp; Start Practicing</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/pages/sample-questions"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-xl text-sm font-bold bg-[#2bb5ea] hover:bg-[#1a9fd4] text-white shadow-lg shadow-[#2bb5ea]/25 transition-all duration-200 active:scale-[0.98]"
              >
                Try Free Sample Questions
              </Link>
            </div>

            <div className="flex items-center justify-center gap-5 sm:gap-8 flex-wrap text-xs font-medium text-white/80 pt-5 border-t border-white/15">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#d8b4fe]" />
                <span>NCLEX-RN® &amp; NCLEX-PN®</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#38bdf8]" />
                <span>Instant CAT &amp; Readiness</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#d8b4fe]" />
                <span>NGN Unfolding Case Studies</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
