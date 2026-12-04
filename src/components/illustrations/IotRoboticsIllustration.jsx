import React from 'react';

export default function IotRoboticsIllustration({ className = '', ...props }) {
  return (
    <svg
      className={`topic-svg ${className}`.trim()}
      viewBox="0 0 400 220"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id="iot-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--ill-navy, #0a2a5c)" />
          <stop offset="100%" stopColor="var(--ill-blue, #1f5fa8)" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#iot-bg)" />

      {/* Dashed IoT signal links */}
      <g fill="none" stroke="var(--ill-light, #6cb6ff)" strokeWidth="1.6" strokeDasharray="5 5" opacity="0.7">
        <path d="M84 62 L152 88" />
        <path d="M316 58 L248 88" />
        <path d="M72 146 L148 134" />
        <path d="M326 144 L252 134" />
      </g>

      {/* Connected IoT nodes */}
      <g>
        <circle cx="84" cy="62" r="10" fill="var(--ill-blue, #1f5fa8)" stroke="var(--ill-pale, #dbeafe)" strokeWidth="2" />
        <circle className="ill-blink" cx="84" cy="62" r="4" fill="var(--ill-accent, #f59e0b)" />

        <circle cx="316" cy="58" r="10" fill="var(--ill-blue, #1f5fa8)" stroke="var(--ill-pale, #dbeafe)" strokeWidth="2" />
        <circle className="ill-blink ill-delay-1" cx="316" cy="58" r="4" fill="var(--ill-light, #6cb6ff)" />

        <circle cx="72" cy="146" r="8" fill="var(--ill-navy, #0a2a5c)" stroke="var(--ill-light, #6cb6ff)" strokeWidth="2" />
        <circle className="ill-blink ill-delay-2" cx="72" cy="146" r="3" fill="var(--ill-pale, #dbeafe)" />

        <circle cx="326" cy="144" r="8" fill="var(--ill-navy, #0a2a5c)" stroke="var(--ill-light, #6cb6ff)" strokeWidth="2" />
        <circle className="ill-blink ill-delay-1" cx="326" cy="144" r="3" fill="var(--ill-accent, #f59e0b)" />
      </g>

      {/* Friendly Robot */}
      <g className="ill-float">
        {/* Antenna & pulse */}
        <line x1="200" y1="36" x2="200" y2="54" stroke="var(--ill-pale, #dbeafe)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="200" cy="31" r="5" fill="var(--ill-accent, #f59e0b)" />
        <circle className="ill-pulse" cx="200" cy="31" r="12" fill="none" stroke="var(--ill-accent, #f59e0b)" strokeWidth="1.5" />

        {/* Head */}
        <rect x="156" y="54" width="88" height="58" rx="16" fill="var(--ill-pale, #dbeafe)" />
        <rect x="166" y="65" width="68" height="34" rx="10" fill="var(--ill-navy, #0a2a5c)" />

        {/* Glowing eyes */}
        <circle className="ill-blink" cx="184" cy="82" r="6" fill="var(--ill-light, #6cb6ff)" />
        <circle className="ill-blink" cx="216" cy="82" r="6" fill="var(--ill-light, #6cb6ff)" />
        <path d="M192 92 Q200 97 208 92" fill="none" stroke="var(--ill-pale, #dbeafe)" strokeWidth="2" strokeLinecap="round" />

        {/* Ears / Side sensors */}
        <rect x="147" y="72" width="9" height="22" rx="4" fill="var(--ill-light, #6cb6ff)" />
        <rect x="244" y="72" width="9" height="22" rx="4" fill="var(--ill-light, #6cb6ff)" />

        {/* Body */}
        <rect x="164" y="118" width="72" height="52" rx="14" fill="var(--ill-light, #6cb6ff)" />
        <rect x="180" y="130" width="40" height="24" rx="6" fill="var(--ill-navy, #0a2a5c)" />
        <circle cx="192" cy="142" r="3.5" fill="var(--ill-accent, #f59e0b)" />
        <rect x="200" y="139" width="14" height="6" rx="3" fill="var(--ill-pale, #dbeafe)" />
      </g>
    </svg>
  );
}
