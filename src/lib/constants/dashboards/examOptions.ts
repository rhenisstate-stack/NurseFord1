// Shared exam / dashboard selections used across the web auth flows so users
// can pick which dashboard they want to be dropped into after login/register.

export interface ExamOption {
  value: string; // dashboard route slug: /dashboards/{value}
  label: string;
  segment: string; // stratum segment used by dashboard course grids
}

export const EXAM_OPTIONS: ExamOption[] = [
  { value: "nclex-rn", label: "NCLEX-RN", segment: "NCLEX_RN" },
  { value: "nclex-pn", label: "NCLEX-PN", segment: "NCLEX_PN" },
];

export const EXAM_OPTION_MAP: Record<string, ExamOption> = Object.fromEntries(
  EXAM_OPTIONS.map((opt) => [opt.value, opt])
);

export function examDashboardHref(slug: string | null | undefined): string {
  const safe = slug && EXAM_OPTION_MAP[slug] ? slug : "";
  if (!safe) return "/pages/entrance";
  if (safe === "nclex-rn") return "/dashboards/nclex-rn";
  if (safe === "nclex-pn") return "/dashboards/nclex-pn";
  return `/dashboards/${safe}`;
}