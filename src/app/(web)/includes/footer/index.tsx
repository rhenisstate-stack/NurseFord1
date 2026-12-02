"use client";

import { APP_NAME } from "@/lib/config/config";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a083b] text-purple-100 border-t border-white/10 transition-colors">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-300/80 text-center md:text-left">
          <p>
            &copy; {currentYear} {APP_NAME}. All rights reserved.
          </p>
          <p className="max-w-xl">
            {APP_NAME} is an independent NCLEX-RN &amp; NCLEX-PN preparation
            platform and is not affiliated with, endorsed by, or sponsored by
            NCSBN or Pearson VUE.
          </p>
        </div>
      </div>
    </footer>
  );
}
