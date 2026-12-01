'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  ChevronDown,
  Stethoscope,
  GraduationCap,
  BookOpen,
  FileCheck2,
  HelpCircle,
  Info,
  PhoneCall,
  Layers,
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
    label: 'NCLEX-RN®',
    description: 'Registered Nurse Q-Bank, CAT & 2026 Updates',
    href: '/nclex-rn',
    icon: GraduationCap,
    iconBg: 'bg-[#f3e8ff] text-[#7c3aed]',
  },
  {
    label: 'NCLEX-PN®',
    description: 'Practical Nurse Q-Bank, CAT & 2026 Updates',
    href: '/nclex-pn',
    icon: Stethoscope,
    iconBg: 'bg-[#e0f2fe] text-[#0284c7]',
  },
  {
    label: 'Combined NCLEX Catalog',
    description: 'Compare RN & PN tracks and fetch live subjects',
    href: '/nclex',
    icon: Layers,
    iconBg: 'bg-[#eef2ff] text-[#6366f1]',
  },
  {
    label: 'Browse All Subjects',
    description: 'Filter RN & PN clinical specialties',
    href: '/subjects?track=rn',
    icon: BookOpen,
    iconBg: 'bg-[#fff1f2] text-[#f43f5e]',
  },
];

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

  const { user, authenticated, loading } = useCurrentSystemUser();
  const signedIn = !loading && authenticated && !!user;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      setOpenDropdown(null);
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
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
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
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  const navTextClass = lightSurface
    ? 'text-[#2e1065]/85 dark:text-white/90 hover:text-[#7c3aed] dark:hover:text-[#c084fc]'
    : 'text-white/90 hover:text-[#c084fc]';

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

        {/* Center Desktop Navigation — ONE NCLEX Dropdown */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 shrink-0">
          {/* Single NCLEX Dropdown */}
          <div className="relative" ref={nclexRef}>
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
              <span>NCLEX</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${openDropdown === 'nclex' ? 'rotate-180' : ''}`}
              />
              {isNclexPath && (
                <span className="absolute -bottom-1 left-0 w-4 h-[2.5px] rounded-full bg-[#7c3aed]" />
              )}
            </button>

            {openDropdown === 'nclex' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 z-50">
                <div className="relative w-[480px] rounded-2xl bg-white dark:bg-[#2d1261] border border-purple-100 dark:border-white/10 p-4 shadow-2xl">
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45 bg-white dark:bg-[#2d1261] border-l border-t border-purple-100 dark:border-white/10" />
                  <div className="grid grid-cols-2 gap-2 relative z-10">
                    {nclexDropdownLinks.map((item) => {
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
                href="/auth/register"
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
              NCLEX Courses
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
                    href="/auth/register"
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
