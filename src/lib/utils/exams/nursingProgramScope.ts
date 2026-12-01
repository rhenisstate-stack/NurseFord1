/**
 * Shared scope classifier restricting catalog, exam, assessment, result,
 * course, and search queries strictly to NCLEX-RN and NCLEX-PN.
 */

export type NursingProgramScope =
  | "all"
  | "nclex-rn"
  | "nclex-pn"
  | "rn-nursing"
  | "lpn-nursing";

export interface ProgramScopeShape {
  id?: number | string | null;
  guidId?: string | null;
  name?: string | null;
  programName?: string | null;
  title?: string | null;
  segment?: string | null;
}

export interface CourseScopeShape {
  id?: number | string | null;
  guidId?: string | null;
  name?: string | null;
  title?: string | null;
  programName?: string | null;
  segment?: string | null;
}

export interface AssessmentScopeShape {
  id?: number | string | null;
  guidId?: string | null;
  name?: string | null;
  programName?: string | null;
}

export interface ResultScopeShape {
  programName?: string | null;
  courseName?: string | null;
  subjectName?: string | null;
  title?: string | null;
  segment?: string | null;
  assessmentName?: string | null;
}

const EXCLUDED_SEGMENTS = new Set([
  "ATI_TEAS",
  "TEAS",
  "HESI_A2",
  "CNA",
  "GED",
  "PRE_NURSING",
  "CERTIFICATION",
  "NEXUS_ICT",
  "ACCUPLACER",
  "RN_NURSING",
  "LPN_NURSING",
  "RN_EXIT",
  "LPN_EXIT",
]);

const EXCLUDED_NAME_RE =
  /\b(?:ati[\s\-]*teas|teas[\s\-]*7|teas|hesi[\s\-]*a2|accuplacer|ged|cna|pre[-\s]*nursing|certification|explicit\s+dynamic|rn[\s\-]*nursing|lpn[\s\-]*nursing|rn[\s\-]*exit|lpn[\s\-]*exit|exit\s*exams?)\b/i;

const NCLEX_RN_RE = /^NCLEX[\s\-]*RN$/i;
const NCLEX_PN_RE = /^NCLEX[\s\-]*PN$/i;

export function resolveNursingScope(panel?: string | null): "all" | "nclex-rn" | "nclex-pn" {
  if (panel === "nclex-rn" || panel === "rn-nursing") return "nclex-rn";
  if (panel === "nclex-pn" || panel === "lpn-nursing") return "nclex-pn";
  return "all";
}

export function isAllowedNursingProgram(
  item: ProgramScopeShape | null | undefined,
  scope: NursingProgramScope = "all"
): boolean {
  if (!item) return false;

  const normalizedScope = resolveNursingScope(scope);
  const seg = (item.segment ?? "").toUpperCase().trim();
  const label = (item.name ?? item.programName ?? item.title ?? "").trim();
  if (!label && !seg) return false;

  if (seg && EXCLUDED_SEGMENTS.has(seg)) return false;
  if (label && EXCLUDED_NAME_RE.test(label)) return false;

  const isRn =
    seg === "NCLEX_RN" ||
    NCLEX_RN_RE.test(label) ||
    /\bnclex[\s\-]*rn\b/i.test(label);

  const isPn =
    seg === "NCLEX_PN" ||
    NCLEX_PN_RE.test(label) ||
    /\bnclex[\s\-]*pn\b/i.test(label);

  if (normalizedScope === "nclex-rn") return isRn && !isPn;
  if (normalizedScope === "nclex-pn") return isPn && !isRn;

  return isRn || isPn;
}

export function isAllowedNursingAssessment(
  item: AssessmentScopeShape | null | undefined,
  scope: NursingProgramScope = "all"
): boolean {
  if (!item) return false;
  const normalizedScope = resolveNursingScope(scope);

  if (item.programName) {
    return isAllowedNursingProgram({ programName: item.programName }, normalizedScope);
  }
  const label = (item.name ?? "").trim();
  if (!label || EXCLUDED_NAME_RE.test(label)) return false;

  const isRn = NCLEX_RN_RE.test(label) || /\bnclex[\s\-]*rn\b/i.test(label);
  const isPn = NCLEX_PN_RE.test(label) || /\bnclex[\s\-]*pn\b/i.test(label);

  if (normalizedScope === "nclex-rn") return isRn && !isPn;
  if (normalizedScope === "nclex-pn") return isPn && !isRn;
  return isRn || isPn;
}

export function isAllowedNursingCourse(
  item: CourseScopeShape | null | undefined,
  scope: NursingProgramScope = "all"
): boolean {
  if (!item) return false;

  const normalizedScope = resolveNursingScope(scope);
  const title = (item.name ?? item.title ?? "").trim();
  if (!title) return false;

  const seg = (item.segment ?? "").toUpperCase().trim();
  const normalizedSeg = seg.replace(/_/g, " ");

  if (
    EXCLUDED_NAME_RE.test(title) ||
    /\b(?:standalone\s+questions|client\s+needs)\b/i.test(title) ||
    (seg && (EXCLUDED_SEGMENTS.has(seg) || EXCLUDED_NAME_RE.test(normalizedSeg)))
  ) {
    return false;
  }

  if (item.programName) {
    return isAllowedNursingProgram(
      { programName: item.programName, segment: item.segment },
      normalizedScope
    );
  }

  if (seg === "NCLEX_RN" || seg === "NCLEX_PN") {
    return isAllowedNursingProgram({ segment: seg }, normalizedScope);
  }

  const combinedTitle = normalizedSeg ? `${title} ${normalizedSeg}`.trim() : title;
  const isRnCourse = /\bnclex[\s\-]*rn\b/i.test(combinedTitle);
  const isPnCourse = /\bnclex[\s\-]*pn\b/i.test(combinedTitle);

  if (normalizedScope === "nclex-rn") return isRnCourse && !isPnCourse;
  if (normalizedScope === "nclex-pn") return isPnCourse && !isRnCourse;

  return isRnCourse || isPnCourse;
}

export function isAllowedNursingResult(
  item: ResultScopeShape | null | undefined,
  scope: NursingProgramScope = "all"
): boolean {
  if (!item) return false;

  const normalizedScope = resolveNursingScope(scope);
  const progName = (item.programName ?? "").trim();
  if (progName) {
    return isAllowedNursingProgram({ programName: progName }, normalizedScope);
  }

  const courseName = (item.courseName ?? "").trim();
  if (courseName) {
    return isAllowedNursingCourse({ name: courseName }, normalizedScope);
  }

  const fallbackText = `${item.subjectName ?? ""} ${item.title ?? ""}`.trim();
  if (!fallbackText || EXCLUDED_NAME_RE.test(fallbackText)) return false;

  if (normalizedScope === "nclex-rn") {
    return !/\b(?:lpn|pn|nclex[\s\-]*pn)\b/i.test(fallbackText) || /\b(?:rn|nclex[\s\-]*rn)\b/i.test(fallbackText);
  }
  if (normalizedScope === "nclex-pn") {
    return /\b(?:lpn|pn|nclex[\s\-]*pn)\b/i.test(fallbackText) && !/\b(?:rn|nclex[\s\-]*rn)\b/i.test(fallbackText);
  }

  return true;
}

export function inferNursingPanelFromText(
  text: string,
  fallback: "nclex-rn" | "nclex-pn" = "nclex-rn"
): "nclex-rn" | "nclex-pn" {
  const t = text.toLowerCase();
  if (
    t.includes("nclex-pn") ||
    t.includes("nclex pn") ||
    t.includes("lpn-nursing") ||
    t.includes("lpn nursing") ||
    /\b(?:lpn|pn)\b/.test(t) ||
    /-pn\b/.test(t)
  ) {
    return "nclex-pn";
  }
  if (
    t.includes("nclex-rn") ||
    t.includes("nclex rn") ||
    t.includes("rn-nursing") ||
    t.includes("rn nursing") ||
    /\brn\b/.test(t) ||
    /-rn\b/.test(t)
  ) {
    return "nclex-rn";
  }
  return fallback === "nclex-pn" ? "nclex-pn" : "nclex-rn";
}

export function isAllowedNursingExamSession(
  exam: {
    title?: string | null;
    subjectName?: string | null;
    assessmentName?: string | null;
    courseName?: string | null;
    segment?: string | null;
  } | null | undefined,
  scope: NursingProgramScope = "all"
): { allowed: boolean; reason?: string } {
  if (!exam) return { allowed: false, reason: "No exam data available." };

  const normalizedScope = resolveNursingScope(scope);
  const title = (exam.title ?? "").trim();
  const subject = (exam.subjectName ?? "").trim();
  const assessment = (exam.assessmentName ?? "").trim();
  const course = (exam.courseName ?? "").trim();
  const seg = (exam.segment ?? "").toUpperCase().trim();

  for (const text of [title, subject, assessment, course, seg]) {
    if (text) {
      if (EXCLUDED_SEGMENTS.has(text.toUpperCase())) {
        return {
          allowed: false,
          reason: "Access Restricted: This exam is outside the NCLEX-RN and NCLEX-PN scope.",
        };
      }
      if (EXCLUDED_NAME_RE.test(text)) {
        return {
          allowed: false,
          reason: "Access Restricted: This exam is outside the NCLEX-RN and NCLEX-PN scope.",
        };
      }
    }
  }

  const allText = `${title} ${subject} ${assessment} ${course} ${seg}`.toLowerCase();

  const isPn =
    seg === "NCLEX_PN" ||
    /\b(?:nclex[\s\-]*pn|lpn|pn)\b/i.test(allText);

  const isRn =
    seg === "NCLEX_RN" ||
    /\b(?:nclex[\s\-]*rn|rn)\b/i.test(allText);

  if (normalizedScope === "nclex-rn") {
    if (isPn && !isRn) {
      return {
        allowed: false,
        reason: "Access Restricted: This is an NCLEX-PN exam and cannot be loaded in the NCLEX-RN runner.",
      };
    }
    return { allowed: true };
  }

  if (normalizedScope === "nclex-pn") {
    if (isRn && !isPn) {
      return {
        allowed: false,
        reason: "Access Restricted: This is an NCLEX-RN exam and cannot be loaded in the NCLEX-PN runner.",
      };
    }
    return { allowed: true };
  }

  return { allowed: true };
}
