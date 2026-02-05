import React from 'react';

export default function WaveDivider({ className = '' }) {
  return (
    <div className={`overflow-hidden leading-none ${className}`}>
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-20">
        <path
          d="M0,0 C300,100 900,-100 1200,0 L1200,120 L0,120 Z"
          fill="url(#gradient)"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#82ECEF" />
            <stop offset="100%" stopColor="#1E56EF" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
