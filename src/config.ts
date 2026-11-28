// ============================================================
//  EDIT THIS FILE TO CHANGE THE COMMERCIAL — no coding needed.
//  Change the words between the quotes, the colors, or the
//  scene lengths (in seconds). Commit, and GitHub renders a new MP4.
// ============================================================

export const video = {
  width: 1080, // 1080x1920 = vertical (TikTok, Reels, Shorts)
  height: 1920,
  fps: 30,
};

export const colors = {
  background: '#05070F',
  backgroundGlow: '#0B1E3F',
  primary: '#2EA8FF', // Expert Agents blue
  accent: '#7CF4FF', // light cyan
  danger: '#FF4D5E', // used in the "problem" scene
  text: '#FFFFFF',
  muted: '#9BB0CC',
};

// Length of each scene in SECONDS
export const durations = {
  hook: 3,
  problem: 4,
  solution: 7,
  unison: 3,
  cta: 4,
};

export const text = {
  // Scene 1 — hook
  hookTime: '11:47 PM',
  hookLine: 'A customer just messaged your business.',

  // Scene 2 — problem
  problemLine1: 'Nobody answered.',
  problemLine2: 'They booked with your competitor.',

  // Scene 3 — solution
  solutionTitle: 'Hire a digital employee that never sleeps.',
  chatCustomer: 'Hi! Do you have anything open Saturday?',
  chatAgent: 'Yes! I can book you Saturday at 10:00 AM. Want me to lock it in?',
  features: ['Answers 24/7', 'Books appointments', 'Follows up every lead'],

  // Scene 4 — positioning
  unisonLine1: 'One business.',
  unisonLine2: 'One system.',
  unisonLine3: 'Everything in unison.',

  // Scene 5 — call to action
  brandMark: 'EA',
  brandName: 'EXPERT AGENTS',
  brandTagline: 'AI Solutions • More Customers • Less Work',
  ctaButton: 'Book an appointment',
  ctaSub: 'Live in 24–48 hours',
  website: 'expertagents.world',
};
