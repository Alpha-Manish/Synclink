import React from 'react';

export default function ComputerVisionIllustration({ className = '', ...props }) {
  return (
    <svg
      className={`topic-svg ${className}`.trim()}
      viewBox="0 0 400 220"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id="cv-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--ill-navy, #0a2a5c)" />
          <stop offset="100%" stopColor="var(--ill-blue, #1f5fa8)" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#cv-bg)" />

      {/* Subtle detection grid */}
      <g stroke="var(--ill-light, #6cb6ff)" strokeWidth="1" opacity="0.18">
        <line x1="80" y1="20" x2="80" y2="200" />
        <line x1="140" y1="20" x2="140" y2="200" />
        <line x1="200" y1="20" x2="200" y2="200" />
        <line x1="260" y1="20" x2="260" y2="200" />
        <line x1="320" y1="20" x2="320" y2="200" />
        <line x1="40" y1="60" x2="360" y2="60" />
        <line x1="40" y1="110" x2="360" y2="110" />
        <line x1="40" y1="160" x2="360" y2="160" />
      </g>

      {/* Bounding boxes with corner brackets */}
      <g fill="none" stroke="var(--ill-pale, #dbeafe)" strokeWidth="2.4" strokeLinecap="round">
        <path d="M84 58 V40 H102 M298 40 H316 V58 M84 152 V170 H102 M298 170 H316 V152" />
      </g>
      <rect
        x="248"
        y="56"
        width="44"
        height="34"
        rx="4"
        fill="none"
        stroke="var(--ill-accent, #f59e0b)"
        strokeWidth="1.8"
        strokeDasharray="4 3"
      />

      {/* Camera lens / vision eye */}
      <g>
        <circle cx="200" cy="105" r="46" fill="var(--ill-navy, #0a2a5c)" stroke="var(--ill-light, #6cb6ff)" strokeWidth="3" />
        <circle cx="200" cy="105" r="30" fill="var(--ill-blue, #1f5fa8)" stroke="var(--ill-pale, #dbeafe)" strokeWidth="2" />
        <circle cx="200" cy="105" r="14" fill="var(--ill-navy, #0a2a5c)" />
        <circle className="ill-blink" cx="200" cy="105" r="5" fill="var(--ill-accent, #f59e0b)" />
        <circle cx="192" cy="96" r="4" fill="var(--ill-pale, #dbeafe)" opacity="0.8" />
      </g>

      {/* Crosshair */}
      <g stroke="var(--ill-light, #6cb6ff)" strokeWidth="1.5" opacity="0.75">
        <line x1="140" y1="105" x2="152" y2="105" />
        <line x1="248" y1="105" x2="260" y2="105" />
        <line x1="200" y1="45" x2="200" y2="57" />
        <line x1="200" y1="153" x2="200" y2="165" />
      </g>

      {/* Slowly moving scan line */}
      <line
        className="ill-scan"
        x1="92"
        y1="105"
        x2="308"
        y2="105"
        stroke="var(--ill-accent, #f59e0b)"
        strokeWidth="2"
        opacity="0.85"
      />
    </svg>
  );
}
