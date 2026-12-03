"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CreditCard,
  Lock,
  Info,
  Loader2,
  RotateCcw,
} from "lucide-react";
import NurseFordMark from "@/components/common/brand/NurseFordMark";
import {
  getNclexStripePlanSpec,
  type NclexBillingCycle,
  type NclexPlanId,
} from "@/lib/stripe/nclexPlansCatalog";
import type { NclexPanelSlug } from "./NclexArcherLeftSidebar";
import { useCurrentSystemUser } from "@/lib/hooks/users/account/current/useCurrentSystemUser";

function StripeCheckoutContent({ panelSlug }: { panelSlug: NclexPanelSlug }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useCurrentSystemUser();

  const planParam: NclexPlanId =
    searchParams.get("plan") === "surepass" ? "surepass" : "surepass-plus";
  const cycleParam: NclexBillingCycle =
    searchParams.get("cycle") === "monthly" ? "monthly" : "3months";

  const spec = getNclexStripePlanSpec(planParam, cycleParam, panelSlug);
  const trackLabel = panelSlug === "nclex-pn" ? "NCLEX-PN" : "NCLEX-RN";
  const cycleText = cycleParam === "3months" ? "3 Months" : "Monthly";

  const [promoOpen, setPromoOpen] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);

  const [payMethod, setPayMethod] = useState<"card" | "link">("card");
  const [email, setEmail] = useState(user?.email || "");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardholder, setCardholder] = useState(user?.userName || "");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const discountUsd =
    appliedPromo === "CYBERWEEK20" ? +(spec.priceUsd * 0.2).toFixed(2) : 0;
  const finalTotal = +(spec.priceUsd - discountUsd).toFixed(2);

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code === "CYBERWEEK20") {
      setAppliedPromo(code);
      setPromoOpen(false);
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const productName = `${trackLabel} ${spec.planName}, ${cycleText}`;
    const refId = `cs_test_${Date.now().toString(36)}`;
    try {
      localStorage.setItem(
        `nurseford_selected_plan_${panelSlug}`,
        JSON.stringify({
          plan: spec.planName,
          billingCycle: cycleParam,
          price: finalTotal,
          track: trackLabel,
          updatedAt: new Date().toISOString(),
        })
      );
    } catch {}
    router.push(
      `/pages/subscription/package?status=success&provider=stripe&dashboard=${encodeURIComponent(
        panelSlug
      )}&plan=${encodeURIComponent(
        productName
      )}&amount=${finalTotal}&currency=USD&session_id=${refId}`
    );
  };

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-white">
      {/* Left 50% Dark Royal Purple Stripe Summary Column */}
      <section className="bg-gradient-to-br from-[#170936] via-[#1c1045] to-[#0b132b] text-white px-6 sm:px-12 lg:px-16 py-10 sm:py-14 flex flex-col justify-between">
        <div className="max-w-md w-full mx-auto lg:ml-auto lg:mr-8 space-y-8">
          {/* Brand Back Header */}
          <div className="flex items-center gap-3">
            <Link
              href={`/dashboards/${panelSlug}/qbank`}
              aria-label={`Return to ${trackLabel}`}
              className="p-1.5 -ml-1.5 rounded-full text-purple-200/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="flex items-center gap-2.5">
              <NurseFordMark className="w-7 h-7" />
              <div className="leading-none">
                <span className="text-sm font-extrabold tracking-tight text-white">
                  Nurse<span className="text-[#c084fc]">Ford</span>
                </span>
                <span className="block text-[9px] font-bold uppercase tracking-wider text-[#38bdf8] mt-0.5">
                  INTERACT, LEARN, AND EXCEL!
                </span>
              </div>
            </div>
          </div>

          {/* Total Headline */}
          <div>
            <div className="text-xs sm:text-sm font-medium text-purple-200/80">
              Pay NurseFord
            </div>
            <div className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-1">
              ${finalTotal.toFixed(2)}
            </div>
          </div>

          {/* Itemized Breakdown */}
          <div className="space-y-4 text-xs sm:text-sm pt-2">
            <div className="flex items-center justify-between gap-4">
              <span className="font-semibold text-white">
                {trackLabel} {spec.planName}, {cycleText}
              </span>
              <span className="font-bold text-white">
                ${spec.priceUsd.toFixed(2)}
              </span>
            </div>

            <div className="border-t border-white/15 pt-4 flex items-center justify-between gap-4">
              <span className="font-medium text-purple-100">Subtotal</span>
              <span className="font-semibold text-white">
                ${spec.priceUsd.toFixed(2)}
              </span>
            </div>

            {appliedPromo ? (
              <div className="flex items-center justify-between gap-4 text-emerald-300 text-xs font-bold">
                <span>Promo ({appliedPromo} — 20% off)</span>
                <span>-${discountUsd.toFixed(2)}</span>
              </div>
            ) : promoOpen ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Enter code (e.g. CYBERWEEK20)"
                  className="flex-1 rounded-lg bg-white/10 border border-white/20 px-3 py-1.5 text-xs text-white placeholder:text-purple-200/60 outline-none focus:border-[#38bdf8]"
                />
                <button
                  type="button"
                  onClick={applyPromo}
                  className="px-3 py-1.5 rounded-lg bg-[#2bb5ea] text-[#0b132b] text-xs font-extrabold cursor-pointer"
                >
                  Apply
                </button>
              </div>
            ) : (
              <div>
                <button
                  type="button"
                  onClick={() => setPromoOpen(true)}
                  className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-[#7dd3fc] transition-colors cursor-pointer"
                >
                  Add promotion code
                </button>
              </div>
            )}

            <div className="flex items-center justify-between gap-4 text-purple-200/75 text-xs">
              <span className="inline-flex items-center gap-1">
                <span>Tax</span>
                <Info className="w-3.5 h-3.5 opacity-75" />
              </span>
              <span>Enter address to calculate</span>
            </div>

            <div className="border-t border-white/15 pt-4 flex items-center justify-between gap-4 text-sm font-extrabold">
              <span>Total due</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="max-w-md w-full mx-auto lg:ml-auto lg:mr-8 pt-10 text-[11px] text-purple-200/60 flex items-center gap-4">
          <span className="inline-flex items-center gap-1">
            <Lock className="w-3 h-3" />
            <span>Powered by Stripe</span>
          </span>
          <Link href="/pages/terms" className="hover:text-white">
            Terms
          </Link>
          <Link href="/pages/privacy" className="hover:text-white">
            Privacy
          </Link>
        </div>
      </section>

      {/* Right 50% Clean White Stripe Form Column */}
      <section className="bg-white text-slate-900 px-6 sm:px-12 lg:px-16 py-10 sm:py-14 flex flex-col justify-center">
        <div className="max-w-md w-full mx-auto lg:mr-auto lg:ml-8 space-y-5">
          {/* Key Setup Banner when STRIPE_SECRET_KEY not configured */}
          <div className="rounded-xl bg-[#f5f3ff] border border-purple-200 px-4 py-3 flex items-start gap-2.5 text-xs text-[#2e1065]">
            <Info className="w-4 h-4 text-[#7c3aed] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Stripe Live Redirect Ready:</span> Add{" "}
              <code className="px-1.5 py-0.5 rounded bg-white border border-purple-200 font-mono text-[11px]">
                STRIPE_SECRET_KEY
              </code>{" "}
              in <code className="font-mono text-[11px]">.env.local</code> or
              Vercel Env Vars to redirect straight to{" "}
              <strong>checkout.stripe.com</strong>.
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-lg space-y-5">
            {/* Link vs Card Toggle matching Stripe UI */}
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#00d66f] text-[#0a2540] text-[11px] font-black">
                  &gt;
                </span>
                <span className="text-sm font-extrabold text-slate-900">
                  {payMethod === "link" ? "link" : "Pay with card"}
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  setPayMethod((m) => (m === "card" ? "link" : "card"))
                }
                className="text-xs font-bold text-[#635bff] hover:underline cursor-pointer"
              >
                {payMethod === "card" ? "Use Link instead" : "Pay without Link"}
              </button>
            </div>

            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0a2540]"
                />
              </div>

              {payMethod === "link" ? (
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Mobile number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0a2540]"
                  />
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">
                      Card information
                    </label>
                    <div className="rounded-xl border border-slate-300 overflow-hidden divide-y divide-slate-200 focus-within:border-[#0a2540]">
                      <div className="relative flex items-center">
                        <input
                          type="text"
                          required
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="4242 4242 4242 4242"
                          maxLength={19}
                          className="w-full px-3.5 py-2.5 pr-10 text-sm outline-none"
                        />
                        <CreditCard className="w-4 h-4 text-slate-400 absolute right-3.5" />
                      </div>
                      <div className="grid grid-cols-2 divide-x divide-slate-200">
                        <input
                          type="text"
                          required
                          value={expiry}
                          onChange={(e) => setExpiry(e.target.value)}
                          placeholder="MM / YY"
                          maxLength={7}
                          className="w-full px-3.5 py-2.5 text-sm outline-none"
                        />
                        <input
                          type="text"
                          required
                          value={cvc}
                          onChange={(e) => setCvc(e.target.value)}
                          placeholder="CVC"
                          maxLength={4}
                          className="w-full px-3.5 py-2.5 text-sm outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">
                      Cardholder name
                    </label>
                    <input
                      type="text"
                      required
                      value={cardholder}
                      onChange={(e) => setCardholder(e.target.value)}
                      placeholder="Full name on card"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#0a2540]"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-5 rounded-xl bg-[#1a1a1a] hover:bg-black text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <span>
                    {payMethod === "link"
                      ? `Verify & Pay $${finalTotal.toFixed(2)}`
                      : `Pay $${finalTotal.toFixed(2)}`}
                  </span>
                )}
              </button>
            </form>
          </div>

          <div className="text-center text-[11px] text-slate-500 space-y-2">
            <p>
              By placing your order, you agree to our{" "}
              <Link href="/pages/terms" className="underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/pages/privacy" className="underline">
                Privacy Policy
              </Link>
              .
            </p>
            <div className="flex items-center justify-center gap-3 text-slate-400">
              <Link
                href={`/pages/subscription/package?status=cancel&provider=stripe&dashboard=${panelSlug}`}
                className="inline-flex items-center gap-1 hover:text-slate-700"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Cancel &amp; return</span>
              </Link>
              <span>•</span>
              <span>
                Powered by <strong className="text-slate-600">stripe</strong>
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function NclexStripeCheckoutView({
  panelSlug,
}: {
  panelSlug: NclexPanelSlug;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#170936] text-sm font-bold text-white">
          Loading Stripe Checkout...
        </div>
      }
    >
      <StripeCheckoutContent panelSlug={panelSlug} />
    </Suspense>
  );
}
