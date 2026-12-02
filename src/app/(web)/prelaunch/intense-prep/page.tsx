"use client";

import { Suspense, useState, useEffect, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { submitSupportIssue } from "@/lib/services/auth/supportService";
import { useCurrentSystemUser } from "@/lib/hooks/users/account/current/useCurrentSystemUser";

function IntensePrepContent() {
  const searchParams = useSearchParams();
  const { user } = useCurrentSystemUser();

  const exam = (searchParams.get("exam") || "rn").toLowerCase();
  const initialIntent =
    searchParams.get("intent") === "deposit" ? "deposit" : "waitlist";

  const [mode, setMode] = useState<"waitlist" | "deposit">(initialIntent);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setMode(initialIntent);
  }, [initialIntent]);

  useEffect(() => {
    if (user?.email && !email) {
      setEmail(user.email);
    }
  }, [user?.email, email]);

  const handleWaitlistSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError("");

    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setError("Please enter your email address.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await submitSupportIssue({
        userGuidId: user?.guidId,
        userName: name.trim() || undefined,
        email: cleanEmail,
        phone: user?.phoneNumber || "",
        category: "intense-prep-waitlist",
        title: `Intense PREP ${exam === "pn" ? "NCLEX-PN" : "NCLEX-RN"} Waitlist`,
        message:
          notes.trim() ||
          `Requesting Intense PREP ${exam === "pn" ? "NCLEX-PN" : "NCLEX-RN"} waitlist priority notification.`,
      });

      if (response.error) {
        setError(response.error);
        return;
      }

      setSubmitted(true);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save waitlist request right now."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 sm:px-6 bg-gradient-to-br from-[#f6f3ff] via-[#ede9fe]/65 to-[#e0f2fe] dark:from-[#2e1065] dark:via-[#3b0764] dark:to-[#1e0944]">
      <div className="mx-auto max-w-2xl">
        <Link
          href={exam === "pn" ? "/nclex-pn" : "/nclex-rn"}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7c3aed] dark:text-[#c084fc] hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {exam === "pn" ? "NCLEX-PN®" : "NCLEX-RN®"}</span>
        </Link>

        <div className="rounded-3xl border border-purple-100 dark:border-white/15 bg-white dark:bg-[#2d1261] shadow-2xl overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-[#7c3aed] via-[#9333ea] to-[#2bb5ea]" />

          <div className="p-6 sm:p-9">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f3e8ff] dark:bg-[#7c3aed]/25 text-[#7c3aed] dark:text-[#d8b4fe] text-xs font-extrabold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {exam === "pn" ? "NCLEX-PN®" : "NCLEX-RN®"} • Intense PREP Cohort
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2e1065] dark:text-white tracking-tight">
              {mode === "deposit"
                ? "Secure Your Spot · $50 Deposit"
                : "Join the Intense PREP Waitlist"}
            </h1>
            <p className="text-sm text-slate-600 dark:text-purple-100/80 mt-2 leading-relaxed">
              Maximum NCLEX support for repeat test takers or students seeking
              structured tutor guidance, live interactive case studies, and
              small-group accountability.
            </p>

            {/* Intent Mode Switcher */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#f6f3ff] dark:bg-[#1a083b] border border-purple-100 dark:border-white/10 my-6">
              <button
                type="button"
                onClick={() => {
                  setMode("waitlist");
                  setError("");
                }}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  mode === "waitlist"
                    ? "bg-[#2bb5ea] text-white shadow-xs"
                    : "text-slate-600 dark:text-purple-200 hover:text-[#2e1065] dark:hover:text-white"
                }`}
              >
                Join the Waitlist
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("deposit");
                  setError("");
                }}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  mode === "deposit"
                    ? "bg-[#7c3aed] text-white shadow-xs"
                    : "text-slate-600 dark:text-purple-200 hover:text-[#2e1065] dark:hover:text-white"
                }`}
              >
                Secure Your Spot · $50 Deposit
              </button>
            </div>

            {mode === "deposit" ? (
              <div className="space-y-5">
                <div className="rounded-2xl border border-purple-100 dark:border-white/15 bg-[#faf8ff] dark:bg-[#1a083b]/60 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold text-[#2e1065] dark:text-white">
                      Intense PREP Priority Deposit
                    </span>
                    <span className="text-xl font-extrabold text-[#7c3aed] dark:text-[#c084fc]">
                      $50.00
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-600 dark:text-purple-100/85">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#2bb5ea] shrink-0 mt-0.5" />
                      <span>
                        100% of your $50 deposit credits directly toward Intense
                        PREP enrollment at launch.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#2bb5ea] shrink-0 mt-0.5" />
                      <span>
                        Priority small-group cohort placement + tutor onboarding
                        invite.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#7c3aed] dark:text-[#c084fc] shrink-0 mt-0.5" />
                      <span>
                        Includes 3,100+ NGN Q-Bank, 7 readiness assessments, 4
                        CAT exams &amp; Exit Exam ($39 Value).
                      </span>
                    </li>
                  </ul>
                </div>

                <Link
                  href={`/dashboards/${
                    exam === "pn" ? "nclex-pn" : "nclex-rn"
                  }/vista/subscriptions/items?plan=intense-prep&intent=deposit`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] hover:from-[#6d28d9] hover:to-[#5b21b6] text-white text-sm font-bold shadow-md shadow-[#7c3aed]/25 transition-all"
                >
                  <span>Continue to $50 Deposit Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <p className="text-xs text-center text-slate-500 dark:text-purple-200/75">
                  The $50 deposit is credited toward your Intense Prep enrollment
                  at launch. Non-refundable.
                </p>
              </div>
            ) : submitted ? (
              <div className="rounded-2xl border border-emerald-200 dark:border-emerald-400/25 bg-emerald-50/70 dark:bg-emerald-500/15 p-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-300 mx-auto" />
                <h2 className="text-lg font-extrabold text-[#2e1065] dark:text-white">
                  You&apos;re on the Intense PREP Waitlist!
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-purple-100/85">
                  We registered <strong className="text-[#7c3aed] dark:text-[#c084fc]">{email}</strong>{" "}
                  for priority cohort launch updates.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setMode("deposit")}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>Or Secure Your Spot Now · $50 Deposit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleWaitlistSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#2e1065]/75 dark:text-purple-200 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-purple-200/80 dark:border-white/15 bg-[#f8f6ff] dark:bg-[#1e0b42] px-4 py-3 text-sm text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none focus:border-[#7c3aed]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#2e1065]/75 dark:text-purple-200 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-purple-200/80 dark:border-white/15 bg-[#f8f6ff] dark:bg-[#1e0b42] px-4 py-3 text-sm text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none focus:border-[#7c3aed]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#2e1065]/75 dark:text-purple-200 mb-1.5">
                    Target Exam Date / Notes (Optional)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Planning NCLEX-RN within 60 days"
                    className="w-full rounded-xl border border-purple-200/80 dark:border-white/15 bg-[#f8f6ff] dark:bg-[#1e0b42] px-4 py-3 text-sm text-[#2e1065] dark:text-white placeholder:text-slate-400 outline-none focus:border-[#7c3aed]"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50 dark:bg-rose-500/15 px-4 py-3 text-xs text-rose-700 dark:text-rose-200"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#2bb5ea] hover:bg-[#1a9fd4] disabled:opacity-65 text-white text-sm font-bold shadow-sm transition-all cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Joining Waitlist...</span>
                    </>
                  ) : (
                    <>
                      <span>Join the Waitlist</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function IntensePrepPrelaunchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-28 flex justify-center text-sm font-bold text-[#7c3aed]">
          Loading Intense PREP prelaunch...
        </div>
      }
    >
      <IntensePrepContent />
    </Suspense>
  );
}
