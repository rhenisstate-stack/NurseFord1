import { NextRequest, NextResponse } from "next/server";
import {
  getNclexStripePlanSpec,
  type NclexBillingCycle,
  type NclexPlanId,
} from "@/lib/stripe/nclexPlansCatalog";
import type { NclexPanelSlug } from "@/components/common/dashboards/nclex/NclexArcherLeftSidebar";

function resolvePaymentLinkEnv(
  track: NclexPanelSlug,
  plan: NclexPlanId,
  billingCycle: NclexBillingCycle
): string | undefined {
  const t = track === "nclex-pn" ? "PN" : "RN";
  const p = plan === "surepass-plus" ? "SUREPASS_PLUS" : "SUREPASS";
  const c = billingCycle === "monthly" ? "MONTHLY" : "3M";
  const envKey = `STRIPE_LINK_${t}_${p}_${c}`;
  const val = process.env[envKey];
  return val && val.startsWith("http") ? val : undefined;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      plan?: string;
      billingCycle?: string;
      track?: string;
      email?: string;
    };

    const plan: NclexPlanId =
      body.plan === "surepass" ? "surepass" : "surepass-plus";
    const billingCycle: NclexBillingCycle =
      body.billingCycle === "monthly" ? "monthly" : "3months";
    const track: NclexPanelSlug =
      body.track === "nclex-pn" ? "nclex-pn" : "nclex-rn";

    const spec = getNclexStripePlanSpec(plan, billingCycle, track);
    const trackLabel = track === "nclex-pn" ? "NCLEX-PN" : "NCLEX-RN";

    // 1. Optional direct Stripe Payment Link override from environment
    const paymentLink = resolvePaymentLinkEnv(track, plan, billingCycle);
    if (paymentLink) {
      return NextResponse.json({
        configured: true,
        url: paymentLink,
      });
    }

    // 2. Official Stripe Checkout Sessions API when STRIPE_SECRET_KEY is configured
    const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
    if (secretKey) {
      const origin = req.nextUrl.origin;
      const productLabel = `NurseFord ${trackLabel} ${spec.planName} (${
        billingCycle === "3months" ? "90 Days Access" : "Monthly"
      })`;

      const successUrl = `${origin}/pages/subscription/package?status=success&provider=stripe&dashboard=${encodeURIComponent(
        track
      )}&plan=${encodeURIComponent(productLabel)}&amount=${spec.priceUsd}&currency=USD&session_id={CHECKOUT_SESSION_ID}`;
      const cancelUrl = `${origin}/pages/subscription/package?status=cancel&provider=stripe&dashboard=${encodeURIComponent(
        track
      )}`;

      const form = new URLSearchParams();
      form.set("mode", spec.mode);
      form.set("success_url", successUrl);
      form.set("cancel_url", cancelUrl);
      form.set("line_items[0][quantity]", "1");
      form.set("line_items[0][price_data][currency]", "usd");
      form.set(
        "line_items[0][price_data][unit_amount]",
        String(spec.unitAmountCents)
      );
      form.set(
        "line_items[0][price_data][product_data][name]",
        productLabel
      );
      form.set(
        "line_items[0][price_data][product_data][description]",
        spec.description
      );
      if (spec.mode === "subscription") {
        form.set("line_items[0][price_data][recurring][interval]", "month");
      }
      if (body.email && body.email.includes("@")) {
        form.set("customer_email", body.email.trim());
      }
      form.set("metadata[track]", trackLabel);
      form.set("metadata[plan]", spec.planName);
      form.set("metadata[billingCycle]", billingCycle);

      const stripeRes = await fetch(
        "https://api.stripe.com/v1/checkout/sessions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${secretKey}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: form.toString(),
        }
      );

      const stripeData = (await stripeRes.json().catch(() => null)) as {
        url?: string;
        error?: { message?: string };
      } | null;

      if (!stripeRes.ok || !stripeData?.url) {
        return NextResponse.json(
          {
            configured: true,
            error:
              stripeData?.error?.message ||
              "Could not create Stripe Checkout session.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        configured: true,
        url: stripeData.url,
      });
    }

    // 3. No STRIPE_SECRET_KEY configured yet: route to hosted-style Stripe Checkout preview screen
    const fallbackUrl = `/dashboards/${track}/vista/checkout?plan=${encodeURIComponent(
      plan
    )}&cycle=${encodeURIComponent(billingCycle)}`;

    return NextResponse.json({
      configured: false,
      url: fallbackUrl,
    });
  } catch (error) {
    console.error("Stripe checkout route error:", error);
    return NextResponse.json(
      { error: "Unable to initialize Stripe checkout." },
      { status: 500 }
    );
  }
}
