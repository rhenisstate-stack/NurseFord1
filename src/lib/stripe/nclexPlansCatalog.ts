import type { NclexPanelSlug } from "@/components/common/dashboards/nclex/NclexArcherLeftSidebar";

export type NclexPlanId = "surepass" | "surepass-plus";
export type NclexBillingCycle = "3months" | "monthly";

export interface NclexStripePlanSpec {
  planId: NclexPlanId;
  planName: string;
  billingCycle: NclexBillingCycle;
  priceUsd: number;
  unitAmountCents: number;
  mode: "payment" | "subscription";
  billingLabel: string;
  savingsNote: string;
  description: string;
}

export function getNclexStripePlanSpec(
  planId: NclexPlanId,
  billingCycle: NclexBillingCycle,
  track: NclexPanelSlug
): NclexStripePlanSpec {
  const trackUpper = track === "nclex-pn" ? "NCLEX-PN" : "NCLEX-RN";
  const isPlus = planId === "surepass-plus";
  const isQuarterly = billingCycle === "3months";

  const priceUsd = isPlus ? (isQuarterly ? 249 : 139) : isQuarterly ? 189 : 89;

  const planName = isPlus ? "Sure PASS+" : "Sure PASS";
  const billingLabel = isQuarterly ? "/ 90 Days of Access" : "/ month";
  const savingsNote = isPlus
    ? isQuarterly
      ? "Save 40% vs. monthly"
      : "Live M/W/F educator sessions"
    : isQuarterly
      ? "Save 29% vs. monthly"
      : "Self-paced QBank & CATs";

  const description = isPlus
    ? `${trackUpper} full NGN QBank, 7 readiness assessments, 4 CAT exams, M/W/F live educator sessions & ${trackUpper} Exit Exam`
    : `${trackUpper} full NGN QBank, 7 readiness assessments, 4 CAT exams & high-yield content review`;

  return {
    planId,
    planName,
    billingCycle,
    priceUsd,
    unitAmountCents: priceUsd * 100,
    mode: isQuarterly ? "payment" : "subscription",
    billingLabel,
    savingsNote,
    description,
  };
}
