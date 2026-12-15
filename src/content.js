export const STORAGE_KEY = 'synclink-site-content';

export const DEFAULT_CONTENT = {
  siteName: 'SYNCLINK',
  tagline: 'Synchronizing the Connected Future',
  heroDescription: 'Explore IoT and robotics, edge AI, vehicular technology, and computer vision through expert-led sessions, practical activities, and interactive experiences.',
  eventDate: '2026-12-15',
  venue: 'Aryabhatt Auditorium',
  university: 'Silver Oak University',
  entry: 'No registration fee',
  aboutTitle: 'Explore intelligent systems. Build practical insight.',
  aboutDescription: 'SYNCLINK brings together connected devices, robotics, edge AI, vehicular technology, and computer vision. Hear from experts, explore real-world applications, and take part in practical activities.',
  topicsTitle: 'Four domains shaping an intelligent future',
  topicsDescription: 'Expert-led sessions and hands-on experiences explore connected devices, edge intelligence, vehicular technology, and computer vision.',
  topics: [
    { category: 'Domain 01', title: 'IoT & Robotics', description: 'Exploring connected devices, intelligent automation, robotics systems and their applications in modern industries and smart environments.', illustration: 'robotics' },
    { category: 'Domain 02', title: 'Edge AI', description: 'Understanding how artificial intelligence is deployed directly on edge devices, enabling real-time processing, intelligent decision-making and low-latency applications.', illustration: 'edge-ai' },
    { category: 'Domain 03', title: 'Vehicular Technology', description: 'Exploring intelligent mobility, connected vehicles, ADAS, V2X wireless networks and their role in smart transportation infrastructure.', illustration: 'aerospace' },
    { category: 'Domain 04', title: 'Computer Vision', description: 'Understanding how machines interpret and analyse visual information through image processing, object detection, recognition and real-world vision-based applications.', illustration: 'vision' }
  ],
  scheduleTitle: 'Plan your day',
  scheduleDescription: 'The schedule is tentative and may be updated during final planning.',
  schedule: [
    { start: '09:00', end: '10:00', category: 'Registration', title: 'Registration', description: 'Check in, collect your badge, and get set for the day.' },
    { start: '10:10', end: '10:25', category: 'Welcome', title: 'Inauguration', description: 'Welcome, event overview, and a look at the day ahead.' },
    { start: '10:30', end: '11:30', category: 'Learn', title: 'Session 1', description: 'AI-Driven Spectrum and Resource Management in 6G Vehicular Networks.' },
    { start: '11:30', end: '12:30', category: 'Explore', title: 'Hands-On 1', description: 'Edge AI — deploying real-time intelligence at the edge.' },
    { start: '12:30', end: '13:30', category: 'Break', title: 'Break', description: 'Take a break and connect with other attendees.' },
    { start: '13:30', end: '14:30', category: 'Explore', title: 'Hands-On 2', description: 'Computer Vision — practical object detection and perception.' },
    { start: '14:30', end: '15:30', category: 'Learn', title: 'Session 2', description: 'IoT & Robotics — connected devices and intelligent automation.' },
    { start: '15:30', end: '16:30', category: 'Learn', title: 'Session 3', description: 'Vehicular Technology — intelligent mobility and connected vehicles.' },
    { start: '16:30', end: '', category: 'Closing', title: 'Event Conclusion', description: 'Closing remarks, feedback, and event conclusion.' }
  ],
  venueTitle: 'Join us on 15 December',
  ctaTitle: 'Free to attend',
  ctaDescription: 'Certificates are handed out at the valedictory session at 4:30 PM.',
  registrationUrl: 'https://forms.gle/egs16NVZBbAdvLpP6',
  contactDetails: 'Questions: [ADD CONTACT EMAIL OR PHONE]',
  rishiName: 'Rishi Amrutiya',
  rishiPhone: '+91 63524 74784',
  princeName: 'Prince Sabalpara',
  princePhone: '+91 87801 97250',
  linkedinUrl: 'https://www.linkedin.com/company/ieee-silveroakuni/',
  instagramUrl: 'https://www.instagram.com/ieee_silveroakuni?evlk=MTQ1dmd0ZHd3YjA2bg==',
  xUrl: 'https://x.com/IEEE_SilverOak',
  venueUrl: 'https://www.google.com/maps/search/?api=1&query=Silver+Oak+University+Ahmedabad+Gujarat',
  venueMapUrl: 'https://maps.google.com/maps?q=Silver%20Oak%20University%2C%20Gota%2C%20Ahmedabad%2C%20Gujarat%20382481&t=&z=15&ie=UTF8&iwloc=&output=embed',
  venueAddress: '352/353, Silver Oak University, 370/371, near Bhavik Publication, Gota, Ahmedabad, Gujarat 382481',
  speakersTitle: 'Meet our experts',
  speakersDescription: 'Industry practitioners and academic researchers leading sessions across IoT & Robotics, Edge AI, Vehicular Technology, and 6G connected mobility.',
  speakers: [
    {
      name: 'Dr. Mani Shekhar Gupta',
      role: 'IEEE Senior Member · Fellow IETE · Assistant Professor, Adani University',
      topic: '6G Vehicular Networks',
      image: '/assets/images/speaker-mani-gupta.jpg',
      bio: 'AI-Driven Spectrum and Resource Management in 6G Vehicular Networks.'
    },
    {
      name: 'Mr. Chintan Patel',
      role: 'Academic Associate, Indian Institute of Management, Ahmedabad',
      topic: 'Edge AI',
      image: '/assets/images/speaker-chintan-patel.jpg',
      bio: 'Deploying real-time intelligence and low-latency AI at the edge.'
    },
    {
      name: 'Mr. Dharm Patel & Mr. Vinit Dodiya',
      role: 'IoT & Robotics Speakers',
      topic: 'IoT & Robotics',
      image: '/assets/images/speaker-dharm-vinit.jpg',
      bio: 'Building autonomous robotics systems and connected IoT hardware.'
    },
    {
      name: 'Dr. Manan Pathak',
      role: 'Senior Manager, Gujarat Energy Research & Management Institute',
      topic: 'Vehicular Technology',
      image: '/assets/images/speaker-manan-pathak.jpg',
      bio: 'Advancing intelligent mobility, clean transport, and vehicular systems.'
    }
  ],
  faqsTitle: 'Frequently asked questions',
  faqsDescription: 'Everything you need to know before arriving at Silver Oak University.',
  faqs: [
    {
      question: 'Who can attend SYNCLINK 2026?',
      answer: 'SYNCLINK is open to engineering students, IEEE members, researchers, and technology enthusiasts interested in vehicular technology, IoT, edge AI, wireless communication, and computer vision.'
    },
    {
      question: 'Is there any registration fee?',
      answer: 'No, attendance is free. Register online using the Register button in the navigation bar to reserve your seat at Aryabhatt Auditorium.'
    },
    {
      question: 'Will participants receive certificates or digital badges?',
      answer: 'Yes. Certificates are distributed during the valedictory session at 4:30 PM, and digital event badges will be unlocked in the Event Badges section.'
    },
    {
      question: 'What should I bring on the event day?',
      answer: 'Please carry your college/institution ID card and your registration confirmation. A notebook or laptop is optional for the afternoon hands-on activities.'
    },
    {
      question: 'Where is the venue located?',
      answer: 'Aryabhatt Auditorium, 5th Floor, EB-Block, Silver Oak University, near Bhavik Publication, Gota, Ahmedabad, Gujarat 382481.'
    }
  ],
  heroImageUrl: '/assets/images/hero-poster-mobility.jpg',
  badgeAccess: 'closed',
  badgeUrl: '',
  accentColor: '#1C4B78'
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
      { key: 'entry', label: 'Entry information', type: 'text', maxLength: 100 },
      { key: 'heroImageUrl', label: 'Hero background image URL', type: 'text', maxLength: 300 }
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
      { key: 'description', label: 'Description', type: 'textarea', maxLength: 300 },
      {
        key: 'illustration',
        label: 'Vector illustration',
        type: 'select',
        options: [
          { value: 'robotics', label: 'IoT & Robotics Vector' },
          { value: 'edge-ai', label: 'Edge AI Chip Vector' },
          { value: 'aerospace', label: 'Vehicular & Wireless Vector' },
          { value: 'vision', label: 'Computer Vision Vector' }
        ]
      }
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
    id: 'badge-fields',
    title: 'Digital badges',
    description: 'Keep badge access closed until the website goes live, then provide the badge link and open access.',
    fields: [
      { key: 'badgeAccess', label: 'Badge access', type: 'select', options: [{ value: 'closed', label: 'Closed' }, { value: 'open', label: 'Open' }] },
      { key: 'badgeUrl', label: 'Badge access URL', type: 'url', maxLength: 300 }
    ]
  },
  {
    id: 'venue-fields',
    title: 'Venue and registration',
    description: 'Update the location, registration link, and contact details.',
    fields: [
      { key: 'venueTitle', label: 'Venue section heading', type: 'text', maxLength: 100 },
      { key: 'venueUrl', label: 'Venue Google Maps URL', type: 'url', maxLength: 300 },
      { key: 'venueMapUrl', label: 'Venue Map Embed URL', type: 'url', maxLength: 400 },
      { key: 'venueAddress', label: 'Footer & venue address', type: 'textarea', maxLength: 240 },
      { key: 'ctaTitle', label: 'Registration callout', type: 'text', maxLength: 80 },
      { key: 'ctaDescription', label: 'Registration information', type: 'textarea', maxLength: 300 },
      { key: 'registrationUrl', label: 'Registration URL', type: 'url', maxLength: 300 },
      { key: 'contactDetails', label: 'Contact information', type: 'text', maxLength: 160 },
      { key: 'rishiName', label: 'Rishi Amrutiya name', type: 'text', maxLength: 80 },
      { key: 'rishiPhone', label: 'Rishi Amrutiya phone', type: 'text', maxLength: 30 },
      { key: 'princeName', label: 'Prince Sabalpara name', type: 'text', maxLength: 80 },
      { key: 'princePhone', label: 'Prince Sabalpara phone', type: 'text', maxLength: 30 },
      { key: 'linkedinUrl', label: 'LinkedIn URL', type: 'url', maxLength: 300 },
      { key: 'instagramUrl', label: 'Instagram URL', type: 'url', maxLength: 300 },
      { key: 'xUrl', label: 'X URL', type: 'url', maxLength: 300 },
      { key: 'accentColor', label: 'Website accent color', type: 'color' }
    ]
  },
  {
    id: 'speaker-fields',
    title: 'Speakers',
    description: 'Manage speaker profiles, portraits, designations, and bios.',
    fields: [
      { key: 'speakersTitle', label: 'Section heading', type: 'text', maxLength: 100 },
      { key: 'speakersDescription', label: 'Section description', type: 'textarea', maxLength: 300 }
    ],
    collection: 'speakers',
    itemFields: [
      { key: 'name', label: 'Speaker name', type: 'text', maxLength: 100 },
      { key: 'role', label: 'Designation / Role', type: 'text', maxLength: 120 },
      { key: 'topic', label: 'Track / Topic', type: 'text', maxLength: 80 },
      { key: 'image', label: 'Portrait image URL', type: 'text', maxLength: 300, optional: true },
      { key: 'bio', label: 'Speaker bio', type: 'textarea', maxLength: 300 }
    ]
  },
  {
    id: 'faq-fields',
    title: 'FAQ',
    description: 'Edit frequently asked questions shown on the homepage.',
    fields: [
      { key: 'faqsTitle', label: 'Section heading', type: 'text', maxLength: 100 },
      { key: 'faqsDescription', label: 'Section description', type: 'textarea', maxLength: 300 }
    ],
    collection: 'faqs',
    itemFields: [
      { key: 'question', label: 'Question', type: 'text', maxLength: 160 },
      { key: 'answer', label: 'Answer', type: 'textarea', maxLength: 400 }
    ]
  }
];

const PREVIOUS_DEFAULT_TOPICS = [
  { category: 'Vision', title: 'Computer Vision for Smart Vehicles', description: 'How computers identify cars, pedestrians and traffic signs in images.' },
  { category: 'Traffic', title: 'Smart Traffic Management', description: 'How simple rules can control traffic lights and reduce waiting times.' },
  { category: 'Sensing', title: 'Sensors & Smart Vehicle Systems', description: 'How parking sensors detect obstacles and trigger alerts.' },
  { category: 'Communication', title: 'Connected Vehicles & Communication Basics', description: 'How vehicles communicate with each other by sending messages such as “Obstacle Ahead.”' }
];
const PREVIOUS_DEFAULT_TOPICS_TITLE = 'Four topics on how vehicles see, sense and communicate';
const PREVIOUS_DEFAULT_TOPICS_DESCRIPTION = 'Each topic starts from the basics, so you do not need prior experience in vehicular technology.';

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
        const normalizedItem = {};
        Object.keys(item).forEach((itemKey) => {
          if (typeof savedItem[itemKey] !== 'string' && key === 'schedule' && itemKey === 'category') {
            normalizedItem[itemKey] = inferLegacyScheduleCategory(savedItem.title || item.title);
          } else if (typeof savedItem[itemKey] !== 'string' && key === 'topics' && itemKey === 'illustration') {
            normalizedItem[itemKey] = item[itemKey];
          } else if (typeof savedItem[itemKey] !== 'string') {
            throw new Error(`Saved ${key} content is missing ${itemKey}.`);
          } else {
            normalizedItem[itemKey] = savedItem[itemKey];
          }
        });
        if (key === 'topics') {
          const previousTopic = PREVIOUS_DEFAULT_TOPICS[index];
          const isUneditedDefault = Object.keys(previousTopic).every(
            (itemKey) => savedItem[itemKey] === previousTopic[itemKey]
          );
          if (isUneditedDefault) return { ...item };
        }
        return normalizedItem;
      });
    } else if (saved[key] !== undefined) {
      if (typeof saved[key] !== 'string') throw new Error(`Saved ${key} content must be text.`);
      result[key] = saved[key];
    }
  });
  if (saved.topicsTitle === PREVIOUS_DEFAULT_TOPICS_TITLE) {
    result.topicsTitle = DEFAULT_CONTENT.topicsTitle;
  }
  if (saved.topicsDescription === PREVIOUS_DEFAULT_TOPICS_DESCRIPTION ||
      saved.topicsDescription === 'Expert-led sessions and hands-on experiences explore connected devices, edge intelligence, wireless systems, and computer vision.') {
    result.topicsDescription = DEFAULT_CONTENT.topicsDescription;
  }
  if (result.heroDescription === 'Explore IoT and robotics, edge AI, aerospace communication, and computer vision through expert-led sessions, practical activities, and interactive experiences.') {
    result.heroDescription = DEFAULT_CONTENT.heroDescription;
  }
  if (result.aboutDescription === 'SYNCLINK brings together connected devices, robotics, edge AI, aerospace communication, and computer vision. Hear from experts, explore real-world applications, and take part in practical activities.') {
    result.aboutDescription = DEFAULT_CONTENT.aboutDescription;
  }
  if (result.topics[2]?.title === 'Aerospace & Wireless Communication') {
    result.topics[2] = { ...DEFAULT_CONTENT.topics[2] };
  }
  if (result.schedule[3]?.description === 'Discover aerospace communication, wireless networks, and computer vision.') {
    result.schedule[3] = { ...result.schedule[3], description: DEFAULT_CONTENT.schedule[3].description };
  }
  if (typeof result.speakersDescription === 'string' && result.speakersDescription.includes('Aerospace & Wireless Communication')) {
    result.speakersDescription = DEFAULT_CONTENT.speakersDescription;
  }
  if (result.speakers[2]?.topic === 'Aerospace & Wireless Communication' ||
      result.speakers[2]?.name === 'Mr. Himanshu Chudasama' ||
      result.speakers[2]?.image === '/assets/images/speaker-himanshu-chudasama.jpg' ||
      result.speakers[2]?.role === 'Session 4 Speakers · IoT & Robotics') {
    result.speakers[2] = { ...DEFAULT_CONTENT.speakers[2] };
  }
  if ((result.schedule[1]?.title === 'Opening & Welcome' && result.schedule[8]?.title === 'Event Ends') ||
      (result.schedule[2]?.title === 'Session 1' && result.schedule[8]?.title === 'Closing & Snacks') ||
      result.schedule[2]?.title === 'Session 1 – Mani Shekhar Gupta Sir' ||
      result.schedule[3]?.title === 'Hands-on Session 1') {
    result.schedule = clone(DEFAULT_CONTENT.schedule);
  }
  if (result.speakersTitle === 'Revealing soon...') {
    result.speakersTitle = DEFAULT_CONTENT.speakersTitle;
    result.speakersDescription = DEFAULT_CONTENT.speakersDescription;
    result.speakers = clone(DEFAULT_CONTENT.speakers);
  }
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

export async function fetchRemoteContent() {
  try {
    const response = await fetch('/api/content', { cache: 'no-store' });
    if (!response.ok) return null;
    const data = await response.json();
    if (!data?.content) return { content: null, persisted: Boolean(data?.persisted) };
    const normalized = normalize(data.content);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    } catch {
      // Ignore localStorage quota/privacy errors; remote content still applies.
    }
    return { content: normalized, persisted: Boolean(data.persisted) };
  } catch {
    return null;
  }
}

export async function saveRemoteContent(content, authToken) {
  const normalized = saveContent(content);
  try {
    const response = await fetch('/api/content', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-auth': authToken || ''
      },
      body: JSON.stringify(normalized)
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Could not publish changes to the server.');
    }
    const result = await response.json();
    return { content: normalized, persisted: Boolean(result?.persisted) };
  } catch (error) {
    if (error instanceof TypeError) {
      return { content: normalized, persisted: false };
    }
    throw error;
  }
}

export async function resetRemoteContent(authToken) {
  const defaults = resetContent();
  try {
    const response = await fetch('/api/content', {
      method: 'DELETE',
      headers: {
        'x-admin-auth': authToken || ''
      }
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Could not reset content on the server.');
    }
    const result = await response.json();
    return { content: defaults, persisted: Boolean(result?.persisted) };
  } catch (error) {
    if (error instanceof TypeError) {
      return { content: defaults, persisted: false };
    }
    throw error;
  }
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
