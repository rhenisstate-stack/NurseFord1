"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Target,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  X,
  ArrowRight,
  HelpCircle,
  BookMarked,
  Calendar,
  Users,
} from "lucide-react";
import { useLeftSidebar } from "@/lib/contexts/panel/layout/includes/sidebar/LeftSidebarContext";
import { useCurrentSystemUser } from "@/lib/hooks/users/account/current/useCurrentSystemUser";
import NurseFordMark from "@/components/common/brand/NurseFordMark";
import { APP_NAME } from "@/lib/config/config";
import NclexHelpDrawer from "./NclexHelpDrawer";
import { openNclexPlansModal } from "./NclexPlansModal";

export type NclexPanelSlug = "nclex-rn" | "nclex-pn";

export default function NclexArcherLeftSidebar({
  panelSlug,
}: {
  panelSlug: NclexPanelSlug;
}) {
  const { state, close } = useLeftSidebar();
  const { user } = useCurrentSystemUser();
  const pathname = usePathname() || "";

  const isOpened = state === "opened";
  const isRn = panelSlug === "nclex-rn";
  const base = `/dashboards/${panelSlug}`;

  const isTutoringRoute =
    pathname.includes("/live-events") || pathname.includes("/tutoring");
  const [readinessOpen, setReadinessOpen] = useState(true);
  const [tutoringOpen, setTutoringOpen] = useState(isTutoringRoute);
  const [helpOpen, setHelpOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    setIsMounted(true);
    const mq = window.matchMedia("(max-width: 1023px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      if (isMobile) close();
    }
    if (pathname.includes("/live-events") || pathname.includes("/tutoring")) {
      setTutoringOpen(true);
    }
  }, [pathname, isMobile, close]);

  const isCheckoutRoute = pathname.includes("/vista/checkout");

  if (!isMounted || !isOpened || isCheckoutRoute) return null;

  const displayName = user?.userName?.trim() || "Student";
  const initial = displayName.charAt(0).toUpperCase();
  const isHomeActive = pathname === base;

  const handleLinkClick = () => {
    if (isMobile) close();
  };

  const readinessLinks = [
    { label: "Overview", href: `${base}/overview` },
    { label: "Study Plan", href: `${base}/study-plan` },
    { label: "QBank", href: `${base}/qbank` },
    { label: "Practice Exams", href: `${base}/practice-exams` },
    { label: "Content Library", href: `${base}/content-library` },
    { label: "Flashcards", href: `${base}/flashcards` },
  ];

  return (
    <>
      {isMobile && (
        <div
          className="fixed inset-0 z-30 bg-black/55 backdrop-blur-xs transition-opacity"
          onClick={close}
        />
      )}

      <aside
        aria-label={`${APP_NAME} Navigation`}
        className="fixed top-0 left-0 z-40 lg:z-50 flex flex-col w-64 h-screen bg-gradient-to-b from-[#170936] via-[#12072b] to-[#0b041c] border-r border-white/10 text-white shadow-xl transition-all duration-300"
      >
        <div className="flex items-center justify-between px-4 h-14 border-b border-white/10 shrink-0">
          <Link
            href={base}
            onClick={handleLinkClick}
            className="flex items-center gap-2.5 group min-w-0"
          >
            <NurseFordMark className="w-7 h-7 shrink-0 group-hover:scale-105 transition-transform" />
            <div className="truncate leading-none">
              <span className="text-[15px] font-extrabold tracking-tight text-white">
                Nurse<span className="text-[#c084fc]">Ford</span>
              </span>
              <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[#38bdf8] mt-0.5">
                {isRn ? "NCLEX-RN®" : "NCLEX-PN®"}
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={close}
            aria-label="Close sidebar"
            className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          <Link
            href={base}
            onClick={handleLinkClick}
            className={`flex items-center gap-3 px-3 py-2 rounded-xl text-[13.5px] font-semibold transition-all ${
              isHomeActive
                ? "bg-white/15 border border-white/15 text-white shadow-xs"
                : "text-purple-100/80 hover:bg-white/10 hover:text-white border border-transparent"
            }`}
          >
            <Home className="w-4 h-4 shrink-0 text-[#c084fc]" />
            <span>Home</span>
          </Link>

          <div className="pt-0.5">
            <button
              type="button"
              onClick={() => setReadinessOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13.5px] font-semibold text-purple-100/90 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-3 min-w-0">
                <Target className="w-4 h-4 shrink-0 text-[#38bdf8]" />
                <span className="truncate">Exam Readiness</span>
              </span>
              {readinessOpen ? (
                <ChevronDown className="w-4 h-4 text-purple-200/70 shrink-0" />
              ) : (
                <ChevronRight className="w-4 h-4 text-purple-200/70 shrink-0" />
              )}
            </button>

            {readinessOpen && (
              <div className="mt-1 ml-6 pl-3 border-l border-white/10 space-y-0.5">
                {readinessLinks.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={handleLinkClick}
                      className={`block px-3 py-2 rounded-lg text-[13px] transition-colors ${
                        active
                          ? "bg-white/15 border border-white/15 text-white font-semibold shadow-2xs"
                          : "text-purple-100/75 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            href={`${base}/notes`}
            onClick={handleLinkClick}
            className={`flex items-center gap-3 px-3 py-2 rounded-xl text-[13.5px] font-medium transition-all ${
              pathname === `${base}/notes`
                ? "bg-white/15 border border-white/15 text-white font-semibold"
                : "text-purple-100/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            <BookMarked className="w-4 h-4 shrink-0 text-purple-200/80" />
            <span>My Notes</span>
          </Link>

          <div className="pt-0.5">
            <button
              type="button"
              onClick={() => setTutoringOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13.5px] font-semibold text-purple-100/90 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-3 min-w-0">
                <Users className="w-4 h-4 shrink-0 text-purple-200/80" />
                <span className="truncate">Tutoring &amp; Live</span>
              </span>
              {tutoringOpen ? (
                <ChevronDown className="w-4 h-4 text-purple-200/70 shrink-0" />
              ) : (
                <ChevronRight className="w-4 h-4 text-purple-200/70 shrink-0" />
              )}
            </button>

            {tutoringOpen && (
              <div className="mt-1 ml-6 pl-3 border-l border-white/10 space-y-0.5">
                {[
                  { label: "Live Events", href: `${base}/live-events`, icon: Calendar },
                  { label: "1:1 Tutoring", href: `${base}/tutoring`, icon: Users },
                ].map((item) => {
                  const active = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={handleLinkClick}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] transition-colors ${
                        active
                          ? "bg-white/15 border border-white/15 text-white font-semibold shadow-2xs"
                          : "text-purple-100/75 hover:text-white hover:bg-white/10 border border-transparent"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0 text-purple-200/80" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        <div className="p-3 pt-1 mt-auto space-y-2.5 shrink-0">
          <div className="rounded-2xl bg-gradient-to-br from-[#2e1065]/90 via-[#4c1d95]/85 to-[#2563eb]/55 border border-white/15 p-3.5 shadow-md">
            <div className="text-xs font-extrabold text-white">
              Unlock Everything
            </div>
            <p className="text-[11px] text-purple-100/85 leading-snug mt-1">
              Get the full QBank, practice exams, and every study tool.
            </p>
            <button
              type="button"
              onClick={() => {
                handleLinkClick();
                openNclexPlansModal(panelSlug);
              }}
              className="mt-3 w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#0d0522]/85 hover:bg-[#0d0522] border border-white/15 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              <span>View Plans</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="pt-2 border-t border-white/10 space-y-1">
            <button
              type="button"
              onClick={() => setHelpOpen(true)}
              className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-purple-100/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer text-left"
            >
              <HelpCircle className="w-4 h-4 shrink-0 text-purple-200/80" />
              <span>Help</span>
            </button>

            <div className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg">
              <Link
                href={`${base}/auth/account/edit`}
                onClick={handleLinkClick}
                className="flex items-center gap-2.5 min-w-0 hover:opacity-90"
              >
                <span className="w-6 h-6 rounded-md bg-[#7c3aed] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
                  {initial}
                </span>
                <span className="text-xs font-semibold text-white truncate">
                  {displayName}
                </span>
              </Link>

              <button
                type="button"
                onClick={close}
                aria-label="Collapse sidebar"
                className="p-1 rounded-md text-purple-200/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      <NclexHelpDrawer
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        panelSlug={panelSlug}
      />
    </>
  );
}
