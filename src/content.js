export const STORAGE_KEY = 'synclink-site-content';

export const DEFAULT_CONTENT = {
  siteName: 'SYNCLINK',
  tagline: 'Synchronizing the Connected Future',
  heroDescription: 'How vehicles see, sense and talk to each other. Expert sessions, hands-on activities and interactive experiences, with no registration fee.',
  eventDate: '2026-12-15',
  venue: 'Aryabhatt Auditorium',
  university: 'Silver Oak University',
  entry: 'No registration fee',
  aboutTitle: 'Learn it. Explore it. Experience it.',
  aboutDescription: 'SYNCLINK looks at the technologies behind intelligent, connected vehicles. You hear from experts, work through guided activities and try the technology yourself.',
  topicsTitle: 'Four topics on how vehicles see, sense and communicate',
  topicsDescription: 'Each topic starts from the basics, so you do not need prior experience in vehicular technology.',
  topics: [
    { category: 'Vision', title: 'Computer Vision for Smart Vehicles', description: 'How computers identify cars, pedestrians and traffic signs in images.' },
    { category: 'Traffic', title: 'Smart Traffic Management', description: 'How simple rules can control traffic lights and reduce waiting times.' },
    { category: 'Sensing', title: 'Sensors & Smart Vehicle Systems', description: 'How parking sensors detect obstacles and trigger alerts.' },
    { category: 'Communication', title: 'Connected Vehicles & Communication Basics', description: 'How vehicles communicate with each other by sending messages such as “Obstacle Ahead.”' }
  ],
  scheduleTitle: 'Plan your day',
  scheduleDescription: 'The schedule is tentative and may be updated during final planning.',
  schedule: [
    { start: '09:30', end: '10:00', category: 'Registration', title: 'Registration', description: 'Check in, collect your badge, and get set for the day.' },
    { start: '10:00', end: '10:15', category: 'Welcome', title: 'Opening & Welcome', description: 'Welcome, event overview, and a look at the day ahead.' },
    { start: '10:15', end: '11:30', category: 'Learn', title: 'Technical Session 1', description: 'Discover computer vision and smarter traffic systems.' },
    { start: '11:30', end: '12:45', category: 'Learn', title: 'Technical Session 2', description: 'Explore vehicle sensors and connected-car communication.' },
    { start: '12:45', end: '13:45', category: 'Break', title: 'Lunch Break', description: 'Take a break and connect with other attendees.' },
    { start: '13:45', end: '15:15', category: 'Explore', title: 'Hands-on Activities', description: 'Try guided activities and put the technology into practice.' },
    { start: '15:15', end: '16:30', category: 'Experience', title: 'Interactive Experiences', description: 'Get involved with demonstrations and practical experiences.' },
    { start: '16:30', end: '17:30', category: 'Ceremony', title: 'Valedictory & Certificates', description: 'Closing remarks, feedback, and certificate distribution.' },
    { start: '17:30', end: '', category: 'Closing', title: 'Event Ends', description: 'Thanks for being part of SYNCLINK.' }
  ],
  venueTitle: 'Join us on 15 December',
  ctaTitle: 'Free to attend',
  ctaDescription: 'Certificates are handed out at the valedictory session at 4:30 PM.',
  registrationUrl: '',
  contactDetails: 'Questions: [ADD CONTACT EMAIL OR PHONE]',
  accentColor: '#2878A5'
};

export const CONTENT_GROUPS = [
  {
    id: 'event-fields',
    title: 'Event details',
    description: 'Update the event information shown across the website.',
    fields: [
      { key: 'siteName', label: 'Website name', type: 'text', maxLength: 32 },
      { key: 'tagline', label: 'Tagline', type: 'text', maxLength: 100 },
      { key: 'heroDescription', label: 'Homepage introduction', type: 'textarea', maxLength: 300 },
      { key: 'eventDate', label: 'Event date', type: 'date' },
      { key: 'venue', label: 'Venue', type: 'text', maxLength: 100 },
      { key: 'university', label: 'Organization', type: 'text', maxLength: 100 },
      { key: 'entry', label: 'Entry information', type: 'text', maxLength: 100 }
    ]
  },
  {
    id: 'about-fields',
    title: 'About section',
    description: 'Shape the introduction to your event.',
    fields: [
      { key: 'aboutTitle', label: 'Section heading', type: 'text', maxLength: 100 },
      { key: 'aboutDescription', label: 'Description', type: 'textarea', maxLength: 500 }
    ]
  },
  {
    id: 'topic-fields',
    title: 'Sessions',
    description: 'Edit the sessions displayed on the homepage.',
    fields: [
      { key: 'topicsTitle', label: 'Section heading', type: 'text', maxLength: 120 },
      { key: 'topicsDescription', label: 'Section introduction', type: 'textarea', maxLength: 300 }
    ],
    collection: 'topics',
    itemFields: [
      { key: 'category', label: 'Category', type: 'text', maxLength: 40 },
      { key: 'title', label: 'Session title', type: 'text', maxLength: 100 },
      { key: 'description', label: 'Description', type: 'textarea', maxLength: 300 }
    ]
  },
  {
    id: 'schedule-fields',
    title: 'Schedule',
    description: 'Edit the itinerary displayed on the homepage.',
    fields: [
      { key: 'scheduleTitle', label: 'Section heading', type: 'text', maxLength: 100 },
      { key: 'scheduleDescription', label: 'Schedule note', type: 'textarea', maxLength: 300 }
    ],
    collection: 'schedule',
    itemFields: [
      { key: 'start', label: 'Start time', type: 'time' },
      { key: 'end', label: 'End time', type: 'time', optional: true },
      { key: 'category', label: 'Category', type: 'text', maxLength: 40 },
      { key: 'title', label: 'Activity', type: 'text', maxLength: 100 },
      { key: 'description', label: 'Description', type: 'textarea', maxLength: 300 }
    ]
  },
  {
    id: 'venue-fields',
    title: 'Venue and registration',
    description: 'Update the location, registration link, and contact details.',
    fields: [
      { key: 'venueTitle', label: 'Venue section heading', type: 'text', maxLength: 100 },
      { key: 'ctaTitle', label: 'Registration callout', type: 'text', maxLength: 80 },
      { key: 'ctaDescription', label: 'Registration information', type: 'textarea', maxLength: 300 },
      { key: 'registrationUrl', label: 'Registration URL', type: 'url', maxLength: 300 },
      { key: 'contactDetails', label: 'Contact information', type: 'text', maxLength: 160 },
      { key: 'accentColor', label: 'Website accent color', type: 'color' }
    ]
  }
];

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function parseLegacyTimeRange(value, fallback) {
  const range = value.match(/^(\d{1,2})(?::(\d{2}))?(?:\s*(AM|PM))?\s*[–-]\s*(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i);
  const single = value.match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i);
  const to24Hour = (hourText, minuteText, meridiem) => {
    let hour = Number(hourText);
    if (meridiem?.toUpperCase() === 'AM' && hour === 12) hour = 0;
    if (meridiem?.toUpperCase() === 'PM' && hour !== 12) hour += 12;
    return `${String(hour).padStart(2, '0')}:${minuteText || '00'}`;
  };

  if (range) {
    const endMeridiem = range[6].toUpperCase();
    return {
      start: to24Hour(range[1], range[2], range[3] || endMeridiem),
      end: to24Hour(range[4], range[5], endMeridiem)
    };
  }
  if (single) return { start: to24Hour(single[1], single[2], single[3]), end: '' };
  return fallback;
}

function inferLegacyScheduleCategory(title) {
  const text = String(title || '').toLowerCase();
  if (/lunch|break|meal|refreshment/.test(text)) return 'Break';
  if (/hands-on|activity|workshop|practical|explore/.test(text)) return 'Explore';
  if (/interactive|experience|demo|demonstration/.test(text)) return 'Experience';
  if (/session|technical|lecture|vision|traffic|sensor|communication/.test(text)) return 'Learn';
  if (/valedictory|certificate|closing|thank/.test(text)) return 'Ceremony';
  if (/welcome|opening|registration|check-in/.test(text)) return 'Welcome';
  if (/ends|end of|concludes/.test(text)) return 'Closing';
  return 'General';
}

function normalize(saved) {
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) {
    throw new Error('Saved website content must be an object.');
  }

  const result = clone(DEFAULT_CONTENT);
  Object.keys(DEFAULT_CONTENT).forEach((key) => {
    if (Array.isArray(DEFAULT_CONTENT[key])) {
      if (saved[key] === undefined) return;
      if (!Array.isArray(saved[key]) || saved[key].length !== DEFAULT_CONTENT[key].length) {
        throw new Error(`Saved ${key} content has an unexpected format.`);
      }
      result[key] = DEFAULT_CONTENT[key].map((item, index) => {
        let savedItem = saved[key][index];
        if (!savedItem || typeof savedItem !== 'object' || Array.isArray(savedItem)) {
          throw new Error(`Saved ${key} item has an unexpected format.`);
        }
        if (key === 'schedule' && typeof savedItem.start !== 'string' && typeof savedItem.time === 'string') {
          savedItem = { ...savedItem, ...parseLegacyTimeRange(savedItem.time, item) };
        }
        Object.keys(item).forEach((itemKey) => {
          if (typeof savedItem[itemKey] !== 'string' && key === 'schedule' && itemKey === 'category') {
            item[itemKey] = inferLegacyScheduleCategory(savedItem.title || item.title);
          } else if (typeof savedItem[itemKey] !== 'string') {
            throw new Error(`Saved ${key} content is missing ${itemKey}.`);
          } else {
            item[itemKey] = savedItem[itemKey];
          }
        });
        return item;
      });
    } else if (saved[key] !== undefined) {
      if (typeof saved[key] !== 'string') throw new Error(`Saved ${key} content must be text.`);
      result[key] = saved[key];
    }
  });
  return result;
}

export function loadContent() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return { content: raw ? normalize(JSON.parse(raw)) : clone(DEFAULT_CONTENT), error: '' };
  } catch (error) {
    console.error('Could not load saved SYNCLINK website content:', error);
    return { content: clone(DEFAULT_CONTENT), error: error.message || 'Browser storage is unavailable.' };
  }
}

export function saveContent(content) {
  const normalized = normalize(content);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  return normalized;
}

export function resetContent() {
  window.localStorage.removeItem(STORAGE_KEY);
  return clone(DEFAULT_CONTENT);
}

export function formatDate(date, longFormat = false) {
  const [year, month, day] = date.split('-').map(Number);
  const value = new Date(Date.UTC(year, month - 1, day, 12));
  return new Intl.DateTimeFormat('en-GB', longFormat
    ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }
    : { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(value);
}

export function formatClock(time, includeMeridiem = true) {
  const [hourText, minute] = time.split(':');
  const hour = Number(hourText);
  const clock = `${hour % 12 || 12}${minute === '00' ? '' : `:${minute}`}`;
  if (!includeMeridiem) return clock;
  return `${clock} ${hour < 12 ? 'AM' : 'PM'}`;
}

export function formatTimeRange(start, end) {
  if (!end) return formatClock(start);
  const startMeridiem = Number(start.slice(0, 2)) < 12 ? 'AM' : 'PM';
  const endMeridiem = Number(end.slice(0, 2)) < 12 ? 'AM' : 'PM';
  if (startMeridiem === endMeridiem) {
    return `${formatClock(start, false)} – ${formatClock(end, false)} ${endMeridiem}`;
  }
  return `${formatClock(start)} – ${formatClock(end)}`;
}

export function getEventTimestamp(date, time) {
  return new Date(`${date}T${time}:00+05:30`).getTime();
}

export function getScheduleTimestamp(date, time) {
  return getEventTimestamp(date, time);
}
