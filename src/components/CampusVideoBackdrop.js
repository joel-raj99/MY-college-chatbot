"use client";

import React from 'react';

export default function CampusVideoBackdrop({
  videoSrc,
  posterSrc,
  alt = 'Campus showcase backdrop',
  overlayClassName = 'bg-slate-950/65',
  parallaxSpeed = '20',
}) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      <div
        data-parallax={parallaxSpeed}
        className="absolute -inset-y-16 inset-x-0 will-change-transform"
      >
        <img
          src={posterSrc}
          alt={alt}
          className="h-full w-full object-cover scale-105 opacity-95"
        />
        {videoSrc && (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={posterSrc}
            className="absolute inset-0 h-full w-full object-cover scale-105"
          >
            <source src={videoSrc} type="video/webm" />
          </video>
        )}
      </div>
      <div className={`absolute inset-0 ${overlayClassName}`} />
    </div>
  );
}
