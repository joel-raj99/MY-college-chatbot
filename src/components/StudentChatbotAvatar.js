"use client";

import React from 'react';

export default function StudentChatbotAvatar({ variant = 'standing', className = '' }) {
  if (variant === 'portrait') {
    return (
      <div
        className={`relative h-9 w-9 rounded-xl bg-linear-to-tr from-blue-600 via-indigo-600 to-cyan-500 p-[1.5px] shadow-md shadow-blue-600/25 shrink-0 ${className}`}
        aria-hidden="true"
      >
        <div className="h-full w-full rounded-[10px] bg-slate-950 flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 64 64" className="h-20 w-20" fill="none">
            <circle cx="32" cy="32" r="30" fill="#0f172a" />
            {/* Shoulders / College Jacket */}
            <path d="M12 62C13 48 21 42 32 42C43 42 51 48 52 62H12Z" fill="#2563eb" />
            <path d="M26 42L32 54L38 42H26Z" fill="#e0f2fe" />
            {/* Lanyard */}
            <path d="M28 43L32 56L36 43" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
            {/* Neck & Head */}
            <rect x="27.5" y="34" width="9" height="9" rx="4" fill="#f3c6a5" />
            <circle cx="32" cy="24" r="12" fill="#f7cfb2" />
            {/* Hair */}
            <path
              d="M20 23C20 14.5 25.5 10 32.5 10C39.5 10 44.5 15 44 23C41.5 18 37.5 16.5 32 16.5C26.5 16.5 22.5 18.5 20 23Z"
              fill="#1e293b"
            />
            {/* Friendly Eyes & Smile */}
            <circle cx="27.5" cy="24.5" r="1.6" fill="#0f172a" />
            <circle cx="36.5" cy="24.5" r="1.6" fill="#0f172a" />
            <path d="M28.5 29.5C30.5 31.5 33.5 31.5 35.5 29.5" stroke="#9a3412" strokeWidth="1.8" strokeLinecap="round" />
            {/* Mini Ask Bubble */}
            <circle cx="51" cy="14" r="8" fill="#38bdf8" />
            <text x="51" y="17.5" textAnchor="middle" fill="#060913" fontSize="11" fontWeight="900">?</text>
          </svg>
        </div>
      </div>
    );
  }

  // Full-body standing college student asking to help
  return (
    <div className={`relative flex items-end justify-center select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 120 132"
        className="h-20 w-20 drop-shadow-[0_10px_18px_rgba(37,99,235,0.45)]"
        fill="none"
      >
        <defs>
          <linearGradient id="studentStandBg" x1="16" y1="12" x2="104" y2="120" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563eb" />
            <stop offset="0.55" stopColor="#4f46e5" />
            <stop offset="1" stopColor="#06b6d4" />
          </linearGradient>
          <linearGradient id="studentJacket" x1="40" y1="54" x2="78" y2="96" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3b82f6" />
            <stop offset="1" stopColor="#1d4ed8" />
          </linearGradient>
        </defs>

        {/* Glowing circular base stage */}
        <circle cx="58" cy="70" r="46" fill="#091229" stroke="url(#studentStandBg)" strokeWidth="3.2" />
        <ellipse cx="58" cy="111" rx="26" ry="5" fill="#38bdf8" opacity="0.25" />

        {/* Speech Bubble ("Ask?") */}
        <g>
          <rect x="82" y="14" width="32" height="24" rx="10" fill="#ffffff" stroke="#38bdf8" strokeWidth="2" />
          <path d="M87 36L81 42L92 37Z" fill="#ffffff" />
          <text x="98" y="30" textAnchor="middle" fill="#1d4ed8" fontSize="11.5" fontWeight="900">ASK</text>
        </g>

        {/* Legs & Sneakers (Standing pose) */}
        <rect x="46" y="88" width="9" height="20" rx="4" fill="#1e293b" />
        <rect x="61" y="88" width="9" height="20" rx="4" fill="#1e293b" />
        <rect x="43" y="105" width="13" height="6" rx="3" fill="#e2e8f0" />
        <rect x="60" y="105" width="13" height="6" rx="3" fill="#e2e8f0" />

        {/* Raised Right Arm (Waving / Asking Gesture) */}
        <path
          d="M72 59C81 55 86 47 88 40"
          stroke="#2563eb"
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        <circle cx="89" cy="38" r="4.5" fill="#f7cfb2" />

        {/* Left Arm holding College Book */}
        <path
          d="M44 59C37 64 36 72 41 77"
          stroke="#2563eb"
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        {/* Book / Notebook */}
        <rect x="33" y="68" width="17" height="13" rx="2.5" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="1.5" />
        <line x1="37" y1="73" x2="46" y2="73" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="37" y1="76.5" x2="44" y2="76.5" stroke="#bae6fd" strokeWidth="1.4" strokeLinecap="round" />

        {/* Torso / College Blazer & Shirt + ID Lanyard */}
        <path d="M42 56C42 51 47 48 58 48C69 48 74 51 74 56L76 90H40L42 56Z" fill="url(#studentJacket)" />
        <path d="M52 48L58 63L64 48H52Z" fill="#f8fafc" />
        <path d="M55 49L58 65L61 49" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
        <rect x="55" y="65" width="6" height="8" rx="1.5" fill="#e0f2fe" />

        {/* Neck & Head */}
        <rect x="53.5" y="40" width="9" height="9" rx="4" fill="#f3c6a5" />
        <circle cx="58" cy="31" r="13.5" fill="#f7cfb2" />

        {/* Hair */}
        <path
          d="M44.5 30C44.5 20 50.5 15 58.5 15C66.5 15 72 20.5 71.5 30C68.5 24 64 22.5 58 22.5C52 22.5 47.5 24.5 44.5 30Z"
          fill="#0f172a"
        />

        {/* Eyes & Friendly Smile */}
        <circle cx="53" cy="31.5" r="1.7" fill="#0f172a" />
        <circle cx="63" cy="31.5" r="1.7" fill="#0f172a" />
        <path d="M54 36.8C56.2 39 59.8 39 62 36.8" stroke="#9a3412" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </div>
  );
}
