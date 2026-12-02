"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Check,
  ArrowRight,
  ArrowLeft,
  Users,
  ShieldCheck,
  ChevronDown,
  ChevronRight,
  Smartphone,
  Star,
  Award,
  BarChart3,
  Clock,
} from "lucide-react";
import TryFreeDemoModal from "./TryFreeDemoModal";

type BillingCycle = "3months" | "monthly";

const PLAN_PRICING = {
  surePass: {
    "3months": {
      price: "$189.00",
      original: "$267.00",
      badge: "Save 29%",
      caption: "One payment. No renewal. 3-Day Live Review included.",
    },
    monthly: {
      price: "$89.00",
      suffix: "/mo",
      caption: "Renews monthly. Cancel anytime.",
    },
  },
  surePassPlus: {
    "3months": {
      price: "$249.00",
      original: "$417.00",
      badge: "Save 40%",
      caption: "One payment. No renewal. Guarantee included.",
    },
    monthly: {
      price: "$139.00",
      suffix: "/mo",
      caption: "Renews monthly. Cancel anytime.",
    },
  },
} as const;

const CORE_PLAN_FEATURES = [
  "3,100+ question NGN Q-Bank with standalone & unfolding case studies",
  "7 readiness assessments + 4 CAT exams",
  "Performance analytics & pass prediction",
  "High-yield on-demand content review",
  "Video-enhanced rationales",
  "SurePASS Guarantee with any 3-month plan*",
  "3-Day Live NCLEX Review + e-workbook included with any 3-month plan*",
  "LIVE Sessions every M/W/F: more than 50 hours of live nurse-educator instruction",
  "NurseFord RN Exit Exam ($39 Value)",
];

const INTENSE_PREP_FEATURES = [
  "3,100+ question NGN Q-Bank with standalone & unfolding case studies",
  "7 readiness assessments + 4 CAT exams",
  "Performance analytics & pass prediction",
  "High-yield on-demand content review",
  "Video-enhanced rationales",
  "3-Day Live NCLEX Review + e-workbook (3-month plan*)",
  "Interactive live case studies",
  "98.98% Pass Rate track record",
  "NurseFord RN Exit Exam ($39 Value)",
  "Tutor guidance, small-group sessions & personalized feedback",
];

const COMPARISON_ROWS: Array<{
  label: string;
  surePass: boolean;
  surePassPlus: boolean;
  intensePrep: boolean;
}> = [
  {
    label: "3,100+ question NGN Q-Bank with standalone & unfolding case studies",
    surePass: true,
    surePassPlus: true,
    intensePrep: true,
  },
  {
    label: "7 readiness assessments + 4 CAT exams",
    surePass: true,
    surePassPlus: true,
    intensePrep: true,
  },
  {
    label: "Performance analytics & pass prediction",
    surePass: true,
    surePassPlus: true,
    intensePrep: true,
  },
  {
    label: "High-yield on-demand content review",
    surePass: true,
    surePassPlus: true,
    intensePrep: true,
  },
  {
    label: "Video-enhanced rationales",
    surePass: true,
    surePassPlus: true,
    intensePrep: true,
  },
  {
    label: "SurePASS Guarantee with any 3-month plan*",
    surePass: true,
    surePassPlus: true,
    intensePrep: false,
  },
  {
    label: "3-Day Live NCLEX Review + e-workbook included with any 3-month plan*",
    surePass: true,
    surePassPlus: true,
    intensePrep: true,
  },
  {
    label: "LIVE Sessions every M/W/F: more than 50 hours of live instruction",
    surePass: false,
    surePassPlus: true,
    intensePrep: false,
  },
  {
    label: "NurseFord RN Exit Exam ($39 Value)",
    surePass: false,
    surePassPlus: true,
    intensePrep: true,
  },
  {
    label: "Interactive live case studies",
    surePass: false,
    surePassPlus: false,
    intensePrep: true,
  },
  {
    label: "98.98% Pass Rate benchmark coaching",
    surePass: false,
    surePassPlus: false,
    intensePrep: true,
  },
  {
    label: "Tutor guidance, group sessions & personalized feedback",
    surePass: false,
    surePassPlus: false,
    intensePrep: true,
  },
];

const FEATURED_STORIES = [
  {
    name: "Gabrielle Olson, RN",
    initials: "GO",
    date: "Passed NCLEX-RN • 85 Questions",
    quote:
      "The 4 consecutive High readiness scores completely eased my test anxiety. When I sat for the real NCLEX-RN, the NGN case studies and screen layout felt identical to NurseFord.",
  },
  {
    name: "Dana Sotornik, RN",
    initials: "DS",
    date: "Passed NCLEX-RN • First Attempt",
    quote:
      "Concise rationales made every study block count. Instead of getting lost in walls of text, I mastered why each distractor was unsafe and jumped from borderline to Very High readiness.",
  },
  {
    name: "Raquel Dael-Abasta, RN",
    initials: "RD",
    date: "Passed NCLEX-RN • CAT Ready",
    quote:
      "Combining the on-demand 3-Day Review with timed CAT exams gave me a clear daily structure while working full-time shifts.",
  },
  {
    name: "Ellen Sar, RN",
    initials: "ES",
    date: "Passed NCLEX-RN • 85 Questions",
    quote:
      "After failing once with another bank, switching to NurseFord SurePASS+ changed everything. The live M/W/F sessions clicked pharmacology and prioritization for me.",
  },
  {
    name: "Victoria Lisojo, RN",
    initials: "VL",
    date: "Passed NCLEX-RN • International Nurse",
    quote:
      "The unfolding NGN bow-tie and matrix questions prepared me far beyond memorization—I knew exactly how to prioritize unstable patients on exam day.",
  },
  {
    name: "Brittany Roberts, RN",
    initials: "BR",
    date: "Passed NCLEX-RN • First Attempt",
    quote:
      "Every single readiness assessment tracked right alongside my weak Client Needs areas so I focused my last two weeks purely on high-yield topics.",
  },
  {
    name: "Malsha Liyanage, RN",
    initials: "ML",
    date: "Passed NCLEX-RN • 85 Questions",
    quote:
      "Affordable, clear, and spot-on compared to Pearson VUE. Shut off at 85 questions and verified my license two days later.",
  },
];

const FEATURE_TABS = [
  {
    id: "ngn",
    label: "NGN Ready",
    heading: "Built for the NGN (Next Generation NCLEX®)",
    description:
      "Practice every official NCSBN clinical judgment item type so nothing surprises you on test day.",
    bullets: [
      "Unfolding 6-part clinical judgment case studies",
      "Extended multiple-response & partial-credit SATA scoring",
      "Matrix grid, drag-and-drop & drop-down cloze items",
      "Bow-Tie prioritization & intervention builder questions",
    ],
    previewTitle: "NGN Bow-Tie Case Study • Sepsis Recognition",
    previewBadge: "Partial Credit • 5 pts",
    previewStats: [
      { label: "Condition Most Likely", value: "Septic Shock" },
      { label: "Priority Action 1", value: "Obtain blood cultures" },
      { label: "Priority Action 2", value: "Administer IV fluids" },
    ],
  },
  {
    id: "rationales",
    label: "Content-rich Rationales",
    heading: 'Learn the “Why”',
    description:
      "Every question teaches clinical reasoning with crisp comparisons, visuals, and concise educator notes.",
    bullets: [
      "Option-by-option explanations for right and wrong choices",
      "Multimedia images, lab tables, ECG strips & comparison charts",
      "Video-enhanced rationales hosted by experienced nurse educators",
      "One-click flashcard & weak-area tagging during Tutor mode",
    ],
    previewTitle: "Educator Rationale • Digoxin Toxicity",
    previewBadge: "Video + Table Breakdown",
    previewStats: [
      { label: "Therapeutic Level", value: "0.5 – 2.0 ng/mL" },
      { label: "Early Warning Sign", value: "Yellow-green halos / Nausea" },
      { label: "Antidote Ready", value: "Digoxin Immune Fab" },
    ],
  },
  {
    id: "custom",
    label: "Customized Studying",
    heading: "Study your way",
    description:
      "Build targeted quizzes by specific NCLEX® test plan domains, nursing subjects, or unused questions.",
    bullets: [
      "Filter by NCSBN Client Needs categories & body systems",
      "Switch seamlessly between Tutor mode and strict Timed CAT",
      "Create Unused, Incorrect, or Flagged-only remediation sets",
      "Sync study progress across desktop, tablet, and mobile",
    ],
    previewTitle: "Custom Exam Builder • Filters Active",
    previewBadge: "3,100+ RN Items",
    previewStats: [
      { label: "Pharmacology & Parenteral", value: "540 Qs Available" },
      { label: "Physiological Adaptation", value: "680 Qs Available" },
      { label: "Safe & Effective Care", value: "490 Qs Available" },
    ],
  },
  {
    id: "readiness",
    label: "Unlimited Readiness Assessments^",
    heading: "Test yourself (Literally)",
    description:
      "Take full 85-question mock NCLEX® readiness assessments engineered to mirror exam-day stamina.",
    bullets: [
      "Instant pass-probability rating: Low, Borderline, High, or Very High",
      "4 consecutive High/Very High scores correlate with a 98.98% pass rate*",
      "Unlimited readiness generation across unused Q-Bank items^",
      "Includes 4 Computer Adaptive Testing (CAT) simulators (85–150 Qs)",
    ],
    previewTitle: "Readiness Assessment #4 Result",
    previewBadge: "Very High Chance of Passing",
    previewStats: [
      { label: "Assessment Score", value: "74.1% (Peer Avg: 58%)" },
      { label: "Streak Status", value: "4 / 4 High Scores Met*" },
      { label: "Predicted Outcome", value: "98.98% Pass Odds*" },
    ],
  },
  {
    id: "insights",
    label: "Performance Insights",
    heading: "Track your progress",
    description:
      "Spot weak Client Needs subcategories instantly with visual mastery analytics and remediation priorities.",
    bullets: [
      "Live accuracy vs. national peer benchmark across every subject",
      "Domain-by-domain breakdown mapped to the 2026 RN blueprint",
      "Time-per-question pacing tracker for CAT stamina",
      "Exportable remediation checklists before your test date",
    ],
    previewTitle: "NCLEX-RN® Mastery Analytics",
    previewBadge: "2026 Blueprint Synced",
    previewStats: [
      { label: "Management of Care", value: "81% Mastery" },
      { label: "Safety & Infection Control", value: "78% Mastery" },
      { label: "Pharmacological Therapies", value: "72% Mastery" },
    ],
  },
];

const MARQUEE_REVIEWS = [
  {
    name: "Kayla M., BSN, RN",
    date: "Aug 2026",
    text: "Four consecutive High readiness scores gave me total confidence walking into Pearson VUE. Shut off right at 85!",
  },
  {
    name: "Marcus D., RN",
    date: "Sep 2026",
    text: "The CAT exams feel eerily accurate to real adaptive testing. Worth every dollar compared to pricey prep banks.",
  },
  {
    name: "Priya S., RN",
    date: "Oct 2026",
    text: "Loved how concise every rationale is. You immediately see why an option is unsafe without reading a textbook.",
  },
  {
    name: "Hannah K., RN",
    date: "Oct 2026",
    text: "Video rationales + M/W/F live sessions helped me jump from borderline to Very High in two weeks.",
  },
  {
    name: "Carlos V., RN",
    date: "Nov 2026",
    text: "Practiced 4 daily sample Qs at first, upgraded to SurePASS+, and passed the NCLEX-RN on my first attempt.",
  },
  {
    name: "Nadia A., RN",
    date: "Nov 2026",
    text: "As a repeat test-taker, the structured 3-month study calendar and readiness predictors kept me accountable daily.",
  },
];

const RN_FAQS = [
  {
    q: "What does NurseFord specialize in for NCLEX-RN®?",
    a: "NurseFord specializes in high-yield, clinically realistic Next Generation NCLEX-RN® (NGN) preparation combining a 3,100+ Q-Bank, Pearson VUE–style CAT simulators, predictive Readiness Assessments, and educator-led review tools.",
  },
  {
    q: "How much does NurseFord cost for NCLEX-RN®?",
    a: "Monthly NCLEX-RN® plans start at $89/month for Sure PASS, or you can save up to 40% with a one-time 3-month payment of $189 for Sure PASS or $249 for Sure PASS+ (no automatic renewal).",
  },
  {
    q: "What makes NurseFord different from traditional NCLEX prep programs?",
    a: "We deliver clinically sharp rationales without overwhelming filler, realistic 85-question Readiness Predictors with a 98.98% pass rate benchmark, true adaptive CAT pacing, and transparent pricing at a fraction of legacy prep prices.",
  },
  {
    q: "Are all 2026 NGN question types included?",
    a: "Yes. Every NCLEX-RN® Q-Bank includes unfolding 6-question clinical case studies, bow-tie items, matrix multiple-response grids, drop-down cloze, drag-and-drop, and partial-credit SATA scoring.",
  },
  {
    q: "How does the SurePASS Guarantee work?",
    a: "Students enrolled in an eligible 3-month Sure PASS or Sure PASS+ plan who achieve 4 consecutive High or Very High Readiness Assessment scores and follow completion criteria receive full pass-guarantee protection.*",
  },
  {
    q: "How accurate are the Readiness Assessments?",
    a: "Across tracked NCLEX-RN® candidates who earn 4 consecutive High or Very High scores, 98.98% pass their NCLEX-RN® exam on the first attempt following assessment completion.",
  },
  {
    q: "Can I study on my phone or tablet as well as desktop?",
    a: "Yes. Your exams, CAT simulators, analytics, and saved questions stay synced in real time across desktop, tablet, and mobile browsers.",
  },
  {
    q: "What is included in the NurseFord RN Exit Exam?",
    a: "The Exit Exam is a 150-question timed comprehensive benchmark exam mirroring end-of-program RN testing stamina, complete with post-exam rationales and domain analytics ($39 value — included free in Sure PASS+ or available standalone for $59).",
  },
  {
    q: "Can I try questions before buying a plan?",
    a: "Yes! Click 'Try Free' at the top of this page for an interactive demo or visit our Daily Sample Questions page for 4 fresh NCLEX® questions every day with full rationales.",
  },
  {
    q: "How do I reach support if I need study or technical help?",
    a: "Use the 'Chat with us' widget at the bottom right to search FAQs, open a ticket, or launch live Tawk.to chat, or reach our nursing support desk via support@nurseford.com.",
  },
];

function IntensePrepActions({ compact = false }: { compact?: boolean }) {
  const btnPadding = compact ? "py-2 px-3 text-xs" : "py-3 px-4 text-sm";
  return (
    <div>
      <div className="space-y-2.5 mb-2.5">
        <Link
          href="/prelaunch/intense-prep?exam=rn"
          className={`w-full inline-flex items-center justify-center gap-2 ${btnPadding} rounded-xl bg-[#2bb5ea] hover:bg-[#1a9fd4] text-white font-bold shadow-sm transition-all whitespace-nowrap`}
        >
          <span>Join the Waitlist</span>
        </Link>

        <Link
          href="/prelaunch/intense-prep?exam=rn&intent=deposit"
          className={`w-full inline-flex items-center justify-center gap-2 ${btnPadding} rounded-xl border border-[#7c3aed]/40 dark:border-[#c084fc]/40 hover:bg-[#f6f3ff] dark:hover:bg-white/10 text-[#2e1065] dark:text-white font-bold transition-all whitespace-nowrap`}
        >
          <span>Secure Your Spot · $50 Deposit</span>
        </Link>
      </div>

      <p
        className={`${
          compact ? "text-[10px]" : "text-[11px]"
        } text-slate-500 dark:text-purple-200/75 leading-snug`}
      >
        The $50 deposit is credited toward your Intense Prep enrollment at
        launch. Non-refundable.
      </p>
    </div>
  );
}

function ExitExamProgressionGraph() {
  return (
    <div
      className="relative rounded-2xl bg-[#faf6f0] dark:bg-[#1a083b] border border-amber-100/80 dark:border-white/10 p-3 sm:p-4 shadow-sm overflow-hidden"
      aria-label="Exit Exam confidence progression graph: Low Confidence to Take the Exit Exam (Very High) to Pass NCLEX Exam with High Score"
    >
      <svg
        viewBox="0 0 460 345"
        className="w-full h-auto block select-none"
        role="img"
        aria-labelledby="exit-exam-graph-title"
      >
        <title id="exit-exam-graph-title">
          Exit Exam Progression from Low Confidence to NCLEX High Score
        </title>
        <defs>
          <linearGradient id="stairGradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="55%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#eab308" />
          </linearGradient>
          <linearGradient id="arrowGradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
          <filter id="cardDrop" x="-12%" y="-12%" width="124%" height="130%">
            <feDropShadow
              dx="0"
              dy="4"
              stdDeviation="6"
              floodColor="#2e1065"
              floodOpacity="0.08"
            />
          </filter>
        </defs>

        {/* Subtle warm pedestal glow behind staircase */}
        <ellipse cx="360" cy="72" rx="70" ry="44" fill="#fef3c7" opacity="0.45" />

        {/* 3-Step Staircase Path */}
        <path
          d="M 28 282 H 158 Q 170 282 170 270 V 214 Q 170 202 182 202 H 294 Q 306 202 306 190 V 146 Q 306 134 318 134 H 432"
          fill="none"
          stroke="url(#stairGradient)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Staircase Node Dots */}
        <circle cx="34" cy="282" r="5" fill="#f97316" />
        <circle cx="170" cy="242" r="5" fill="#f59e0b" />
        <circle cx="306" cy="168" r="5" fill="#eab308" />

        {/* Step 1 Card: Not feeling fully prepared? */}
        <g filter="url(#cardDrop)">
          <rect x="34" y="198" width="118" height="74" rx="12" fill="#ffffff" />
          <text
            x="93"
            y="224"
            textAnchor="middle"
            fontSize="22"
            fontWeight="800"
            fill="#f59e0b"
          >
            ?
          </text>
          <text
            x="93"
            y="243"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="600"
            fill="#334155"
          >
            Not feeling fully
          </text>
          <text
            x="93"
            y="257"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="600"
            fill="#334155"
          >
            prepared?
          </text>
        </g>

        {/* Step 1 Bottom Dark Pill: Low Confidence? */}
        <rect x="37" y="294" width="112" height="29" rx="8" fill="#43464b" />
        <text
          x="93"
          y="312.5"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="600"
          fill="#ffffff"
        >
          Low Confidence?
        </text>

        {/* Step 2 Card: EXIT EXAM (Very High) */}
        <g filter="url(#cardDrop)">
          <rect x="160" y="102" width="118" height="90" rx="12" fill="#ffffff" />
          {/* Gauge Meter */}
          <path
            d="M 203 134 A 16 16 0 0 1 213 119"
            fill="none"
            stroke="#ef4444"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M 215 118.5 A 16 16 0 0 1 224 119"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M 226 119.5 A 16 16 0 0 1 235 134"
            fill="none"
            stroke="#10b981"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <line
            x1="219"
            y1="134"
            x2="230"
            y2="123"
            stroke="#1e293b"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="219" cy="134" r="2.6" fill="#1e293b" />

          <text
            x="219"
            y="156"
            textAnchor="middle"
            fontSize="12"
            fontWeight="800"
            fill="#1e293b"
          >
            EXIT EXAM
          </text>
          <rect x="184" y="165" width="70" height="18" rx="9" fill="#dcfce7" />
          <text
            x="219"
            y="177.5"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#15803d"
          >
            Very High
          </text>
        </g>

        {/* Step 2 Bottom Dark Pill: Take the Exit Exam */}
        <rect x="155" y="214" width="128" height="29" rx="8" fill="#43464b" />
        <text
          x="219"
          y="232.5"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="600"
          fill="#ffffff"
        >
          Take the Exit Exam
        </text>

        {/* Zig-Zag Upward Growth Arrow between Step 2 and Step 3 */}
        <path
          d="M 255 186 L 284 164 L 296 175 L 336 137"
          fill="none"
          stroke="url(#arrowGradient)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polygon points="344,129 326,133 338,146" fill="#f97316" />

        {/* Step 3 Card: NCLEX EXAM (High Score) */}
        <g filter="url(#cardDrop)">
          <rect x="298" y="18" width="126" height="98" rx="12" fill="#ffffff" />
          {/* Golden Trophy Icon */}
          <path
            d="M 351 34 H 371 V 45 C 371 51 366.5 55 361 55 C 355.5 55 351 51 351 45 Z"
            fill="#fbbf24"
          />
          <path
            d="M 351 37 H 346 C 345 43 347.5 46 351 46 M 371 37 H 376 C 377 43 374.5 46 371 46"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect x="359" y="55" width="4" height="6" fill="#d97706" />
          <rect x="353" y="61" width="16" height="3.5" rx="1.5" fill="#d97706" />
          {/* Trophy Sparkles */}
          <circle cx="344" cy="30" r="1.8" fill="#fbbf24" />
          <circle cx="378" cy="31" r="1.5" fill="#fbbf24" />

          <text
            x="361"
            y="82"
            textAnchor="middle"
            fontSize="12"
            fontWeight="800"
            fill="#1e293b"
          >
            NCLEX EXAM
          </text>
          <rect x="325" y="91" width="72" height="18" rx="9" fill="#dcfce7" />
          <text
            x="361"
            y="103.5"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#15803d"
          >
            High Score
          </text>
        </g>

        {/* Step 3 Bottom Dark Pill: Pass with High Score */}
        <rect x="303" y="147" width="116" height="44" rx="9" fill="#43464b" />
        <text
          x="361"
          y="165"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="600"
          fill="#ffffff"
        >
          Pass with
        </text>
        <text
          x="361"
          y="181"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="700"
          fill="#ffffff"
        >
          High Score
        </text>
      </svg>
    </div>
  );
}

export default function NclexRnLanding() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [surePassBilling, setSurePassBilling] = useState<BillingCycle>("3months");
  const [surePassPlusBilling, setSurePassPlusBilling] =
    useState<BillingCycle>("3months");

  const [storyIndex, setStoryIndex] = useState(0);
  const [activeFeatureTab, setActiveFeatureTab] = useState(FEATURE_TABS[0].id);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const activeFeature =
    FEATURE_TABS.find((t) => t.id === activeFeatureTab) ?? FEATURE_TABS[0];
  const currentStory = FEATURED_STORIES[storyIndex] ?? FEATURED_STORIES[0];

  const surePassPrice = PLAN_PRICING.surePass[surePassBilling].price;
  const surePassPlusPrice = PLAN_PRICING.surePassPlus[surePassPlusBilling].price;

  return (
    <div className="min-h-screen pt-16 sm:pt-[68px]">
      {/* ── 1. Hero Section (Matches Archer NCLEX-RN Hero Layout in Royal Purple + Electric Blue) ── */}
      <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#f6f3ff] via-[#ede9fe]/70 to-[#e0f2fe] dark:from-[#2e1065] dark:via-[#3b0764] dark:to-[#1e0944] transition-colors">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Dual CTAs */}
            <div className="lg:col-span-6 text-left">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-full bg-[#2e1065] text-white flex items-center justify-center shadow-md shrink-0">
                  <ShieldCheck className="w-5 h-5 text-[#c084fc]" />
                </div>
                <span className="text-xl sm:text-2xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
                  NCLEX-RN®
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 dark:bg-white/10 border border-purple-200 dark:border-white/20 text-[#7c3aed] dark:text-[#d8b4fe] text-xs font-semibold italic shadow-2xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>With 2026 Updates</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-extrabold text-[#2e1065] dark:text-white leading-[1.1] tracking-tight mb-5">
                Pass the{" "}
                <span className="text-[#7c3aed] dark:text-[#c084fc]">
                  NCLEX-RN
                </span>{" "}
                the First Time
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-purple-100/85 leading-relaxed max-w-xl mb-8">
                Over <strong className="text-[#2e1065] dark:text-white">1,086,000 nurses</strong>{" "}
                have trusted structured Q-Bank and CAT preparation to get ready for the NCLEX-RN®.
                Personalized study plans, CAT exams, live review sessions, and a{" "}
                <strong className="text-[#7c3aed] dark:text-[#c084fc]">
                  98.98% pass rate
                </strong>
                . Everything you need to prep for exam day.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#nclex-rn-plans"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm sm:text-base font-bold bg-[#7c3aed] hover:bg-[#6d28d9] text-white shadow-lg shadow-[#7c3aed]/25 transition-all active:scale-[0.98]"
                >
                  <span>Buy Now</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setDemoOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm sm:text-base font-bold bg-[#2bb5ea] hover:bg-[#1a9fd4] text-white shadow-lg shadow-[#2bb5ea]/25 transition-all active:scale-[0.98] cursor-pointer"
                >
                  <span>Try Free</span>
                </button>

                <Link
                  href="/nclex-rn/subjects"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-xl text-sm font-bold border border-purple-200 dark:border-white/20 bg-white/85 dark:bg-white/10 hover:border-[#7c3aed] text-[#2e1065] dark:text-white transition-all"
                >
                  <span>Browse Subjects</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Visual: Educator Portrait + Quote Bubble + 2026 Student Count */}
            <div className="lg:col-span-6 relative">
              <div className="hidden sm:inline-flex items-center gap-2.5 absolute -top-4 left-4 lg:left-8 z-20 rounded-2xl bg-[#2e1065] text-white px-5 py-3 shadow-xl -rotate-2 border border-white/15">
                <div>
                  <p className="text-xs sm:text-sm font-bold italic">
                    &ldquo;NurseFord is for nurses by nurses.&rdquo;
                  </p>
                  <p className="text-[11px] font-bold text-[#fbbf24] mt-0.5">
                    — Lead RN Nursing Faculty
                  </p>
                </div>
              </div>

              <div className="relative rounded-3xl p-4 sm:p-5 bg-[#e9d5ff]/75 dark:bg-[#2d1261] shadow-xl">
                <div className="relative h-72 sm:h-88 w-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#2e1065] via-[#4c1d95] to-[#1e1b4b]">
                  <Image
                    src="/images/pages/exams/rn-nursing/hero.png"
                    alt="NurseFord Lead RN Educator preparing NCLEX-RN study plans"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a083b]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                    <div className="rounded-xl bg-[#1a083b]/85 backdrop-blur-md border border-white/15 px-3.5 py-2">
                      <div className="text-xs sm:text-sm font-extrabold">
                        NurseFord RN Clinical Educators
                      </div>
                      <div className="text-[11px] text-purple-200">
                        DNP, MSN &amp; CCRN Nursing Review Team
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-3 absolute -bottom-4 right-4 lg:-right-2 z-20 rounded-2xl bg-white/95 dark:bg-[#2d1261]/95 backdrop-blur-md px-4 py-3 shadow-2xl border border-purple-100 dark:border-white/15">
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

      {/* ── 2. Product Options & Pricing Cards ── */}
      <section
        id="nclex-rn-plans"
        className="py-14 sm:py-20 bg-[#ede9fe]/65 dark:bg-[#240c4f] transition-colors scroll-mt-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white dark:bg-white/10 border border-purple-200 dark:border-white/20 text-[#7c3aed] dark:text-[#d8b4fe] text-xs font-bold italic mb-3">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>With 2026 Updates</span>
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.5rem] font-extrabold text-[#2e1065] dark:text-white tracking-tight leading-tight">
              Choose the NCLEX-RN® exam product that&apos;s right for you
            </h2>
          </div>

          {/* 2-Step Indicator */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-extrabold tracking-widest uppercase text-[#5b21b6] dark:text-purple-200 mb-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-white/10 border border-purple-200/80 dark:border-white/15">
              <span className="w-5 h-5 rounded-full bg-[#7c3aed] text-white flex items-center justify-center text-[10px]">
                1
              </span>
              <span>Choose Your Product</span>
            </span>
            <ArrowRight className="w-4 h-4 text-[#7c3aed] dark:text-[#c084fc]" />
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-white/10 border border-purple-200/80 dark:border-white/15">
              <span className="w-5 h-5 rounded-full bg-[#2bb5ea] text-white flex items-center justify-center text-[10px]">
                2
              </span>
              <span>Choose Your Access</span>
            </span>
          </div>

          {/* 3-Column Plan Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch max-w-6xl mx-auto">
            {/* Card 1: Sure PASS */}
            <article className="rounded-2xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/15 p-6 sm:p-7 flex flex-col justify-between shadow-sm">
              <div>
                <h3 className="text-xl font-extrabold text-[#2e1065] dark:text-white mb-2">
                  Sure <span className="text-[#7c3aed] dark:text-[#c084fc]">PASS</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed mb-5">
                  Our popular Rapid Review Combo, best for students who want practice questions
                  with on-demand content review videos, without live lectures.
                </p>

                {/* Access Radio Options */}
                <div className="space-y-2.5 mb-5">
                  <button
                    type="button"
                    onClick={() => setSurePassBilling("3months")}
                    className={`w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                      surePassBilling === "3months"
                        ? "border-[#7c3aed] bg-[#f6f3ff] dark:bg-[#7c3aed]/20 ring-2 ring-[#7c3aed]/15"
                        : "border-slate-200 dark:border-white/15 hover:border-purple-200"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#2e1065] dark:text-white">
                        3 months{" "}
                        <span className="ml-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px]">
                          Save 29%
                        </span>
                      </span>
                      <span className="text-base font-extrabold text-[#2e1065] dark:text-white">
                        $189.00{" "}
                        <span className="text-xs font-medium line-through text-slate-400">
                          $267.00
                        </span>
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-purple-200/80 mt-1">
                      One payment. No renewal. 3-Day Live Review included.
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSurePassBilling("monthly")}
                    className={`w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                      surePassBilling === "monthly"
                        ? "border-[#7c3aed] bg-[#f6f3ff] dark:bg-[#7c3aed]/20 ring-2 ring-[#7c3aed]/15"
                        : "border-slate-200 dark:border-white/15 hover:border-purple-200"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#2e1065] dark:text-white">
                        Monthly
                      </span>
                      <span className="text-base font-extrabold text-[#2e1065] dark:text-white">
                        $89.00<span className="text-xs font-medium">/mo</span>
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-purple-200/80 mt-1">
                      Renews monthly. Cancel anytime.
                    </div>
                  </button>
                </div>

                <Link
                  href={`/dashboards/nclex-rn/vista/subscriptions/items?plan=sure-pass&billing=${surePassBilling}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#2e1065] hover:bg-[#4c1d95] text-white text-sm font-bold shadow-sm transition-all mb-5"
                >
                  <span>Buy Now | {surePassPrice}</span>
                </Link>

                <ul className="space-y-2.5 text-xs text-slate-600 dark:text-purple-100/85">
                  {CORE_PLAN_FEATURES.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#7c3aed] dark:text-[#c084fc] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#compare-plans"
                className="mt-6 inline-flex items-center justify-center gap-1 text-xs font-bold text-[#7c3aed] dark:text-[#c084fc] hover:underline"
              >
                <span>Learn More</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </article>

            {/* Card 2: Sure PASS+ (Most Popular! Pass Guaranteed!) */}
            <article className="relative rounded-2xl bg-white dark:bg-[#2d1261] border-2 border-[#7c3aed] dark:border-[#c084fc] p-6 sm:p-7 flex flex-col justify-between shadow-xl shadow-[#7c3aed]/15">
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#2bb5ea] text-white text-[11px] font-extrabold whitespace-nowrap shadow-md">
                Most Popular! Pass Guaranteed!
              </span>

              <div>
                <h3 className="text-xl font-extrabold text-[#2e1065] dark:text-white mb-2 mt-1">
                  Sure <span className="text-[#7c3aed] dark:text-[#c084fc]">PASS+</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed mb-5">
                  Complete NCLEX prep, our most popular study option. Best for students who want
                  flexible live review &amp; self-study options and everything for NCLEX success
                  in one place.
                </p>

                <div className="space-y-2.5 mb-4">
                  <button
                    type="button"
                    onClick={() => setSurePassPlusBilling("3months")}
                    className={`w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                      surePassPlusBilling === "3months"
                        ? "border-[#7c3aed] bg-[#f6f3ff] dark:bg-[#7c3aed]/20 ring-2 ring-[#7c3aed]/15"
                        : "border-slate-200 dark:border-white/15 hover:border-purple-200"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#2e1065] dark:text-white">
                        3 months{" "}
                        <span className="ml-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px]">
                          Save 40%
                        </span>
                      </span>
                      <span className="text-base font-extrabold text-[#2e1065] dark:text-white">
                        $249.00{" "}
                        <span className="text-xs font-medium line-through text-slate-400">
                          $417.00
                        </span>
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-purple-200/80 mt-1">
                      One payment. No renewal. Guarantee included.
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSurePassPlusBilling("monthly")}
                    className={`w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                      surePassPlusBilling === "monthly"
                        ? "border-[#7c3aed] bg-[#f6f3ff] dark:bg-[#7c3aed]/20 ring-2 ring-[#7c3aed]/15"
                        : "border-slate-200 dark:border-white/15 hover:border-purple-200"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#2e1065] dark:text-white">
                        Monthly
                      </span>
                      <span className="text-base font-extrabold text-[#2e1065] dark:text-white">
                        $139.00<span className="text-xs font-medium">/mo</span>
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-purple-200/80 mt-1">
                      Renews monthly. Cancel anytime.
                    </div>
                  </button>
                </div>

                {/* Bonus Free Exit Exam Pill */}
                <div className="flex items-center justify-between rounded-xl bg-[#fff7ed] dark:bg-orange-500/15 border border-orange-200 dark:border-orange-400/25 px-3.5 py-2 mb-4">
                  <span className="text-xs font-bold text-[#9a3412] dark:text-orange-200">
                    $39 Value Exit Exam Included
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#f97316] text-white text-[10px] font-extrabold uppercase">
                    Free
                  </span>
                </div>

                <Link
                  href={`/dashboards/nclex-rn/vista/subscriptions/items?plan=sure-pass-plus&billing=${surePassPlusBilling}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] hover:from-[#6d28d9] hover:to-[#5b21b6] text-white text-sm font-bold shadow-md shadow-[#7c3aed]/25 transition-all mb-5"
                >
                  <span>Buy Now | {surePassPlusPrice}</span>
                </Link>

                <ul className="space-y-2.5 text-xs text-slate-600 dark:text-purple-100/85">
                  {CORE_PLAN_FEATURES.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#7c3aed] dark:text-[#c084fc] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#compare-plans"
                className="mt-6 inline-flex items-center justify-center gap-1 text-xs font-bold text-[#7c3aed] dark:text-[#c084fc] hover:underline"
              >
                <span>Learn More</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </article>

            {/* Card 3: Intense PREP */}
            <article className="rounded-2xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/15 p-6 sm:p-7 flex flex-col justify-between shadow-sm">
              <div>
                <h3 className="text-xl font-extrabold text-[#2e1065] dark:text-white mb-2">
                  Intense <span className="text-[#2bb5ea]">PREP</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed mb-5">
                  Maximum NCLEX support, best for repeat test takers or high-anxiety students who
                  want an additional layer of structured accountability and small-group tutoring.
                </p>

                <div className="mb-5">
                  <IntensePrepActions />
                </div>

                <ul className="space-y-2.5 text-xs text-slate-600 dark:text-purple-100/85">
                  {INTENSE_PREP_FEATURES.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#2bb5ea] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#compare-plans"
                className="mt-6 inline-flex items-center justify-center gap-1 text-xs font-bold text-[#7c3aed] dark:text-[#c084fc] hover:underline"
              >
                <span>Learn More</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </article>
          </div>

          {/* ── 3. Comparison Table ── */}
          <div id="compare-plans" className="mt-16 max-w-6xl mx-auto scroll-mt-24">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
                Compare NCLEX-RN® Study Plans
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-purple-100/80 mt-2">
                Review our NCLEX preparation programs side by side and choose the plan that best
                fits your study needs and timeline.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-purple-100 dark:border-white/15 bg-white dark:bg-[#2d1261] shadow-md">
              <table className="w-full min-w-[740px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-purple-100 dark:border-white/10">
                    <th className="p-5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-purple-200 w-[40%]">
                      Included Features
                    </th>
                    <th className="p-5 text-center w-[20%]">
                      <div className="text-base font-extrabold text-[#2e1065] dark:text-white">
                        Sure PASS
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setSurePassBilling((prev) =>
                            prev === "3months" ? "monthly" : "3months"
                          )
                        }
                        className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f6f3ff] dark:bg-white/10 text-[11px] font-bold text-[#7c3aed] dark:text-[#c084fc] cursor-pointer"
                      >
                        <span>{surePassBilling === "3months" ? "3 Months" : "Monthly"}</span>
                        <ChevronDown className="w-3 h-3" />
                      </button>
                    </th>
                    <th className="p-5 text-center w-[20%] bg-[#f6f3ff]/80 dark:bg-[#7c3aed]/15 relative">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#f97316] text-white text-[10px] font-extrabold uppercase mb-1">
                        Recommended
                      </span>
                      <div className="text-base font-extrabold text-[#2e1065] dark:text-white">
                        Sure PASS+
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setSurePassPlusBilling((prev) =>
                            prev === "3months" ? "monthly" : "3months"
                          )
                        }
                        className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-white/10 text-[11px] font-bold text-[#7c3aed] dark:text-[#c084fc] cursor-pointer"
                      >
                        <span>
                          {surePassPlusBilling === "3months" ? "3 Months" : "Monthly"}
                        </span>
                        <ChevronDown className="w-3 h-3" />
                      </button>
                    </th>
                    <th className="p-5 text-center w-[20%]">
                      <div className="text-base font-extrabold text-[#2e1065] dark:text-white">
                        Intense PREP
                      </div>
                      <div className="mt-1.5 text-[11px] font-bold text-[#2bb5ea]">
                        Cohort Waitlist
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-50 dark:divide-white/10 text-xs sm:text-[13px]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.label}
                      className="hover:bg-[#faf8ff] dark:hover:bg-white/5 transition-colors"
                    >
                      <td className="px-5 py-3.5 font-medium text-[#2e1065] dark:text-purple-100">
                        {row.label}
                      </td>
                      <td className="px-5 py-3.5 text-center">
                        {row.surePass ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />
                        ) : (
                          <span className="text-slate-300 dark:text-white/25 font-bold">
                            -----
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-center bg-[#f6f3ff]/50 dark:bg-[#7c3aed]/10">
                        {row.surePassPlus ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />
                        ) : (
                          <span className="text-slate-300 dark:text-white/25 font-bold">
                            -----
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-center">
                        {row.intensePrep ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />
                        ) : (
                          <span className="text-slate-300 dark:text-white/25 font-bold">
                            -----
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#faf8ff] dark:bg-[#1a083b]/50">
                    <td className="p-5 font-bold text-[#2e1065] dark:text-white">
                      Get Started
                    </td>
                    <td className="p-4 text-center">
                      <Link
                        href={`/dashboards/nclex-rn/vista/subscriptions/items?plan=sure-pass&billing=${surePassBilling}`}
                        className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-[#7c3aed] text-[#7c3aed] dark:text-[#c084fc] hover:bg-[#7c3aed] hover:text-white text-xs font-bold transition-all whitespace-nowrap"
                      >
                        Buy Now | {surePassPrice}
                      </Link>
                    </td>
                    <td className="p-4 text-center bg-[#f6f3ff]/80 dark:bg-[#7c3aed]/15">
                      <Link
                        href={`/dashboards/nclex-rn/vista/subscriptions/items?plan=sure-pass-plus&billing=${surePassPlusBilling}`}
                        className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold shadow-sm transition-all whitespace-nowrap"
                      >
                        Buy Now | {surePassPlusPrice}
                      </Link>
                    </td>
                    <td className="p-4 text-center align-top">
                      <IntensePrepActions compact />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Student Success Stories & Pass Rate Stats Carousel ── */}
      <section className="py-14 sm:py-20 bg-white dark:bg-[#1a083b] transition-colors">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.4rem] font-extrabold text-[#2e1065] dark:text-white tracking-tight">
              Student Success Stories: NCLEX Journey with NurseFord
            </h2>
          </div>

          {/* 3 Stats Callout Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto mb-12 text-center">
            <div className="rounded-2xl border border-purple-100 dark:border-white/10 bg-[#f6f3ff] dark:bg-[#2d1261] p-6">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#7c3aed] dark:text-[#c084fc]">
                1,086,000+
              </div>
              <div className="text-xs sm:text-sm font-bold text-[#2e1065] dark:text-white mt-1">
                Happy Students
              </div>
            </div>
            <div className="rounded-2xl border border-purple-100 dark:border-white/10 bg-[#ecfdf5]/70 dark:bg-[#2d1261] p-6">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#059669] dark:text-emerald-300">
                98.98% *
              </div>
              <div className="text-xs sm:text-sm font-bold text-[#2e1065] dark:text-white mt-1">
                NCLEX Pass Rate
              </div>
            </div>
            <div className="rounded-2xl border border-purple-100 dark:border-white/10 bg-[#e0f2fe]/70 dark:bg-[#2d1261] p-6">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#0284c7] dark:text-[#38bdf8]">
                18,261+
              </div>
              <div className="text-xs sm:text-sm font-bold text-[#2e1065] dark:text-white mt-1">
                Student Testimonials
              </div>
            </div>
          </div>

          {/* Single-Card Testimonial Carousel */}
          <div className="max-w-3xl mx-auto">
            <div className="rounded-3xl border border-purple-100 dark:border-white/15 bg-[#faf8ff] dark:bg-[#2d1261] p-6 sm:p-8 shadow-sm relative">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7c3aed] to-[#2bb5ea] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                    {currentStory.initials}
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-extrabold text-[#2e1065] dark:text-white">
                      {currentStory.name}
                    </div>
                    <div className="text-xs font-semibold text-[#7c3aed] dark:text-[#c084fc]">
                      {currentStory.date}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 text-amber-400">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-current" />
                  ))}
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-700 dark:text-purple-100 leading-relaxed min-h-[72px]">
                &ldquo;{currentStory.quote}&rdquo;
              </p>

              <div className="mt-6 pt-4 border-t border-purple-100 dark:border-white/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setStoryIndex((prev) =>
                      prev === 0 ? FEATURED_STORIES.length - 1 : prev - 1
                    )
                  }
                  aria-label="Previous testimonial"
                  className="w-9 h-9 rounded-full border border-purple-200 dark:border-white/20 bg-white dark:bg-[#1a083b] text-[#2e1065] dark:text-white hover:border-[#7c3aed] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2">
                  {FEATURED_STORIES.map((st, idx) => (
                    <button
                      key={st.name}
                      type="button"
                      onClick={() => setStoryIndex(idx)}
                      aria-label={`View testimonial ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        idx === storyIndex
                          ? "w-7 bg-[#7c3aed]"
                          : "w-2.5 bg-purple-200 dark:bg-white/25"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setStoryIndex((prev) => (prev + 1) % FEATURED_STORIES.length)
                  }
                  aria-label="Next testimonial"
                  className="w-9 h-9 rounded-full border border-purple-200 dark:border-white/20 bg-white dark:bg-[#1a083b] text-[#2e1065] dark:text-white hover:border-[#7c3aed] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* ── 5. Unlimited Readiness Assessments Callout + 5 Interactive Feature Tabs ── */}
          <div className="mt-16 max-w-6xl mx-auto">
            {/* Dashed Readiness Assessments Banner */}
            <div className="rounded-3xl border-2 border-dashed border-[#7c3aed]/35 dark:border-[#c084fc]/35 bg-[#f6f3ff]/70 dark:bg-[#240c4f] p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-8 mb-14">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-white/10 text-[#7c3aed] dark:text-[#c084fc] text-xs font-extrabold mb-3">
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>Predictive Exam Readiness</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
                  Unlimited Readiness Assessments^
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-purple-100/80 mt-2.5 leading-relaxed">
                  Get predictive scores and track your progress with every test—know exactly when
                  you&apos;re ready to ace the NCLEX-RN®.
                </p>
              </div>

              <div className="w-full lg:w-[340px] rounded-2xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/15 p-4 shadow-md shrink-0">
                <div className="flex items-center justify-between text-xs font-bold mb-2">
                  <span className="text-[#2e1065] dark:text-white">
                    Readiness Streak Status
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-300">
                    Very High
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2 mb-3">
                  {["#1 High", "#2 High", "#3 V.High", "#4 V.High"].map((s) => (
                    <div
                      key={s}
                      className="rounded-lg bg-emerald-50 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold text-center py-1.5"
                    >
                      {s}
                    </div>
                  ))}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-purple-200/80">
                  4 consecutive High / Very High scores ={" "}
                  <strong className="text-[#7c3aed] dark:text-[#c084fc]">
                    98.98% Pass Rate*
                  </strong>
                </div>
              </div>
            </div>

            {/* Interactive 5-Tab Feature Showcase */}
            <div className="rounded-3xl border border-purple-100 dark:border-white/15 bg-[#faf8ff] dark:bg-[#240c4f] p-6 sm:p-10 shadow-sm">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2e1065] dark:text-white text-center mb-8">
                Sure PASS has everything You Need to Succeed
              </h2>

              {/* Tabs Bar */}
              <div className="flex flex-wrap justify-center gap-2 sm:gap-5 border-b border-purple-200/70 dark:border-white/10 pb-3 mb-8">
                {FEATURE_TABS.map((tab) => {
                  const active = tab.id === activeFeatureTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveFeatureTab(tab.id)}
                      className={`pb-2 px-2 text-xs sm:text-sm font-bold border-b-2 transition-all cursor-pointer ${
                        active
                          ? "border-[#7c3aed] text-[#7c3aed] dark:text-[#c084fc]"
                          : "border-transparent text-slate-500 dark:text-purple-200/70 hover:text-[#2e1065] dark:hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Feature Panel */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#2e1065] dark:text-white">
                    {activeFeature.heading}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed">
                    {activeFeature.description}
                  </p>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-[#2e1065] dark:text-purple-100">
                    {activeFeature.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#7c3aed] dark:text-[#c084fc] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href="#nclex-rn-plans"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs sm:text-sm font-bold shadow-sm transition-all"
                    >
                      <span>Buy Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <Link
                      href="/pages/sample-questions"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#2bb5ea] hover:underline"
                    >
                      <span>Try 4 Daily Sample Qs</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Right Dynamic Feature Mockup Card */}
                <div className="lg:col-span-6">
                  <div className="rounded-2xl border border-purple-200/80 dark:border-white/15 bg-white dark:bg-[#2d1261] p-5 sm:p-6 shadow-md">
                    <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-purple-50 dark:border-white/10">
                      <span className="text-xs sm:text-sm font-extrabold text-[#2e1065] dark:text-white">
                        {activeFeature.previewTitle}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#f3e8ff] dark:bg-[#7c3aed]/25 text-[#7c3aed] dark:text-[#d8b4fe] text-[10px] font-extrabold">
                        {activeFeature.previewBadge}
                      </span>
                    </div>
                    <div className="space-y-3">
                      {activeFeature.previewStats.map((st) => (
                        <div
                          key={st.label}
                          className="rounded-xl bg-[#f6f3ff] dark:bg-[#1a083b] px-4 py-3 flex items-center justify-between gap-3"
                        >
                          <span className="text-xs font-semibold text-slate-600 dark:text-purple-200">
                            {st.label}
                          </span>
                          <span className="text-xs font-extrabold text-[#2e1065] dark:text-[#c084fc]">
                            {st.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── 6. Standalone Add-On: NurseFord RN Exit Exam ── */}
          <div className="mt-16 max-w-6xl mx-auto rounded-3xl border border-purple-100 dark:border-white/15 bg-[#faf6f0] dark:bg-[#2d1261] p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6">
                <ExitExamProgressionGraph />
              </div>
              <div className="lg:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2e1065] dark:text-white">
                    NurseFord RN Exit Exam
                  </h2>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white dark:bg-white/10 text-[#7c3aed] dark:text-[#c084fc] text-xs font-bold border border-purple-200/80 dark:border-white/15">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Validity 30 Days</span>
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed">
                  The Exit Exam is a full-length, timed mock NCLEX designed to mirror the real
                  test. With 150 questions, no breaks, and detailed performance insights, it&apos;s
                  the perfect final challenge before exam day.
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-[#2e1065] dark:text-purple-100">
                  {[
                    "150-question timed exam matching real exam pacing & pressure",
                    "Detailed performance insights post-exam by Client Needs",
                    "Complete step-by-step rationales provided after completion",
                    "Included free in Sure PASS+ or purchasable standalone",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#7c3aed] dark:text-[#c084fc] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/dashboards/nclex-rn/vista/subscriptions/items?plan=rn-exit-exam"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-sm font-bold shadow-md shadow-[#7c3aed]/25 transition-all"
                >
                  <span>Buy Now | $59.00</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. Our Successful Students Marquee + Story Banner ── */}
      <section className="py-14 sm:py-16 bg-[#f6f3ff] dark:bg-[#240c4f] overflow-hidden transition-colors">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
            Our Successful Students
          </h2>
          <p className="text-sm text-slate-600 dark:text-purple-100/80 mt-2">
            Hear firsthand from those who&apos;ve transformed their dreams into reality with
            NurseFord.
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div className="nurseford-marquee-track flex gap-5 w-max px-4">
            {[...MARQUEE_REVIEWS, ...MARQUEE_REVIEWS].map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="w-[310px] sm:w-[350px] shrink-0 rounded-2xl border border-purple-100 dark:border-white/15 bg-[#faf8ff] dark:bg-[#2d1261] p-5 flex flex-col justify-between"
              >
                <p className="text-xs sm:text-sm text-slate-700 dark:text-purple-100 leading-relaxed mb-4">
                  &ldquo;{item.text}&rdquo;
                </p>
                <div className="flex items-center justify-between text-xs pt-3 border-t border-purple-100 dark:border-white/10">
                  <span className="font-extrabold text-[#2e1065] dark:text-white">
                    {item.name}
                  </span>
                  <span className="font-semibold text-[#7c3aed] dark:text-[#c084fc]">
                    {item.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-4 mt-10">
          <div className="rounded-2xl border border-purple-100 dark:border-white/15 bg-[#f6f3ff] dark:bg-[#2d1261] p-6 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span className="w-11 h-11 rounded-2xl bg-[#7c3aed] text-white flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </span>
              <p className="text-xs sm:text-sm font-semibold text-[#2e1065] dark:text-white">
                Explore 18,200+ NurseFord student success stories for inspiration and insight
                into their achievements.
              </p>
            </div>
            <Link
              href="/#testimonials"
              className="px-5 py-2.5 rounded-xl bg-[#2e1065] hover:bg-[#4c1d95] text-white text-xs font-bold shrink-0 transition-colors"
            >
              View More Stories
            </Link>
          </div>
        </div>
      </section>

      {/* ── 9. Frequently Asked Questions Accordion ── */}
      <section className="py-14 sm:py-16 bg-[#f6f3ff] dark:bg-[#240c4f] transition-colors">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-600 dark:text-purple-100/80 mt-2">
              Need Answers? Find them here...
            </p>
          </div>

          <div className="space-y-3">
            {RN_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-purple-100 dark:border-white/15 bg-white dark:bg-[#2d1261] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#2e1065] dark:text-white">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#7c3aed] dark:text-[#c084fc] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 dark:text-purple-100/85 leading-relaxed border-t border-purple-50 dark:border-white/10 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 10. Mobile App Promo Banner & Footnotes ── */}
      <section className="py-14 sm:py-16 bg-white dark:bg-[#1a083b] transition-colors">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#2e1065] via-[#4c1d95] to-[#1e1b4b] p-7 sm:p-12 text-white shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-[#38bdf8] text-xs font-bold">
                <Smartphone className="w-3.5 h-3.5" />
                <span>Cross-Device Sync</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                NCLEX-RN® goes mobile with NurseFord
              </h2>
              <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed max-w-xl">
                Seamless preparation on the go. Access our comprehensive Q-Bank, CAT simulators,
                and rationales anytime, anywhere from desktop, tablet, or mobile.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/dashboards/nclex-rn"
                  className="px-5 py-3 rounded-xl bg-white text-[#2e1065] hover:bg-purple-50 text-xs sm:text-sm font-extrabold shadow-md transition-all"
                >
                  Open Mobile Web App
                </Link>
                <Link
                  href="/pages/sample-questions"
                  className="px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs sm:text-sm font-bold transition-all"
                >
                  Try 4 Sample Questions
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 space-y-2">
                <div className="text-[10px] font-bold uppercase text-[#38bdf8]">
                  Timed Mode
                </div>
                <div className="text-xs font-bold leading-snug">
                  A client with acute chest pain presents to triage...
                </div>
                <div className="space-y-1.5 pt-1">
                  <div className="h-5 rounded-md bg-white/15" />
                  <div className="h-5 rounded-md bg-emerald-400/35 border border-emerald-300/40" />
                  <div className="h-5 rounded-md bg-white/10" />
                </div>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 space-y-2 mt-4">
                <div className="text-[10px] font-bold uppercase text-[#c084fc]">
                  Statistics
                </div>
                <div className="text-lg font-extrabold text-emerald-300">
                  98.98%*
                </div>
                <div className="text-[11px] text-purple-100/80">
                  Very High Pass Readiness
                </div>
                <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                  <div className="h-full w-4/5 bg-gradient-to-r from-[#2bb5ea] to-[#c084fc]" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 text-[11px] text-slate-400 dark:text-purple-200/60 space-y-1.5 leading-relaxed">
            <p>
              *SurePASS Guarantee applies to qualifying 3-month Sure PASS / Sure PASS+ plans upon
              achieving 4 consecutive High or Very High Readiness Assessment scores.
            </p>
            <p>
              ^Unlimited Readiness Assessments generate exams from unused Q-Bank items. NCLEX-RN®
              and Next Generation NCLEX® (NGN) are registered trademarks of the National Council
              of State Boards of Nursing (NCSBN), which does not sponsor or endorse NurseFord.
            </p>
          </div>
        </div>
      </section>

      <TryFreeDemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        initialCourse="nclex-rn"
      />
    </div>
  );
}
