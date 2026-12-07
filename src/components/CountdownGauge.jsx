import React from 'react';

const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const ARC_SPAN = CIRCUMFERENCE * (240 / 360);
const TICKS = Array.from({ length: 25 }, (_, index) => -120 + index * 10);

function getZone(label, value) {
  if (label === 'Days') {
    if (value <= 3) return 'red';
    if (value <= 7) return 'yellow';
    return 'green';
  }
  if (label === 'Hours') {
    if (value <= 8) return 'red';
    if (value <= 16) return 'yellow';
    return 'green';
  }
  if (value <= 20) return 'red';
  if (value <= 40) return 'yellow';
  return 'green';
}

const CountdownGauge = React.memo(function CountdownGauge({ label, value, max, isAccent = false }) {
  const ratio = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  const activeArc = ARC_SPAN * ratio;
  const needleAngle = -120 + ratio * 240;
  const zone = getZone(label, value);
  const gradientId = `gauge-grad-${zone}`;

  return (
    <div className={`cd-unit cd-gauge zone-${zone}${isAccent ? ' is-accent' : ''}`}>
      <div className="cd-gauge-dial" aria-hidden="true">
        <svg className="cd-gauge-svg" viewBox="0 0 140 140">
          <defs>
            <linearGradient id="gauge-grad-red" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fca5a5" />
              <stop offset="55%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#dc2626" />
            </linearGradient>
            <linearGradient id="gauge-grad-yellow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="55%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#eab308" />
            </linearGradient>
            <linearGradient id="gauge-grad-green" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#86efac" />
              <stop offset="55%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#16a34a" />
            </linearGradient>
          </defs>

          {/* Outer instrument bezel & dial face */}
          <circle className="cd-gauge-bezel" cx="70" cy="70" r="66" />
          <circle className="cd-gauge-face" cx="70" cy="70" r="61" />

          {/* Graduated speedometer ticks */}
          <g className="cd-gauge-ticks">
            {TICKS.map((angle, tickIndex) => {
              const isMajor = tickIndex % 4 === 0;
              const isRedline = tickIndex >= 20;
              return (
                <line
                  key={angle}
                  x1="70"
                  y1={isMajor ? '11' : '14'}
                  x2="70"
                  y2="20"
                  className={`${isMajor ? 'is-major' : ''}${isRedline ? ' is-redline' : ''}`.trim() || undefined}
                  transform={`rotate(${angle} 70 70)`}
                />
              );
            })}
          </g>

          {/* Track & active gradient arc */}
          <circle
            className="cd-gauge-track"
            cx="70"
            cy="70"
            r={RADIUS}
            strokeDasharray={`${ARC_SPAN} ${CIRCUMFERENCE}`}
            transform="rotate(150 70 70)"
          />
          <circle
            className="cd-gauge-progress"
            cx="70"
            cy="70"
            r={RADIUS}
            stroke={`url(#${gradientId})`}
            strokeDasharray={`${activeArc} ${CIRCUMFERENCE}`}
            transform="rotate(150 70 70)"
          />

          {/* Tapered instrument needle */}
          <g className="cd-gauge-needle" style={{ transform: `rotate(${needleAngle}deg)` }}>
            <polygon className="cd-gauge-needle-body" points="68.2,72 70,22 71.8,72" />
            <circle className="cd-gauge-tip" cx="70" cy="24" r="2.6" />
            <circle className="cd-gauge-hub-outer" cx="70" cy="70" r="7" />
            <circle className="cd-gauge-hub" cx="70" cy="70" r="3.6" />
          </g>
        </svg>

        <div className="cd-gauge-readout">
          <span className="cd-value">{String(value).padStart(2, '0')}</span>
          <span className="cd-label">{label}</span>
        </div>
      </div>
      <span className="sr-only">{value} {label}</span>
    </div>
  );
});

export default CountdownGauge;
