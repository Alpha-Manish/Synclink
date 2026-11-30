/* ==========================================================
   SYNCLINK – script
   1. Live countdown to the event start
   2. Highlights the schedule slot that is running ("Now")
   Times use the +05:30 (IST) offset written in the HTML data
   attributes, so they are correct for every visitor's timezone.
   ========================================================== */

(function () {
  'use strict';

  var card = document.querySelector('.countdown-card');
  if (!card) return;

  var startMs = new Date(card.getAttribute('data-start')).getTime();
  var endMs = new Date(card.getAttribute('data-end')).getTime();

  var heading = document.getElementById('cd-heading');
  var units = {
    days: card.querySelector('[data-unit="days"]'),
    hours: card.querySelector('[data-unit="hours"]'),
    minutes: card.querySelector('[data-unit="minutes"]'),
    seconds: card.querySelector('[data-unit="seconds"]')
  };
  var routeStops = Array.prototype.slice.call(document.querySelectorAll('.schedule-track .slot'));
  var lanes = Array.prototype.slice.call(document.querySelectorAll('.timeline-viewport[data-schedule-lane]'));
  var slots = document.querySelectorAll('.slot[data-start]');
  var previewIndex = 0;
  var previewPaused = false;
  var selectedStop = null;
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function updateCountdown(now) {
    var diff = startMs - now;
    var label = 'Event starts in';

    if (diff <= 0) {
      diff = 0;
      label = now < endMs ? 'Happening now' : 'Event concluded';
    }

    var total = Math.floor(diff / 1000);
    units.days.textContent = pad(Math.floor(total / 86400));
    units.hours.textContent = pad(Math.floor((total % 86400) / 3600));
    units.minutes.textContent = pad(Math.floor((total % 3600) / 60));
    units.seconds.textContent = pad(total % 60);
    heading.textContent = label;
  }

  function updateSchedule(now) {
    var activeStop = null;

    slots.forEach(function (slot) {
      var s = new Date(slot.getAttribute('data-start')).getTime();
      var e = new Date(slot.getAttribute('data-end')).getTime();
      var live = now >= s && now < e;
      var badge = slot.querySelector('.badge-now');

      slot.classList.toggle('is-now', live);
      if (badge) badge.hidden = !live;
      if (live) {
        activeStop = slot;
        slot.setAttribute('aria-current', 'step');
      } else {
        slot.removeAttribute('aria-current');
      }
    });

    if (!routeStops.length || !lanes.length) return;

    var targetStop = activeStop;
    if (now >= endMs) {
      targetStop = routeStops[routeStops.length - 1];
    } else if (now < startMs) {
      targetStop = routeStops[previewIndex] || routeStops[0];
    }

    routeStops.forEach(function (stop) {
      stop.classList.toggle('is-preview-stop', now < startMs && stop === targetStop);
    });

    if (targetStop) {
      if (targetStop !== selectedStop) {
        selectedStop = targetStop;
        scrollToStop(targetStop);
      }
      positionCar(targetStop);
    }
  }

  function scrollToStop(stop) {
    var lane = stop.closest('.timeline-viewport');
    if (!lane) return;

    var laneRect = lane.getBoundingClientRect();
    var stopRect = stop.getBoundingClientRect();
    var center = stopRect.left - laneRect.left + lane.scrollLeft + stopRect.width / 2;
    var left = Math.max(0, Math.min(center - lane.clientWidth / 2, lane.scrollWidth - lane.clientWidth));

    lane.scrollTo({ left: left, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  function positionCar(stop) {
    var lane = stop.closest('.timeline-viewport');
    var track = lane && lane.querySelector('.timeline-track');
    var marker = stop.querySelector('.stop-dot');
    if (!track || !marker) return;

    document.querySelectorAll('.timeline-track').forEach(function (item) {
      item.classList.toggle('is-driving', item === track);
    });

    var trackRect = track.getBoundingClientRect();
    var markerRect = marker.getBoundingClientRect();
    track.style.setProperty('--car-x', markerRect.left - trackRect.left + markerRect.width / 2 + 'px');
    track.style.setProperty('--car-y', markerRect.top - trackRect.top + markerRect.height / 2 + 'px');
  }

  function advancePreview() {
    if (previewPaused || Date.now() >= startMs || !routeStops.length) return;
    previewIndex = (previewIndex + 1) % routeStops.length;
    updateSchedule(Date.now());
  }

  function tick() {
    var now = Date.now();
    updateCountdown(now);
    updateSchedule(now);
  }

  tick();
  setInterval(tick, 1000);
  if (!reducedMotion) setInterval(advancePreview, 5000);

  lanes.forEach(function (lane) {
    lane.addEventListener('mouseenter', function () { previewPaused = true; });
    lane.addEventListener('mouseleave', function () { previewPaused = false; });
    lane.addEventListener('focusin', function () { previewPaused = true; });
    lane.addEventListener('focusout', function (event) {
      if (!lane.contains(event.relatedTarget)) previewPaused = false;
    });
  });
})();
