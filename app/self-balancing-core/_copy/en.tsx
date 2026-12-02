/* The Self-Balancing Core article's words in English. Other languages fill the same shape (./<lang>.tsx). */
const en = {
  meta: {
    title: 'Self-Balancing Core | Braven Chiam',
    description: 'An M5Stack CoreS3 that balances on one corner by itself. The Unit Roller485 on its back spins to push it back up whenever it starts to tip, and I tuned it from my laptop over Wi-Fi.',
    ogDescription: 'A CoreS3 that stands on one corner by itself, caught by the wheel on its back.',
  },
  ld: {
    headline: 'Self-Balancing Core',
    about: ['M5Stack CoreS3', 'Unit Roller485', 'ESP32-S3', 'reaction wheel', 'self-balancing'],
  },
  hero: {
    alt: 'The CoreS3 tipped onto one corner with the Roller485 on its back and BALANCING on its screen',
    back: 'Back to projects',
    tag: 'Internship project',
    title: <>Self-Balancing <em>Core</em></>,
    lead: 'A CoreS3 that balances on one corner by itself. The Roller485 on its back spins to push it back up whenever it starts to tip, and I tuned it from my laptop over Wi-Fi.',
    builtWith: 'Built with',
    meta: 'Internship project at M5Stack, December 2026. M5Stack CoreS3 and Unit Roller485.',
  },
  chapters: 'Chapters',
  /** the chapter rail, by section id */
  rail: { demo: 'Demo', how: 'How it works', tuning: 'Tuning it', story: 'Getting it to stand', hardware: 'Hardware' },
  demo: {
    h: 'Demo',
    p: 'I hold it on its corner until it catches, then let go, and it stays up by itself while the wheel on its back spins back and forth. At the end I stop the motor and it tips over.',
    video: 'The CoreS3 balancing on one corner on my desk, the live graphs on my laptop, and the CoreS3 tipping over once I stop the motor',
    /** the four moment cards, in time order */
    moments: [
      { label: 'Letting go', note: 'I hold it on its corner until it catches, then take my hand away' },
      { label: 'The wheel', note: 'The Roller485 on its back spins one way and the other to keep it up' },
      { label: 'The live graphs', note: 'My laptop shows how it leans and how fast the wheel spins' },
      { label: 'Stopping it', note: 'I stop the motor and it tips over onto its side' },
    ],
  },
  how: {
    h: 'How it works',
    p1: 'The CoreS3 stands on one of its corners, so it can only fall to the left or to the right. The Roller485 on its back is a small motor whose outside spins, and spinning it up one way pushes the CoreS3 the other way, so whenever it starts to tip, it spins the wheel just enough to push itself back up.',
    p2: 'It checks which way it is leaning hundreds of times a second with its built-in motion sensor, and its screen shows whether it is balancing, how far it is leaning and how much battery is left.',
  },
  tuning: {
    h: 'Tuning it',
    p: 'The USB cable was stiff enough to hold it up by itself, so I tuned it without one. The CoreS3 serves a web page over Wi-Fi with live graphs of how it leans and how fast the wheel spins, and sliders that change how hard it reacts while it is balancing.',
    alt: 'The CoreS3 balancing on one corner on my desk, its screen showing BALANCING, the tilt and the battery',
    caption: 'Balancing on my desk',
  },
  story: {
    h: 'Getting it to stand',
    p1: 'At first it only slowed its fall, and three problems were in the way:',
    problems: [
      'Its motion sensor thought it was turning while it stood still, so it misjudged which way was up.',
      'The part meant to keep the wheel slow was pushing the wrong way, so the wheel reached its top speed within a second and had nothing left to catch with.',
      'The USB cable had been propping it up, so it leaned to one side as soon as I unplugged it.',
    ],
    p2: 'Once those were fixed, it balanced for almost six minutes on battery alone.',
  },
  hardware: {
    h: 'Hardware',
    parts: [
      { b: 'M5Stack CoreS3', s: 'Senses the tilt, drives the motor and shows the state on its screen.' },
      { b: 'Unit Roller485', s: 'The motor on its back, whose spinning outside is the wheel.' },
      { b: 'Battery base', s: 'A small battery underneath that powers both.' },
    ],
    p: 'It can only catch small pushes, because on the CoreS3’s 5 V the wheel can’t spin fast enough for bigger ones. A heavier wheel or a higher voltage would help, but I wanted it to run from the one small battery.',
  },
};

export default en;
export type SelfBalancingCopy = typeof en;
