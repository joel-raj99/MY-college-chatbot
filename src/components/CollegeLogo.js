"use client";

import React from 'react';

function getCollegeInitials(name = '') {
  const cleaned = String(name || 'Sandhiya Arts & Science')
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim();

  if (!cleaned) return 'SA';

  const stopWords = new Set(['of', 'and', 'the', 'for', 'in', 'at']);
  const words = cleaned
    .split(/\s+/)
    .filter((w) => w && !stopWords.has(w.toLowerCase()));

  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return 'SA';
}

export default function CollegeLogo({ name = 'Sandhiya Arts & Science', size = 'md' }) {
  const initials = getCollegeInitials(name);
  const dim = size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const textSize = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-base' : 'text-sm';

  return (
    <div
      className={`relative ${dim} shrink-0 rounded-xl bg-linear-to-tr from-blue-600 via-violet-600 to-cyan-500 p-[1.5px] shadow-lg shadow-blue-600/25`}
      aria-label={`${name} logo`}
    >
      <div className="h-full w-full rounded-[10px] bg-slate-950/90 flex items-center justify-center relative overflow-hidden">
        {/* Subtle institutional crest ring */}
        <svg
          viewBox="0 0 40 40"
          className="absolute inset-0 h-full w-full opacity-30"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M20 4L33 9.5V19C33 27.2 27.4 33.8 20 36C12.6 33.8 7 27.2 7 19V9.5L20 4Z"
            stroke="url(#crestGrad)"
            strokeWidth="1.5"
          />
          <defs>
            <linearGradient id="crestGrad" x1="7" y1="4" x2="33" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38bdf8" />
              <stop offset="1" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>
        <span className={`relative z-10 font-black tracking-tight text-white ${textSize}`}>
          {initials}
        </span>
      </div>
    </div>
  );
}
