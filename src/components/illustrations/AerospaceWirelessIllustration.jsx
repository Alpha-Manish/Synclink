import React from 'react';

export default function AerospaceWirelessIllustration({ className = '', ...props }) {
  return (
    <svg
      className={`topic-svg ${className}`.trim()}
      viewBox="0 0 400 220"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id="aero-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--ill-navy, #0a2a5c)" />
          <stop offset="100%" stopColor="var(--ill-blue, #1f5fa8)" />
        </linearGradient>
        <radialGradient id="earth-glow" cx="50%" cy="100%" r="70%">
          <stop offset="0%" stopColor="var(--ill-light, #6cb6ff)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--ill-navy, #0a2a5c)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="220" fill="url(#aero-bg)" />

      {/* Subtle stars */}
      <g fill="var(--ill-pale, #dbeafe)" opacity="0.6">
        <circle cx="54" cy="36" r="1.5" />
        <circle cx="118" cy="24" r="1.2" />
        <circle cx="298" cy="30" r="1.5" />
        <circle cx="352" cy="54" r="1.2" />
        <circle cx="256" cy="52" r="1" />
      </g>

      {/* Earth curve & night-lights glow */}
      <ellipse cx="200" cy="220" rx="220" ry="96" fill="url(#earth-glow)" />
      <path d="M-20 220 Q200 120 420 220 Z" fill="var(--ill-navy, #0a2a5c)" stroke="var(--ill-light, #6cb6ff)" strokeWidth="2" />
      <g fill="var(--ill-accent, #f59e0b)" opacity="0.85">
        <circle className="ill-blink" cx="122" cy="182" r="2" />
        <circle className="ill-blink ill-delay-1" cx="164" cy="172" r="2.2" />
        <circle className="ill-blink ill-delay-2" cx="228" cy="174" r="2" />
        <circle className="ill-blink" cx="272" cy="184" r="2" />
      </g>

      {/* Ground antenna tower */}
      <g stroke="var(--ill-pale, #dbeafe)" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M96 174 L106 130 L116 174" />
        <line x1="100" y1="156" x2="112" y2="156" />
        <circle cx="106" cy="126" r="3.5" fill="var(--ill-accent, #f59e0b)" stroke="none" />
        <path className="ill-pulse" d="M94 118 a16 16 0 0 1 24 0" stroke="var(--ill-light, #6cb6ff)" />
        <path className="ill-pulse ill-delay-1" d="M86 110 a26 26 0 0 1 40 0" stroke="var(--ill-pale, #dbeafe)" />
      </g>

      {/* Orbiting satellite & concentric signal waves */}
      <g className="ill-orbit">
        <path
          d="M126 112 Q204 54 276 74"
          fill="none"
          stroke="var(--ill-light, #6cb6ff)"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          opacity="0.7"
        />
        <g transform="translate(274 62) rotate(-18)">
          <rect x="-28" y="-7" width="16" height="14" rx="2" fill="var(--ill-light, #6cb6ff)" />
          <rect x="12" y="-7" width="16" height="14" rx="2" fill="var(--ill-light, #6cb6ff)" />
          <rect x="-10" y="-10" width="20" height="20" rx="4" fill="var(--ill-pale, #dbeafe)" />
          <circle cx="0" cy="0" r="4" fill="var(--ill-accent, #f59e0b)" />
        </g>
        <g fill="none" stroke="var(--ill-light, #6cb6ff)" strokeWidth="1.6">
          <path className="ill-pulse" d="M254 78 a18 18 0 0 1 -18 18" />
          <path className="ill-pulse ill-delay-1" d="M262 84 a28 28 0 0 1 -28 28" />
        </g>
      </g>
    </svg>
  );
}
