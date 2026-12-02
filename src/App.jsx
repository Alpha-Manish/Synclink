import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CONTENT_GROUPS,
  formatClock,
  formatDate,
  formatTimeRange,
  getScheduleTimestamp,
  loadContent,
  resetContent,
  saveContent,
  STORAGE_KEY
} from './content.js';
import {
  getAdminCredentials,
  saveAdminCredentials,
  verifyAdminCredentials
} from './adminAuth.js';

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
    description: 'Discover how wireless and aerospace communication support infrastructure.'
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
  const text = `${topic?.category || ''} ${topic?.title || ''}`.toLowerCase();
  if (/vision|image|camera|object detection|recognition/.test(text)) return 'vision';
  if (/aerospace|wireless|communication|satellite|network/.test(text)) return 'aerospace';
  if (/edge|artificial intelligence|\bai\b|low.latency|chip/.test(text)) return 'edge-ai';
  if (/iot|robot|automation|connected device|smart environment/.test(text)) return 'robotics';
  return ['robotics', 'edge-ai', 'aerospace', 'vision'][index] || 'vision';
}

const topicImages = {
  robotics: {
    url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=960&q=80',
    description: 'A robot representing connected devices and intelligent automation.'
  },
  'edge-ai': {
    url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=960&q=80',
    description: 'A close-up circuit board representing AI processing on edge devices.'
  },
  aerospace: {
    url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=960&q=80',
    description: 'A connected view of Earth representing wireless and aerospace communications.'
  },
  vision: {
    url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=960&q=80',
    description: 'A camera representing image processing and computer vision.'
  }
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
    function syncContent(event) {
      if (event.key === STORAGE_KEY) setContent(loadContent().content);
    }
    window.addEventListener('storage', syncContent);
    return () => window.removeEventListener('storage', syncContent);
  }, []);
  return [content, setContent];
}

function EventTechIllustration() {
  return (
    <figure className="illustration">
      <svg viewBox="0 0 560 240" role="img" aria-label="Connected robotics, edge AI, aerospace communication, and computer vision">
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
          <text x="62" y="94" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#EAF4FB">AEROSPACE LINK</text>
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
  const image = topicImages[kind];

  return (
    <div
      className="motif"
      role="img"
      aria-label={`${topic.title}: ${image.description}`}
      style={{ backgroundImage: `linear-gradient(0deg, rgba(10, 34, 53, .9), rgba(10, 34, 53, .08) 85%), url("${image.url}")` }}
    >
      <p className="motif-caption">{topic.category || kind}</p>
      <p className="motif-image-title">{topic.title}</p>
    </div>
  );
}

function CountdownCard({ content, now }) {
  const start = getScheduleTimestamp(content.eventDate, content.schedule[0].start);
  const end = getScheduleTimestamp(content.eventDate, content.schedule[7].end);
  const difference = Math.max(0, start - now);
  const total = Math.floor(difference / 1000);
  const heading = now < start ? 'Event starts in' : now < end ? 'Happening now' : 'Event concluded';
  const values = [
    Math.floor(total / 86400),
    Math.floor((total % 86400) / 3600),
    Math.floor((total % 3600) / 60),
    total % 60
  ];
  const labels = ['Days', 'Hours', 'Minutes', 'Seconds'];

  return (
    <div className="countdown-card">
      <p className="eyebrow eyebrow-light">Countdown</p>
      <p className="countdown-heading" id="cd-heading">{heading}</p>
      <div className="countdown" role="timer" aria-label="Time until the event starts">
        {values.map((value, index) => (
          <div className="cd-unit" key={labels[index]}>
            <span className="cd-value">{String(value).padStart(2, '0')}</span>
            <span className="cd-label">{labels[index]}</span>
          </div>
        ))}
      </div>
      <p className="countdown-note">{formatDate(content.eventDate, true)}, {formatClock(content.schedule[0].start)} IST</p>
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
      <div className="intro-brand">SYNCLINK<span> / CONNECTED FUTURE</span></div>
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
        <svg className="rail-route" viewBox={isMobile ? '0 0 400 1498' : '0 0 1000 660'} preserveAspectRatio="none" aria-hidden="true">
          <path
            ref={pathRef}
            className="rail-route-guide"
            d={isMobile ? 'M 36 85 V 1413' : 'M 167 180 H 833 C 960 180 960 400 833 400 H 167 C 40 400 40 620 167 620 H 833'}
          />
          <RailTrack pathRef={pathRef} isMobile={isMobile} />
          <g ref={trainRef} className="schedule-train" transform={isMobile ? 'translate(36 85)' : 'translate(167 180)'} aria-hidden="true">
            <g transform="translate(29 0)">
              <g className="train-sprite">
              <path d="M-83 -13h22v24h-22z M-57 -16h25v27h-25z" fill="url(#train-coach)" stroke="#D4E8F5" strokeWidth="1.5" />
              <path d="M-80 -10h7v7h-7zm12 0h7v7h-7zm20-3h8v8h-8zm13 0h8v8h-8z" fill="#BCE4F3" />
              <path d="M-86 11h56" stroke="#EAF4FB" strokeWidth="2" />
              <path d="M-28 -18h30q7 0 11 6l11 15v8h-52z" fill="url(#train-engine)" stroke="#FFFFFF" strokeWidth="1.8" />
              <path d="M-23 -14h12v9h-12zm16 0h8q4 0 6 4l5 6H-7z" fill="#C9EAF7" />
              <path d="M-27 4h53" stroke="#0A2235" strokeWidth="2" opacity=".65" />
              <path d="M10 -18h5v-6h8v6h3v7h-16z" fill="#12334B" stroke="#D4E8F5" strokeWidth="1.5" />
              <path d="M22 -3h6v9h-6z" fill="#FFD47A" />
              <path d="M-85 12h114" stroke="#0A2235" strokeWidth="3" />
              {[-72, -43, -18, 8, 22].map((x) => (
                <g key={x}>
                  <circle cx={x} cy="13" r="5" fill="#0A2235" stroke="#D4E8F5" strokeWidth="1.4" />
                  <circle cx={x} cy="13" r="1.5" fill="#91A7B5" />
                </g>
              ))}
              </g>
            </g>
            <defs>
              <linearGradient id="train-coach" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#64B6DC" />
                <stop offset="1" stopColor="#185779" />
              </linearGradient>
              <linearGradient id="train-engine" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#8DD5F1" />
                <stop offset=".55" stopColor="#2878A5" />
                <stop offset="1" stopColor="#155175" />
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
  const [showIntro, setShowIntro] = useState(() => !(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false));
  const [isMobileSchedule, setIsMobileSchedule] = useState(() => window.matchMedia?.('(max-width: 640px)').matches ?? false);
  const routePathRef = useRef(null);
  const trainRef = useRef(null);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const startTime = content.schedule[0].start;
  const endTime = content.schedule[7].end;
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
    const media = window.matchMedia('(max-width: 640px)');
    const updateLayout = () => setIsMobileSchedule(media.matches);
    updateLayout();
    media.addEventListener('change', updateLayout);
    return () => media.removeEventListener('change', updateLayout);
  }, []);

  useLayoutEffect(() => {
    if (showIntro || reducedMotion) return undefined;
    const context = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: { trigger: '.hero', start: 'top 80%', once: true }
      })
        .fromTo('[data-motion="glitch"]',
          { opacity: 0, x: -12, skewX: 10, filter: 'blur(5px)' },
          { opacity: 1, x: 7, skewX: -7, filter: 'blur(1px)', duration: 0.12, ease: 'steps(2)' })
        .to('[data-motion="glitch"]', { x: -4, skewX: 4, filter: 'blur(2px)', duration: 0.08, ease: 'steps(2)' })
        .to('[data-motion="glitch"]', { x: 2, skewX: -2, duration: 0.06, ease: 'steps(2)' })
        .to('[data-motion="glitch"]', { x: 0, skewX: 0, filter: 'blur(0px)', duration: 0.45, ease: 'power3.out' });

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
        const progress = { value: 0 };
        const placeTrain = () => {
          const distance = progress.value * pathLength;
          const point = path.getPointAtLength(distance);
          const before = path.getPointAtLength(Math.max(0, distance - 2));
          const after = path.getPointAtLength(Math.min(pathLength, distance + 2));
          const angle = Math.atan2(after.y - before.y, after.x - before.x) * (180 / Math.PI);
          trainRef.current?.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle})`);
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

  return (
    <div className="public-site" style={{ '--amber': content.accentColor }}>
      {showIntro && <VehicleIntro onFinish={finishIntro} />}
      <a className="skip-link" href="#about">Skip to content</a>
      <header className="site-header">
        <div className="container">
          <nav className="nav" aria-label="Main">
            <a className="brand" href="#top">{content.siteName}</a>
            <ul className="nav-links">
              <li><a href="#about">About</a></li><li><a href="#topics">Sessions</a></li>
              <li><a href="#schedule">Schedule</a></li><li><a href="#venue">Venue</a></li>
              <li><a className="nav-pill" href={safeRegistrationUrl || '#venue'} target={safeRegistrationUrl ? '_blank' : undefined} rel={safeRegistrationUrl ? 'noopener noreferrer' : undefined}>Register</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-inner">
            <h1 className="hero-title" data-motion="glitch">{content.siteName}</h1>
            <div className="hero-grid">
              <div className="hero-copy" data-motion="fade">
                <p className="hero-tagline">{content.tagline}</p>
                <p className="hero-text">{content.heroDescription}</p>
                <ul className="chips"><li>{dateShort}</li><li>{content.venue}</li><li>{content.university}</li></ul>
                <div className="button-row"><a className="btn btn-primary" href="#topics">Explore the sessions</a><a className="btn btn-outline" href="#schedule">View schedule</a></div>
              </div>
              <div className="countdown-reveal" data-motion="fade"><CountdownCard content={content} now={now} /></div>
            </div>
          </div>
        </section>

        <section className="glance" aria-label="Event at a glance">
          <div className="container glance-grid">
            <div><p className="glance-label">Date</p><p className="glance-value">{dateShort}</p></div>
            <div><p className="glance-label">Time</p><p className="glance-value">{timeRange}</p></div>
            <div><p className="glance-label">Venue</p><p className="glance-value">{content.venue}</p></div>
            <div><p className="glance-label">Entry</p><p className="glance-value">{content.entry}</p></div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container stack-lg">
            <div className="split">
              <div className="stack"><p className="eyebrow">About the event</p><h2 className="section-title">{content.aboutTitle}</h2><p className="lead">{content.aboutDescription}</p></div>
              <div data-motion="morph"><EventTechIllustration /></div>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="topics">
          <div className="container stack-lg">
            <div className="stack section-head" data-motion="fade"><p className="eyebrow">Sessions</p><h2 className="section-title">{content.topicsTitle}</h2><p className="lead">{content.topicsDescription}</p></div>
            <div className="topic-grid" data-motion="cards">
              {content.topics.map((topic, index) => (
                <article className="card topic" key={topic.category + index}>
                  <p className="eyebrow">{topic.category}</p><h3 className="topic-title">{topic.title}</h3><p className="topic-text">{topic.description}</p>
                  <TopicMotif topic={topic} index={index} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section schedule-section" id="schedule">
          <div className="container stack-lg">
            <div className="schedule-heading" data-motion="fade">
              <div className="stack"><p className="eyebrow">The itinerary</p><h2 className="section-title">{content.scheduleTitle}</h2></div>
              <p className="lead">{dateShort} · {content.venue}<br />{content.scheduleDescription}</p>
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

        <section className="section takeaways-section" aria-labelledby="takeaways-title">
          <div className="container">
            <div className="takeaways-heading" data-motion="fade">
              <div className="stack"><p className="eyebrow eyebrow-light">Takeaways</p><h2 className="section-title section-title-light" id="takeaways-title">What you take away</h2></div>
              <p className="lead lead-light">Five practical ideas to carry into your next project.</p>
            </div>
            <ol className="takeaway-grid" data-motion="cards">
              {takeawayItems.map((item, index) => (
                <li className="takeaway-card" key={item.title}>
                  <span className="takeaway-number">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="takeaway-title">{item.title}</h3>
                  <p className="takeaway-description">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="venue">
          <div className="container stack-lg">
            <div className="stack section-head" data-motion="fade"><p className="eyebrow">Venue and details</p><h2 className="section-title">{content.venueTitle}</h2></div>
            <dl className="details" data-motion="cards">
              <div><dt>Date</dt><dd>{dateLong}</dd></div><div><dt>Time</dt><dd>{timeRange}</dd></div>
              <div><dt>Venue</dt><dd>{locationLine}</dd></div><div><dt>Fee</dt><dd>{content.entry}</dd></div>
            </dl>
            <div className="cta-panel" data-motion="morph">
              <div className="stack"><p className="cta-title">{content.ctaTitle}</p><p className="cta-text">{content.ctaDescription}</p></div>
              <div className="placeholders">
                {safeRegistrationUrl ? <a className="placeholder placeholder-amber" href={safeRegistrationUrl} target="_blank" rel="noopener noreferrer">Open registration form</a> : <p className="placeholder placeholder-amber">Registration form: [ADD REGISTRATION LINK]</p>}
                <p className="placeholder placeholder-sky">{content.contactDetails}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-grid">
            <section className="footer-column footer-brand-column" aria-label={`${content.siteName} and venue`}>
              <a className="footer-brand-lockup" href="#top" aria-label={`${content.siteName}, back to top`}>
                <span className="footer-brand-mark" aria-hidden="true">S</span>
                <span className="footer-brand-copy">
                  <strong>{content.siteName}</strong>
                  <small>CONNECTED FUTURE</small>
                </span>
              </a>
              <p className="footer-university">{content.university}</p>
              <p className="footer-address">{locationLine}</p>
            </section>

            <nav className="footer-column" aria-label="Footer quick links">
              <h2 className="footer-heading">Quick links</h2>
              <ul className="footer-links">
                <li><a href="#about">The experience</a></li>
                <li><a href="#topics">Tracks</a></li>
                <li><a href="#schedule">Schedule</a></li>
                <li><a href="#venue">Venue</a></li>
                <li><a href={safeRegistrationUrl || '#venue'} target={safeRegistrationUrl ? '_blank' : undefined} rel={safeRegistrationUrl ? 'noopener noreferrer' : undefined}>Get ticket <span aria-hidden="true">↗</span></a></li>
              </ul>
            </nav>

            <section className="footer-column" aria-labelledby="footer-contact-title">
              <h2 className="footer-heading" id="footer-contact-title">Contact team</h2>
              <div className="footer-contact-card">
                <h3>{content.university}</h3>
                <p className="footer-contact-label">Event venue</p>
                <p>{locationLine}</p>
                <div className="footer-contact-divider" />
                <p className="footer-contact-label">Questions</p>
                <p>{footerContactDetails}</p>
              </div>
            </section>

            <section className="footer-column footer-connect" aria-labelledby="footer-connect-title">
              <h2 className="footer-heading" id="footer-connect-title">Stay connected</h2>
              <p>Keep up with SYNCLINK sessions, event details, and connected-mobility ideas.</p>
              <a className="footer-connect-link" href="#schedule">Explore the schedule <span aria-hidden="true">↗</span></a>
              <a className="footer-connect-link" href="#top">Back to top <span aria-hidden="true">↑</span></a>
            </section>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} {content.siteName} · {content.university}</p>
            <p>{dateShort} · {timeRange}</p>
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
  const Control = field.type === 'textarea' ? 'textarea' : 'input';
  return (
    <div className={`field${field.type === 'textarea' ? ' field-full' : ''}`}>
      <label htmlFor={id}>{field.label}</label>
      <Control
        id={id}
        type={field.type === 'textarea' ? undefined : field.type}
        maxLength={field.maxLength}
        value={value}
        onChange={(event) => onChange(path, event.target.value)}
        placeholder={field.type === 'url' ? 'https://example.com/register' : undefined}
        aria-label={field.type === 'color' ? field.label : undefined}
      />
      {field.key === 'registrationUrl' && <span className="field-hint">Use a complete http:// or https:// link.</span>}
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
          <p className="auth-warning">
            Browser-only lock, not server-side security. This browser’s local storage and website content remain accessible to someone with access to this device.
          </p>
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
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);

  async function login(username, password) {
    if (!await verifyAdminCredentials(username, password)) {
      throw new Error('Username or password is incorrect.');
    }
    setIsAuthenticated(true);
  }

  async function createAccount(username, password) {
    const savedCredentials = await saveAdminCredentials(username, password);
    setCredentials(savedCredentials);
    setIsAuthenticated(true);
  }

  async function changePassword(currentPassword, newPassword) {
    if (!credentials || !await verifyAdminCredentials(credentials.username, currentPassword)) {
      throw new Error('Current password is incorrect.');
    }
    const updatedCredentials = await saveAdminCredentials(credentials.username, newPassword);
    setCredentials(updatedCredentials);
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
        onChangePassword={() => setShowPasswordDialog(true)}
        onLock={() => setIsAuthenticated(false)}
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

function AdminPanel({ onChangePassword, onLock }) {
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

  function save() {
    try {
      validateContent(content);
      const savedContent = saveContent(content);
      savedContentRef.current = JSON.stringify(savedContent);
      setContent(savedContent);
      setStorageError('');
      showStatus('Changes saved. Open the public website in this browser to see them.');
    } catch (error) {
      showStatus(error.message || 'Could not save your changes.', true);
      console.error('Could not save SYNCLINK website content:', error);
    }
  }

  function reset() {
    if (!window.confirm('Reset all website content to its original settings?')) return;
    try {
      const defaultContent = resetContent();
      savedContentRef.current = JSON.stringify(defaultContent);
      setContent(defaultContent);
      setStorageError('');
      showStatus('Website content has been reset to the original settings.');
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
            <a className={`side-link${activeSection === 'venue-fields' ? ' is-active' : ''}`} aria-current={activeSection === 'venue-fields' ? 'location' : undefined} href="#venue-fields"><span className="nav-icon">↗</span> Venue &amp; links</a>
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
