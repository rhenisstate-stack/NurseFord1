"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Mail, PanelLeftOpen, X } from "lucide-react";
import { useFlexPageClasp } from "@/lib/contexts/panel/layout/utils/FlexPageClasp";
import { useLeftSidebar } from "@/lib/contexts/panel/layout/includes/sidebar/LeftSidebarContext";
import { useCurrentSystemUser } from "@/lib/hooks/users/account/current/useCurrentSystemUser";
import { isPrimaryEmailUnverified } from "@/lib/utils/users/isPrimaryEmailUnverified";
import type { NclexPanelSlug } from "./NclexArcherLeftSidebar";
import NclexPlansModal, { openNclexPlansModal } from "./NclexPlansModal";

interface NclexWorkspaceFrameProps {
  panelSlug: NclexPanelSlug;
  children: ReactNode;
}

export default function NclexWorkspaceFrame({
  panelSlug,
  children,
}: NclexWorkspaceFrameProps) {
  const { leftWidth } = useFlexPageClasp();
  const { isClosed: isLeftClosed, open: openLeft } = useLeftSidebar();
  const { user } = useCurrentSystemUser();
  const isRn = panelSlug === "nclex-rn";

  const [promoVisible, setPromoVisible] = useState(true);
  const [emailBannerVisible, setEmailBannerVisible] = useState(true);

  const showEmailBanner = emailBannerVisible && isPrimaryEmailUnverified(user);

  return (
    <main
      className="pt-0 lg:pt-0 transition-all duration-300 ease-in-out overflow-x-hidden min-h-screen"
      style={{
        marginLeft: leftWidth,
        backgroundColor: "var(--content-bg)",
        color: "var(--text-color)",
      }}
    >
      {isLeftClosed && (
        <button
          type="button"
          onClick={openLeft}
          aria-label="Open sidebar"
          className="fixed top-3 left-3 z-40 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <PanelLeftOpen className="h-4 w-4" />
        </button>
      )}

      <div
        className={`p-4 sm:p-6 max-w-6xl mx-auto space-y-4 ${isLeftClosed ? "pl-14 sm:pl-16" : ""}`}
      >
        {showEmailBanner && (
          <div className="rounded-xl border border-amber-200 dark:border-amber-400/25 bg-[#fdf3e7] dark:bg-amber-950/35 px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-[#7c4a03] dark:text-amber-200 min-w-0">
              <Mail className="w-4 h-4 shrink-0" />
              <span className="truncate">
                Confirm your email so we can keep your account in sync.{" "}
                <Link
                  href={`/dashboards/${panelSlug}/auth/account/verify/email`}
                  className="font-bold underline"
                >
                  Verify your email
                </Link>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setEmailBannerVisible(false)}
              aria-label="Dismiss email notice"
              className="p-1 text-[#7c4a03]/70 hover:text-[#7c4a03] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {promoVisible && (
          <div className="rounded-xl border border-purple-200/80 dark:border-white/15 bg-[#f3effc] dark:bg-[#2d1261] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-extrabold text-[#2e1065] dark:text-white">
                Unlock Full {isRn ? "NCLEX-RN®" : "NCLEX-PN®"} Access
              </div>
              <div className="text-xs text-slate-600 dark:text-purple-200/85">
                Get unlimited QBank tests, CAT exams &amp; SurePASS readiness predictors.
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => openNclexPlansModal(panelSlug)}
                className="px-4 py-2 rounded-lg bg-[#2e1065] hover:bg-[#4c1d95] dark:bg-[#7c3aed] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                View Plans
              </button>
              <button
                type="button"
                onClick={() => setPromoVisible(false)}
                aria-label="Dismiss upgrade banner"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {children}
      </div>

      <NclexPlansModal defaultPanelSlug={panelSlug} />
    </main>
  );
}
