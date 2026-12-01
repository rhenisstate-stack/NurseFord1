/**
 * Canonical program dropdown order and naming helper:
 * 1. NCLEX-RN
 * 2. NCLEX-PN
 */

export const CANONICAL_PROGRAM_ORDER = [
  "NCLEX-RN",
  "NCLEX-PN",
] as const;

export function getProgramRank(name: string): number {
  const n = (name || "").toLowerCase().trim();
  if (/nclex[\s\-]*rn|\brn\b/i.test(n) && !/pn|lpn/i.test(n)) return 1;
  if (/nclex[\s\-]*pn|\b(?:lpn|pn)\b/i.test(n)) return 2;
  return 99;
}

export function formatProgramDropdownName(name: string): string {
  const n = (name || "").trim();
  if (/nclex[\s\-]*pn/i.test(n) || /\b(?:lpn|pn)\b/i.test(n)) return "NCLEX-PN";
  if (/nclex[\s\-]*rn/i.test(n) || /\brn\b/i.test(n)) return "NCLEX-RN";
  return n;
}

export function matchesProgram(itemProgramName: string, selected: string): boolean {
  if (!selected || selected === "All Programmes" || selected === "all") return true;
  const item = (itemProgramName || "").toLowerCase().trim();
  const sel = selected.toLowerCase().trim();

  if (item === sel) return true;

  if (/nclex[\s\-]*pn|\b(?:lpn|pn)\b/i.test(sel)) {
    return /nclex[\s\-]*pn|\b(?:lpn|pn)\b/i.test(item);
  }

  if (/nclex[\s\-]*rn|\brn\b/i.test(sel)) {
    return (/nclex[\s\-]*rn|\brn\b/i.test(item)) && !/\b(?:lpn|pn)\b/i.test(item);
  }

  return item.includes(sel) || sel.includes(item);
}
