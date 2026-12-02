"use client";

import { useState, useEffect, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  X,
  ArrowLeft,
  ArrowRight,
  User,
  Mail,
  Phone,
  ChevronDown,
  ExternalLink,
  GraduationCap,
  Stethoscope,
  Sparkles,
} from "lucide-react";
import NurseFordMark from "@/components/common/brand/NurseFordMark";

export type DemoCourseTrack = "nclex-rn" | "nclex-pn";

interface TryFreeDemoModalProps {
  open: boolean;
  onClose: () => void;
  initialCourse?: DemoCourseTrack;
}

const COUNTRY_CODES = [
  { code: "+1", flag: "🇺🇸", label: "US (+1)" },
  { code: "+1", flag: "🇨🇦", label: "CA (+1)" },
  { code: "+44", flag: "🇬🇧", label: "UK (+44)" },
  { code: "+254", flag: "🇰🇪", label: "KE (+254)" },
  { code: "+234", flag: "🇳🇬", label: "NG (+234)" },
  { code: "+91", flag: "🇮🇳", label: "IN (+91)" },
  { code: "+61", flag: "🇦🇺", label: "AU (+61)" },
];

const DEMO_COURSES: Array<{
  id: DemoCourseTrack;
  label: string;
  sub: string;
  avatar: string;
}> = [
  {
    id: "nclex-rn",
    label: "NCLEX-RN®",
    sub: "Registered Nurse Q-Bank",
    avatar: "/images/hero-nurse-male.png",
  },
  {
    id: "nclex-pn",
    label: "NCLEX-PN®",
    sub: "Practical Nurse Q-Bank",
    avatar: "/images/pages/exams/rn-nursing/hero.png",
  },
];

export default function TryFreeDemoModal({
  open,
  onClose,
  initialCourse = "nclex-rn",
}: TryFreeDemoModalProps) {
  const router = useRouter();
  const [phase, setPhase] = useState<"splash" | "step1" | "step2">("splash");
  const [selectedCourse, setSelectedCourse] = useState<DemoCourseTrack>(initialCourse);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+1");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Brief Archer-style splash transition & route pre-warming when modal opens
  useEffect(() => {
    if (!open) return;
    setSubmitting(false);
    setPhase("splash");
    router.prefetch("/dashboards/nclex-rn");
    router.prefetch("/dashboards/nclex-pn");
    const timer = setTimeout(() => {
      setPhase("step1");
    }, 650);
    return () => clearTimeout(timer);
  }, [open, router]);

  useEffect(() => {
    if (open && phase === "step2") {
      router.prefetch(`/dashboards/${selectedCourse}`);
    }
  }, [open, phase, selectedCourse, router]);

  // Escape key & body scroll lock
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isPhoneValid = phone.replace(/\D/g, "").length >= 7;
  const isFormValid = name.trim().length >= 2 && isEmailValid && isPhoneValid;

  const handleChooseAudience = (track: DemoCourseTrack) => {
    setSelectedCourse(track);
    setPhase("step2");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isFormValid || submitting) return;
    setSubmitting(true);

    try {
      localStorage.setItem(
        "nurseford_demo_profile",
        JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: `${countryCode}${phone.trim()}`,
          course: selectedCourse,
          startedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage errors cleanly
    }

    const targetUrl = `/dashboards/${selectedCourse}`;
    // Navigate directly without replaceState race so the modal never sticks on "Launching Demo..."
    window.location.assign(targetUrl);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1a083b]/65 backdrop-blur-[6px] animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nurseford-demo-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* ── Brief Archer-Style Splash Screen ── */}
      {phase === "splash" && (
        <div className="w-full max-w-[460px] rounded-3xl bg-gradient-to-br from-[#2e1065] via-[#4c1d95] to-[#3b0764] border border-white/20 p-10 text-center text-white shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-white/15 border border-white/25 flex items-center justify-center mx-auto mb-5 shadow-lg">
            <NurseFordMark className="w-10 h-10" />
          </div>
          <p className="text-base font-medium text-purple-100 mb-3">
            Welcome to your personalized
          </p>
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/15 border border-white/25 text-lg font-extrabold text-white shadow-inner">
            <Sparkles className="w-4 h-4 text-[#38bdf8]" />
            <span>Free Demo Experience!</span>
          </span>
        </div>
      )}

      {/* ── Step 1: Audience & Demo Mode Selector (Archer #demo Step 1) ── */}
      {phase === "step1" && (
        <div className="relative w-full max-w-[800px] rounded-3xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/15 p-6 sm:p-9 shadow-2xl max-h-[92vh] overflow-y-auto">
          <button
            id="close-button"
            type="button"
            onClick={onClose}
            aria-label="Close demo modal"
            className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-full bg-[#f6f3ff] dark:bg-white/10 hover:bg-purple-100 dark:hover:bg-white/20 text-[#2e1065] dark:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="text-center max-w-xl mx-auto mb-7 pt-1">
            <h2
              id="nurseford-demo-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#2e1065] dark:text-white tracking-tight leading-snug"
            >
              Experience the Best of{" "}
              <span className="text-[#7c3aed] dark:text-[#c084fc]">NurseFord</span>{" "}
              Launch your Demo Now!
            </h2>
          </div>

          {/* Chat-style Prompt Bubble */}
          <div className="flex items-center gap-3.5 max-w-xl mx-auto mb-7">
            <div className="w-12 h-12 rounded-full bg-[#f3e8ff] dark:bg-white/10 border border-purple-200/70 dark:border-white/15 flex items-center justify-center shrink-0">
              <NurseFordMark className="w-7 h-7" />
            </div>
            <div className="flex-1 rounded-2xl bg-[#f3f1fe] dark:bg-white/10 border border-purple-100 dark:border-white/10 px-4 py-3 text-left">
              <h3 className="text-sm sm:text-base font-bold text-[#2e1065] dark:text-white">
                Which type of demo are you looking for?
              </h3>
              <p className="text-xs text-slate-600 dark:text-purple-200">
                Explore our NCLEX® demo based on your preference
              </p>
            </div>
          </div>

          {/* 3 Archer-Style Interactive Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Card 1: NCLEX-RN Student */}
            <button
              type="button"
              onClick={() => handleChooseAudience("nclex-rn")}
              className="group rounded-2xl bg-[#eef6ff] dark:bg-[#240c4f] border border-[#bde0fe] dark:border-white/15 p-5 text-center hover:scale-[1.02] hover:border-[#7c3aed] hover:shadow-lg transition-all duration-200 flex flex-col items-center justify-between cursor-pointer"
            >
              <div className="relative w-24 h-24 rounded-full bg-white dark:bg-white/10 border border-[#bde0fe] dark:border-white/15 overflow-hidden mb-3.5 shadow-xs">
                <Image
                  src="/images/hero-nurse-male.png"
                  alt="NCLEX-RN Student Demo"
                  fill
                  sizes="96px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#7c3aed] dark:text-[#c084fc] mb-1">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>RN Track</span>
                </div>
                <div className="text-sm sm:text-base font-extrabold text-[#2e1065] dark:text-white leading-snug">
                  NCLEX-RN® Student / Professional
                </div>
              </div>
            </button>

            {/* Card 2: NCLEX-PN Student */}
            <button
              type="button"
              onClick={() => handleChooseAudience("nclex-pn")}
              className="group rounded-2xl bg-[#eef6ff] dark:bg-[#240c4f] border border-[#bde0fe] dark:border-white/15 p-5 text-center hover:scale-[1.02] hover:border-[#2bb5ea] hover:shadow-lg transition-all duration-200 flex flex-col items-center justify-between cursor-pointer"
            >
              <div className="relative w-24 h-24 rounded-full bg-white dark:bg-white/10 border border-[#bde0fe] dark:border-white/15 overflow-hidden mb-3.5 shadow-xs">
                <Image
                  src="/images/pages/exams/rn-nursing/hero.png"
                  alt="NCLEX-PN Student Demo"
                  fill
                  sizes="96px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0284c7] dark:text-[#38bdf8] mb-1">
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>PN Track</span>
                </div>
                <div className="text-sm sm:text-base font-extrabold text-[#2e1065] dark:text-white leading-snug">
                  NCLEX-PN® Student / LPN / LVN
                </div>
              </div>
            </button>

            {/* Card 3: Free Daily Questions Instant Preview */}
            <Link
              href="/pages/sample-questions"
              onClick={onClose}
              className="group relative rounded-2xl bg-[#eef6ff] dark:bg-[#240c4f] border border-[#bde0fe] dark:border-white/15 p-5 text-center hover:scale-[1.02] hover:border-[#7c3aed] hover:shadow-lg transition-all duration-200 flex flex-col items-center justify-between"
            >
              <ExternalLink className="w-4 h-4 text-[#0284c7] dark:text-[#38bdf8] absolute top-3.5 right-3.5 opacity-75 group-hover:opacity-100" />
              <div className="relative w-24 h-24 rounded-full bg-white dark:bg-white/10 border border-[#bde0fe] dark:border-white/15 overflow-hidden mb-3.5 shadow-xs">
                <Image
                  src="/images/cards/pn-nursing-core.jpg"
                  alt="Daily 4 Free Questions"
                  fill
                  sizes="96px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <div className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#0284c7] dark:text-[#38bdf8] mb-1">
                  <span>No Sign-Up</span>
                </div>
                <div className="text-sm sm:text-base font-extrabold text-[#2e1065] dark:text-white leading-snug">
                  Try Today&apos;s 4 Free Questions
                </div>
              </div>
            </Link>
          </div>
        </div>
      )}

      {/* ── Step 2: Demo Form & Course Selection (Archer #demo Step 2) ── */}
      {phase === "step2" && (
        <div className="relative w-full max-w-[700px] rounded-3xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/15 p-6 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto">
          {/* Header Navigation Controls */}
          <div className="flex items-center justify-between mb-5">
            <button
              type="button"
              onClick={() => setPhase("step1")}
              aria-label="Back to demo options"
              className="w-9 h-9 rounded-full bg-[#f6f3ff] dark:bg-white/10 hover:bg-purple-100 dark:hover:bg-white/20 text-[#2e1065] dark:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              id="close-button"
              type="button"
              onClick={onClose}
              aria-label="Close demo modal"
              className="w-9 h-9 rounded-full bg-[#f6f3ff] dark:bg-white/10 hover:bg-purple-100 dark:hover:bg-white/20 text-[#2e1065] dark:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Prompt Row */}
          <div className="flex items-center gap-3.5 mb-6">
            <div className="w-11 h-11 rounded-full bg-[#f3e8ff] dark:bg-white/10 border border-purple-200/70 dark:border-white/15 flex items-center justify-center shrink-0">
              <NurseFordMark className="w-6 h-6" />
            </div>
            <div className="flex-1 rounded-2xl bg-[#f3f1fe] dark:bg-white/10 border border-purple-100 dark:border-white/10 px-4 py-3 text-left">
              <p className="text-sm font-bold text-[#2e1065] dark:text-white">
                Experience the demo using our NGN Q-Bank and CAT Simulator
              </p>
            </div>
          </div>

          <form id="view-demo-form" onSubmit={handleSubmit} className="space-y-4">
            {/* Name Input */}
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="demo-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter Name*"
                className="w-full rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0944]/60 pl-10 pr-4 py-3 text-sm text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20 transition-all"
              />
            </div>

            {/* Email Input */}
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="demo-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Email ID*"
                className="w-full rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0944]/60 pl-10 pr-4 py-3 text-sm text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20 transition-all"
              />
            </div>

            {/* Country Code + Contact Number */}
            <div className="flex gap-2.5">
              <div className="relative shrink-0">
                <select
                  aria-label="Select country code"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="appearance-none rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0944]/60 pl-3 pr-8 py-3 text-sm font-semibold text-[#2e1065] dark:text-white outline-none focus:border-[#7c3aed] cursor-pointer"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.label} value={c.code} className="text-slate-900">
                      {c.flag} {c.code}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              <div className="relative flex-1">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="demo-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Contact Number*"
                  className="w-full rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0944]/60 pl-10 pr-4 py-3 text-sm text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/20 transition-all"
                />
              </div>
            </div>

            {/* Course Selection Pills */}
            <div className="pt-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-purple-200 mb-3">
                Choose your Course for Demo*
              </h4>
              <div className="flex flex-wrap gap-3">
                {DEMO_COURSES.map((course) => {
                  const active = selectedCourse === course.id;
                  return (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => setSelectedCourse(course.id)}
                      className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        active
                          ? "bg-[#7c3aed] border-[#7c3aed] text-white shadow-md shadow-[#7c3aed]/25"
                          : "bg-[#eef6ff] dark:bg-white/10 border-[#bde0fe] dark:border-white/15 text-[#2e1065] dark:text-white hover:border-[#7c3aed]"
                      }`}
                    >
                      <span className="relative w-7 h-7 rounded-full overflow-hidden bg-white shrink-0 border border-white/60">
                        <Image
                          src={course.avatar}
                          alt={course.label}
                          fill
                          sizes="28px"
                          className="object-cover object-top"
                        />
                      </span>
                      <span>{course.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Submit CTA */}
            <div className="pt-2">
              <button
                id="access-demo-button"
                type="submit"
                disabled={!isFormValid || submitting}
                className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-sm font-bold transition-all ${
                  isFormValid && !submitting
                    ? "bg-[#2bb5ea] hover:bg-[#1a9fd4] text-white shadow-lg shadow-[#2bb5ea]/25 cursor-pointer active:scale-[0.99]"
                    : "bg-slate-200 dark:bg-white/10 text-slate-400 dark:text-white/40 cursor-not-allowed"
                }`}
              >
                <span>{submitting ? "Launching Demo..." : "Access Demo"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-1 text-[11px] text-slate-500 dark:text-purple-200/80">
              <span>
                By trying our demo, you agree to the{" "}
                <Link
                  href="/pages/terms"
                  onClick={onClose}
                  className="text-[#7c3aed] dark:text-[#c084fc] underline font-semibold"
                >
                  Terms &amp; Conditions
                </Link>{" "}
                and{" "}
                <Link
                  href="/pages/privacy-policy"
                  onClick={onClose}
                  className="text-[#7c3aed] dark:text-[#c084fc] underline font-semibold"
                >
                  Privacy Policy
                </Link>
              </span>

              <Link
                href="/pages/sample-questions"
                onClick={onClose}
                className="font-bold text-[#0284c7] dark:text-[#38bdf8] hover:underline shrink-0"
              >
                Skip to 4 Free Sample Qs →
              </Link>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
