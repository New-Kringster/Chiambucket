/* The Self-Balancing Core article's words in English. Other languages fill the same shape (./<lang>.tsx). */
const en = {
  meta: {
    title: 'Self-Balancing Core | Braven Chiam',
    description: 'An M5Stack CoreS3 that balances on one corner by itself, using the Unit Roller485 on its back as a reaction wheel, with every gain tuned from a browser over Wi-Fi.',
    ogDescription: 'A CoreS3 that stands on one corner by itself, caught by the wheel on its back.',
  },
  ld: {
    headline: 'Self-Balancing Core',
    about: ['M5Stack CoreS3', 'Unit Roller485', 'ESP32-S3', 'reaction wheel', 'PID control', 'BMI270'],
  },
  hero: {
    alt: 'The CoreS3 tipped onto one corner with the Roller485 on its back and BALANCING on its screen',
    back: 'Back to projects',
    tag: 'Internship project',
    title: <>Self-Balancing <em>Core</em></>,
    lead: 'I turned the Roller485 on the back of a CoreS3 into a reaction wheel, so the CoreS3 stands on one corner by itself and catches itself whenever it starts to tip. I tuned it from a browser over Wi-Fi, because the stiff USB cable was enough to push it over.',
    builtWith: 'Built with',
    meta: 'Internship project at M5Stack, December 2026. M5Stack CoreS3, Unit Roller485, C++.',
  },
  chapters: 'Chapters',
  /** the chapter rail, by section id */
  rail: {
    demo: 'Demo', try: 'Try it', how: 'How it balances',
    wheel: 'The wheel', loop: 'The control loop', tuning: 'Tuning over Wi-Fi',
    story: 'Getting it to stand', gyro: 'A gyroscope that was off', sign: 'The wrong sign', ceiling: 'Running out of wheel', cable: 'The cable holding it up',
    hardware: 'Hardware',
  },
  demo: {
    h: 'Demo',
    p: 'I hold it on its corner until it catches, then let go, and it stays up on its own while the wheel on its back twitches one way and the other. Partway through I show the live graphs on my laptop, and at the end I stop the motor so it tips over onto its side.',
    video: 'The CoreS3 balancing on one corner on my desk, the live tuning graphs on my laptop, and the CoreS3 tipping over once I stop the motor',
    /** the four moment cards, in time order */
    moments: [
      { label: 'Letting go', note: 'I hold it on its corner until it catches, then take my hand away' },
      { label: 'The wheel', note: 'The Roller485 on its back spins one way and the other to keep it up' },
      { label: 'The live graphs', note: 'The tuning page on my laptop draws its tilt and wheel speed as it balances' },
      { label: 'Stopping it', note: 'I stop the motor from the laptop and it tips over onto its side' },
    ],
  },
  try: {
    h: 'Try it',
    p: 'This runs the firmware’s controller on a rough model of the body and the wheel, with the gains I ended on, so you can push it and watch the wheel catch it. The wheel only reaches about 600 rpm on 5 V, so a push that needs more speed than that knocks it over.',
    note: 'The model’s weights and motor strength are my estimates rather than measurements, so it is steadier than the real one. The last switch puts back the bug from The wrong sign below.',
  },
  /** the simulator's words (BalanceSim) */
  sim: {
    stage: 'The CoreS3 standing on one corner. Click the left or right half, or press the arrow keys, to push it that way.',
    hint: 'Click either side to push it',
    /** the state pill on its screen, as the firmware writes it */
    state: { balancing: 'BALANCING', fallen: 'FALLEN' },
    tiltUnit: 'deg from balance',
    wheel: 'wheel',
    pushLeft: 'Push left',
    pushRight: 'Push right',
    reset: 'Stand it up',
    readouts: { tilt: 'Tilt', rpm: 'Wheel', current: 'Motor' },
    /** the sliders: label, then what the gain does */
    gains: {
      kp: ['P', 'pushes against the tilt'],
      kd: ['D', 'pushes against how fast it is tipping'],
      ks: ['Wheel', 'keeps the wheel away from its top speed'],
      trim: ['Trim', 'moves the balance point until the wheel settles'],
    },
    defaults: 'Back to my gains',
    sign: 'Use the first, wrong wheel sign',
    graphTilt: 'Tilt, ±10°',
    graphWheel: 'Wheel speed, ±800 rpm',
    ceiling: 'top speed on 5 V',
    graph: 'The last eight seconds of the tilt and the wheel speed, with the wheel’s top speed marked',
  },
  how: {
    h: 'How it balances',
    p: 'The CoreS3 stands on one corner, so it can only fall to the left or the right in the plane of its screen. The Roller485 sits on its back, flush with the top-right corner, and spins about that same axis, so whenever the motor speeds its housing up one way, the body is pushed the other way. That push is what catches it.',
  },
  wheel: {
    h: 'The wheel',
    p: 'I didn’t add a flywheel, because the Roller’s own spinning housing, the part with the red ring, is the mass the motor pushes against. The Roller runs in current mode, where the firmware sets the motor’s torque directly, and it takes its power from the CoreS3’s Grove port at about 4.7 V.',
  },
  loop: {
    h: 'The control loop',
    p1: 'A loop on one of the ESP32-S3’s two cores runs 500 times a second, while Wi-Fi and the web page run on the other. Each pass blends the BMI270’s gyroscope and accelerometer into one tilt angle, trusting the gyroscope for quick changes and the accelerometer for which way is down over the long run.',
    p2: 'The motor current is the sum of three terms: P pushes against the tilt, D pushes against how fast it is tipping, and the wheel term stops the wheel creeping up to its top speed. A slow trim then moves the balance point until the wheel settles near standstill, and after any balance of five seconds or more, the point the trim found becomes the new balance point.',
    p3: 'It takes over once it has been held within 3° of the balance point for 0.3 seconds and lets go past 25°. It also stops the motor when the battery drops below 3.15 V, just above where the CoreS3 would restart.',
  },
  tuning: {
    h: 'Tuning over Wi-Fi',
    p1: 'Once it was flashed, everything happened over Wi-Fi, firmware updates included. The CoreS3 serves a page to any browser on the same network, with live graphs of the tilt, the wheel speed and the current it asks for against the current the Roller delivers, a slider for every gain, and buttons to arm it, set the balance point and save. The space bar stops the motor.',
    p2: 'The screen shows the same state, the tilt and the battery, with ARM and SET ZERO buttons, so it can be used without a laptop. I kept the battery voltage on both, because the battery is small enough that it decides how long a session lasts.',
    alt: 'The CoreS3 balancing on one corner on my desk, its screen showing BALANCING, the tilt, the gains and the battery',
    caption: 'Balancing on my desk, with the state, the tilt and the gains on its screen',
  },
  story: {
    h: 'Getting it to stand',
    p: 'The first version only slowed its fall, and it took four fixes over an afternoon of letting it drop between my hands before it held. The firmware recorded every attempt over Wi-Fi, so each fix came from the graphs rather than from a guess.',
  },
  gyro: {
    h: 'A gyroscope that was off',
    p: 'The gyroscope measured its zero in the first half second after a restart, and once that happened while I was holding it, so it read 13°/s of turning while it sat still and its tilt was about 5° out. Now it measures its zero again whenever it has been still for half a second, and the error came down to 0.26°/s.',
  },
  sign: {
    h: 'The wrong sign',
    p1: 'I had written the wheel term the intuitive way, braking the wheel whenever it spun. Braking the wheel pushes the body, though, and the tilt terms answer by spinning the wheel up even further, so the wheel reached its top speed within a second and had no push left. The term that works pushes the wheel the way it is already spinning, which leans the body slightly so gravity can let the wheel slow down.',
    p2: 'I checked this on a rough simulation of the body and the wheel before touching the board, trying its four unknown constants at half, one and two times my estimates, 81 combinations in all. With the old sign it fell in every one, and with the sign flipped there were gains that held in every one. With that fix on the board it balanced for 342 seconds straight.',
  },
  ceiling: {
    h: 'Running out of wheel',
    p1: 'On 5 V the wheel tops out around 600 rpm, and asking for more than about 600 mA gives no extra push, so near its top speed it has almost nothing left to catch with. That was why it felt late to respond. Raising D made it push as soon as it started to tip, before the tilt grew, and I brought the current limit down to the 600 mA it can actually use, which also spares the battery.',
    p2: 'That first long balance also swayed slowly, about 1.5° each way every 4.6 seconds, with the wheel swinging out to 570 rpm. The trim was chasing the balance point back and forth, and turning it down from 3 to 1 stopped the sway.',
  },
  cable: {
    h: 'The cable holding it up',
    p: 'The 342-second balance had the USB cable plugged in, and on battery alone it kept falling to one side, because the stiff cable had been propping it up and moved the balance point by 2 to 4°. Once I set the balance point again without the cable, it balanced on battery alone for 345 seconds, within 1° of the balance point 97.7% of that time.',
  },
  hardware: {
    h: 'Hardware',
    parts: [
      { b: 'M5Stack CoreS3', s: 'The controller. Its BMI270 measures the tilt, the screen shows the state and the battery, and its Wi-Fi serves the tuning page.' },
      { b: 'Unit Roller485', s: 'A brushless motor with its own driver, run in current mode so the firmware sets its torque. Its spinning housing is the reaction wheel.' },
      { b: 'Battery base', s: 'A small battery underneath that powers the CoreS3, and through the CoreS3’s Grove port, the Roller485 too.' },
    ],
    p: 'Two changes would let it catch bigger pushes. A ring of weight on the wheel’s rim would make the same push spin it up more slowly, and 9 to 12 V into the Roller’s own power input should roughly double its top speed. I kept it on 5 V from the Grove port, so everything runs from the one small battery.',
  },
};

export default en;
export type SelfBalancingCopy = typeof en;
