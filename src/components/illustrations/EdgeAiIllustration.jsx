import React from 'react';

export default function EdgeAiIllustration({ className = '', ...props }) {
  return (
    <svg
      className={`topic-svg ${className}`.trim()}
      viewBox="0 0 400 220"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id="edge-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--ill-navy, #0a2a5c)" />
          <stop offset="100%" stopColor="#123d73" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#edge-bg)" />

      {/* PCB traces */}
      <g fill="none" stroke="var(--ill-blue, #1f5fa8)" strokeWidth="2.5" strokeLinecap="round">
        <path d="M24 54 H110 L132 76 H154" />
        <path d="M24 106 H148" />
        <path d="M24 156 H108 L132 132 H154" />
        <path d="M376 54 H290 L268 76 H246" />
        <path d="M376 106 H252" />
        <path d="M376 156 H292 L268 132 H246" />
      </g>

      {/* Neural-network node graph (left & right) */}
      <g stroke="var(--ill-light, #6cb6ff)" strokeWidth="1.4" opacity="0.85">
        <line x1="68" y1="54" x2="104" y2="106" />
        <line x1="68" y1="156" x2="104" y2="106" />
        <line x1="332" y1="54" x2="296" y2="106" />
        <line x1="332" y1="156" x2="296" y2="106" />
      </g>
      <g>
        <circle className="ill-blink" cx="68" cy="54" r="5" fill="var(--ill-light, #6cb6ff)" />
        <circle className="ill-blink ill-delay-1" cx="68" cy="156" r="5" fill="var(--ill-pale, #dbeafe)" />
        <circle className="ill-blink ill-delay-2" cx="104" cy="106" r="6" fill="var(--ill-accent, #f59e0b)" />
        <circle className="ill-blink ill-delay-1" cx="332" cy="54" r="5" fill="var(--ill-pale, #dbeafe)" />
        <circle className="ill-blink" cx="332" cy="156" r="5" fill="var(--ill-light, #6cb6ff)" />
        <circle className="ill-blink ill-delay-2" cx="296" cy="106" r="6" fill="var(--ill-light, #6cb6ff)" />
      </g>

      {/* Central Edge AI Chip */}
      <g>
        {/* Pins */}
        <g stroke="var(--ill-light, #6cb6ff)" strokeWidth="3" strokeLinecap="round">
          <line x1="172" y1="48" x2="172" y2="60" />
          <line x1="190" y1="48" x2="190" y2="60" />
          <line x1="210" y1="48" x2="210" y2="60" />
          <line x1="228" y1="48" x2="228" y2="60" />
          <line x1="172" y1="152" x2="172" y2="164" />
          <line x1="190" y1="152" x2="190" y2="164" />
          <line x1="210" y1="152" x2="210" y2="164" />
          <line x1="228" y1="152" x2="228" y2="164" />
          <line x1="142" y1="78" x2="154" y2="78" />
          <line x1="142" y1="106" x2="154" y2="106" />
          <line x1="142" y1="134" x2="154" y2="134" />
          <line x1="246" y1="78" x2="258" y2="78" />
          <line x1="246" y1="106" x2="258" y2="106" />
          <line x1="246" y1="134" x2="258" y2="134" />
        </g>

        <rect x="154" y="60" width="92" height="92" rx="14" fill="var(--ill-blue, #1f5fa8)" stroke="var(--ill-pale, #dbeafe)" strokeWidth="2.5" />
        <rect x="168" y="74" width="64" height="64" rx="8" fill="var(--ill-navy, #0a2a5c)" />

        {/* Lightning / low-latency edge accent */}
        <polygon
          className="ill-pulse"
          points="204,82 188,108 199,108 195,130 213,102 201,102"
          fill="var(--ill-accent, #f59e0b)"
        />
      </g>
    </svg>
  );
}
