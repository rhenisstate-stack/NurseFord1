"use client";

import Link from "next/link";
import {
  GraduationCap,
  Stethoscope,
  ArrowRight,
  Layers,
  LucideIcon,
} from "lucide-react";
import { useRelativeStrataPrograms } from "@/lib/hooks/nexus/strata/learning/programs/relative/useRelativeStrataPrograms";

interface SegmentPresentation {
  icon: LucideIcon;
  accent: string;
  ring: string;
  btn: string;
}

const SEGMENT_PRESENTATION: Record<string, SegmentPresentation> = {
  NCLEX_RN: {
    icon: GraduationCap,
    accent: "bg-[#f3e8ff] text-[#7c3aed]",
    ring: "hover:border-[#7c3aed]",
    btn: "bg-[#7c3aed] hover:bg-[#6d28d9]",
  },
  NCLEX_PN: {
    icon: Stethoscope,
    accent: "bg-[#e0f2fe] text-[#0284c7]",
    ring: "hover:border-[#2bb5ea]",
    btn: "bg-[#2bb5ea] hover:bg-[#1a9fd4]",
  },
};

const DEFAULT_PRESENTATION: SegmentPresentation = {
  icon: Layers,
  accent: "bg-slate-100 text-slate-600",
  ring: "hover:border-purple-400",
  btn: "bg-[#2e1065] hover:bg-[#4c1d95]",
};

const SEGMENT_DASHBOARD_MAP: Record<string, string> = {
  NCLEX_RN: "nclex-rn",
  NCLEX_PN: "nclex-pn",
};

const SEGMENT_ORDER = ["NCLEX_RN", "NCLEX_PN"] as const;

export default function EntrancePage() {
  const { programs, isLoading } = useRelativeStrataPrograms();

  const nclexPrograms = programs.filter((program) => {
    const seg = (program.segment ?? "").toUpperCase().trim();
    const name = (program.name ?? "").toUpperCase();
    return (
      seg === "NCLEX_RN" ||
      seg === "NCLEX_PN" ||
      /NCLEX[\s\-]*(?:RN|PN)/i.test(name)
    );
  });

  const orderedPrograms = [...nclexPrograms].sort((a, b) => {
    const aIndex = SEGMENT_ORDER.indexOf(
      (a.segment ?? "") as (typeof SEGMENT_ORDER)[number]
    );
    const bIndex = SEGMENT_ORDER.indexOf(
      (b.segment ?? "") as (typeof SEGMENT_ORDER)[number]
    );
    const aRank = aIndex === -1 ? SEGMENT_ORDER.length : aIndex;
    const bRank = bIndex === -1 ? SEGMENT_ORDER.length : bIndex;
    return aRank - bRank;
  });

  return (
    <div
      className="min-h-screen px-4 pt-28 pb-16 sm:px-8 bg-[#f6f3ff] dark:bg-[#1a083b]"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#f3e8ff] text-[#7c3aed] text-xs font-bold uppercase tracking-wider mb-3">
            Choose Your Licensure Track
          </span>
          <h1 className="text-3xl font-extrabold text-[#2e1065] dark:text-white sm:text-4xl tracking-tight">
            Where would you like to start?
          </h1>
          <p className="mt-3 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Select NCLEX-RN® or NCLEX-PN® to enter your Q-Bank, Computer Adaptive Tests, and Readiness Assessments.
          </p>
        </div>

        {isLoading && (
          <p className="text-center text-slate-500 dark:text-slate-300">
            Loading NCLEX Tracks…
          </p>
        )}

        {!isLoading && orderedPrograms.length === 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              {
                slug: "nclex-rn",
                title: "NCLEX-RN® Q-Bank & CAT",
                desc: "Registered Nurse Next-Gen NGN practice questions, CAT simulations, and readiness assessments.",
                pres: SEGMENT_PRESENTATION.NCLEX_RN,
              },
              {
                slug: "nclex-pn",
                title: "NCLEX-PN® Q-Bank & CAT",
                desc: "Practical Nurse Next-Gen NGN practice questions, CAT simulations, and readiness assessments.",
                pres: SEGMENT_PRESENTATION.NCLEX_PN,
              },
            ].map((item) => {
              const Icon = item.pres.icon;
              return (
                <div
                  key={item.slug}
                  className={`group rounded-2xl border border-purple-100 dark:border-white/10 bg-white dark:bg-[#2d1261] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${item.pres.ring}`}
                >
                  <div className="mb-4 flex items-center gap-3.5">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${item.pres.accent}`}
                    >
                      <Icon size={22} />
                    </div>
                    <h2 className="text-xl font-extrabold text-[#2e1065] dark:text-white">
                      {item.title}
                    </h2>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-purple-100/80 leading-relaxed mb-6">
                    {item.desc}
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <Link
                      href={`/dashboards/${item.slug}/vista/subscriptions/items`}
                      className="flex items-center justify-center rounded-xl border border-purple-100 dark:border-white/15 px-3 py-2.5 text-xs font-bold text-[#2e1065] dark:text-white hover:bg-[#f6f3ff] dark:hover:bg-white/10 transition-colors"
                    >
                      View Plans
                    </Link>
                    <Link
                      href={`/dashboards/${item.slug}`}
                      className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold text-white shadow transition-all ${item.pres.btn}`}
                    >
                      <span>Open Q-Bank</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {orderedPrograms.map((program) => {
            const rawSeg = (program.segment ?? "").toUpperCase().trim();
            const inferredSeg =
              rawSeg === "NCLEX_PN" || /nclex[\s\-]*pn/i.test(program.name ?? "")
                ? "NCLEX_PN"
                : "NCLEX_RN";
            const presentation =
              SEGMENT_PRESENTATION[inferredSeg] ?? DEFAULT_PRESENTATION;
            const Icon = presentation.icon;
            const dashboardSlug = SEGMENT_DASHBOARD_MAP[inferredSeg];

            const accessHref = `/dashboards/${dashboardSlug}`;
            const subscriptionsHref = `/dashboards/${dashboardSlug}/vista/subscriptions/items`;

            return (
              <div
                key={program.guidId}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-purple-100 dark:border-white/10 bg-white dark:bg-[#2d1261] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${presentation.ring}`}
              >
                <div>
                  <div className="mb-3 flex items-center gap-3.5">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${presentation.accent}`}
                    >
                      <Icon size={22} />
                    </div>
                    <h2 className="text-xl font-extrabold leading-snug text-[#2e1065] dark:text-white">
                      {program.name}
                    </h2>
                  </div>

                  {program.description && (
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-purple-100/80">
                      {program.description}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {typeof program.coursesCount === "number" && (
                      <span className="rounded-full bg-[#f6f3ff] dark:bg-white/10 px-3 py-1 text-xs font-semibold text-slate-600 dark:text-purple-200">
                        {program.coursesCount} Module{program.coursesCount !== 1 ? "s" : ""}
                      </span>
                    )}
                    {program.level && (
                      <span className="rounded-full bg-[#f6f3ff] dark:bg-white/10 px-3 py-1 text-xs font-semibold text-slate-600 dark:text-purple-200">
                        {program.level}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <Link
                    href={subscriptionsHref}
                    className="flex items-center justify-center rounded-xl border border-purple-100 dark:border-white/15 px-3 py-2.5 text-xs font-bold text-[#2e1065] dark:text-white transition-colors hover:bg-[#f6f3ff] dark:hover:bg-white/10"
                  >
                    View Plans
                  </Link>

                  <Link
                    href={accessHref}
                    className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold text-white shadow transition-all ${presentation.btn}`}
                  >
                    <span>Open Q-Bank</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
