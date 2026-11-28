// ============================================================
//  EDIT THIS FILE TO CHANGE THE COMMERCIAL — no coding needed.
//  Change words between the quotes, colors, images, or scene
//  lengths (seconds). Commit, and GitHub renders a new MP4.
//  Tip: keep scene lengths close to the defaults — the
//  animations are timed for them.
// ============================================================

export const video = {
  width: 1080, // 1080x1920 = vertical (TikTok, Reels, Shorts)
  height: 1920,
  fps: 30,
};

// Brand colors — taken from expertagents.world
export const colors = {
  background: '#07090D',
  slate: '#0F141B',
  logoBlue: '#319BFC',
  cyan: '#3BE8FF',
  violet: '#8B7CFF',
  white: '#F8F8F8',
  muted: '#A7B0BA',
  danger: '#FF4D5E',
};

// Length of each scene in SECONDS
export const durations = {
  coldOpen: 3.2,
  problem: 3.4,
  turn: 1.6,
  hero: 5,
  roles: 4.5,
  unison: 3.2,
  logo: 5.3,
};

// Images live in public/images (taken from the website)
export const images = {
  hero: 'images/hero-robot-reception.jpg',
  roles: [
    'images/agent-front-desk.jpg',
    'images/agent-autopilot.jpg',
    'images/agent-office-manager.jpg',
  ],
  unison: 'images/team-human-and-robot.jpg',
};

export const text = {
  // Scene 1 — cold open
  clockLabel: 'TUESDAY · AFTER HOURS',
  clockTime: '11:47',
  clockAmPm: 'PM',
  notifyApp: 'MESSAGES',
  notifyName: 'New customer',
  notifyMessage: 'Hi! Are you open Saturday? I’d like to book.',

  // Scene 2 — problem
  problemTimes: ['11:52 PM', '1:14 AM', '4:30 AM', '7:58 AM'],
  problemLine1: 'Nobody answered.',
  problemLine2: 'By morning, they booked with your competitor.',

  // Scene 3 — the turn
  turnLine: 'What if someone always answered?',

  // Scene 4 — hero
  heroKicker: 'INTRODUCING',
  heroLine1: 'Hire a digital employee',
  heroLine2: 'that never sleeps.',
  chatCustomer: 'Are you open Saturday? I’d like to book.',
  chatAgent: 'Yes! You’re booked for Saturday at 10:00 AM. See you then.',
  chatStatus: 'Booked · 11:47 PM',

  // Scene 5 — roles (one per image above)
  roles: [
    {tag: '01 / FRONT DESK', line: 'Answers every customer. 24/7.'},
    {tag: '02 / SALES', line: 'Follows up every lead.'},
    {tag: '03 / OPERATIONS', line: 'Books, reminds, reports.'},
  ],

  // Scene 6 — positioning
  unisonLines: ['One business.', 'One system.', 'Everything in unison.'],

  // Scene 7 — logo + call to action
  tagline: 'AI SOLUTIONS  •  MORE CUSTOMERS  •  LESS WORK',
  ctaButton: 'Book an appointment',
  ctaSub: 'Live in 24–48 hours',
  website: 'expertagents.world',
};

// Sound: set to false to render a silent video
export const sound = {
  enabled: true,
  musicVolume: 0.55,
  sfxVolume: 0.9,
};
