'use client';

import React, { useId } from "react";

interface NurseFordMarkProps {
  className?: string;
}

/**
 * Unified NurseFord clinical shield mark matching /logo/logo.svg and favicons.
 * Renders cleanly on both light (white) and dark (#2e1065 purple) surfaces.
 */
export default function NurseFordMark({ className = "w-9 h-9" }: NurseFordMarkProps) {
  const uid = useId().replace(/:/g, "");
  const violetGradId = `nfMarkViolet-${uid}`;
  const skyGradId = `nfMarkSky-${uid}`;

  return (
    <svg
      viewBox="0 0 512 512"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={violetGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d8b4fe" />
          <stop offset="55%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id={skyGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="55%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>

      {/* Deep Royal Purple Clinical Shield */}
      <path
        d="M 256 36 L 444 106 C 444 278 380 416 256 492 C 132 416 68 278 68 106 Z"
        fill="#2e1065"
        stroke={`url(#${violetGradId})`}
        strokeWidth="18"
        strokeLinejoin="round"
      />

      {/* Violet & Blue Forward Wing Chevrons */}
      <path
        d="M 106 244 L 256 322 L 406 244 C 384 302 336 350 256 382 C 176 350 128 302 106 244 Z"
        fill={`url(#${violetGradId})`}
      />
      <path
        d="M 134 314 L 256 376 L 378 314 C 354 370 308 418 256 452 C 204 418 158 370 134 314 Z"
        fill={`url(#${skyGradId})`}
      />

      {/* Centered White Nursing Cross */}
      <g fill="#ffffff">
        <rect x="234" y="96" width="44" height="148" rx="13" />
        <rect x="182" y="148" width="148" height="44" rx="13" />
      </g>
    </svg>
  );
}
