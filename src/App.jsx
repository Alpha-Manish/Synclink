import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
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

const takeawayItems = [
  {
    title: 'See the road through AI',
    description: 'Recognize cars, pedestrians, and traffic signs with computer vision.'
  },
  {
    title: 'Manage smarter traffic',
    description: 'Use simple rules to control traffic lights and reduce waiting times.'
  },
  {
    title: 'Understand vehicle sensors',
    description: 'Learn how sensors detect nearby obstacles and trigger alerts.'
  },
  {
    title: 'Connect vehicles',
    description: 'See how vehicles share useful messages such as “Obstacle Ahead.”'
  },
  {
    title: 'Explore future possibilities',
    description: 'Find ideas for research, innovation, and teamwork across disciplines.'
  }
];
const routeDurationSeconds = 50;
gsap.registerPlugin(MotionPathPlugin, ScrollTrigger);

function getTopicKind(topic, index) {
  const text = `${topic?.category || ''} ${topic?.title || ''}`.toLowerCase();
  if (/vision|image|camera|computer/.test(text)) return 'vision';
  if (/traffic|road|signal|light/.test(text)) return 'traffic';
  if (/sensor|sensing|parking|obstacle/.test(text)) return 'sensing';
  if (/communication|connected|vehicle|network|message/.test(text)) return 'communication';
  return ['vision', 'traffic', 'sensing', 'communication'][index] || 'communication';
}

const topicImages = {
  vision: {
    url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=960&q=80',
    description: 'Electronic camera and computer hardware used for visual recognition.'
  },
  traffic: {
    url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=960&q=80',
    description: 'Urban street illustrating traffic flow and road management.'
  },
  sensing: {
    url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=960&q=80',
    description: 'Engineer working with sensing and measurement technology.'
  },
  communication: {
    url: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=960&q=80',
    description: 'Modern vehicle representing connected vehicle communication.'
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

function VehicleIllustration() {
  return (
    <figure className="illustration">
      <svg viewBox="0 0 560 240" role="img" aria-label="One vehicle sends an Obstacle Ahead message to the vehicle behind it">
        <rect x="0" y="150" width="560" height="70" rx="6" fill="#12334B" />
        <line x1="0" y1="188" x2="560" y2="188" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="24 18" opacity=".8" />
        <g transform="translate(30 0)">
          <rect x="0" y="118" width="120" height="32" rx="8" fill="#2878A5" />
          <rect x="24" y="96" width="68" height="26" rx="7" fill="#2878A5" />
          <rect x="32" y="102" width="52" height="14" rx="3" fill="#0A2235" opacity=".7" />
          <circle cx="26" cy="152" r="11" fill="#0A2235" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="94" cy="152" r="11" fill="#0A2235" stroke="#FFFFFF" strokeWidth="3" />
        </g>
        <g transform="translate(230 0)">
          <rect x="0" y="118" width="120" height="32" rx="8" fill="#FFFFFF" />
          <rect x="24" y="96" width="68" height="26" rx="7" fill="#FFFFFF" />
          <rect x="32" y="102" width="52" height="14" rx="3" fill="#0A2235" opacity=".7" />
          <circle cx="26" cy="152" r="11" fill="#0A2235" stroke="#2878A5" strokeWidth="3" />
          <circle cx="94" cy="152" r="11" fill="#0A2235" stroke="#2878A5" strokeWidth="3" />
        </g>
        <rect x="474" y="150" width="6" height="14" fill="#EAF4FB" />
        <rect x="524" y="150" width="6" height="14" fill="#EAF4FB" />
        <rect x="470" y="126" width="64" height="24" fill="#2878A5" />
        <rect x="488" y="126" width="8" height="24" fill="#0A2235" />
        <rect x="508" y="126" width="8" height="24" fill="#0A2235" />
        <path d="M 218 124 A 14 14 0 0 0 218 144" fill="none" stroke="#2878A5" strokeWidth="3" strokeLinecap="round" />
        <path d="M 208 116 A 26 26 0 0 0 208 152" fill="none" stroke="#2878A5" strokeWidth="3" strokeLinecap="round" />
        <path d="M 198 108 A 38 38 0 0 0 198 160" fill="none" stroke="#2878A5" strokeWidth="3" strokeLinecap="round" />
        <line x1="208" y1="80" x2="208" y2="98" stroke="#2878A5" strokeWidth="2" strokeDasharray="3 4" />
        <polygon points="200,66 216,66 208,78" fill="#2878A5" />
        <rect x="120" y="30" width="176" height="36" rx="6" fill="#2878A5" />
        <text x="208" y="53" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="14" fontWeight="600" letterSpacing="1.1" fill="#0A2235">OBSTACLE AHEAD</text>
      </svg>
      <figcaption>Vehicle A warns the vehicle behind it</figcaption>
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

function ScheduleTrack({ items, refs, svgRef, pathRef, trainRef, selectedIndex, activeIndex }) {
  return (
    <div className="timeline-viewport" tabIndex="0" aria-label="Event schedule. Scroll horizontally to explore each stop.">
      <div className="timeline-track">
        <svg ref={svgRef} className="road-route" viewBox="0 0 1000 660" preserveAspectRatio="none" aria-hidden="true">
          <path ref={pathRef} id="schedule-road-path" className="road-edge" d="M 167 180 H 833 C 960 180 960 400 833 400 H 167 C 40 400 40 620 167 620 H 833" />
          <path className="road-surface" d="M 167 180 H 833 C 960 180 960 400 833 400 H 167 C 40 400 40 620 167 620 H 833" />
          <path className="road-centerline" d="M 167 180 H 833 C 960 180 960 400 833 400 H 167 C 40 400 40 620 167 620 H 833" />
          <g ref={trainRef} className="schedule-train" aria-hidden="true">
            <g className="train-sprite">
              <path d="M-78 -17h25v25h-25z" fill="url(#train-side)" stroke="#D4E8F5" strokeWidth="1.5" />
              <path d="M-75 -14h18v8h-18z" fill="#D4E8F5" />
              <path d="M-49 -20h27v28h-27z" fill="url(#train-side)" stroke="#D4E8F5" strokeWidth="1.5" />
              <path d="M-46 -17h20v9h-20z" fill="#D4E8F5" />
              <path d="M-25 -22h35q5 0 8 5l8 13v12h-52z" fill="url(#train-front)" stroke="#FFFFFF" strokeWidth="1.5" />
              <path d="M-20 -18h14v10h-14zm18 0h11q3 0 5 4l4 6H-2z" fill="#D4E8F5" />
              <path d="M10 -4h11v12H10z" fill="#FFCF70" />
              <path d="M-81 9h107" stroke="#0A2235" strokeWidth="3" />
              <circle cx="-69" cy="12" r="5" fill="#0A2235" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="-43" cy="12" r="5" fill="#0A2235" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="-15" cy="12" r="5" fill="#0A2235" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="8" cy="12" r="5" fill="#0A2235" stroke="#FFFFFF" strokeWidth="1.5" />
              <path d="M-75 -17v25m29-28v28" stroke="#FFFFFF" strokeWidth="1" opacity=".55" />
            </g>
            <defs>
              <linearGradient id="train-side" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#52A2CF" />
                <stop offset="1" stopColor="#155175" />
              </linearGradient>
              <linearGradient id="train-front" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#7DC7EA" />
                <stop offset="1" stopColor="#2878A5" />
              </linearGradient>
            </defs>
          </g>
          <g className="game-car" filter="drop-shadow(0 4px 5px rgba(10, 34, 53, .65))">
            <CarSprite />
            <animateMotion className="game-car-motion" dur={`${routeDurationSeconds}s`} repeatCount="indefinite" rotate="auto">
              <mpath href="#schedule-road-path" />
            </animateMotion>
          </g>
          <g className="game-car-static" transform="translate(167 180)">
            <CarSprite />
          </g>
        </svg>
        <ol className="schedule-track">
          {items.map((item, index) => {
            const row = Math.floor(index / 3) + 1;
            const column = row % 2 ? (index % 3) + 1 : 3 - (index % 3);
            const scheduleKind = getScheduleKind(item);
            const badge = scheduleKind.label ? [scheduleKind.label, scheduleKind.badge] : null;
            const isActive = activeIndex === index;
            const isCarStop = selectedIndex === index;
            return (
              <li
                className={`slot ${scheduleKind.className}${isActive ? ' is-now' : ''}${isCarStop ? ' is-car-stop' : ''}`}
                key={item.title + index}
                ref={(element) => { refs.current[index] = element; }}
                style={{ gridRow: row, gridColumn: column }}
                aria-current={isActive ? 'step' : undefined}
                tabIndex="0"
              >
                <article className="stop-card">
                  <div className="stop-card-meta">
                    <span className={`checkpoint-label${isCarStop ? ' is-car-at-stop' : ''}`}>{isCarStop ? 'CAR AT ' : ''}STOP {String(index + 1).padStart(2, '0')}</span>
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

function CarSprite() {
  return (
    <g className="car-sprite">
      <path d="M-29 -9h6l5-8q2-3 6-3h22q5 0 8 4l6 8h5q5 0 5 5v9h-5a7 7 0 0 0-14 0h-26a7 7 0 0 0-14 0h-4v-9q0-6 5-6z" fill="#2878A5" stroke="#EAF4FB" strokeWidth="2" />
      <path d="M-14 -16h10v9h-16l4-7q1-2 2-2zm14 0h9q3 0 5 3l4 6H0z" fill="#EAF4FB" />
      <path d="M-28 2h55" stroke="#0A2235" strokeWidth="2" opacity=".7" />
      <circle cx="-17" cy="7" r="5" fill="#0A2235" stroke="#EAF4FB" strokeWidth="1.5" />
      <circle cx="17" cy="7" r="5" fill="#0A2235" stroke="#EAF4FB" strokeWidth="1.5" />
      <circle cx="-17" cy="7" r="1.5" fill="#FFFFFF" />
      <circle cx="17" cy="7" r="1.5" fill="#FFFFFF" />
    </g>
  );
}

function PublicSite({ content }) {
  const [now, setNow] = useState(Date.now());
  const [carStopIndex, setCarStopIndex] = useState(0);
  const [showIntro, setShowIntro] = useState(() => !(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false));
  const stopRefs = useRef([]);
  const routeSvgRef = useRef(null);
  const routePathRef = useRef(null);
  const trainRef = useRef(null);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const startTime = content.schedule[0].start;
  const endTime = content.schedule[7].end;
  const activeIndex = content.schedule.findIndex((item) => item.end && now >= getScheduleTimestamp(content.eventDate, item.start) && now < getScheduleTimestamp(content.eventDate, item.end));
  const selectedIndex = carStopIndex;
  const timeRange = `${formatClock(startTime)} to ${formatClock(endTime)}`;
  const locationLine = `${content.venue}, ${content.university}`;
  const dateShort = formatDate(content.eventDate);
  const dateLong = formatDate(content.eventDate, true);
  const finishIntro = useCallback(() => setShowIntro(false), []);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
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
        gsap.to(trainRef.current, {
          motionPath: {
            path: routePathRef.current,
            align: routePathRef.current,
            alignOrigin: [0.5, 0.5],
            autoRotate: true
          },
          ease: 'none',
          scrollTrigger: {
            trigger: '#schedule',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        });
      }
    });
    ScrollTrigger.refresh();
    return () => context.revert();
  }, [reducedMotion, showIntro]);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const svg = routeSvgRef.current;
    const path = routePathRef.current;
    if (!svg || !path) return undefined;

    const pathLength = path.getTotalLength();
    const updateCarStop = () => {
      const screenMatrix = svg.getScreenCTM();
      if (!screenMatrix) return;
      const svgPoint = svg.createSVGPoint();
      const elapsed = ((svg.getCurrentTime() % routeDurationSeconds) + routeDurationSeconds) % routeDurationSeconds;
      const carPoint = path.getPointAtLength((elapsed / routeDurationSeconds) * pathLength);
      let closestIndex = -1;
      let closestDistance = Infinity;

      stopRefs.current.slice(0, content.schedule.length).forEach((stop, index) => {
        const marker = stop?.querySelector('.stop-dot');
        if (!marker) return;
        const markerRect = marker.getBoundingClientRect();
        svgPoint.x = (markerRect.left + markerRect.right) / 2;
        svgPoint.y = (markerRect.top + markerRect.bottom) / 2;
        const markerPoint = svgPoint.matrixTransform(screenMatrix.inverse());
        const distance = Math.hypot(carPoint.x - markerPoint.x, carPoint.y - markerPoint.y);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      if (closestDistance <= 64 && closestIndex >= 0) {
        setCarStopIndex((currentIndex) => currentIndex === closestIndex ? currentIndex : closestIndex);
      }
    };

    updateCarStop();
    const timer = window.setInterval(updateCarStop, 100);
    return () => window.clearInterval(timer);
  }, [content.schedule.length, reducedMotion]);

  useEffect(() => {
    if (selectedIndex < 0) return;
    const stop = stopRefs.current[selectedIndex];
    const lane = stop?.closest('.timeline-viewport');
    if (!lane) return;

    const laneRect = lane.getBoundingClientRect();
    const stopRect = stop.getBoundingClientRect();
    const center = stopRect.left - laneRect.left + lane.scrollLeft + stopRect.width / 2;
    const left = Math.max(0, Math.min(center - lane.clientWidth / 2, lane.scrollWidth - lane.clientWidth));
    lane.scrollTo({ left, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [selectedIndex, reducedMotion]);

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
              <div data-motion="morph"><VehicleIllustration /></div>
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
                refs={stopRefs}
                svgRef={routeSvgRef}
                pathRef={routePathRef}
            trainRef={trainRef}
                selectedIndex={selectedIndex}
                activeIndex={activeIndex}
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
          <div className="footer-top">
            <div className="stack-sm"><p className="footer-brand">{content.siteName}</p><p className="footer-tagline">{content.tagline}</p></div>
            <ul className="footer-links">
              <li><a href="#about">About</a></li><li><a href="#topics">Sessions</a></li><li><a href="#schedule">Schedule</a></li>
              <li><a href="#venue">Venue</a></li><li><a href="admin.html">Website editor</a></li><li><a href="#top">Back to top</a></li>
            </ul>
          </div>
          <div className="footer-bottom"><p>{locationLine}</p><p>{dateShort} · {timeRange}</p></div>
        </div>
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

function AdminPanel() {
  const [initialLoad] = useState(loadContent);
  const [content, setContent] = useState(initialLoad.content);
  const [status, setStatus] = useState('');
  const [isError, setIsError] = useState(false);
  const [storageError, setStorageError] = useState(initialLoad.error);

  useEffect(() => { document.title = `Website editor · ${content.siteName}`; }, [content.siteName]);

  function updateField(path, value) {
    const parts = path.split('.');
    setContent((current) => {
      const updated = JSON.parse(JSON.stringify(current));
      if (parts.length === 1) {
        updated[parts[0]] = value;
      } else {
        updated[parts[0]][Number(parts[1])][parts[2]] = value;
      }
      return updated;
    });
  }

  function showStatus(message, error = false) {
    setStatus(message);
    setIsError(error);
  }

  function save() {
    try {
      validateContent(content);
      saveContent(content);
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
      setContent(resetContent());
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
            <a className="side-link is-active" href="#overview"><span className="nav-icon">◫</span> Overview</a>
            <a className="side-link" href="#event-fields"><span className="nav-icon">◷</span> Event details</a>
            <a className="side-link" href="#about-fields"><span className="nav-icon">▤</span> About</a>
            <a className="side-link" href="#topic-fields"><span className="nav-icon">◇</span> Sessions</a>
            <a className="side-link" href="#schedule-fields"><span className="nav-icon">≋</span> Schedule</a>
            <a className="side-link" href="#venue-fields"><span className="nav-icon">↗</span> Venue &amp; links</a>
          </nav>
          <div className="sidebar-bottom">
            <div className="storage-indicator"><span className="status-dot" />Browser storage</div>
            <p>Changes are saved on this device and browser.</p>
            <a className="back-link" href="index.html">← View live website</a>
          </div>
        </aside>
        <main className="admin-main">
          <header className="topbar"><div className="breadcrumbs">Workspace <span>/</span> Website editor</div><a className="topbar-link" href="index.html" target="_blank" rel="noopener noreferrer">Open website <span>↗</span></a></header>
          <div className="page-content">
            <section className="welcome" id="overview">
              <div><p className="eyebrow">YOUR EVENT, YOUR WAY</p><h1>Website editor<span className="title-period">.</span></h1><p className="welcome-copy">Update your event website. Your saved content appears on the public page in this browser.</p></div>
              <div className="welcome-actions"><button className="button button-quiet" onClick={reset} type="button">Reset changes</button><button className="button button-primary" onClick={save} type="button"><span>↥</span> Save changes</button></div>
            </section>
            {(status || storageError) && <p className={`notice is-visible${isError || storageError ? ' is-error' : ''}`} role="status" aria-live="polite">{storageError ? `Saved content could not be loaded: ${storageError}` : status}</p>}
            <section className="summary-grid" aria-label="Website overview">
              <article className="summary-card"><div className="summary-top"><span>WEBSITE STATUS</span><span className="summary-icon icon-green">↗</span></div><p className="summary-value"><span className="status-dot" /> Ready to edit</p><p className="summary-note">Edits are stored locally</p></article>
              <article className="summary-card"><div className="summary-top"><span>EVENT DATE</span><span className="summary-icon icon-gold">◷</span></div><p className="summary-value">{/^\d{4}-\d{2}-\d{2}$/.test(content.eventDate) ? formatDate(content.eventDate, false).replace(/^[A-Za-z]+,\s*/, '') : 'Choose a date'}</p><p className="summary-note">Event schedule</p></article>
              <article className="summary-card"><div className="summary-top"><span>SESSIONS</span><span className="summary-icon icon-blue">◇</span></div><p className="summary-value">04 <span className="summary-inline">featured</span></p><p className="summary-note">Edit titles and descriptions</p></article>
            </section>
            {CONTENT_GROUPS.map((group) => <AdminGroup key={group.id} group={group} content={content} onChange={updateField} />)}
            <footer className="page-footer"><span>SYNCLINK SITE STUDIO</span><span>Changes are only visible in this browser</span></footer>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function App({ page }) {
  if (page === 'admin') return <AdminPanel />;
  return <HomePage />;
}

function HomePage() {
  const [content] = useContent();
  return <PublicSite content={content} />;
}
