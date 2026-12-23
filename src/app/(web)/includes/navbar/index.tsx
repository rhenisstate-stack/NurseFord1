'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  ChevronDown,
  FileCheck2,
  HelpCircle,
  Info,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import SearchBar from './search';
import ThemeModeToggle from '@/components/common/theme/ThemeModeToggle';
import { useCurrentSystemUser } from '@/lib/hooks/users/account/current/useCurrentSystemUser';
import UserAccountDropdown from '@/components/common/user/UserAccountDropdown';
import HeedMessageBell from './HeedMessageBell';
import NavbarSubscriptionTag from '@/components/common/navbar/NavbarSubscriptionTag';
import { useLeftSidebar } from '@/lib/contexts/panel/layout/includes/sidebar/LeftSidebarContext';
import { APP_NAME } from '@/lib/config/config';
import NurseFordMark from '@/components/common/brand/NurseFordMark';

const nclexDropdownLinks = [
  {
    id: 'rn',
    label: 'NCLEX-RN®',
    description: 'NCLEX RN Success Tools',
    detail: '2,200+ NGN Questions & CAT Simulator',
    href: '/nclex-rn',
    circleBg: 'bg-[#f3e8ff] dark:bg-[#7c3aed]/25',
  },
  {
    id: 'pn',
    label: 'NCLEX-PN®',
    description: 'Effective NCLEX PN Prep',
    detail: '2,000+ NGN Questions & SurePASS',
    href: '/nclex-pn',
    circleBg: 'bg-[#e0f2fe] dark:bg-[#2bb5ea]/20',
  },
] as const;

function NursingTrackAvatar({ track }: { track: 'rn' | 'pn' }) {
  const accent = track === 'rn' ? '#7c3aed' : '#0284c7';
  const softFill = track === 'rn' ? '#ddd6fe' : '#bae6fd';
  return (
    <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
      {/* Nurse cap */}
      <path
        d="M12 13L14.5 7.5H25.5L28 13H12Z"
        fill="#ffffff"
        stroke={accent}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M20 9.2V11.8M18.7 10.5H21.3" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
      {/* Head & face */}
      <circle cx="20" cy="18" r="5" fill="#fde68a" stroke={accent} strokeWidth="1.5" />
      {/* Scrubs / coat */}
      <path
        d="M10.5 33C10.5 27.8 14.7 24.5 20 24.5C25.3 24.5 29.5 27.8 29.5 33"
        fill={softFill}
        stroke={accent}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Stethoscope accent */}
      <path
        d="M16 25.5C16 28.5 18 30.5 20 30.5C22 30.5 24 28.5 24 25.5"
        stroke={accent}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="20" cy="31.5" r="1.4" fill={accent} />
    </svg>
  );
}

const resourceLinks = [
  {
    label: 'Free Sample Questions',
    description: 'Try NGN & clinical questions free',
    href: '/pages/sample-questions',
    icon: FileCheck2,
    iconBg: 'bg-[#f3e8ff] text-[#7c3aed]',
  },
  {
    label: 'Study Resources',
    description: 'Dashboards, analytics & tools',
    href: '/pages/resources',
    icon: HelpCircle,
    iconBg: 'bg-[#eef2ff] text-[#6366f1]',
  },
  {
    label: 'About Us',
    description: 'Built by nurses, for nurses',
    href: '/pages/about',
    icon: Info,
    iconBg: 'bg-[#fff1f2] text-[#f43f5e]',
  },
  {
    label: 'Contact Support',
    description: '24h nursing advisor help',
    href: '/pages/contact-us',
    icon: PhoneCall,
    iconBg: 'bg-[#e0f2fe] text-[#0284c7]',
  },
];

export default function Navbar() {
  const pathname = usePathname() || '';
  const isHomePage = pathname === '/' || pathname === '';
  const isNclexPath =
    pathname.startsWith('/nclex-rn') ||
    pathname.startsWith('/nclex-pn') ||
    pathname.startsWith('/nclex');
  const isMedicalPath = pathname.startsWith('/medical');
  const isCoursesPage =
    pathname === '/courses' ||
    pathname === '/pages/courses' ||
    pathname.startsWith('/courses') ||
    pathname.startsWith('/subjects');

  // Homepage uses Archer Review deep teal navbar; NCLEX & inner pages use Archer Nursing clean white navbar (in light mode)
  const lightSurface = !isHomePage;

  const { isOpened: isLeftOpened, toggle: toggleLeftSidebar } = useLeftSidebar();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const nclexRef = useRef<HTMLDivElement>(null);
  const resourceRef = useRef<HTMLDivElement>(null);
  const hoverCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pinnedDropdownRef = useRef<string | null>(null);

  const { user, authenticated, loading } = useCurrentSystemUser();
  const signedIn = !loading && authenticated && !!user;

  const closeDropdowns = () => {
    if (hoverCloseTimerRef.current) {
      clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
    pinnedDropdownRef.current = null;
    setOpenDropdown(null);
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      if (!pinnedDropdownRef.current) {
        setOpenDropdown(null);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!openDropdown) return;

    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (
        (openDropdown === 'nclex' && nclexRef.current && !nclexRef.current.contains(target)) ||
        (openDropdown === 'resources' && resourceRef.current && !resourceRef.current.contains(target))
      ) {
        closeDropdowns();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDropdowns();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown]);

  const toggleDropdown = (name: string) => {
    if (name === 'nclex') {
      if (hoverCloseTimerRef.current) {
        clearTimeout(hoverCloseTimerRef.current);
        hoverCloseTimerRef.current = null;
      }
      if (pinnedDropdownRef.current === 'nclex') {
        pinnedDropdownRef.current = null;
        setOpenDropdown(null);
      } else {
        pinnedDropdownRef.current = 'nclex';
        setOpenDropdown('nclex');
      }
      return;
    }

    pinnedDropdownRef.current = null;
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  const handleNursingMouseEnter = () => {
    if (hoverCloseTimerRef.current) {
      clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
    if (openDropdown !== 'nclex') {
      setOpenDropdown('nclex');
    }
  };

  const handleNursingMouseLeave = () => {
    if (pinnedDropdownRef.current === 'nclex') {
      return;
    }
    if (hoverCloseTimerRef.current) {
      clearTimeout(hoverCloseTimerRef.current);
    }
    hoverCloseTimerRef.current = setTimeout(() => {
      if (pinnedDropdownRef.current !== 'nclex') {
        setOpenDropdown((prev) => (prev === 'nclex' ? null : prev));
      }
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (hoverCloseTimerRef.current) {
        clearTimeout(hoverCloseTimerRef.current);
      }
    };
  }, []);

  const navTextClass = lightSurface
    ? 'text-[#2e1065]/85 dark:text-white/90 hover:text-[#7c3aed] dark:hover:text-[#c084fc]'
    : 'text-white/90 hover:text-[#c084fc]';

  // Only render the global top navbar on the homepage.
  if (pathname !== '/') {
    return null;
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        lightSurface
          ? scrolled
            ? 'bg-white/95 dark:bg-[#2e1065]/95 backdrop-blur-md py-2.5 shadow-sm border-purple-100 dark:border-white/10'
            : 'bg-white dark:bg-[#2e1065] py-3.5 border-purple-100/80 dark:border-white/10'
          : scrolled
          ? 'bg-[#2e1065]/95 backdrop-blur-md py-2.5 shadow-lg border-white/10'
          : 'bg-[#2e1065] py-3.5 border-white/10'
      }`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 xl:gap-6 min-w-0">
        {/* Left: Emblem + Brand + Optional Sidebar Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group"
            onClick={() => setOpenDropdown(null)}
            aria-label={`${APP_NAME} Home`}
          >
            <NurseFordMark className="w-9 h-9 shrink-0 group-hover:scale-105 transition-transform drop-shadow-sm" />
            <div className="flex flex-col leading-none">
              <span
                className={`text-lg font-extrabold tracking-tight transition-colors ${
                  lightSurface
                    ? 'text-[#2e1065] dark:text-white group-hover:text-[#7c3aed]'
                    : 'text-white group-hover:text-[#c084fc]'
                }`}
              >
                Nurse<span className={lightSurface ? 'text-[#7c3aed]' : 'text-[#c084fc]'}>Ford</span>
              </span>
              <span className="text-[10px] font-bold tracking-wider uppercase text-[#7c3aed] dark:text-[#c084fc]">
                NCLEX Prep
              </span>
            </div>
          </Link>

          {isCoursesPage && (
            <button
              type="button"
              onClick={toggleLeftSidebar}
              className={`flex items-center justify-center w-8 h-8 rounded-lg border transition-colors cursor-pointer shrink-0 ml-1 ${
                lightSurface
                  ? 'border-slate-300 dark:border-white/25 text-[#0b1f3a] dark:text-white hover:bg-slate-100 dark:hover:bg-white/10'
                  : 'border-white/25 text-white hover:bg-white/10'
              }`}
              aria-label="Toggle Sidebar"
              title={isLeftOpened ? 'Collapse Sidebar' : 'Expand Sidebar'}
            >
              {isLeftOpened ? (
                <X className="w-4 h-4" strokeWidth={2.5} />
              ) : (
                <Menu className="w-4 h-4" strokeWidth={2.5} />
              )}
            </button>
          )}
        </div>

        {/* Center Desktop Navigation — ONE Nursing (NCLEX RN/PN) Mega-Dropdown */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 shrink-0">
          {/* Nursing Mega-Dropdown (NCLEX-RN & NCLEX-PN only) */}
          <div
            className="relative"
            ref={nclexRef}
            onMouseEnter={handleNursingMouseEnter}
            onMouseLeave={handleNursingMouseLeave}
          >
            <button
              type="button"
              onClick={() => toggleDropdown('nclex')}
              className={`relative flex items-center gap-1 text-sm font-semibold transition-colors cursor-pointer py-1 ${
                openDropdown === 'nclex' || isNclexPath
                  ? 'text-[#7c3aed] dark:text-[#c084fc]'
                  : navTextClass
              }`}
              aria-expanded={openDropdown === 'nclex'}
              aria-haspopup="true"
            >
              <span>Nursing</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${openDropdown === 'nclex' ? 'rotate-180' : ''}`}
              />
              {isNclexPath && (
                <span className="absolute -bottom-1 left-0 w-4 h-[2.5px] rounded-full bg-[#7c3aed]" />
              )}
            </button>

            {openDropdown === 'nclex' && (
              <div className="absolute -left-14 xl:-left-20 top-full pt-4 z-50">
                <div className="relative w-[min(850px,calc(100vw-2rem))] rounded-2xl bg-white dark:bg-[#220d4a] border border-purple-100 dark:border-white/15 p-6 xl:p-7 shadow-[0_24px_60px_-12px_rgba(46,16,101,0.22)]">
                  <span className="absolute -top-2 left-20 xl:left-24 w-4 h-4 rotate-45 bg-white dark:bg-[#220d4a] border-l border-t border-purple-100 dark:border-white/15" />

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch relative z-10">
                    {/* Left: Header + Pills + NCLEX-RN / NCLEX-PN Only */}
                    <div className="lg:col-span-7 flex flex-col justify-between">
                      {/* Header Row */}
                      <div className="flex flex-wrap items-center gap-3 pb-4 border-b border-purple-100/80 dark:border-white/10">
                        <div className="flex items-center gap-2.5">
                          <span className="w-9 h-9 rounded-xl bg-[#f3e8ff] dark:bg-[#7c3aed]/25 text-[#2e1065] dark:text-[#d8b4fe] flex items-center justify-center shrink-0">
                            <ShieldCheck className="w-5 h-5" />
                          </span>
                          <div>
                            <div className="text-base font-extrabold text-[#2e1065] dark:text-white leading-tight">
                              Nursing
                            </div>
                            <div className="text-[11px] font-medium text-slate-500 dark:text-purple-200/80">
                              Tailored NCLEX Resources
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
                          <span className="inline-flex items-center rounded-xl bg-[#f3e8ff] dark:bg-[#7c3aed]/25 px-3 py-1.5 text-[11.5px] font-medium text-[#5b21b6] dark:text-[#e9d5ff]">
                            Over&nbsp;<strong className="font-extrabold">300,000+</strong>&nbsp;Students
                          </span>
                          <span className="inline-flex items-center rounded-xl bg-[#ecfdf5] dark:bg-emerald-500/20 px-3 py-1.5 text-[11.5px] font-medium text-[#047857] dark:text-emerald-300">
                            Passing rate of&nbsp;<strong className="font-extrabold">98.98%*</strong>
                          </span>
                        </div>
                      </div>

                      {/* Only NCLEX-RN® and NCLEX-PN® */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-auto pt-5 pb-1">
                        {nclexDropdownLinks.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={closeDropdowns}
                            className="flex items-start gap-3.5 rounded-2xl border border-transparent p-3.5 hover:border-purple-100 hover:bg-[#f6f3ff]/80 dark:hover:border-white/10 dark:hover:bg-white/10 transition-all group"
                          >
                            <span
                              className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-xs ${item.circleBg}`}
                            >
                              <NursingTrackAvatar track={item.id} />
                            </span>
                            <div className="min-w-0">
                              <div className="text-sm font-extrabold text-[#2e1065] dark:text-white group-hover:text-[#7c3aed] dark:group-hover:text-[#c084fc] transition-colors">
                                {item.label}
                              </div>
                              <div className="text-xs font-medium text-slate-500 dark:text-purple-200 leading-snug mt-0.5">
                                {item.description}
                              </div>
                              <div className="text-[11px] font-semibold text-[#7c3aed] dark:text-[#c084fc] mt-1">
                                {item.detail}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Right: Two Promo Cards (matching reference layout in NurseFord palette) */}
                    <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
                      {/* Card 1: FREE Corner Ribbon + Daily Sample Questions */}
                      <Link
                        href="/pages/sample-questions"
                        onClick={closeDropdowns}
                        className="relative overflow-hidden rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#2d1261] p-4 flex flex-col items-center justify-between text-center shadow-sm hover:shadow-md hover:border-purple-200 dark:hover:border-white/30 transition-all group"
                      >
                        <span className="absolute top-3 -left-8 w-28 -rotate-45 bg-[#f97316] text-white text-[10px] font-extrabold uppercase tracking-wider py-0.5 text-center shadow-sm">
                          FREE
                        </span>

                        <div className="w-16 h-14 mt-2 flex items-center justify-center">
                          <svg viewBox="0 0 64 56" className="w-16 h-14" fill="none" aria-hidden="true">
                            <rect x="14" y="6" width="36" height="44" rx="7" fill="#f3e8ff" stroke="#7c3aed" strokeWidth="2" />
                            <rect x="23" y="3" width="18" height="7" rx="3" fill="#7c3aed" />
                            <path d="M22 20H42M22 28H42M22 36H34" stroke="#5b21b6" strokeWidth="2.4" strokeLinecap="round" />
                            <circle cx="46" cy="40" r="9" fill="#2bb5ea" stroke="#ffffff" strokeWidth="2" />
                            <path d="M42.5 40L45 42.5L50 37.5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>

                        <div className="my-2">
                          <div className="text-[13px] font-extrabold text-[#2e1065] dark:text-white leading-tight">
                            Free Sample Qs
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-purple-200 leading-snug mt-0.5">
                            4 Daily NGN Questions
                          </div>
                        </div>

                        <span className="w-full py-2 px-3 rounded-lg bg-[#7c3aed] group-hover:bg-[#6d28d9] text-white text-xs font-bold shadow-xs transition-colors">
                          Try Free
                        </span>
                      </Link>

                      {/* Card 2: Deep Royal Purple Promo Card */}
                      <Link
                        href="/auth/register?segment=NCLEX-RN"
                        onClick={closeDropdowns}
                        className="rounded-2xl bg-gradient-to-b from-[#2e1065] via-[#4c1d95] to-[#6d28d9] p-4 flex flex-col items-center justify-between text-center text-white shadow-md hover:shadow-lg hover:brightness-105 transition-all group"
                      >
                        <div className="w-16 h-14 mt-1 flex items-center justify-center">
                          <svg viewBox="0 0 64 56" className="w-16 h-14" fill="none" aria-hidden="true">
                            <rect x="10" y="12" width="22" height="30" rx="5" fill="#ffffff" fillOpacity="0.16" stroke="#c084fc" strokeWidth="1.6" />
                            <rect x="32" y="12" width="22" height="30" rx="5" fill="#ffffff" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="1.6" />
                            <circle cx="21" cy="23" r="4.5" fill="#fde68a" />
                            <path d="M14 35C14 31.5 17 29.5 21 29.5C25 29.5 28 31.5 28 35" fill="#c084fc" />
                            <circle cx="43" cy="23" r="4.5" fill="#fde68a" />
                            <path d="M36 35C36 31.5 39 29.5 43 29.5C47 29.5 50 31.5 50 35" fill="#38bdf8" />
                          </svg>
                        </div>

                        <div className="my-2">
                          <div className="text-[13px] font-extrabold text-white leading-tight">
                            Start With Confidence
                          </div>
                          <div className="text-[11px] text-purple-100/90 leading-snug mt-0.5">
                            Join 300k+ NGN prep nurses
                          </div>
                        </div>

                        <span className="w-full py-2 px-3 rounded-lg bg-white group-hover:bg-purple-50 text-[#2e1065] text-xs font-extrabold shadow-xs transition-colors">
                          Sign Up Free
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Medical Exam Prep Link (matching Archer Review Navbar) */}
          <Link
            href="/medical"
            onClick={() => setOpenDropdown(null)}
            className={`relative text-sm font-semibold transition-colors whitespace-nowrap py-1 ${
              isMedicalPath
                ? 'text-[#7c3aed] dark:text-[#c084fc]'
                : navTextClass
            }`}
          >
            <span>Medical</span>
            {isMedicalPath && (
              <span className="absolute -bottom-1 left-0 w-4 h-[2.5px] rounded-full bg-[#7c3aed]" />
            )}
          </Link>

          {/* Resources Dropdown */}
          <div className="relative" ref={resourceRef}>
            <button
              type="button"
              onClick={() => toggleDropdown('resources')}
              className={`flex items-center gap-1 text-sm font-medium transition-colors cursor-pointer ${
                openDropdown === 'resources'
                  ? 'text-[#7c3aed] dark:text-[#c084fc]'
                  : navTextClass
              }`}
              aria-expanded={openDropdown === 'resources'}
              aria-haspopup="true"
            >
              <span>Resources</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${openDropdown === 'resources' ? 'rotate-180' : ''}`}
              />
            </button>
            {openDropdown === 'resources' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 z-50">
                <div className="relative w-[430px] rounded-2xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/10 p-4 shadow-2xl">
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45 bg-white dark:bg-[#2d1261] border-l border-t border-purple-100 dark:border-white/10" />
                  <div className="grid grid-cols-2 gap-2 relative z-10">
                    {resourceLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href + item.label}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="flex items-start gap-3 rounded-xl p-2.5 hover:bg-[#f6f3ff] dark:hover:bg-white/10 transition-colors group"
                        >
                          <span
                            className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${item.iconBg}`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-[#2e1065] dark:text-white group-hover:text-[#7c3aed] dark:group-hover:text-[#c084fc] transition-colors">
                              {item.label}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-purple-200 leading-snug">
                              {item.description}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#testimonials"
            className={`text-sm font-medium transition-colors whitespace-nowrap ${navTextClass}`}
          >
            Testimonials
          </Link>

          <Link
            href="/#faq"
            className={`text-sm font-medium transition-colors whitespace-nowrap ${navTextClass}`}
          >
            FAQ
          </Link>

          <Link
            href="/pages/contact-us"
            className={`text-sm font-medium transition-colors whitespace-nowrap ${navTextClass}`}
          >
            Contact Us
          </Link>
        </nav>

        {/* Right: Search + Theme + Auth Pill Buttons */}
        <div className="hidden lg:flex items-center gap-2.5 xl:gap-3 shrink-0 min-w-0">
          <div className="shrink min-w-0">
            <SearchBar lightSurface={lightSurface} />
          </div>

          <div
            className={`shrink-0 ${
              lightSurface
                ? '[&_button]:rounded-full [&_button]:border-slate-200 dark:[&_button]:border-white/25 [&_button]:text-[#0b1f3a] dark:[&_button]:text-white [&_button:hover]:bg-slate-100 dark:[&_button:hover]:bg-white/10'
                : '[&_button]:rounded-full [&_button]:border-white/25 [&_button]:text-white [&_button:hover]:bg-white/10'
            }`}
          >
            <ThemeModeToggle />
          </div>

          {!isHomePage && <NavbarSubscriptionTag signedIn={signedIn} />}

          {!loading && signedIn && (
            <div
              className={`shrink-0 ${
                lightSurface
                  ? '[&_button]:rounded-full [&_button]:border-slate-200 dark:[&_button]:border-white/25 [&_button]:text-[#0b1f3a] dark:[&_button]:text-white'
                  : '[&_button]:rounded-full [&_button]:border-white/25 [&_button]:text-white [&_button:hover]:bg-white/10'
              }`}
            >
              <HeedMessageBell currentDashboard="nclex-rn" />
            </div>
          )}

          {loading ? (
            <div className="h-9 w-24 rounded-full bg-slate-200/50 dark:bg-white/15 animate-pulse shrink-0" />
          ) : signedIn ? (
            <div className={`flex items-center gap-2 shrink-0 ${lightSurface ? 'text-[#0b1f3a] dark:text-white' : 'text-white'}`}>
              <UserAccountDropdown currentDashboard="nclex-rn" />
            </div>
          ) : (
            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/auth/login"
                className={`px-5 py-2 rounded-full text-xs xl:text-sm font-semibold border transition-all duration-200 whitespace-nowrap ${
                  lightSurface
                    ? 'border-[#7c3aed]/40 text-[#2e1065] dark:text-white hover:bg-[#f3e8ff] dark:hover:bg-white/10'
                    : 'border-white/35 text-white hover:bg-white/10'
                }`}
              >
                Login
              </Link>
              <Link
                href="/auth/register?segment=NCLEX-RN"
                className="px-5 py-2 rounded-full text-xs xl:text-sm font-semibold bg-[#7c3aed] hover:bg-[#6d28d9] text-white shadow-md transition-all duration-200 active:scale-[0.98] whitespace-nowrap"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <SearchBar compact lightSurface={lightSurface} />
          <div
            className={
              lightSurface
                ? '[&_button]:rounded-full [&_button]:border-slate-200 dark:[&_button]:border-white/25 [&_button]:text-[#0b1f3a] dark:[&_button]:text-white'
                : '[&_button]:rounded-full [&_button]:border-white/25 [&_button]:text-white'
            }
          >
            <ThemeModeToggle />
          </div>
          {!loading && signedIn && (
            <div
              className={
                lightSurface
                  ? '[&_button]:rounded-full [&_button]:border-slate-200 dark:[&_button]:border-white/25 [&_button]:text-[#0b1f3a] dark:[&_button]:text-white'
                  : '[&_button]:rounded-full [&_button]:border-white/25 [&_button]:text-white'
              }
            >
              <HeedMessageBell currentDashboard="nclex-rn" />
            </div>
          )}
          <button
            className={`p-1.5 rounded-lg transition-colors ${
              lightSurface
                ? 'text-[#0b1f3a] dark:text-white hover:bg-slate-100 dark:hover:bg-white/10'
                : 'text-white hover:bg-white/10'
            }`}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#2e1065] border-t border-white/10 px-5 pb-6 pt-3 max-h-[calc(100vh-70px)] overflow-y-auto text-white">
          <div className="flex flex-col gap-1 py-2">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="py-2 text-sm font-semibold text-white hover:text-[#c084fc] transition-colors"
            >
              Home
            </Link>

            <div className="pt-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#c084fc]">
              Nursing (NCLEX)
            </div>
            {nclexDropdownLinks.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-sm font-medium text-white/85 hover:text-[#c084fc] transition-colors pl-2"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/medical"
              onClick={() => setMobileOpen(false)}
              className="py-2 text-sm font-semibold text-white hover:text-[#c084fc] transition-colors"
            >
              Medical
            </Link>

            <div className="pt-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-white/50">
              Resources
            </div>
            {resourceLinks.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-sm font-medium text-white/85 hover:text-[#c084fc] transition-colors pl-2"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 pt-4 border-t border-white/10 mt-3">
            {!isHomePage && (
              <NavbarSubscriptionTag
                signedIn={signedIn}
                mobile
                onClick={() => setMobileOpen(false)}
              />
            )}
            {!loading &&
              (signedIn ? (
                <div className="flex justify-center py-1">
                  <UserAccountDropdown currentDashboard="nclex-rn" align="center" hideAvatar />
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href="/auth/login"
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-2.5 rounded-full text-sm font-semibold border border-white/35 text-white text-center hover:bg-white/10 transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    href="/auth/register?segment=NCLEX-RN"
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-2.5 rounded-full text-sm font-semibold bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-center shadow-md transition-colors"
                  >
                    Sign Up
                  </Link>
                </div>
              ))}
          </div>
        </div>
      )}
    </header>
  );
}
