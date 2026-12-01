'use client';

import Link from 'next/link';
import { APP_NAME } from '@/lib/config/config';
import { Phone, Mail, ShieldCheck, ArrowRight } from 'lucide-react';
import NurseFordMark from '@/components/common/brand/NurseFordMark';

const nclexLinks = [
  { href: '/nclex-rn', label: 'NCLEX-RN® Overview & Q-Bank' },
  { href: '/nclex-pn', label: 'NCLEX-PN® Overview & Q-Bank' },
  { href: '/nclex', label: 'All NCLEX Courses' },
  { href: '/dashboards/nclex-rn', label: 'NCLEX-RN Dashboard' },
  { href: '/dashboards/nclex-pn', label: 'NCLEX-PN Dashboard' },
  { href: '/pages/sample-questions', label: 'Free Sample Questions' },
];

const companyLinks = [
  { href: '/pages/about', label: 'About Us' },
  { href: '/pages/resources', label: 'Study Resources' },
  { href: '/#testimonials', label: 'Student Testimonials' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/pages/contact-us', label: 'Contact Us' },
];

const legalLinks = [
  { href: '/pages/terms', label: 'Terms of Service' },
  { href: '/pages/privacy-policy', label: 'Privacy Policy' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a083b] text-purple-100 border-t border-white/10 transition-colors">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand & Mission */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4 group">
              <NurseFordMark className="w-9 h-9 shrink-0 group-hover:scale-105 transition-transform drop-shadow-sm" />
              <div className="flex flex-col leading-none">
                <span className="text-xl font-extrabold tracking-tight text-white">
                  Nurse<span className="text-[#c084fc]">Ford</span>
                </span>
                <span className="text-[10px] font-semibold tracking-wider uppercase text-[#c084fc]">
                  NCLEX Prep
                </span>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-purple-100/80 max-w-xs mb-4">
              Affordable, high-yield NCLEX-RN &amp; NCLEX-PN exam prep built by nurse educators to help you pass with confidence.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#c084fc]/35 bg-[#7c3aed]/20 text-[#e9d5ff] text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#c084fc] animate-pulse" />
              <span>All NCLEX Q-Bank Systems Live</span>
            </div>
          </div>

          {/* Col 2: NCLEX Tracks */}
          <div>
            <h4 className="text-xs tracking-widest uppercase text-white font-bold mb-4">
              NCLEX Courses
            </h4>
            <ul className="space-y-2.5 text-sm">
              {nclexLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-purple-100/80 hover:text-[#c084fc] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company & Legal */}
          <div>
            <h4 className="text-xs tracking-widest uppercase text-white font-bold mb-4">
              Resources &amp; Legal
            </h4>
            <ul className="space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-purple-100/80 hover:text-[#c084fc] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-purple-100/80 hover:text-[#c084fc] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Quick Action */}
          <div>
            <h4 className="text-xs tracking-widest uppercase text-white font-bold mb-4">
              Support
            </h4>
            <ul className="space-y-3 text-sm text-purple-100/85 mb-5">
              <li>
                <a
                  href="tel:+18702596083"
                  className="inline-flex items-center gap-2 hover:text-[#c084fc] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#c084fc]" />
                  <span>+1 (870) 259-6083</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@nurseford.com"
                  className="inline-flex items-center gap-2 hover:text-[#c084fc] transition-colors break-words"
                >
                  <Mail className="w-4 h-4 text-[#38bdf8]" />
                  <span>support@nurseford.com</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-xs text-purple-200/75">
                <ShieldCheck className="w-4 h-4 text-[#c084fc]" />
                <span>Next-Gen NCLEX (NGN) Aligned</span>
              </li>
            </ul>

            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold shadow-md transition-all"
            >
              <span>Start Free Practice</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-400 text-center md:text-left">
          <p>&copy; {currentYear} {APP_NAME}. All rights reserved.</p>
          <p className="max-w-xl">
            {APP_NAME} is an independent NCLEX-RN &amp; NCLEX-PN preparation platform and is not affiliated with, endorsed by, or sponsored by NCSBN or Pearson VUE.
          </p>
        </div>
      </div>
    </footer>
  );
}
