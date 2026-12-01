"use client";

import { Star, Quote, Award } from "lucide-react";

const testimonials = [
  {
    name: "Maya R., BSN, RN",
    track: "NCLEX-RN® Passer",
    result: "Passed in 85 Questions",
    quote:
      "The NGN unfolding case studies and CAT simulator felt identical to the actual Pearson VUE screen. Scoring 4 consecutive Very High readiness results gave me total peace of mind.",
    badgeBg: "bg-[#f3e8ff] text-[#7c3aed]",
  },
  {
    name: "Devon T., LPN",
    track: "NCLEX-PN® Passer",
    result: "Passed First Attempt",
    quote:
      "Every rationale clearly explained why the priority action mattered for LPN scope of practice. The dosage calculation and pharmacology drills boosted my confidence fast.",
    badgeBg: "bg-[#e0f2fe] text-[#0284c7]",
  },
  {
    name: "Alicia K., RN",
    track: "NCLEX-RN® Passer",
    result: "98% Readiness Score",
    quote:
      "So much more affordable than the big legacy prep companies, yet the questions and clinical breakdowns are sharper and right to the point. Best study investment I made.",
    badgeBg: "bg-[#ede9fe] text-[#6d28d9]",
  },
  {
    name: "Marcus D., ADN, RN",
    track: "NCLEX-RN® Passer",
    result: "4x Very High Streak",
    quote:
      "Bow-tie and matrix NGN items used to intimidate me, but practicing two readiness blocks a week turned clinical judgment into second nature by exam morning.",
    badgeBg: "bg-[#f3e8ff] text-[#7c3aed]",
  },
  {
    name: "Sophia L., LVN",
    track: "NCLEX-PN® Passer",
    result: "Passed in 85 Questions",
    quote:
      "NurseFord separated safe delegation and client safety clearly for Practical Nurses. I walked out of the testing center knowing I passed before receiving official results.",
    badgeBg: "bg-[#e0f2fe] text-[#0284c7]",
  },
  {
    name: "Priya N., BSN, RN",
    track: "Repeat-Taker Success",
    result: "Pass on Retake",
    quote:
      "After failing my first attempt with another Q-bank, switching to NurseFord helped pinpoint weak Med-Surg & Pharmacology areas and turned my weak domains into strengths.",
    badgeBg: "bg-[#fef3c7] text-[#d97706]",
  },
  {
    name: "Jordan H., RN",
    track: "LPN-to-RN Bridge",
    result: "Passed First Attempt",
    quote:
      "Timed CAT mode paced me perfectly for transitioning from LPN to RN scope. The peer benchmark metrics showed right away when I was truly exam-ready.",
    badgeBg: "bg-[#f3e8ff] text-[#7c3aed]",
  },
  {
    name: "Elena G., LPN",
    track: "NCLEX-PN® Passer",
    result: "High Readiness Verified",
    quote:
      "Clean interface, zero clutter, and rationales that actually stick during clinicals. Reviewing Tutor Mode on my tablet during commute breaks made all the difference.",
    badgeBg: "bg-[#e0f2fe] text-[#0284c7]",
  },
];

export default function TestimonialsSection() {
  const scrollingItems = [...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      className="py-14 sm:py-18 bg-[#f6f3ff] dark:bg-[#240c4f] transition-colors overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f3e8ff] dark:bg-[#7c3aed]/20 text-[#7c3aed] dark:text-[#d8b4fe] text-xs font-bold tracking-wider uppercase mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Trusted by 300,000+ Future Nurses</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#2e1065] dark:text-white tracking-tight leading-tight">
            Why Nursing Graduates Love{" "}
            <span className="text-[#7c3aed] dark:text-[#c084fc]">Our NCLEX® Prep</span>
          </h2>

          <p className="mt-3.5 text-sm sm:text-base text-slate-600 dark:text-purple-100/80 leading-relaxed">
            Real stories from Registered Nurse and Practical Nurse candidates who walked into exam day ready to pass.
          </p>
        </div>
      </div>

      {/* Right-to-Left Continuous Scrolling Testimonials Marquee */}
      <div className="relative w-full nurseford-marquee-viewport">
        {/* Soft Left & Right Edge Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-24 bg-gradient-to-r from-[#f6f3ff] dark:from-[#240c4f] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-24 bg-gradient-to-l from-[#f6f3ff] dark:from-[#240c4f] to-transparent"
        />

        <div className="nurseford-marquee-track gap-6 py-2 pl-6">
          {scrollingItems.map((t, idx) => (
            <article
              key={`${t.name}-${idx}`}
              aria-hidden={idx >= testimonials.length}
              className="w-[310px] sm:w-[370px] shrink-0 rounded-2xl border border-purple-100 dark:border-white/10 bg-white dark:bg-[#2d1261] p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-lg transition-shadow duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap ${t.badgeBg}`}
                  >
                    {t.result}
                  </span>
                </div>

                <Quote className="w-6 h-6 text-[#7c3aed]/30 dark:text-[#c084fc]/35 mb-2" />
                <p className="text-sm text-slate-600 dark:text-purple-100/85 leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-purple-50 dark:border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-[#2e1065] dark:text-white">
                    {t.name}
                  </div>
                  <div className="text-xs font-medium text-slate-500 dark:text-purple-200">
                    {t.track}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
