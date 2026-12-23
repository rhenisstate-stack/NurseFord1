"use client";

import { useState, useCallback, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FcGoogle } from "react-icons/fc";
import { FaApple, FaFacebookF } from "react-icons/fa";
import {
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Loader2,
  Target,
  TrendingUp,
  Sparkles,
  Mail,
} from "lucide-react";
import { APP_NAME } from "@/lib/config/config";
import { login, LoginCredentials } from "@/lib/services/auth/loginService";
import { session } from "@/lib/services/auth/sessionService";
import { DEFAULT_USER_ROLE } from "@/lib/constants/roles";
import { redirectToSocialProvider } from "@/lib/services/auth/socialService";
import { EXAM_OPTIONS, examDashboardHref } from "@/lib/constants/dashboards/examOptions";
import NurseFordMark from "@/components/common/brand/NurseFordMark";

// ── SearchParams Handler ──
function LoginSearchParamsHandler({
  onRegistered,
  onDashboard,
  onRedirectFound,
}: {
  onRegistered: (email: string, message: string) => void;
  onDashboard: (slug: string) => void;
  onRedirectFound?: (url: string) => void;
}) {
  const searchParams = useSearchParams();
  const justRegistered = searchParams.get("registered") === "true";
  const registeredEmail = searchParams.get("email") ?? "";
  const dashboard = searchParams.get("dashboard") ?? "";
  const redirect = searchParams.get("redirect") || searchParams.get("callbackUrl") || searchParams.get("returnUrl");

  useEffect(() => {
    if (justRegistered && registeredEmail) {
      onRegistered(
        decodeURIComponent(registeredEmail),
        `Account created successfully! You can now log in with ${decodeURIComponent(registeredEmail)}`
      );
    }
    if (dashboard) {
      onDashboard(dashboard);
    }
    if (redirect && onRedirectFound) {
      onRedirectFound(decodeURIComponent(redirect));
    }
  }, [justRegistered, registeredEmail, dashboard, redirect, onRegistered, onDashboard, onRedirectFound]);

  return null;
}

export default function WebLoginPage() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    pin: "",
    phone: "",
    remember: false,
  });

  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [infoMessage, setInfoMessage] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const selectedProvider: "email" | "google" = "email";
  const loginMethod: "password" | "pin" | "both" = "password";
  const [selectedExam, setSelectedExam] = useState<string>("nclex-rn");

  const [redirectTarget, setRedirectTarget] = useState<string>(() => {
    if (typeof window !== "undefined") {
      try {
        return sessionStorage.getItem("nurseford_login_redirect") || "";
      } catch {}
    }
    return "";
  });

  const handleRedirectFound = useCallback((url: string) => {
    if (url) {
      setRedirectTarget(url);
      if (typeof window !== "undefined") {
        try {
          sessionStorage.setItem("nurseford_login_redirect", url);
        } catch {}
      }
    }
  }, []);

  const role = DEFAULT_USER_ROLE;

  const handleSocialClick = (provider: Parameters<typeof redirectToSocialProvider>[0]["provider"]) => {
    const dest = redirectTarget || "/pages/entrance";
    redirectToSocialProvider({ provider, context: "login", redirectPath: dest }).catch((err) => {
      console.error(`Social redirect (${provider}) failed:`, err);
      setError("Could not start social sign-in. Please try again.");
    });
  };

  const handleRegisteredRedirect = useCallback((email: string, message: string) => {
    setForm((prev) => ({ ...prev, email }));
    setSuccess(message);
  }, []);

  const handleDashboardRedirect = useCallback((slug: string) => {
    setSelectedExam(slug);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    const type = (e.target as HTMLInputElement).type;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Check if user is already authenticated
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const data = await session.check();
        setIsAuthenticated(!!data.logged_in);
      } catch (err) {
        console.error("Session check failed:", err);
        setIsAuthenticated(false);
      }
    };
    checkAuth();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setInfoMessage("");

    if (!selectedExam) {
      setError("Please select your exam/dashboard to continue.");
      setIsLoading(false);
      return;
    }

    try {
      let credentials: LoginCredentials;

      if (loginMethod === "password") {
        credentials = {
          email: form.email,
          password: form.password,
          pin: "",
          loginMethod: "password",
          LoginProvider: selectedProvider || "email",
          loginProviderPayload: "Void",
          dashboardName: "web",
          role: role,
          challenge: "learner.login.skew8lancasto",
          remember: form.remember,
        };
      } else {
        credentials = {
          email: form.email,
          password: "",
          pin: form.pin!,
          loginMethod: "pin",
          LoginProvider: selectedProvider || "email",
          loginProviderPayload: "Void",
          dashboardName: "web",
          role: role,
          challenge: "learner.login.skew8lancasto",
          remember: form.remember,
        };
      }

      const data = await login(credentials);

      if (data?.error) {
        console.warn("Login error:", data.error, data);
        setError(data.error);
        setSuccess("");
        return;
      }

      if (!data.casto_line || !data.casto_badge) {
        setError(
          "Login was accepted, but the backend returned no session token. Please verify your credentials or contact support."
        );
        setSuccess("");
        setIsLoading(false);
        return;
      }

      setSuccess("Login Successful! Redirecting to your exam...");
      setError("");
      const destination = redirectTarget || examDashboardHref(selectedExam);
      if (typeof window !== "undefined") {
        try {
          sessionStorage.removeItem("nurseford_login_redirect");
        } catch {}
      }
      setTimeout(() => {
        window.location.href = destination;
      }, 500);
      return;
    } catch (err: unknown) {
      console.error("Login failed:", err);
      setError(err instanceof Error ? err.message : "Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailCode = () => {
    setError("");
    setSuccess("");
    setInfoMessage(
      form.email
        ? `Code sign-in isn't available yet. Please sign in with your password, or use "Forgot password?" if you need help accessing ${form.email}.`
        : "Code sign-in isn't available yet. Please sign in with your password for now."
    );
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7f8fa] text-slate-900">
      <Suspense fallback={null}>
        <LoginSearchParamsHandler
          onRegistered={handleRegisteredRedirect}
          onDashboard={handleDashboardRedirect}
          onRedirectFound={handleRedirectFound}
        />
      </Suspense>

      {/* Subtle ECG/grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(148, 163, 184, 0.10) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(148, 163, 184, 0.10) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 h-40 w-full text-slate-300/35"
        viewBox="0 0 1200 160"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 90H120L150 90L170 55L190 125L215 35L240 120L265 90H360L390 90L410 65L430 115L455 45L480 110L505 90H650L680 90L700 60L720 120L745 40L770 115L795 90H940L970 90L990 65L1010 115L1035 45L1060 110L1085 90H1200"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/70 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-slate-200/40 blur-3xl" />

      <div className="relative z-10 mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-14">
        {/* Left editorial column */}
        <div className="order-1 lg:col-span-7 lg:pr-10">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <NurseFordMark className="h-10 w-10 shrink-0 drop-shadow-sm transition-transform group-hover:scale-105" />
              <div className="leading-none">
                <div className="text-[28px] font-extrabold tracking-tight text-slate-900">
                  Nurse<span className="text-[#7c3aed]">Ford</span>
                </div>
                <div className="mt-1 text-[13px] font-medium text-slate-500">
                  Exam readiness for nursing.
                </div>
              </div>
            </Link>

            <div className="mt-10 lg:mt-14">
              <h1 className="max-w-xl text-4xl font-extrabold tracking-tight text-[#0f172a] sm:text-5xl lg:text-[56px] lg:leading-[1.05]">
                Know you&apos;re ready before exam day.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                NurseFord turns every question you practice into a readiness score you can trust, for NCLEX, TEAS, HESI and beyond.
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-slate-700 shadow-sm ring-1 ring-slate-200/80">
                    <Target className="h-5 w-5" />
                  </div>
                  <p className="max-w-md pt-1 text-[15px] leading-7 text-slate-700">
                    Know how close you are to passing, measured against the real exam
                  </p>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-slate-700 shadow-sm ring-1 ring-slate-200/80">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <p className="max-w-md pt-1 text-[15px] leading-7 text-slate-700">
                    An honest read on where you stand, so you never have to guess
                  </p>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-slate-700 shadow-sm ring-1 ring-slate-200/80">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <p className="max-w-md pt-1 text-[15px] leading-7 text-slate-700">
                    Study your weak spots first, with an AI tutor that finds them
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right sign-in column */}
        <div className="order-2 lg:col-span-5">
          <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-10 lg:ml-auto">
            <div className="mb-7">
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Sign In</h2>
              <p className="mt-2 text-sm text-slate-500">Sign in to your account.</p>
            </div>

            {error && (
              <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm text-rose-800">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <div className="flex-1 leading-snug">{error}</div>
                <button
                  type="button"
                  onClick={() => setError("")}
                  className="ml-1 text-rose-500 hover:text-rose-700"
                  aria-label="Dismiss error"
                >
                  ✕
                </button>
              </div>
            )}

            {success && (
              <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-sm text-emerald-800">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <div className="flex-1 leading-snug">{success}</div>
                <button
                  type="button"
                  onClick={() => setSuccess("")}
                  className="ml-1 text-emerald-500 hover:text-emerald-700"
                  aria-label="Dismiss success message"
                >
                  ✕
                </button>
              </div>
            )}

            {infoMessage && (
              <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-700">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                <div className="flex-1 leading-snug">{infoMessage}</div>
                <button
                  type="button"
                  onClick={() => setInfoMessage("")}
                  className="ml-1 text-slate-400 hover:text-slate-700"
                  aria-label="Dismiss message"
                >
                  ✕
                </button>
              </div>
            )}

            {isAuthenticated ? (
              <div className="space-y-4 py-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                  You are currently signed in.
                </div>
                <button
                  onClick={() => router.push(examDashboardHref(selectedExam))}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#123c69] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0d2d4f] cursor-pointer"
                >
                  <span>Continue to Dashboard</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-800">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    autoComplete="username"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#123c69] focus:ring-4 focus:ring-[#123c69]/10"
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <label htmlFor="password" className="block text-sm font-semibold text-slate-800">
                      Password
                    </label>
                    <Link
                      href="/auth/recovery/password"
                      className="text-sm font-medium text-slate-500 underline decoration-slate-300 underline-offset-2 hover:text-slate-800"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      autoComplete="current-password"
                      required
                      placeholder="Enter your password"
                      value={form.password}
                      onChange={handleChange}
                      maxLength={32}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 pr-16 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#123c69] focus:ring-4 focus:ring-[#123c69]/10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="selectedExam" className="mb-2 block text-sm font-semibold text-slate-800">
                    Target exam / dashboard <span className="font-normal text-slate-400">(required)</span>
                  </label>
                  <select
                    id="selectedExam"
                    name="selectedExam"
                    value={selectedExam}
                    onChange={handleChange}
                    className="w-full cursor-pointer rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#123c69] focus:ring-4 focus:ring-[#123c69]/10"
                  >
                    <option value="" disabled>
                      Select destination dashboard
                    </option>
                    {EXAM_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <label className="inline-flex cursor-pointer select-none items-center gap-2 text-sm text-slate-600">
                    <input
                      type="checkbox"
                      id="remember"
                      name="remember"
                      checked={form.remember}
                      onChange={handleChange}
                      className="h-4 w-4 cursor-pointer rounded border-slate-300 text-[#123c69] accent-[#123c69] focus:ring-[#123c69]/20"
                    />
                    <span>Remember me</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#123c69] px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0d2d4f] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <span>Sign in</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleEmailCode}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  <Mail className="h-4 w-4 text-slate-500" />
                  <span>Email me a code instead</span>
                </button>

                <div className="relative py-1">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-center">
                    <span className="bg-white px-3 text-sm text-slate-400">or</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => handleSocialClick("google")}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
                  >
                    <FcGoogle className="h-5 w-5" />
                    <span>Continue with Google</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSocialClick("apple")}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
                  >
                    <FaApple className="h-5 w-5 text-slate-900" />
                    <span>Continue with Apple</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSocialClick("facebook")}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1877F2] text-white">
                      <FaFacebookF className="h-3 w-3" />
                    </span>
                    <span>Continue with Facebook</span>
                  </button>
                </div>

                <p className="pt-2 text-center text-sm text-slate-500">
                  Don&apos;t have an account?{" "}
                  <Link href="/auth/register" className="font-semibold text-[#123c69] underline decoration-slate-300 underline-offset-2 hover:text-[#0d2d4f]">
                    Create one
                  </Link>
                </p>
              </form>
            )}
          </div>

          <p className="mx-auto mt-5 max-w-md text-center text-xs leading-5 text-slate-400">
            By signing in, you agree to {APP_NAME}&apos;s Terms and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
