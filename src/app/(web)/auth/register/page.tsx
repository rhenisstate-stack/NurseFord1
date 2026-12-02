"use client";

import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FcGoogle } from "react-icons/fc";
import { FaApple, FaFacebook } from "react-icons/fa";
import {
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Loader2,
  Target,
  LineChart,
  Sparkles,
} from "lucide-react";
import "react-phone-number-input/style.css";
import { CountryCode } from "libphonenumber-js";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import { APP_NAME } from "@/lib/config/config";
import { registerUser } from "@/lib/services/auth/registerService";
import { session } from "@/lib/services/auth/sessionService";
import { DEFAULT_USER_ROLE } from "@/lib/constants/roles";
import { EXAM_OPTIONS } from "@/lib/constants/dashboards/examOptions";
import { setUsernameCookie } from "@/lib/utils/sessions/generateSystemUserSessionCookies";
import { redirectToSocialProvider } from "@/lib/services/auth/socialService";
import NurseFordMark from "@/components/common/brand/NurseFordMark";

const role = DEFAULT_USER_ROLE;
const LOGIN_PATH = "/auth/login";

function resolveInitialExam(rawSegment: string | null): string {
  const clean = (rawSegment || "").trim().toUpperCase();
  if (clean === "NCLEX-PN" || clean === "NCLEX_PN" || clean === "PN") {
    return "nclex-pn";
  }
  return "nclex-rn";
}

function RegisterTrialContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const segmentParam = searchParams.get("segment");

  const [selectedExam, setSelectedExam] = useState<string>(() =>
    resolveInitialExam(segmentParam)
  );
  const [editingSegment, setEditingSegment] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    agree: false,
  });

  const [phoneValid, setPhoneValid] = useState(false);
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userCountry, setUserCountry] = useState<CountryCode | undefined>("US");

  useEffect(() => {
    if (segmentParam) {
      setSelectedExam(resolveInitialExam(segmentParam));
    }
  }, [segmentParam]);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const data = await session.check();
        setIsAuthenticated(!!data.logged_in);
      } catch {
        setIsAuthenticated(false);
      }
    };
    checkAuth();
  }, []);

  useEffect(() => {
    const browserLocale = navigator.language || "en-US";
    const countryCode = browserLocale.split("-")[1]?.toUpperCase() as CountryCode;
    if (countryCode) {
      setUserCountry(countryCode);
    }
  }, []);

  const currentExamOption =
    EXAM_OPTIONS.find((opt) => opt.value === selectedExam) ?? EXAM_OPTIONS[0];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    if (error) setError("");
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handlePhoneChange = (value: string | undefined) => {
    const phone = value || "";
    if (!phoneTouched) setPhoneTouched(true);
    if (error) setError("");
    setForm((prev) => ({ ...prev, phone }));
    setPhoneValid(isValidPhoneNumber(phone));
  };

  const handleSocialClick = (
    provider: Parameters<typeof redirectToSocialProvider>[0]["provider"]
  ) => {
    redirectToSocialProvider({
      provider,
      context: "register",
      dashboardName: selectedExam,
      redirectPath: "/pages/entrance",
    }).catch((err) => {
      console.error(`Social redirect (${provider}) failed:`, err);
      setError("Could not start social sign-up. Please try again.");
    });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    if (!form.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    const cleanEmail = form.email.trim().toLowerCase();
    if (!cleanEmail) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!phoneValid) {
      setError("Please enter a valid phone number with country code.");
      return;
    }

    if (!form.password || form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (!form.agree) {
      setError("You must agree to the Terms & Conditions and Privacy Policy.");
      return;
    }

    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await registerUser({
        username: form.name.trim(),
        name: form.name.trim(),
        email: cleanEmail,
        phone: form.phone,
        password: form.password,
        passwordConfirmation: form.password,
        loginMethod: "password",
        agree: form.agree,
        role,
        dashboardName: selectedExam || "nclex-rn",
        provider: "email",
        providerPayload: "Void",
        challenge: "register-skew8@lancasto",
      });

      if (response.error) {
        setError(response.error);
      } else {
        const preUsername = (form.name || cleanEmail.split("@")[0]).trim();
        if (preUsername) {
          setUsernameCookie(preUsername);
        }
        window.location.href = `${LOGIN_PATH}?registered=true&email=${encodeURIComponent(
          cleanEmail
        )}&dashboard=${encodeURIComponent(selectedExam)}`;
      }
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Unexpected registration error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen pt-20 sm:pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-[#f9fafb] dark:bg-[#1a083b] overflow-hidden transition-colors">
      {/* Subtle ECG Heartbeat & Grid Backdrop matching learn.archerreview.com/signup */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        className="pointer-events-none fixed inset-x-0 bottom-12 w-full h-auto opacity-35 dark:opacity-15 text-[#cbd5e1] dark:text-[#7c3aed]"
        fill="none"
      >
        <path
          d="M0 190 H 240 L 265 165 L 285 215 L 312 105 L 336 245 L 358 175 L 382 190 H 640 L 665 165 L 685 215 L 712 105 L 736 245 L 758 175 L 782 190 H 1040 L 1065 165 L 1085 215 L 1112 105 L 1136 245 L 1158 175 L 1182 190 H 1440"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1140px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Mobile Compact Header */}
          <div className="lg:hidden flex items-center gap-3 justify-center">
            <NurseFordMark className="w-10 h-10 shrink-0" />
            <div>
              <div className="text-lg font-extrabold text-[#2e1065] dark:text-white leading-none">
                {APP_NAME}
              </div>
              <div className="text-xs text-slate-500 dark:text-purple-200 mt-0.5">
                Exam readiness for nursing
              </div>
            </div>
          </div>

          {/* ── Left Column: Brand Lockup, Signal Headline & 3 Icon Bullets ── */}
          <aside className="hidden lg:block lg:col-span-6 space-y-8 pr-4">
            <div className="flex items-center gap-3">
              <NurseFordMark className="w-11 h-11 shrink-0 drop-shadow-sm" />
              <div>
                <h1 className="text-xl font-extrabold text-[#2e1065] dark:text-white leading-none">
                  {APP_NAME}
                </h1>
                <p className="text-xs font-medium text-slate-500 dark:text-purple-200 mt-1">
                  Exam readiness for nursing
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-4xl xl:text-[2.95rem] font-extrabold tracking-tight leading-[1.1] text-[#2e1065] dark:text-white">
                Start studying with{" "}
                <span className="block text-[#7c3aed] dark:text-[#2bb5ea]">
                  a signal you can trust.
                </span>
              </h2>
              <p className="text-base sm:text-[17px] text-slate-600 dark:text-purple-100/85 leading-relaxed max-w-lg">
                {APP_NAME} turns practice into a readiness score, so you know
                you&apos;re ready before exam day.
              </p>
            </div>

            <ul className="space-y-4 max-w-lg">
              <li className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/15 text-[#7c3aed] dark:text-[#38bdf8] flex items-center justify-center shrink-0 shadow-2xs">
                  <Target className="w-4 h-4" />
                </span>
                <span className="text-sm font-medium text-slate-700 dark:text-purple-100 pt-1.5">
                  Know how close you are to passing, measured against the real exam
                </span>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/15 text-[#7c3aed] dark:text-[#38bdf8] flex items-center justify-center shrink-0 shadow-2xs">
                  <LineChart className="w-4 h-4" />
                </span>
                <span className="text-sm font-medium text-slate-700 dark:text-purple-100 pt-1.5">
                  An honest read on where you stand, so you never have to guess
                </span>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/15 text-[#7c3aed] dark:text-[#38bdf8] flex items-center justify-center shrink-0 shadow-2xs">
                  <Sparkles className="w-4 h-4" />
                </span>
                <span className="text-sm font-medium text-slate-700 dark:text-purple-100 pt-1.5">
                  Study your weak spots first, with adaptive NGN rationales that target them
                </span>
              </li>
            </ul>
          </aside>

          {/* ── Right Column: Free Trial Signup Card ── */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[445px] rounded-2xl bg-white dark:bg-[#2d1261] border border-slate-200/90 dark:border-white/15 p-6 sm:p-8 shadow-xl shadow-purple-900/5 dark:shadow-black/35">
              {/* Eyebrow + Title */}
              <div className="mb-4">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-widest uppercase text-[#7c3aed] dark:text-[#38bdf8] mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7c3aed] dark:bg-[#38bdf8]" />
                  <span>FREE TRIAL</span>
                </div>
                <h2 className="text-2xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
                  Start Your Free Trial
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-purple-200/80 mt-1">
                  Study with {APP_NAME} before you buy.
                </p>

                {/* Inline "Signing up for NCLEX-RN. Change" Segment Picker */}
                <div className="mt-2.5 text-xs sm:text-[13px] text-slate-600 dark:text-purple-100">
                  {editingSegment ? (
                    <div className="flex items-center gap-2">
                      <label htmlFor="signup-segment" className="font-medium">
                        Signing up for
                      </label>
                      <select
                        id="signup-segment"
                        autoFocus
                        value={selectedExam}
                        onChange={(e) => {
                          setSelectedExam(e.target.value);
                          setEditingSegment(false);
                        }}
                        onBlur={() => setEditingSegment(false)}
                        className="rounded-lg border border-[#7c3aed] bg-[#f6f3ff] dark:bg-[#1e0b42] px-2.5 py-1 text-xs font-bold text-[#2e1065] dark:text-white outline-none cursor-pointer"
                      >
                        {EXAM_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <p>
                      Signing up for{" "}
                      <strong className="font-extrabold text-[#2e1065] dark:text-white">
                        {currentExamOption.label}
                      </strong>
                      .{" "}
                      <button
                        type="button"
                        onClick={() => setEditingSegment(true)}
                        className="font-bold text-[#7c3aed] dark:text-[#38bdf8] hover:underline cursor-pointer"
                      >
                        Change
                      </button>
                    </p>
                  )}
                </div>
              </div>

              {/* Free Trial Includes Callout Box */}
              <ul
                aria-label="Free trial includes"
                className="rounded-xl border border-slate-200/80 dark:border-white/15 bg-[#f8fafc] dark:bg-[#1e0b42]/70 px-4 py-3 space-y-2 mb-5 text-xs sm:text-[13px] text-slate-700 dark:text-purple-100"
              >
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7c3aed] dark:text-[#38bdf8] shrink-0" />
                  <span>Sample practice questions</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7c3aed] dark:text-[#38bdf8] shrink-0" />
                  <span>Sample NGN clinical rationales</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7c3aed] dark:text-[#38bdf8] shrink-0" />
                  <span>Progress that carries over when you buy</span>
                </li>
              </ul>

              {error && (
                <div className="mb-4 rounded-xl border border-rose-200 dark:border-rose-800/60 bg-rose-50 dark:bg-rose-950/40 p-3 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  <span className="flex-1">{error}</span>
                </div>
              )}

              {success && (
                <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{success}</span>
                </div>
              )}

              {isAuthenticated ? (
                <div className="text-center py-3 space-y-3">
                  <div className="p-3 rounded-xl bg-[#f6f3ff] dark:bg-[#1e0b42] border border-purple-200/70 dark:border-white/15 text-xs text-[#2e1065] dark:text-purple-100">
                    You already have an active session.
                  </div>
                  <button
                    type="button"
                    onClick={() => router.push("/dashboards")}
                    className="w-full py-3 px-4 rounded-xl bg-[#2e1065] hover:bg-[#4c1d95] dark:bg-[#7c3aed] text-white font-bold text-sm transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Continue to Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRegister} className="space-y-3.5">
                  <div>
                    <label
                      htmlFor="register-name"
                      className="block text-xs font-bold text-[#2e1065] dark:text-purple-100 mb-1"
                    >
                      Full name
                    </label>
                    <input
                      id="register-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      placeholder="Jane Doe"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] px-3.5 py-2.5 text-sm text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="register-email"
                      className="block text-xs font-bold text-[#2e1065] dark:text-purple-100 mb-1"
                    >
                      Email
                    </label>
                    <input
                      id="register-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] px-3.5 py-2.5 text-sm text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/15"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2e1065] dark:text-purple-100 mb-1">
                      Phone number
                      {form.phone && form.phone.length > 6 && !phoneValid && (
                        <span className="text-rose-500 text-[11px] font-normal ml-1.5">
                          (Invalid format)
                        </span>
                      )}
                    </label>
                    <div className="w-full rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] px-3 py-1.5 focus-within:border-[#7c3aed] focus-within:ring-2 focus-within:ring-[#7c3aed]/15">
                      <PhoneInput
                        international
                        defaultCountry={userCountry}
                        value={form.phone}
                        onChange={handlePhoneChange}
                        name="phone"
                        className="w-full text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="register-password"
                      className="block text-xs font-bold text-[#2e1065] dark:text-purple-100 mb-1"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="register-password"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        autoComplete="new-password"
                        required
                        minLength={8}
                        maxLength={32}
                        placeholder="Minimum 8 characters"
                        value={form.password}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] px-3.5 py-2.5 pr-14 text-sm text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/15"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-600 dark:text-purple-200 hover:text-[#7c3aed] cursor-pointer"
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 pt-1">
                    <input
                      type="checkbox"
                      name="agree"
                      id="agree"
                      checked={form.agree}
                      onChange={handleChange}
                      className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#7c3aed] accent-[#7c3aed] cursor-pointer shrink-0"
                    />
                    <label
                      htmlFor="agree"
                      className="text-xs text-slate-600 dark:text-purple-200 leading-snug cursor-pointer"
                    >
                      I agree to the {APP_NAME}{" "}
                      <Link
                        href="/pages/terms"
                        className="font-semibold text-[#7c3aed] dark:text-[#38bdf8] hover:underline"
                      >
                        Terms &amp; End User License Agreement
                      </Link>
                      .
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 px-4 rounded-xl bg-[#2e1065] hover:bg-[#4c1d95] dark:bg-[#7c3aed] dark:hover:bg-[#6d28d9] disabled:opacity-60 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Starting Free Trial...</span>
                      </>
                    ) : (
                      <span>Start Free Trial</span>
                    )}
                  </button>

                  <p className="text-[11px] text-center text-slate-500 dark:text-purple-200/75">
                    No payment details needed. Your account opens right away.
                  </p>
                </form>
              )}

              {/* Social Auth Divider & 3 OAuth Providers */}
              <div className="my-5 flex items-center gap-3">
                <span className="flex-1 h-px bg-slate-200 dark:bg-white/15" />
                <span className="text-xs font-semibold text-slate-400">or</span>
                <span className="flex-1 h-px bg-slate-200 dark:bg-white/15" />
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSocialClick("google")}
                  aria-label="Continue with Google"
                  className="py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] hover:bg-slate-50 dark:hover:bg-white/10 flex items-center justify-center transition cursor-pointer"
                >
                  <FcGoogle className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSocialClick("apple")}
                  aria-label="Continue with Apple"
                  className="py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] hover:bg-slate-50 dark:hover:bg-white/10 text-slate-900 dark:text-white flex items-center justify-center transition cursor-pointer"
                >
                  <FaApple className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSocialClick("facebook")}
                  aria-label="Continue with Facebook"
                  className="py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#1e0b42] hover:bg-slate-50 dark:hover:bg-white/10 text-[#1877f2] flex items-center justify-center transition cursor-pointer"
                >
                  <FaFacebook className="w-5 h-5" />
                </button>
              </div>

              {/* Card Bottom Links */}
              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/10 text-center text-xs text-slate-500 dark:text-purple-200/80">
                Already have an account?{" "}
                <Link
                  href={LOGIN_PATH}
                  className="font-bold text-[#7c3aed] dark:text-[#38bdf8] hover:underline"
                >
                  Sign in
                </Link>
                {" · "}
                <Link
                  href="/auth/support"
                  className="font-bold text-[#7c3aed] dark:text-[#38bdf8] hover:underline"
                >
                  Need help?
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-28 flex justify-center text-sm font-bold text-[#7c3aed]">
          Loading sign up...
        </div>
      }
    >
      <RegisterTrialContent />
    </Suspense>
  );
}
