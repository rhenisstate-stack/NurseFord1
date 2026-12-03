"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { X, Check, ArrowRight, Loader2, AlertCircle } from "lucide-react";
import NurseFordMark from "@/components/common/brand/NurseFordMark";
import type { NclexPanelSlug } from "./NclexArcherLeftSidebar";
import {
  getNclexStripePlanSpec,
  type NclexBillingCycle,
  type NclexPlanId,
} from "@/lib/stripe/nclexPlansCatalog";

const PLANS_MODAL_EVENT = "nurseford:open-plans-modal";

export function openNclexPlansModal(panelSlug?: NclexPanelSlug) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(PLANS_MODAL_EVENT, { detail: { panelSlug } })
  );
}

const INCLUDED_FEATURES = [
  "3,100+ question NGN Q-Bank with standalone & unfolding case studies",
  "7 readiness assessments + 4 CAT exams",
  "Performance analytics & readiness check",
  "High-yield on-demand content review",
  "Video-enhanced rationales",
  "3-Day Live NCLEX Review + e-workbook",
];

interface NclexPlansModalProps {
  defaultPanelSlug: NclexPanelSlug;
}

export default function NclexPlansModal({
  defaultPanelSlug,
}: NclexPlansModalProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [activeTrack, setActiveTrack] =
    useState<NclexPanelSlug>(defaultPanelSlug);
  const [billingCycle, setBillingCycle] =
    useState<NclexBillingCycle>("3months");
  const [selectedPlan, setSelectedPlan] =
    useState<NclexPlanId>("surepass-plus");
  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  useEffect(() => {
    setActiveTrack(defaultPanelSlug);
  }, [defaultPanelSlug]);

  useEffect(() => {
    const handleOpen = (evt: Event) => {
      const customEvt = evt as CustomEvent<{ panelSlug?: NclexPanelSlug }>;
      if (customEvt.detail?.panelSlug) {
        setActiveTrack(customEvt.detail.panelSlug);
      }
      setCheckoutError(null);
      setSubmitting(false);
      setOpen(true);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener(PLANS_MODAL_EVENT, handleOpen);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener(PLANS_MODAL_EVENT, handleOpen);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  if (!open) return null;

  const isRn = activeTrack === "nclex-rn";
  const trackLabel = isRn ? "NCLEX-RN" : "NCLEX-PN";
  const otherTrackLabel = isRn ? "NCLEX-PN" : "NCLEX-RN";
  const shortTrack = isRn ? "RN" : "PN";

  const surePassSpec = getNclexStripePlanSpec(
    "surepass",
    billingCycle,
    activeTrack
  );
  const surePassPlusSpec = getNclexStripePlanSpec(
    "surepass-plus",
    billingCycle,
    activeTrack
  );
  const activeSpec =
    selectedPlan === "surepass" ? surePassSpec : surePassPlusSpec;

  const surePassPrice = surePassSpec.priceUsd;
  const surePassPlusPrice = surePassPlusSpec.priceUsd;
  const activePrice = activeSpec.priceUsd;
  const activePlanName = activeSpec.planName;

  const handleStripeCheckout = async () => {
    setSubmitting(true);
    setCheckoutError(null);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: selectedPlan,
          billingCycle,
          track: activeTrack,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        url?: string;
        error?: string;
      } | null;

      if (!res.ok || !data?.url) {
        setCheckoutError(
          data?.error || "Unable to start Stripe checkout. Please try again."
        );
        setSubmitting(false);
        return;
      }

      if (data.url.startsWith("http")) {
        window.location.assign(data.url);
      } else {
        setOpen(false);
        router.push(data.url);
      }
    } catch {
      setCheckoutError("Network error connecting to Stripe checkout.");
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Unlock Everything Plans"
      className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-5 bg-[#0f0524]/60 backdrop-blur-xs overflow-y-auto"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-white dark:bg-[#1a083b] grid grid-cols-1 md:grid-cols-12 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Dark Royal Purple Column */}
        <div className="md:col-span-5 bg-gradient-to-br from-[#170936] via-[#240d52] to-[#0f172a] text-white p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <NurseFordMark className="w-9 h-9" />

            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">
                Unlock Everything
              </h2>
              <p className="text-xs sm:text-sm text-purple-100/80 leading-relaxed mt-2">
                Work through your whole study plan: the full QBank, readiness
                assessments and CAT exams, every video lesson, and clinical
                rationales.
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="text-xs font-extrabold uppercase tracking-wider text-purple-200/90">
              Every Plan Includes
            </div>
            <ul className="space-y-2.5 text-xs text-purple-100/90 leading-snug">
              {INCLUDED_FEATURES.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#38bdf8] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Clean White Plans Selector Column */}
        <div className="md:col-span-7 bg-white dark:bg-[#1e0b42] p-6 sm:p-8 relative flex flex-col justify-between space-y-5">
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close plans modal"
            className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-[#2e1065] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="space-y-5">
            {/* Billing Cycle Segmented Toggle */}
            <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-white/10">
              <button
                type="button"
                onClick={() => setBillingCycle("3months")}
                className={`px-4 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                  billingCycle === "3months"
                    ? "bg-[#2e1065] dark:bg-[#7c3aed] text-white shadow-xs"
                    : "text-slate-600 dark:text-purple-200"
                }`}
              >
                3 months
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={`px-4 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                  billingCycle === "monthly"
                    ? "bg-[#2e1065] dark:bg-[#7c3aed] text-white shadow-xs"
                    : "text-slate-600 dark:text-purple-200"
                }`}
              >
                Monthly
              </button>
            </div>

            {/* Plan Option Cards */}
            <div className="space-y-4">
              {/* Plan 1: Sure PASS */}
              <button
                type="button"
                onClick={() => setSelectedPlan("surepass")}
                className={`w-full rounded-2xl border p-4 sm:p-5 text-left transition-all cursor-pointer ${
                  selectedPlan === "surepass"
                    ? "border-[#2e1065] dark:border-[#7c3aed] ring-1 ring-[#2e1065] dark:ring-[#7c3aed] bg-[#faf8ff] dark:bg-[#2d1261]/70"
                    : "border-slate-200 dark:border-white/15 hover:border-[#7c3aed]/50 bg-white dark:bg-white/5"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        selectedPlan === "surepass"
                          ? "border-[#2e1065] bg-[#2e1065] dark:border-[#7c3aed] dark:bg-[#7c3aed]"
                          : "border-slate-300 dark:border-white/30"
                      }`}
                    >
                      {selectedPlan === "surepass" && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </span>
                    <span className="text-sm font-extrabold text-[#2e1065] dark:text-white">
                      Sure PASS
                    </span>
                  </div>

                  <div className="text-right">
                    <div className="text-base sm:text-lg font-extrabold text-[#2e1065] dark:text-white">
                      ${surePassPrice}{" "}
                      <span className="text-xs font-medium text-slate-400">
                        {billingCycle === "3months"
                          ? "/ 90 Days of Access"
                          : "/ month"}
                      </span>
                    </div>
                    <div className="text-[11px] font-bold text-[#0284c7] dark:text-[#38bdf8]">
                      {billingCycle === "3months"
                        ? "Save 29% vs. monthly"
                        : "Self-paced QBank & CATs"}
                    </div>
                  </div>
                </div>
              </button>

              {/* Plan 2: Sure PASS+ (Most Popular) */}
              <div className="relative pt-2">
                <span className="absolute -top-0.5 left-4 z-10 px-2.5 py-0.5 rounded-full bg-[#2e1065] dark:bg-[#7c3aed] text-white text-[10px] font-extrabold tracking-wide shadow-xs">
                  Most Popular · Live Instruction
                </span>

                <button
                  type="button"
                  onClick={() => setSelectedPlan("surepass-plus")}
                  className={`w-full rounded-2xl border p-4 sm:p-5 text-left transition-all cursor-pointer ${
                    selectedPlan === "surepass-plus"
                      ? "border-[#2e1065] dark:border-[#7c3aed] ring-1 ring-[#2e1065] dark:ring-[#7c3aed] bg-white dark:bg-[#2d1261]/70"
                      : "border-slate-200 dark:border-white/15 hover:border-[#7c3aed]/50 bg-white dark:bg-white/5"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          selectedPlan === "surepass-plus"
                            ? "border-[#2e1065] bg-[#2e1065] dark:border-[#7c3aed] dark:bg-[#7c3aed]"
                            : "border-slate-300 dark:border-white/30"
                        }`}
                      >
                        {selectedPlan === "surepass-plus" && (
                          <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        )}
                      </span>
                      <span className="text-sm font-extrabold text-[#2e1065] dark:text-white">
                        Sure PASS+
                      </span>
                    </div>

                    <div className="text-right">
                      <div className="text-base sm:text-lg font-extrabold text-[#2e1065] dark:text-white">
                        ${surePassPlusPrice}{" "}
                        <span className="text-xs font-medium text-slate-400">
                          {billingCycle === "3months"
                            ? "/ 90 Days of Access"
                            : "/ month"}
                        </span>
                      </div>
                      <div className="text-[11px] font-bold text-[#0284c7] dark:text-[#38bdf8]">
                        {billingCycle === "3months"
                          ? "Save 40% vs. monthly"
                          : "Live M/W/F educator sessions"}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-white/10 space-y-2 text-xs text-slate-600 dark:text-purple-100/90">
                    <div className="font-semibold text-slate-500 dark:text-purple-200/80">
                      Everything in Sure PASS, plus:
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#7c3aed] dark:text-[#38bdf8] shrink-0 mt-0.5" />
                      <span>
                        LIVE Sessions every M/W/F: more than 50 hours of live
                        instruction with NurseFord nurse educators
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#7c3aed] dark:text-[#38bdf8] shrink-0 mt-0.5" />
                      <span>NurseFord {shortTrack} Exit Exam ($39 Value)</span>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Primary CTA + Footnote + Switch Track */}
          <div className="space-y-3 pt-1">
            {checkoutError && (
              <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/30 px-3.5 py-2.5 flex items-center gap-2 text-xs font-semibold text-rose-700 dark:text-rose-300">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{checkoutError}</span>
              </div>
            )}

            <button
              type="button"
              disabled={submitting}
              onClick={handleStripeCheckout}
              className="w-full py-3.5 px-5 rounded-xl bg-[#2e1065] hover:bg-[#4c1d95] dark:bg-[#7c3aed] dark:hover:bg-[#6d28d9] disabled:opacity-65 text-white font-extrabold text-xs sm:text-sm flex items-center justify-between transition-colors shadow-md cursor-pointer"
            >
              <span>
                {submitting
                  ? "Redirecting to Stripe..."
                  : `Get ${activePlanName} for ${trackLabel}`}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span>${activePrice}</span>
                {submitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </span>
            </button>

            <div className="text-center text-[11px] text-slate-500 dark:text-purple-200/75 space-y-0.5">
              <div>
                {billingCycle === "3months"
                  ? "One payment. No renewal."
                  : "Renews monthly. Cancel anytime."}
              </div>
              <div>
                Taking the {otherTrackLabel} instead?{" "}
                <button
                  type="button"
                  onClick={() =>
                    setActiveTrack(isRn ? "nclex-pn" : "nclex-rn")
                  }
                  className="font-bold underline text-[#2e1065] dark:text-[#38bdf8] hover:text-[#7c3aed] cursor-pointer"
                >
                  Switch
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
