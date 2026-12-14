import React, { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CONTENT_GROUPS,
  fetchRemoteContent,
  formatClock,
  formatDate,
  formatTimeRange,
  getScheduleTimestamp,
  loadContent,
  resetRemoteContent,
  saveRemoteContent,
  STORAGE_KEY
} from './content.js';
import {
  getAdminCredentials,
  saveAdminCredentials,
  verifyAdminCredentials
} from './adminAuth.js';
import { Bot, Cpu, Radio, ScanEye, Sparkles, Compass } from 'lucide-react';
import { TOPIC_ILLUSTRATIONS } from './components/illustrations/index.js';
import CountdownGauge from './components/CountdownGauge.jsx';
import { HERO_MEDIA, ABOUT_MEDIA, DOMAIN_MEDIA, ACTIVITY_MEDIA } from './data/imageAssets.js';

const SpeakersSection = lazy(() => import('./components/sections/SpeakersSection.jsx'));
const FaqSection = lazy(() => import('./components/sections/FaqSection.jsx'));

const takeawayItems = [
  {
    title: 'Build with connected devices',
    description: 'See how IoT, automation, and robotics can solve practical problems.'
  },
  {
    title: 'Think at the edge',
    description: 'Understand how nearby devices make fast, intelligent decisions.'
  },
  {
    title: 'Connect across distances',
    description: 'Discover how vehicular technology and wireless communication support smart infrastructure.'
  },
  {
    title: 'Give machines visual insight',
    description: 'Explore how image processing and object detection interpret the world.'
  },
  {
    title: 'Explore ideas across domains',
    description: 'Find new ways to apply emerging technologies in industry and smart environments.'
  }
];
gsap.registerPlugin(ScrollTrigger);

function getTopicKind(topic, index) {
  if (topic?.illustration && TOPIC_ILLUSTRATIONS[topic.illustration]) return topic.illustration;
  const text = `${topic?.category || ''} ${topic?.title || ''}`.toLowerCase();
  if (/vision|image|camera|object detection|recognition/.test(text)) return 'vision';
  if (/vehicular|mobility|adas|v2x|aerospace|wireless|communication|satellite|network/.test(text)) return 'aerospace';
  if (/edge|artificial intelligence|\bai\b|low.latency|chip/.test(text)) return 'edge-ai';
  if (/iot|robot|automation|connected device|smart environment/.test(text)) return 'robotics';
  return ['robotics', 'edge-ai', 'aerospace', 'vision'][index] || 'vision';
}

const topicDescriptions = {
  robotics: 'Vector illustration of a friendly robot with connected IoT sensor nodes.',
  'edge-ai': 'Vector illustration of an Edge AI processor chip with neural network nodes.',
  aerospace: 'Vector illustration of Earth, an orbiting satellite, and a ground antenna.',
  vision: 'Vector illustration of a computer vision lens with scanning brackets and crosshair.'
};

function getScheduleKind(item) {
  const text = `${item.category || ''} ${item.title || ''}`.toLowerCase();
  if (/lunch|break|meal|refreshment/.test(text)) return { className: 'slot-break', label: 'Break', badge: 'badge-experience' };
  if (/hands-on|activity|workshop|practical|explore/.test(text)) return { className: 'slot-explore', label: 'Explore', badge: 'badge-explore' };
  if (/interactive|experience|demo|demonstration/.test(text)) return { className: 'slot-experience', label: 'Experience', badge: 'badge-experience' };
  if (/session|technical|lecture|learn|vision|traffic|sensor|communication/.test(text)) return { className: 'slot-learn', label: 'Learn', badge: 'badge-learn' };
  return { className: '', label: item.category?.trim() || '', badge: 'badge-now' };
}

function useContent() {
  const [content, setContent] = useState(() => loadContent().content);
  useEffect(() => {
    let cancelled = false;
    fetchRemoteContent().then((remote) => {
      if (!cancelled && remote?.content) {
        setContent(remote.content);
      }
    });
    function syncContent(event) {
      if (event.key === STORAGE_KEY) setContent(loadContent().content);
    }
    window.addEventListener('storage', syncContent);
    return () => {
      cancelled = true;
      window.removeEventListener('storage', syncContent);
    };
  }, []);
  return [content, setContent];
}

function EventTechIllustration() {
  return (
    <figure className="illustration">
      <svg viewBox="0 0 560 240" role="img" aria-label="Connected robotics, edge AI, vehicular technology, and computer vision">
        <rect x="0" y="0" width="560" height="220" rx="6" fill="#0A2235" />
        <g fill="none" stroke="#2878A5" strokeWidth="2">
          <path d="M142 112H210M338 112h48M274 70V43m0 142v-24" strokeDasharray="5 6" />
          <path d="M150 76c20-20 38-20 55 0m-55 72c20 20 38 20 55 0m145-72c14-18 25-18 39 0m-39 72c14 18 25 18 39 0" opacity=".7" />
          <circle cx="176" cy="112" r="4" fill="#8DD5F1" />
          <circle cx="366" cy="112" r="4" fill="#8DD5F1" />
        </g>
        <g transform="translate(52 62)">
          <rect x="20" y="10" width="65" height="56" rx="12" fill="#2878A5" />
          <rect x="31" y="24" width="9" height="9" rx="4" fill="#EAF4FB" />
          <rect x="65" y="24" width="9" height="9" rx="4" fill="#EAF4FB" />
          <path d="M42 48h21m-32 19-9 17m62-17 10 17m-53-6h43v27H41z" fill="#12334B" stroke="#EAF4FB" strokeWidth="3" strokeLinejoin="round" />
          <path d="M52 93v13m21-13v13" stroke="#EAF4FB" strokeWidth="3" strokeLinecap="round" />
          <text x="52" y="132" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#EAF4FB">IoT + ROBOTICS</text>
        </g>
        <g transform="translate(216 63)">
          <rect x="0" y="12" width="116" height="92" rx="10" fill="#12334B" stroke="#8DD5F1" strokeWidth="3" />
          <path d="M-9 28h9m-9 18h9m-9 18h9m-9 18h9m116-60h9m-9 18h9m-9 18h9m-9 18h9M23 3v9m18-9v9m18-9v9m18-9v9m18-9v9M23 104v9m18-9v9m18-9v9m18-9v9m18-9v9" stroke="#8DD5F1" strokeWidth="3" strokeLinecap="round" />
          <text x="58" y="54" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="12" fontWeight="700" fill="#EAF4FB">EDGE</text>
          <text x="58" y="75" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="17" fontWeight="700" fill="#8DD5F1">AI</text>
          <text x="58" y="132" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#EAF4FB">REAL-TIME DECISIONS</text>
        </g>
        <g transform="translate(385 31)">
          <rect x="38" y="24" width="48" height="35" rx="6" fill="#2878A5" stroke="#EAF4FB" strokeWidth="2" />
          <path d="M62 24V9m-8 15 8-11 8 11M44 41H10v28h34m42-28h34v28H86" fill="none" stroke="#EAF4FB" strokeWidth="2" />
          <path d="M10 47h34m42 0h34m-76-11h34m8 0h34m-76 21h34m8 0h34" stroke="#8DD5F1" strokeWidth="2" />
          <path d="M50 59v12q12 10 24 0V59" fill="#12334B" stroke="#EAF4FB" strokeWidth="2" />
          <text x="62" y="94" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#EAF4FB">VEHICULAR TECH</text>
        </g>
        <g transform="translate(432 151)">
          <rect x="0" y="8" width="58" height="37" rx="8" fill="#2878A5" stroke="#EAF4FB" strokeWidth="2" />
          <circle cx="29" cy="26" r="12" fill="#0A2235" stroke="#8DD5F1" strokeWidth="3" />
          <circle cx="29" cy="26" r="4" fill="#8DD5F1" />
          <path d="M9 8V2h12v6M-8 19h8m58 0h8M8 52h42" stroke="#EAF4FB" strokeWidth="2" strokeLinecap="round" />
          <text x="29" y="69" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#EAF4FB">VISION</text>
        </g>
      </svg>
      <figcaption>Connected technologies turn data into action</figcaption>
    </figure>
  );
}

function TopicMotif({ topic, index }) {
  const kind = getTopicKind(topic, index);
  const Illustration = TOPIC_ILLUSTRATIONS[kind] || TOPIC_ILLUSTRATIONS.vision;
  const description = topicDescriptions[kind] || topic.title;

  return (
    <div className="motif" role="img" aria-label={`${topic.title}: ${description}`}>
      <Illustration />
      <div className="motif-overlay" aria-hidden="true" />
      <div className="motif-content">
        <p className="motif-caption">{topic.category || kind}</p>
        <p className="motif-image-title">{topic.title}</p>
      </div>
    </div>
  );
}

function CountdownCard({ content, now }) {
  const cardRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState('');
  const start = getScheduleTimestamp('2026-12-15', content.schedule[0]?.start || '09:30');
  const end = getScheduleTimestamp('2026-12-15', content.schedule[8]?.end || content.schedule[7]?.end || '17:00');
  const difference = Math.max(0, start - now);
  const total = Math.floor(difference / 1000);
  const heading = now < start ? 'Event starts in' : now < end ? 'Happening now' : 'Event concluded';
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  const units = [
    { label: 'Days', value: days, max: Math.max(30, days) },
    { label: 'Hours', value: hours, max: 24 },
    { label: 'Minutes', value: minutes, max: 60 },
    { label: 'Seconds', value: seconds, max: 60, isAccent: true }
  ];

  useEffect(() => {
    function syncFullscreenState() {
      setIsFullscreen(document.fullscreenElement === cardRef.current);
    }
    document.addEventListener('fullscreenchange', syncFullscreenState);
    return () => document.removeEventListener('fullscreenchange', syncFullscreenState);
  }, []);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement === cardRef.current) {
        await document.exitFullscreen();
      } else {
        if (!cardRef.current?.requestFullscreen) {
          throw new Error('Fullscreen is not supported by this browser.');
        }
        await cardRef.current.requestFullscreen();
      }
      setFullscreenError('');
    } catch (error) {
      console.error('Could not toggle countdown fullscreen:', error);
      setFullscreenError('Fullscreen is unavailable. Try your browser controls instead.');
    }
  }

  return (
    <div className="countdown-card countdown-cockpit" ref={cardRef}>
      <div className="countdown-header">
        <div className="cockpit-brand">
          <span className="cockpit-live-pill">
            <span className="cockpit-led" aria-hidden="true" />
            {heading}
          </span>
          <h2 className="countdown-event">{content.siteName}</h2>
          <p className="countdown-note">
            {content.venue} · {content.university} · {formatDate(content.eventDate)}
          </p>
        </div>
        <div className="cockpit-telemetry-tag" aria-hidden="true">
          <span>DRIVE MODE</span>
          <strong>V2X · SYMPOSIUM</strong>
        </div>
      </div>

      <div className="cockpit-cluster">
        <div className="countdown countdown-speedometers" role="timer" aria-label="Countdown to SYNCLINK on 15 December 2026 IST">
          {units.map((unit) => (
            <CountdownGauge
              key={unit.label}
              label={unit.label}
              value={unit.value}
              max={unit.max}
              isAccent={unit.isAccent}
            />
          ))}
        </div>
      </div>

      <div className="countdown-footer">
        {fullscreenError && <p className="countdown-error" role="status">{fullscreenError}</p>}
        <div className="cockpit-indicators" aria-hidden="true">
          <span><strong>SYS</strong> READY</span>
          <span><strong>TIME</strong> 09:30 IST</span>
          <span><strong>LINK</strong> CONNECTED</span>
        </div>
        <div className="cockpit-actions">
          <a
            className="countdown-venue-link"
            href="#venue"
            onClick={() => {
              if (isFullscreen && document.fullscreenElement) {
                document.exitFullscreen().catch(() => {});
              }
            }}
          >
            Meet us at Silver Oak <span aria-hidden="true">↗</span>
          </a>
          <button className="countdown-fullscreen" type="button" onClick={toggleFullscreen} aria-pressed={isFullscreen}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 3H3v5h2V5h3V3Zm8 0v2h3v3h2V3h-5ZM5 16H3v5h5v-2H5v-3Zm14 0v3h-3v2h5v-5h-2Z" />
            </svg>
            {isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          </button>
        </div>
      </div>
    </div>
  );
}

function VehicleIntro({ onFinish }) {
  const introRef = useRef(null);
  const carRef = useRef(null);
  const smokeRef = useRef([]);
  const gearRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    const timeline = gsap.timeline({
      onComplete: onFinish
    });
    timelineRef.current = timeline;
    timeline
      .fromTo(introRef.current, { autoAlpha: 1 }, { autoAlpha: 1, duration: 0.1 })
      .fromTo(smokeRef.current, { scale: 0.2, autoAlpha: 0, x: 0, y: 0 }, {
        scale: 1.15,
        autoAlpha: 0.65,
        x: -40,
        y: -24,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out'
      }, 0.35)
      .to(carRef.current, { y: -3, duration: 0.08, repeat: 7, yoyo: true, ease: 'power1.inOut' }, 0.85)
      .to(gearRef.current.children[2], { scale: 0.8, opacity: 0.4, duration: 0.12 }, 1.45)
      .to(gearRef.current.children[3], { scale: 1.2, color: '#FFCF70', duration: 0.16, ease: 'power2.out' }, 1.56)
      .to(carRef.current, {
        x: () => window.innerWidth + 420,
        duration: 0.85,
        ease: 'power3.in',
        onStart: () => gsap.to(carRef.current, { scale: 0.92, duration: 0.8, ease: 'power2.in' })
      }, 1.8)
      .to(introRef.current, { autoAlpha: 0, duration: 0.45, ease: 'power1.out' }, 2.45);

    return () => timeline.kill();
  }, [onFinish]);

  function skipIntro() {
    timelineRef.current?.kill();
    onFinish();
  }

  return (
    <div className="vehicle-intro" ref={introRef}>
      <p className="intro-status">IGNITION SEQUENCE <b>READY</b></p>
      <div className="intro-road"><span /></div>
      <div className="intro-scene">
        <div className="intro-smoke" ref={(element) => { smokeRef.current[0] = element; }} />
        <div className="intro-smoke intro-smoke-mid" ref={(element) => { smokeRef.current[1] = element; }} />
        <div className="intro-smoke intro-smoke-small" ref={(element) => { smokeRef.current[2] = element; }} />
        <svg ref={carRef} className="intro-car" viewBox="0 0 280 120" aria-hidden="true">
          <path d="M37 69h19l19-30q5-8 16-8h88q13 0 22 11l22 27h19q13 0 17 12l5 19H22l2-18q2-13 13-13z" fill="#2878A5" stroke="#EAF4FB" strokeWidth="4" />
          <path d="M86 39h40v29H67l19-29zm51 0h39q9 0 15 8l17 21h-71z" fill="#D4E8F5" />
          <path d="M27 81h236" stroke="#0A2235" strokeWidth="5" />
          <circle cx="76" cy="98" r="18" fill="#0A2235" stroke="#EAF4FB" strokeWidth="5" />
          <circle cx="76" cy="98" r="6" fill="#94A3B8" />
          <circle cx="218" cy="98" r="18" fill="#0A2235" stroke="#EAF4FB" strokeWidth="5" />
          <circle cx="218" cy="98" r="6" fill="#94A3B8" />
          <path d="M23 77h-11" stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" />
          <path d="M256 71h8" stroke="#FDE68A" strokeWidth="7" strokeLinecap="round" />
        </svg>
      </div>
      <div className="intro-gear" ref={gearRef} aria-hidden="true"><span>P</span><span>R</span><b>N</b><span>D</span><span>S</span></div>
      <button className="intro-skip" type="button" onClick={skipIntro} aria-label="Skip vehicle intro">Skip intro <span>↗</span></button>
    </div>
  );
}

function RailTrack({ pathRef, isMobile }) {
  const [geometry, setGeometry] = useState(null);

  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return undefined;

    const length = path.getTotalLength();
    const pointAt = (distance) => path.getPointAtLength(Math.max(0, Math.min(length, distance)));
    const railA = [];
    const railB = [];
    const railStep = 5;

    for (let distance = 0; distance <= length; distance += railStep) {
      const point = pointAt(distance);
      const before = pointAt(distance - 1);
      const after = pointAt(distance + 1);
      const tangentLength = Math.hypot(after.x - before.x, after.y - before.y) || 1;
      const normalX = -(after.y - before.y) / tangentLength;
      const normalY = (after.x - before.x) / tangentLength;
      railA.push(`${point.x + normalX * 11},${point.y + normalY * 11}`);
      railB.push(`${point.x - normalX * 11},${point.y - normalY * 11}`);
    }

    const sleepers = [];
    for (let distance = 8; distance < length; distance += 28) {
      const point = pointAt(distance);
      const before = pointAt(distance - 1);
      const after = pointAt(distance + 1);
      const tangentLength = Math.hypot(after.x - before.x, after.y - before.y) || 1;
      const normalX = -(after.y - before.y) / tangentLength;
      const normalY = (after.x - before.x) / tangentLength;
      sleepers.push({
        x1: point.x - normalX * 23,
        y1: point.y - normalY * 23,
        x2: point.x + normalX * 23,
        y2: point.y + normalY * 23
      });
    }

    setGeometry({ railA: railA.join(' '), railB: railB.join(' '), sleepers });
    return undefined;
  }, [pathRef, isMobile]);

  return (
    <g className="rail-track" aria-hidden="true">
      {geometry?.sleepers.map((sleeper, index) => (
        <g key={index}>
          <line className="track-sleeper-shadow" {...sleeper} />
          <line className="track-sleeper" {...sleeper} />
        </g>
      ))}
      {geometry && (
        <>
          <polyline className="track-rail-shadow" points={geometry.railA} />
          <polyline className="track-rail-shadow" points={geometry.railB} />
          <polyline className="track-rail" points={geometry.railA} />
          <polyline className="track-rail" points={geometry.railB} />
          <polyline className="track-rail-glint" points={geometry.railA} />
          <polyline className="track-rail-glint" points={geometry.railB} />
        </>
      )}
    </g>
  );
}

function ScheduleTrack({ items, pathRef, trainRef, activeIndex, isMobile }) {
  return (
    <div className="timeline-viewport" tabIndex="0" aria-label="Event schedule. Scroll along the train route to explore each stop.">
      <div className="timeline-track">
        <svg className="rail-route" viewBox={isMobile ? '0 0 72 1498' : '0 0 1160 660'} preserveAspectRatio={isMobile ? 'xMidYMid meet' : 'none'} aria-hidden="true">
          <path
            ref={pathRef}
            className="rail-route-guide"
            d={isMobile ? 'M 32 85 V 1413' : 'M 266 180 H 995 C 1125 180 1125 400 995 400 H 165 C 35 400 35 620 165 620 H 894'}
          />
          <RailTrack pathRef={pathRef} isMobile={isMobile} />
          <g ref={trainRef} className="schedule-train" transform={isMobile ? 'translate(32 85)' : 'translate(266 180)'} aria-hidden="true">
            <g transform="translate(29 0)">
              <g className="train-sprite">
                {/* Subtle track shadow */}
                <ellipse cx="-24" cy="17" rx="64" ry="4" fill="rgba(10, 34, 53, 0.22)" />
                {/* Rear passenger coach */}
                <rect x="-86" y="-12" width="44" height="23" rx="4" fill="url(#train-coach)" stroke="#D4E8F5" strokeWidth="1.2" />
                <rect x="-81" y="-7" width="14" height="7" rx="1.5" fill="#0A2235" stroke="#8DD5F1" strokeWidth="0.7" />
                <rect x="-63" y="-7" width="16" height="7" rx="1.5" fill="#0A2235" stroke="#8DD5F1" strokeWidth="0.7" />
                <line x1="-86" y1="4" x2="-42" y2="4" stroke="#2878A5" strokeWidth="2" />
                {/* Articulated coupler */}
                <rect x="-42" y="-7" width="5" height="15" rx="1" fill="#12334B" />
                {/* Aerodynamic lead locomotive */}
                <path
                  d="M-37 -14 H10 C22 -14 31 -5 36 6 C37 9 35 11 31 11 H-37 Z"
                  fill="url(#train-engine)"
                  stroke="#FFFFFF"
                  strokeWidth="1.3"
                />
                {/* Panoramic cockpit windshield & side windows */}
                <path d="M10 -11 C19 -11 25 -5 29 1 H8 Z" fill="#0A2235" stroke="#8DD5F1" strokeWidth="0.8" />
                <rect x="-31" y="-8" width="15" height="7" rx="1.5" fill="#0A2235" stroke="#8DD5F1" strokeWidth="0.7" />
                <rect x="-12" y="-8" width="16" height="7" rx="1.5" fill="#0A2235" stroke="#8DD5F1" strokeWidth="0.7" />
                {/* IEEE blue livery stripe & LED headlight */}
                <path d="M-37 4 H33" stroke="#2878A5" strokeWidth="2.2" />
                <rect x="31" y="4" width="4" height="3.5" rx="1.5" fill="#FEF08A" />
                {/* Undercarriage & bogie wheels */}
                <line x1="-84" y1="11" x2="32" y2="11" stroke="#0A2235" strokeWidth="2.5" />
                {[-74, -54, -26, -12, 12, 24].map((x) => (
                  <g key={x}>
                    <circle cx={x} cy="13.5" r="3.6" fill="#12334B" stroke="#CBD5E1" strokeWidth="1.2" />
                    <circle cx={x} cy="13.5" r="1.2" fill="#8DD5F1" />
                  </g>
                ))}
              </g>
            </g>
            <defs>
              <linearGradient id="train-coach" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#F8FAFC" />
                <stop offset="0.65" stopColor="#E2E8F0" />
                <stop offset="1" stopColor="#94A3B8" />
              </linearGradient>
              <linearGradient id="train-engine" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#FFFFFF" />
                <stop offset="0.6" stopColor="#EAF4FB" />
                <stop offset="1" stopColor="#CBD5E1" />
              </linearGradient>
            </defs>
          </g>
        </svg>
        <ol className="schedule-track">
          {items.map((item, index) => {
            const row = Math.floor(index / 3) + 1;
            const column = row % 2 ? (index % 3) + 1 : 3 - (index % 3);
            const scheduleKind = getScheduleKind(item);
            const badge = scheduleKind.label ? [scheduleKind.label, scheduleKind.badge] : null;
            const isActive = activeIndex === index;
            return (
              <li
                className={`slot ${scheduleKind.className}${isActive ? ' is-now' : ''}`}
                key={item.title + index}
                style={isMobile ? { gridRow: index + 1, gridColumn: 1 } : { gridRow: row, gridColumn: column }}
                aria-current={isActive ? 'step' : undefined}
                tabIndex="0"
              >
                <article className="stop-card">
                  <div className="stop-card-meta">
                    <span className="checkpoint-label">STOP {String(index + 1).padStart(2, '0')}</span>
                    <time className="stop-time">{formatTimeRange(item.start, item.end)}</time>
                    {isActive && <span className="badge badge-now">Now</span>}
                  </div>
                  <h4 className="stop-title">{item.title}</h4>
                  <p className="stop-description">{item.description}</p>
                  {badge && <span className={`badge ${badge[1]}`}>{badge[0]}</span>}
                </article>
                <span className="stop-dot" aria-hidden="true" />
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function PublicSite({ content }) {
  const [now, setNow] = useState(Date.now());
  const [showIntro, setShowIntro] = useState(() => {
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const isSmallScreen = window.matchMedia?.('(max-width: 640px)').matches ?? false;
    return !prefersReducedMotion && !isSmallScreen;
  });
  const [isMobileSchedule, setIsMobileSchedule] = useState(() => window.matchMedia?.('(max-width: 820px)').matches ?? false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTopicIndex, setActiveTopicIndex] = useState(0);
  const routePathRef = useRef(null);
  const trainRef = useRef(null);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const startTime = content.schedule[0].start;
  const endTime = content.schedule[8]?.end || content.schedule[7].end;
  const activeIndex = content.schedule.findIndex((item) => item.end && now >= getScheduleTimestamp(content.eventDate, item.start) && now < getScheduleTimestamp(content.eventDate, item.end));
  const timeRange = `${formatClock(startTime)} to ${formatClock(endTime)}`;
  const locationLine = `${content.venue}, ${content.university}`;
  const dateShort = formatDate(content.eventDate);
  const dateLong = formatDate(content.eventDate, true);
  const footerContactDetails = content.contactDetails.includes('[ADD')
    ? 'Event contact details will be announced soon.'
    : content.contactDetails;
  const finishIntro = useCallback(() => setShowIntro(false), []);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 820px)');
    const updateLayout = () => setIsMobileSchedule(media.matches);
    updateLayout();
    media.addEventListener('change', updateLayout);
    return () => media.removeEventListener('change', updateLayout);
  }, []);

  useLayoutEffect(() => {
    if (showIntro || reducedMotion) return undefined;
    const context = gsap.context(() => {
      gsap.fromTo('[data-motion="glitch"]',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' });

      gsap.utils.toArray('[data-motion="fade"]').forEach((element) => {
        gsap.from(element, {
          y: 34,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true }
        });
      });

      gsap.from('[data-motion="morph"]', {
        clipPath: 'inset(12% 12% 12% 12% round 48%)',
        scale: 0.92,
        opacity: 0,
        duration: 1.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: '[data-motion="morph"]', start: 'top 82%', once: true }
      });

      gsap.utils.toArray('[data-motion="cards"]').forEach((group) => {
        gsap.from(group.children, {
          y: 42,
          opacity: 0,
          scale: 0.96,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: group, start: 'top 84%', once: true }
        });
      });

      if (trainRef.current && routePathRef.current) {
        const path = routePathRef.current;
        const pathLength = path.getTotalLength();
        const slots = gsap.utils.toArray('#schedule .schedule-track .slot');
        const progress = { value: 0 };
        const placeTrain = () => {
          const distance = progress.value * pathLength;
          const point = path.getPointAtLength(distance);
          const before = path.getPointAtLength(Math.max(0, distance - 2));
          const after = path.getPointAtLength(Math.min(pathLength, distance + 2));
          const angle = Math.atan2(after.y - before.y, after.x - before.x) * (180 / Math.PI);
          trainRef.current?.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle})`);

          const reachedIndex = Math.min(slots.length - 1, Math.floor(progress.value * slots.length));
          slots.forEach((slot, idx) => {
            slot.classList.toggle('is-reached', progress.value > 0.01 && idx === reachedIndex);
          });
        };

        placeTrain();
        gsap.to(progress, {
          value: 1,
          ease: 'none',
          onUpdate: placeTrain,
          scrollTrigger: {
            trigger: '#schedule .timeline-track',
            start: 'top 35%',
            end: 'bottom 35%',
            scrub: 0.45,
            invalidateOnRefresh: true
          }
        });
      }
    });
    ScrollTrigger.refresh();
    return () => context.revert();
  }, [isMobileSchedule, reducedMotion, showIntro]);

  useEffect(() => {
    document.title = `${content.siteName} – ${content.tagline}`;
  }, [content.siteName, content.tagline]);

  const safeRegistrationUrl = useMemo(() => {
    if (!content.registrationUrl) return '';
    try {
      const url = new URL(content.registrationUrl);
      return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '';
    } catch (error) {
      return '';
    }
  }, [content.registrationUrl]);
  const safeBadgeUrl = useMemo(() => {
    if (!content.badgeUrl) return '';
    try {
      const url = new URL(content.badgeUrl);
      return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '';
    } catch (error) {
      return '';
    }
  }, [content.badgeUrl]);

  return (
    <div
      className="public-site"
      style={{
        '--amber': content.accentColor,
        '--hero-bg-image': content.heroImageUrl ? `url("${content.heroImageUrl}")` : undefined
      }}
    >
      {showIntro && <VehicleIntro onFinish={finishIntro} />}
      <a className="skip-link" href="#about">Skip to content</a>
      <header className="site-header">
        <div className="container">
          <nav className="nav" aria-label="Main">
            <a className="brand" href="#top" aria-label={`${content.siteName} home`}>
              <img src="/assets/images/ieee-silver-oak-logo.png" alt="Silver Oak University and IEEE VTS Student Branch Chapter" />
            </a>
            <div className="nav-right">
              <ul className={`nav-links${isMobileMenuOpen ? ' is-open' : ''}`} id="primary-navigation">
                <li><a href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</a></li>
                <li><a href="#topics" onClick={() => setIsMobileMenuOpen(false)}>Sessions</a></li>
                <li><a href="#schedule" onClick={() => setIsMobileMenuOpen(false)}>Schedule</a></li>
                <li><a href="#speakers" onClick={() => setIsMobileMenuOpen(false)}>Speakers</a></li>
                <li><a href="#badges" onClick={() => setIsMobileMenuOpen(false)}>Badges</a></li>
                <li><a href="#faq" onClick={() => setIsMobileMenuOpen(false)}>FAQ</a></li>
              </ul>
              <div className="nav-controls">
                <a
                  className="nav-pill nav-register"
                  href={safeRegistrationUrl || '#venue'}
                  target={safeRegistrationUrl ? '_blank' : undefined}
                  rel={safeRegistrationUrl ? 'noopener noreferrer' : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                >Register</a>
                <button
                  className="nav-toggle"
                  type="button"
                  aria-expanded={isMobileMenuOpen}
                  aria-controls="primary-navigation"
                  aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
                >
                  <span />
                  <span />
                  <span />
                </button>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero hero-poster" id="home">
          <img
            className="hero-bg-photo"
            src={HERO_MEDIA.mobilityPoster.src}
            alt=""
            aria-hidden="true"
            loading="eager"
          />
          <svg className="hero-left-schematic" viewBox="0 0 420 520" aria-hidden="true">
            <g fill="none" stroke="#083D77" strokeWidth="1.5">
              {/* Edge AI circuit traces */}
              <path d="M-10 85 H95 L130 120 H210" opacity="0.55" />
              <path d="M-10 135 H75 L105 165 H180" opacity="0.4" />
              <path d="M-10 385 H110 L150 345 H225" opacity="0.5" />
              <path d="M-10 425 H85 L120 390 H190" opacity="0.35" />
              {/* IoT sensor nodes */}
              <circle cx="210" cy="120" r="5" fill="#083D77" opacity="0.55" />
              <circle cx="180" cy="165" r="4" fill="#083D77" opacity="0.45" />
              <circle cx="225" cy="345" r="5" fill="#083D77" opacity="0.5" />
              <circle cx="190" cy="390" r="3.5" fill="#083D77" opacity="0.4" />
              {/* Computer Vision bounding frame */}
              <rect x="46" y="205" width="128" height="96" rx="8" strokeDasharray="6 6" opacity="0.45" />
              <path d="M46 227 V205 H68 M152 205 H174 V227 M46 279 V301 H68 M152 301 H174 V279" strokeWidth="2.5" opacity="0.7" />
              <circle cx="110" cy="253" r="18" opacity="0.5" />
              <circle cx="110" cy="253" r="5" fill="#083D77" opacity="0.6" />
              {/* V2X wireless signal arcs */}
              <path d="M250 220 a42 42 0 0 1 0 66" opacity="0.45" />
              <path d="M266 206 a62 62 0 0 1 0 94" opacity="0.32" />
              <path d="M282 192 a82 82 0 0 1 0 122" opacity="0.2" />
            </g>
          </svg>
          <div className="container hero-inner">
            <p className="hero-kicker" data-motion="fade">INSIDE THE</p>
            <h1 className="hero-title" data-motion="glitch">{content.siteName}</h1>
            <p className="hero-tagline" data-motion="fade">{content.tagline}</p>
            <p className="hero-text" data-motion="fade">{content.heroDescription}</p>

            <ul className="hero-domain-strip" aria-label="Symposium domains" data-motion="fade">
              {content.topics.map((topic, index) => (
                <li key={topic.category + index}>{topic.title}</li>
              ))}
            </ul>

            <ul className="hero-meta-row" data-motion="fade">
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h2v3h6V2h2v3h3v17H4V5h3V2Zm11 8H6v10h12V10Z" /></svg>
                <span>{dateShort}</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm1 10.4 3.2 1.9-1 1.7-4.2-2.5V7h2Z" /></svg>
                <span>{formatClock(content.schedule[0].start)} Onwards</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" /></svg>
                <span>{content.venue}, {content.university}</span>
              </li>
            </ul>

            <div className="button-row hero-actions" data-motion="fade">
              <a
                className="btn btn-primary"
                href={safeRegistrationUrl || '#venue'}
                target={safeRegistrationUrl ? '_blank' : undefined}
                rel={safeRegistrationUrl ? 'noopener noreferrer' : undefined}
              >
                Register Now
              </a>
              <a className="btn btn-outline" href="#topics">Explore the sessions</a>
              <a className="btn btn-outline" href="#schedule">View schedule</a>
            </div>
          </div>
        </section>

        <section className="countdown-section" aria-label="Countdown to the event">
          <div className="container">
            <CountdownCard content={content} now={now} />
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-grid">
            <div className="about-panel" data-motion="fade">
              <p className="eyebrow">About the event</p>
              <h2 className="section-title">{content.aboutTitle}</h2>
              <p className="lead">{content.aboutDescription}</p>
              <ul className="about-specs">
                <li><strong>Entry</strong><span>{content.entry}</span></li>
                <li><strong>Venue</strong><span>{content.venue}</span></li>
                <li><strong>Host</strong><span>{content.university}</span></li>
              </ul>
            </div>
            <div className="about-visual" data-motion="fade">
              <figure className="about-photo-frame">
                <img
                  src={ABOUT_MEDIA.editorial.src}
                  alt={ABOUT_MEDIA.editorial.alt}
                  loading="lazy"
                  style={{ objectPosition: ABOUT_MEDIA.editorial.objectPosition }}
                />
              </figure>
            </div>
          </div>
        </section>

        <section className="section section-alt topics-section" id="topics">
          <div className="container stack-lg">
            <div className="topics-header">
              <div className="stack">
                <p className="eyebrow">Sessions</p>
                <h2 className="section-title">{content.topicsTitle}</h2>
              </div>
              <p className="lead">{content.topicsDescription}</p>
            </div>

            <div className="topics-showcase">
              <div className="topics-tabs" role="tablist" aria-label="Technical session domains">
                {content.topics.map((topic, index) => {
                  const isSelected = activeTopicIndex === index;
                  return (
                    <button
                      key={topic.category + index}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={`topic-panel-${index}`}
                      id={`topic-tab-${index}`}
                      className={`topic-tab${isSelected ? ' is-active' : ''}`}
                      onClick={() => setActiveTopicIndex(index)}
                    >
                      <span className="topic-tab-num">{String(index + 1).padStart(2, '0')}</span>
                      <span className="topic-tab-meta">
                        <small>{topic.category}</small>
                        <strong>{topic.title}</strong>
                      </span>
                      <span className="topic-tab-arrow" aria-hidden="true">→</span>
                    </button>
                  );
                })}
              </div>

              {(() => {
                const currentTopic = content.topics[activeTopicIndex] || content.topics[0];
                return (
                  <article
                    key={activeTopicIndex}
                    id={`topic-panel-${activeTopicIndex}`}
                    role="tabpanel"
                    aria-labelledby={`topic-tab-${activeTopicIndex}`}
                    className="topics-stage"
                  >
                    <div className="topics-stage-visual">
                      {(() => {
                        const kind = getTopicKind(currentTopic, activeTopicIndex);
                        const media = DOMAIN_MEDIA[kind] || DOMAIN_MEDIA.robotics;
                        return (
                          <div className="domain-card-media" style={{ borderRadius: '10px', height: '100%' }}>
                            <img
                              src={media.src}
                              alt={media.alt}
                              loading="lazy"
                              style={{ objectPosition: media.objectPosition }}
                            />
                          </div>
                        );
                      })()}
                    </div>
                    <div className="topics-stage-body">
                      <div className="topics-stage-top">
                        <span className="topic-index">{String(activeTopicIndex + 1).padStart(2, '0')}</span>
                        <p className="eyebrow">{currentTopic.category}</p>
                      </div>
                      <h3 className="topics-stage-title">{currentTopic.title}</h3>
                      <p className="topics-stage-text">{currentTopic.description}</p>
                      <div className="topics-stage-nav">
                        <button
                          type="button"
                          className="topics-nav-btn"
                          onClick={() => setActiveTopicIndex((i) => (i - 1 + content.topics.length) % content.topics.length)}
                          aria-label="Previous session domain"
                        >
                          ← Prev
                        </button>
                        <span className="topics-stage-count" aria-hidden="true">
                          {String(activeTopicIndex + 1).padStart(2, '0')} / {String(content.topics.length).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          className="topics-nav-btn"
                          onClick={() => setActiveTopicIndex((i) => (i + 1) % content.topics.length)}
                          aria-label="Next session domain"
                        >
                          Next →
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })()}
            </div>
          </div>
        </section>

        <section className="section schedule-section" id="schedule">
          <div className="container stack-lg">
            <div className="schedule-heading" data-motion="fade">
              <div className="stack"><p className="eyebrow">The itinerary</p><h2 className="section-title">{content.scheduleTitle}</h2></div>
            </div>
            <div className="schedule-board">
              <ScheduleTrack
                items={content.schedule}
                pathRef={routePathRef}
            trainRef={trainRef}
                activeIndex={activeIndex}
            isMobile={isMobileSchedule}
              />
            </div>
          </div>
        </section>

        <Suspense fallback={null}>
          <SpeakersSection content={content} />
        </Suspense>

        <section className="section takeaways-section takeaways-editorial" aria-labelledby="takeaways-title">
          <div className="container stack-lg">
            <div className="takeaways-bento-head">
              <div className="stack">
                <p className="eyebrow">Takeaways</p>
                <h2 className="section-title" id="takeaways-title">What you take away</h2>
              </div>
              <p className="lead">Five practical ideas to carry into your next project.</p>
            </div>
            <ol className="takeaways-bento">
              {takeawayItems.map((item, index) => (
                <li className={`takeaway-bento-card${index < 2 ? ' is-wide' : ''}`} key={item.title}>
                  <div className="takeaway-bento-top">
                    <span className="takeaway-bento-icon" aria-hidden="true">
                      {index === 0 && <svg viewBox="0 0 24 24"><path d="M12 2a3 3 0 0 1 3 3c0 1.3-.84 2.4-2 2.82V10h3a3 3 0 0 1 3 3v1.18A3 3 0 1 1 17 17v-3a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v3a3 3 0 1 1-2-2.82V13a3 3 0 0 1 3-3h3V7.82A3 3 0 0 1 12 2Z" /></svg>}
                      {index === 1 && <svg viewBox="0 0 24 24"><path d="M9 3v2H7a2 2 0 0 0-2 2v2H3v2h2v2H3v2h2v2a2 2 0 0 0 2 2h2v2h2v-2h2v2h2v-2h2a2 2 0 0 0 2-2v-2h2v-2h-2v-2h2V9h-2V7a2 2 0 0 0-2-2h-2V3h-2v2h-2V3H9Zm-1 5h8v8H8V8Zm3.5 1.5L9.8 13h2l-.5 2.5 2.9-3.5h-2l.3-2.5Z" /></svg>}
                      {index === 2 && <svg viewBox="0 0 24 24"><path d="M12 4a8 8 0 0 1 8 8h-2a6 6 0 0 0-12 0H4a8 8 0 0 1 8-8Zm0 4a4 4 0 0 1 4 4h-2a2 2 0 0 0-4 0H8a4 4 0 0 1 4-4Zm0 5a2 2 0 0 1 1 3.73V20h-2v-3.27A2 2 0 0 1 12 13Z" /></svg>}
                      {index === 3 && <svg viewBox="0 0 24 24"><path d="M12 5c5 0 9.27 3.11 11 7.5C21.27 16.89 17 20 12 20S2.73 16.89 1 12.5C2.73 8.11 7 5 12 5Zm0 2.5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z" /></svg>}
                      {index === 4 && <svg viewBox="0 0 24 24"><path d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 3.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0Z" /></svg>}
                    </span>
                    <span className="takeaway-bento-num">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="takeaway-title">{item.title}</h3>
                  <p className="takeaway-description">{item.description}</p>
                  <span className="takeaway-bento-line" aria-hidden="true" />
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section badge-section badge-section-poster" id="badges" aria-labelledby="badges-title">
          <div className="container">
            <div className="badge-showcase" data-motion="fade">
              <div className="badge-showcase-bar">
                <span className="eyebrow">Digital recognition</span>
                <span className="badge-preview-state">{content.badgeAccess === 'open' ? 'ACCESS OPEN' : 'ACCESS LOCKED'}</span>
              </div>
              <div className="badge-showcase-main">
                <div className="badge-copy">
                  <h2 className="section-title" id="badges-title">Event badges</h2>
                  <p className="lead">
                    {content.badgeAccess === 'open'
                      ? safeBadgeUrl
                        ? 'Badge access is now open. Follow the link to view your event badge.'
                        : 'Badge access is being prepared. Please check back soon.'
                      : 'Badge access is currently closed. Check back when SYNCLINK goes live for updates.'}
                  </p>
                  {content.badgeAccess === 'open' && safeBadgeUrl ? (
                    <a className="btn btn-primary" href={safeBadgeUrl} target="_blank" rel="noopener noreferrer">
                      Open badge access <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <span className="badge-status-pill" role="status">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2ZM10 7a2 2 0 1 1 4 0v2h-4V7Zm2 11a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z" /></svg>
                      {content.badgeAccess === 'open' ? 'Coming soon' : 'Closed for now'}
                    </span>
                  )}
                </div>
                <div className="badge-pass-strip" aria-hidden="true">
                  <span className="badge-preview-mark">S</span>
                  <div className="badge-pass-meta">
                    <span className="badge-preview-label">SYNCLINK · 2026</span>
                    <strong>Digital event badge</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Suspense fallback={null}>
          <FaqSection content={content} />
        </Suspense>

        <section className="section venue-section venue-section-map" id="venue">
          <div className="container stack-lg">
            <div className="venue-header-row" data-motion="fade">
              <div className="stack">
                <p className="eyebrow venue-eyebrow"><span aria-hidden="true"></span>The venue</p>
                <h2 className="venue-title">
                  {content.venueTitle.split('Silver Oak').map((part, index, parts) => (
                    <React.Fragment key={index}>
                      {part}
                      {index < parts.length - 1 && <em>Silver Oak.</em>}
                    </React.Fragment>
                  ))}
                </h2>
              </div>
              <div className="venue-actions">
                <a className="venue-directions" href={content.venueUrl} target="_blank" rel="noopener noreferrer">
                  Get directions <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="venue-calendar"
                  href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(content.siteName)}&dates=${content.eventDate.replaceAll('-', '')}/${content.eventDate.replaceAll('-', '')}&details=${encodeURIComponent(content.ctaDescription)}&location=${encodeURIComponent(locationLine)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Save the date
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h2v3h6V2h2v3h3v17H4V5h3V2Zm11 8H6v10h12V10Zm-8 2v2H8v2h2v2h2v-2h2v-2h-2v-2h-2Z" /></svg>
                </a>
              </div>
            </div>

            <div className="venue-map-grid">
              <div className="venue-map-frame" data-motion="morph">
                <iframe
                  title="Silver Oak University, Ahmedabad — Google Map"
                  src={content.venueMapUrl || 'https://maps.google.com/maps?q=Silver%20Oak%20University%2C%20Gota%2C%20Ahmedabad%2C%20Gujarat%20382481&t=&z=15&ie=UTF8&iwloc=&output=embed'}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="venue-info-stack" data-motion="fade">
                <div className="venue-info-card">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" /></svg>
                  <div>
                    <strong>{content.venue}</strong>
                    <p>5th floor, EB-Block</p>
                    <p>{content.university}, Ahmedabad, Gujarat</p>
                  </div>
                </div>
                <div className="venue-info-card">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h2v3h6V2h2v3h3v17H4V5h3V2Zm11 8H6v10h12V10Z" /></svg>
                  <div>
                    <strong>Event Date &amp; Time</strong>
                    <p>{dateLong} · {formatClock(content.schedule[0].start)} IST</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer footer-modern">
        <div className="container footer-inner">
          <div className="footer-grid footer-grid-modern">
            <section className="footer-column footer-brand-column" aria-label={`${content.siteName} and venue`}>
              <a className="footer-brand-lockup" href="#top" aria-label={`${content.siteName}, back to top`}>
                <img src="/assets/images/ieee-silver-oak-logo.png" alt="Silver Oak University, IEEE Student Branch and IEEE VTS Student Branch Chapter" />
              </a>
              <div className="footer-wordmark">
                <span className="footer-wordmark-badge" aria-hidden="true">S</span>
                <strong>{content.siteName}</strong>
              </div>
              <p className="footer-summary">{content.aboutDescription}</p>
              <div className="footer-social-links" aria-label="IEEE Silver Oak University social media">
                <a href={content.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5.2 7.8H1.8V21h3.4V7.8ZM3.5 2A2 2 0 1 0 3.5 6a2 2 0 0 0 0-4ZM21.5 13.3c0-4-2.1-5.8-5-5.8a4.3 4.3 0 0 0-3.9 2.1V7.8H9.2V21h3.4v-6.5c0-1.7.3-3.4 2.5-3.4 2.1 0 2.2 2 2.2 3.5V21h3.4l.8-7.7Z" />
                  </svg>
                </a>
                <a href={content.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                  </svg>
                </a>
                <a href={content.xUrl} target="_blank" rel="noopener noreferrer" aria-label="X">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.8 2H22l-7 8 8.2 12h-6.4l-5-6.6L5.9 22H2.7l7.5-8.6L2.3 2h6.6l4.5 6 5.4-6Zm-1.1 17.9h1.8L7.1 4H5.2l12.5 15.9Z" />
                  </svg>
                </a>
              </div>
            </section>

            <nav className="footer-column" aria-label="Navigate">
              <h2 className="footer-heading">Navigate</h2>
              <ul className="footer-links">
                <li><a href="#about">About</a></li>
                <li><a href="#topics">Sessions</a></li>
                <li><a href="#schedule">Schedule</a></li>
                <li><a href="#speakers">Speakers</a></li>
                <li><a href="#badges">Badges</a></li>
              </ul>
            </nav>

            <nav className="footer-column" aria-label="Quick Links">
              <h2 className="footer-heading">Quick Links</h2>
              <ul className="footer-links">
                <li>
                  <a
                    href={safeRegistrationUrl || '#venue'}
                    target={safeRegistrationUrl ? '_blank' : undefined}
                    rel={safeRegistrationUrl ? 'noopener noreferrer' : undefined}
                  >
                    Register <span aria-hidden="true">↗</span>
                  </a>
                </li>
                <li><a href="#venue">Venue &amp; Map</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href={content.venueUrl} target="_blank" rel="noopener noreferrer">Directions <span aria-hidden="true">↗</span></a></li>
              </ul>
            </nav>

            <section className="footer-column" aria-labelledby="footer-contact-title">
              <h2 className="footer-heading" id="footer-contact-title">Contact</h2>
              <ul className="footer-contact-list">
                <li>
                  <a href={`tel:${content.rishiPhone.replace(/\s/g, '')}`}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6.6 2.8 9 8l-2 2.1c1.3 2.8 3.5 5 6.3 6.3l2.1-2 5.2 2.4v3.3c0 1.1-.9 2-2 2C10.2 21.7 2.3 13.8 1 5.4c-.2-1.1.7-2 1.8-2h3.8Z" />
                    </svg>
                    <span>{content.rishiPhone} ({content.rishiName})</span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${content.princePhone.replace(/\s/g, '')}`}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6.6 2.8 9 8l-2 2.1c1.3 2.8 3.5 5 6.3 6.3l2.1-2 5.2 2.4v3.3c0 1.1-.9 2-2 2C10.2 21.7 2.3 13.8 1 5.4c-.2-1.1.7-2 1.8-2h3.8Z" />
                    </svg>
                    <span>{content.princePhone} ({content.princeName})</span>
                  </a>
                </li>
                <li className="footer-contact-address">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" />
                  </svg>
                  <span>{content.venueAddress}</span>
                </li>
              </ul>
            </section>
          </div>

          <div className="footer-bottom footer-bottom-modern">
            <p>© {new Date().getFullYear()} {content.siteName} · {content.university} · All rights reserved.</p>
            <p className="footer-bottom-date">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h2v3h6V2h2v3h3v17H4V5h3V2Zm11 8H6v10h12V10Z" /></svg>
              <span>{dateShort} · {timeRange}</span>
            </p>
          </div>
        </div>
        <svg className="footer-skyline" viewBox="0 0 1600 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M0 245H1600M48 245v-70h130v70m-106-70v-22h82v22m-66-22v-33h50v33m-37-33v-22h24v22m-24 74h50m-62 24h74M230 245v-95h190v95m-165-95v-28h140v28m-116 0v-34h92v34m-74-34v-25h56v25m-56 79h56m-70 28h84M1250 245v-116h198v116m-169-116V99h140v30m-110 0v-45h80v45m-59-45V55h38v44m-58 100h78m-98 24h118M1490 245v-80h95v80m-72-80v-36h49v36m-60 56h70"/>
            <path d="M570 245v-43c0-38 30-68 68-68s68 30 68 68v43m-108-73h80m-64-18h48m-24-20v-30m-40 141v-34h80v34m-61-34v-22h42v22m-214 56v-60h28v-28h70v28h28v60m-105-60h110m-89-28v-23h69v23m-56-23v-30h42v30M850 245v-72h36v-28h92v28h36v72m-147-72h158m-128-28v-34h98v34m-77-34v-26h56v26m-134 103h174m-165 24h156"/>
            <path d="M300 112q12-12 24 0 12-12 24 0m742-36q12-12 24 0 12-12 24 0m240 30q12-12 24 0 12-12 24 0M75 132q12-12 24 0 12-12 24 0"/>
          </g>
        </svg>
      </footer>
    </div>
  );
}

function AdminField({ field, value, path, onChange }) {
  const id = `field-${path.replace(/\./g, '-')}`;
  return (
    <div className={`field${field.type === 'textarea' ? ' field-full' : ''}`}>
      <label htmlFor={id}>{field.label}</label>
      {field.type === 'select' ? (
        <select id={id} value={value} onChange={(event) => onChange(path, event.target.value)}>
          {field.options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      ) : (
        field.type === 'textarea' ? (
          <textarea
            id={id}
            maxLength={field.maxLength}
            value={value}
            onChange={(event) => onChange(path, event.target.value)}
            placeholder={field.type === 'url' ? 'https://example.com/register' : undefined}
          />
        ) : (
          <input
            id={id}
            type={field.type}
            maxLength={field.maxLength}
            value={value}
            onChange={(event) => onChange(path, event.target.value)}
            placeholder={field.type === 'url' ? 'https://example.com/register' : undefined}
            aria-label={field.type === 'color' ? field.label : undefined}
          />
        )
      )}
      {field.key === 'registrationUrl' && <span className="field-hint">Use a complete http:// or https:// link.</span>}
      {field.key === 'badgeUrl' && <span className="field-hint">Add a badge page URL before switching access to Open.</span>}
      {field.optional && <span className="field-hint">Leave blank for a single-time agenda item.</span>}
    </div>
  );
}

function AdminGroup({ group, content, onChange }) {
  return (
    <section className="editor-card" id={group.id}>
      <header className="editor-heading"><div><h2>{group.title}</h2><p>{group.description}</p></div></header>
      <div className="field-grid">
        {group.fields.map((field) => <AdminField key={field.key} field={field} value={content[field.key]} path={field.key} onChange={onChange} />)}
      </div>
      {group.collection && (
        <>
          <h3 className="subsection-title">{group.collection === 'topics' ? 'Featured sessions' : 'Agenda items'}</h3>
          <div className="item-grid">
            {content[group.collection].map((item, index) => (
              <article className="item-card" key={`${group.collection}-${index}`}>
                <h4 className="item-card-heading"><span className="item-number">{String(index + 1).padStart(2, '0')}</span>{group.collection === 'topics' ? `Session ${index + 1}` : item.title}</h4>
                <div className="field-grid">
                  {group.itemFields.map((field) => (
                    <AdminField key={field.key} field={field} value={item[field.key]} path={`${group.collection}.${index}.${field.key}`} onChange={onChange} />
                  ))}
                </div>
                {group.collection === 'topics' && item.illustration && TOPIC_ILLUSTRATIONS[item.illustration] && (() => {
                  const Preview = TOPIC_ILLUSTRATIONS[item.illustration];
                  return (
                    <div style={{ marginTop: 12, borderRadius: 10, overflow: 'hidden', height: 92, position: 'relative' }}>
                      <Preview />
                    </div>
                  );
                })()}
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function validateContent(content) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(content.eventDate)) {
    throw new Error('Enter a valid event date.');
  }
  const dateParts = content.eventDate.split('-').map(Number);
  const parsedDate = new Date(Date.UTC(dateParts[0], dateParts[1] - 1, dateParts[2]));
  if (parsedDate.toISOString().slice(0, 10) !== content.eventDate) {
    throw new Error('Enter a valid event date.');
  }
  let previousEnd = -1;
  content.schedule.forEach((item, index) => {
    if (!/^\d{2}:\d{2}$/.test(item.start) || (item.end && !/^\d{2}:\d{2}$/.test(item.end))) {
      throw new Error(`Enter valid times for schedule item ${index + 1}.`);
    }
    const startMinutes = Number(item.start.slice(0, 2)) * 60 + Number(item.start.slice(3, 5));
    const endMinutes = item.end ? Number(item.end.slice(0, 2)) * 60 + Number(item.end.slice(3, 5)) : -1;
    if (startMinutes >= 1440 || (item.end && endMinutes >= 1440) ||
        Number(item.start.slice(3, 5)) >= 60 || (item.end && Number(item.end.slice(3, 5)) >= 60)) {
      throw new Error(`Enter valid times for schedule item ${index + 1}.`);
    }
    if (previousEnd >= 0 && startMinutes < previousEnd) {
      throw new Error(`Schedule item ${index + 1} overlaps the previous item.`);
    }
    if (item.end && endMinutes <= startMinutes) {
      throw new Error(`End time must be later than start time for schedule item ${index + 1}.`);
    }
    previousEnd = item.end ? endMinutes : previousEnd;
  });
  if (content.schedule[0].start >= content.schedule[7].end) {
    throw new Error('The event end time must be later than its start time.');
  }
  if (content.schedule[8].start !== content.schedule[7].end) {
    throw new Error('The Event Ends time must match the end of the final schedule activity.');
  }
  if (content.registrationUrl) {
    let url;
    try {
      url = new URL(content.registrationUrl);
    } catch (error) {
      throw new Error('Enter a valid registration URL.');
    }
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      throw new Error('Registration link must start with http:// or https://.');
    }
  }
  if (!/^#[0-9a-f]{6}$/i.test(content.accentColor)) throw new Error('Choose a valid website accent color.');
}

function loadAdminCredentialState() {
  try {
    return { credentials: getAdminCredentials(), error: '' };
  } catch (error) {
    console.error('Could not load local admin credentials:', error);
    return {
      credentials: null,
      error: 'Saved admin credentials could not be read. Clear this site’s local storage to restart setup.'
    };
  }
}

function AdminAuthentication({ credentials, credentialsError, onLogin, onCreate }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isFirstUse = !credentials;

  useEffect(() => {
    document.title = `Admin sign in · SYNCLINK`;
  }, []);

  async function submit(event) {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      if (isFirstUse) {
        if (password !== confirmation) throw new Error('The passwords do not match.');
        await onCreate(username, password);
      } else {
        await onLogin(username, password);
      }
    } catch (submitError) {
      setError(submitError.message || 'Could not verify admin access.');
      console.error('Admin authentication failed:', submitError);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="admin-body">
      <main className="auth-shell">
        <section className="auth-card" aria-labelledby="auth-title">
          <a className="admin-brand auth-brand" href="index.html" aria-label="SYNCLINK home">
            <span className="brand-mark">S</span>
            <span>SYNCLINK<span className="brand-caption">SITE STUDIO</span></span>
          </a>
          <p className="eyebrow">{isFirstUse ? 'FIRST-TIME SETUP' : 'ADMIN ACCESS'}</p>
          <h1 id="auth-title">{isFirstUse ? 'Create your admin account' : 'Sign in to the editor'}</h1>
          <p className="auth-copy">
            {isFirstUse
              ? 'Set a username and password to lock this editor in the current browser.'
              : 'Enter your local admin credentials to continue.'}
          </p>
          {credentialsError ? (
            <p className="auth-error" role="alert">{credentialsError}</p>
          ) : (
            <form className="auth-form" onSubmit={submit}>
              <label htmlFor="admin-username">Username</label>
              <input
                autoComplete="username"
                autoFocus
                id="admin-username"
                maxLength={100}
                minLength={3}
                onChange={(event) => setUsername(event.target.value)}
                required
                value={username}
              />
              <label htmlFor="admin-password">{isFirstUse ? 'Password (12+ characters)' : 'Password'}</label>
              <input
                autoComplete={isFirstUse ? 'new-password' : 'current-password'}
                id="admin-password"
                maxLength={128}
                minLength={isFirstUse ? 12 : undefined}
                onChange={(event) => setPassword(event.target.value)}
                required
                type="password"
                value={password}
              />
              {isFirstUse && (
                <>
                  <label htmlFor="admin-password-confirm">Confirm password</label>
                  <input
                    autoComplete="new-password"
                    id="admin-password-confirm"
                    maxLength={128}
                    minLength={12}
                    onChange={(event) => setConfirmation(event.target.value)}
                    required
                    type="password"
                    value={confirmation}
                  />
                </>
              )}
              {error && <p className="auth-error" role="alert">{error}</p>}
              <button className="button button-primary auth-submit" disabled={isSubmitting} type="submit">
                {isSubmitting ? 'Please wait…' : isFirstUse ? 'Create admin account' : 'Sign in'}
              </button>
            </form>
          )}
          <a className="auth-home-link" href="index.html">← View public website</a>
        </section>
      </main>
    </div>
  );
}

function ChangeAdminPasswordDialog({ username, onClose, onSave }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (newPassword !== confirmation) {
      setError('The new passwords do not match.');
      return;
    }
    if (newPassword === currentPassword) {
      setError('Choose a different password from the current one.');
      return;
    }

    setIsSaving(true);
    try {
      await onSave(currentPassword, newPassword);
      onClose();
    } catch (saveError) {
      setError(saveError.message || 'Could not change the password.');
      console.error('Could not change local admin password:', saveError);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="security-modal-backdrop">
      <section className="security-modal" role="dialog" aria-modal="true" aria-labelledby="password-dialog-title">
        <header className="security-modal-heading">
          <div>
            <p className="eyebrow">ADMIN ACCOUNT</p>
            <h2 id="password-dialog-title">Change password</h2>
            <p>Username: {username}</p>
          </div>
          <button className="security-close" type="button" aria-label="Close dialog" onClick={onClose}>×</button>
        </header>
        <form className="auth-form" onSubmit={submit}>
          <label htmlFor="current-admin-password">Current password</label>
          <input
            autoComplete="current-password"
            autoFocus
            id="current-admin-password"
            maxLength={128}
            onChange={(event) => setCurrentPassword(event.target.value)}
            required
            type="password"
            value={currentPassword}
          />
          <label htmlFor="new-admin-password">New password (12+ characters)</label>
          <input
            autoComplete="new-password"
            id="new-admin-password"
            maxLength={128}
            minLength={12}
            onChange={(event) => setNewPassword(event.target.value)}
            required
            type="password"
            value={newPassword}
          />
          <label htmlFor="confirm-admin-password">Confirm new password</label>
          <input
            autoComplete="new-password"
            id="confirm-admin-password"
            maxLength={128}
            minLength={12}
            onChange={(event) => setConfirmation(event.target.value)}
            required
            type="password"
            value={confirmation}
          />
          {error && <p className="auth-error" role="alert">{error}</p>}
          <div className="security-modal-actions">
            <button className="button button-quiet" onClick={onClose} type="button">Cancel</button>
            <button className="button button-primary" disabled={isSaving} type="submit">
              {isSaving ? 'Updating…' : 'Update password'}
            </button>
          </div>
        </form>
        <p className="auth-warning">This updates the password stored in this browser only. It does not add server-side access control.</p>
      </section>
    </div>
  );
}

function AdminPortal() {
  const [initialState] = useState(loadAdminCredentialState);
  const [credentials, setCredentials] = useState(initialState.credentials);
  const [credentialsError] = useState(initialState.error);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminAuthToken, setAdminAuthToken] = useState('');
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);

  async function login(username, password) {
    if (!await verifyAdminCredentials(username, password)) {
      throw new Error('Username or password is incorrect.');
    }
    setAdminAuthToken(`${username.trim().toLowerCase()}:${password}`);
    setIsAuthenticated(true);
  }

  async function createAccount(username, password) {
    const savedCredentials = await saveAdminCredentials(username, password);
    setCredentials(savedCredentials);
    setAdminAuthToken(`${username.trim().toLowerCase()}:${password}`);
    setIsAuthenticated(true);
  }

  async function changePassword(currentPassword, newPassword) {
    if (!credentials || !await verifyAdminCredentials(credentials.username, currentPassword)) {
      throw new Error('Current password is incorrect.');
    }
    const updatedCredentials = await saveAdminCredentials(credentials.username, newPassword);
    setCredentials(updatedCredentials);
    setAdminAuthToken(`${credentials.username}:${newPassword}`);
  }

  if (!isAuthenticated || credentialsError) {
    return (
      <AdminAuthentication
        credentials={credentials}
        credentialsError={credentialsError}
        onCreate={createAccount}
        onLogin={login}
      />
    );
  }

  return (
    <>
      <AdminPanel
        adminAuthToken={adminAuthToken}
        onChangePassword={() => setShowPasswordDialog(true)}
        onLock={() => {
          setIsAuthenticated(false);
          setAdminAuthToken('');
        }}
      />
      {showPasswordDialog && (
        <ChangeAdminPasswordDialog
          username={credentials.username}
          onClose={() => setShowPasswordDialog(false)}
          onSave={changePassword}
        />
      )}
    </>
  );
}

function AdminPanel({ adminAuthToken, onChangePassword, onLock }) {
  const [initialLoad] = useState(loadContent);
  const [content, setContent] = useState(initialLoad.content);
  const [status, setStatus] = useState('');
  const [isError, setIsError] = useState(false);
  const [storageError, setStorageError] = useState(initialLoad.error);
  const [activeSection, setActiveSection] = useState('overview');
  const savedContentRef = useRef(JSON.stringify(initialLoad.content));
  const hasUnsavedChanges = JSON.stringify(content) !== savedContentRef.current;

  useEffect(() => { document.title = `Website editor · ${content.siteName}`; }, [content.siteName]);

  useEffect(() => {
    let cancelled = false;
    fetchRemoteContent().then((remote) => {
      if (cancelled || !remote?.content) return;
      savedContentRef.current = JSON.stringify(remote.content);
      setContent(remote.content);
      setStorageError('');
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const sectionIds = ['overview', ...CONTENT_GROUPS.map((group) => group.id)];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver((entries) => {
      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
    }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function warnBeforeLeaving(event) {
      if (!hasUnsavedChanges) return;
      event.preventDefault();
      event.returnValue = '';
    }
    window.addEventListener('beforeunload', warnBeforeLeaving);
    return () => window.removeEventListener('beforeunload', warnBeforeLeaving);
  }, [hasUnsavedChanges]);

  function updateField(path, value) {
    const [collection, index, key] = path.split('.');
    setStatus('');
    setContent((current) => {
      if (!key) return { ...current, [collection]: value };
      const items = [...current[collection]];
      const itemIndex = Number(index);
      items[itemIndex] = { ...items[itemIndex], [key]: value };
      return { ...current, [collection]: items };
    });
  }

  function showStatus(message, error = false) {
    setStatus(message);
    setIsError(error);
  }

  async function save() {
    try {
      validateContent(content);
      const { content: savedContent, persisted } = await saveRemoteContent(content, adminAuthToken);
      savedContentRef.current = JSON.stringify(savedContent);
      setContent(savedContent);
      setStorageError('');
      showStatus(
        persisted
          ? 'Changes saved and published to all devices.'
          : 'Saved in this browser only. Connect Upstash Redis / Vercel KV on Vercel to sync across all devices.'
      );
    } catch (error) {
      showStatus(error.message || 'Could not save your changes.', true);
      console.error('Could not save SYNCLINK website content:', error);
    }
  }

  async function reset() {
    if (!window.confirm('Reset all website content to its original settings?')) return;
    try {
      const { content: defaultContent, persisted } = await resetRemoteContent(adminAuthToken);
      savedContentRef.current = JSON.stringify(defaultContent);
      setContent(defaultContent);
      setStorageError('');
      showStatus(
        persisted
          ? 'Website content has been reset across all devices.'
          : 'Website content reset in this browser only.'
      );
    } catch (error) {
      showStatus(error.message || 'Could not reset website content.', true);
      console.error('Could not reset SYNCLINK website content:', error);
    }
  }

  return (
    <div className="admin-body">
      <div className="admin-shell">
        <aside className="sidebar">
          <a className="admin-brand" href="index.html" aria-label="SYNCLINK website editor"><span className="brand-mark">S</span><span>SYNCLINK<span className="brand-caption">SITE STUDIO</span></span></a>
          <p className="side-label">WORKSPACE</p>
          <nav className="side-nav" aria-label="Editor sections">
            <a className={`side-link${activeSection === 'overview' ? ' is-active' : ''}`} aria-current={activeSection === 'overview' ? 'location' : undefined} href="#overview"><span className="nav-icon">◫</span> Overview</a>
            <a className={`side-link${activeSection === 'event-fields' ? ' is-active' : ''}`} aria-current={activeSection === 'event-fields' ? 'location' : undefined} href="#event-fields"><span className="nav-icon">◷</span> Event details</a>
            <a className={`side-link${activeSection === 'about-fields' ? ' is-active' : ''}`} aria-current={activeSection === 'about-fields' ? 'location' : undefined} href="#about-fields"><span className="nav-icon">▤</span> About</a>
            <a className={`side-link${activeSection === 'topic-fields' ? ' is-active' : ''}`} aria-current={activeSection === 'topic-fields' ? 'location' : undefined} href="#topic-fields"><span className="nav-icon">◇</span> Sessions</a>
            <a className={`side-link${activeSection === 'schedule-fields' ? ' is-active' : ''}`} aria-current={activeSection === 'schedule-fields' ? 'location' : undefined} href="#schedule-fields"><span className="nav-icon">≋</span> Schedule</a>
            <a className={`side-link${activeSection === 'badge-fields' ? ' is-active' : ''}`} aria-current={activeSection === 'badge-fields' ? 'location' : undefined} href="#badge-fields"><span className="nav-icon">▣</span> Badges</a>
            <a className={`side-link${activeSection === 'venue-fields' ? ' is-active' : ''}`} aria-current={activeSection === 'venue-fields' ? 'location' : undefined} href="#venue-fields"><span className="nav-icon">↗</span> Venue &amp; links</a>
            <a className={`side-link${activeSection === 'speaker-fields' ? ' is-active' : ''}`} aria-current={activeSection === 'speaker-fields' ? 'location' : undefined} href="#speaker-fields"><span className="nav-icon">◎</span> Speakers</a>
            <a className={`side-link${activeSection === 'faq-fields' ? ' is-active' : ''}`} aria-current={activeSection === 'faq-fields' ? 'location' : undefined} href="#faq-fields"><span className="nav-icon">?</span> FAQ</a>
          </nav>
          <div className="sidebar-bottom">
            <div className={`storage-indicator${hasUnsavedChanges ? ' has-unsaved-changes' : ''}`}><span className="status-dot" />{hasUnsavedChanges ? 'Unsaved changes' : 'All changes saved'}</div>
            <p>Content is stored on this device and browser.</p>
            <a className="back-link" href="index.html">← View live website</a>
          </div>
        </aside>
        <main className="admin-main">
          <header className="topbar">
            <div className="breadcrumbs">Workspace <span>/</span> Website editor</div>
            <div className="topbar-actions">
              <span className={`save-state${hasUnsavedChanges ? ' is-dirty' : ''}`} role="status" aria-live="polite">
                <span className="status-dot" />{hasUnsavedChanges ? 'Unsaved changes' : 'All changes saved'}
              </span>
              <button className="button button-primary topbar-save" onClick={save} type="button" disabled={!hasUnsavedChanges}><span>↥</span> Save changes</button>
              <a className="topbar-link" href="index.html" target="_blank" rel="noopener noreferrer">Open website <span>↗</span></a>
            </div>
          </header>
          <div className="page-content">
            <section className="welcome" id="overview">
              <div><p className="eyebrow">YOUR EVENT, YOUR WAY</p><h1>Website editor<span className="title-period">.</span></h1><p className="welcome-copy">Update your event website. Your saved content appears on the public page in this browser.</p></div>
              <div className="welcome-actions">
                <button className="button button-quiet" onClick={reset} type="button">Reset changes</button>
                <button className="button button-quiet" onClick={onChangePassword} type="button">Change password</button>
                <button className="button button-quiet" onClick={onLock} type="button">Lock editor</button>
              </div>
            </section>
            {(status || storageError) && <p className={`notice is-visible${isError || storageError ? ' is-error' : ''}`} role="status" aria-live="polite">{storageError ? `Saved content could not be loaded: ${storageError}` : status}</p>}
            <section className="summary-grid" aria-label="Website overview">
              <article className="summary-card"><div className="summary-top"><span>WEBSITE STATUS</span><span className="summary-icon icon-green">↗</span></div><p className="summary-value"><span className="status-dot" /> Ready to edit</p><p className="summary-note">Edits are stored locally</p></article>
              <article className="summary-card"><div className="summary-top"><span>EVENT DATE</span><span className="summary-icon icon-gold">◷</span></div><p className="summary-value">{/^\d{4}-\d{2}-\d{2}$/.test(content.eventDate) ? formatDate(content.eventDate, false).replace(/^[A-Za-z]+,\s*/, '') : 'Choose a date'}</p><p className="summary-note">Event schedule</p></article>
              <article className="summary-card"><div className="summary-top"><span>SESSIONS</span><span className="summary-icon icon-blue">◇</span></div><p className="summary-value">{String(content.topics.length).padStart(2, '0')} <span className="summary-inline">featured</span></p><p className="summary-note">Edit titles and descriptions</p></article>
            </section>
            {CONTENT_GROUPS.map((group) => <AdminGroup key={group.id} group={group} content={content} onChange={updateField} />)}
            <footer className="page-footer"><span>SYNCLINK SITE STUDIO</span><span>Browser-only lock; not server-side security. Changes stay in this browser.</span></footer>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function App({ page }) {
  if (page === 'admin') return <AdminPortal />;
  return <HomePage />;
}

function HomePage() {
  const [content] = useContent();
  return <PublicSite content={content} />;
}
