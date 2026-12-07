/* The words for the project summary clips (components/ProjectReel.tsx): the
   play button's labels, and the points shown over each clip, one per shot, in
   clip order. A clip's shot count lives in its build, so a project's list must
   stay as long as its clip has shots. */
const en = {
  /** the play button's aria-label before and while the clip plays */
  play: 'Play the {title} clip',
  stop: 'Stop the {title} clip',
  /** the note shown when the browser won't start videos by themselves (components/AutoplayNote.tsx) */
  autoplay: {
    ios: "Autoplay is blocked on this device. To turn it on, go to Settings > Accessibility > Motion > Auto-Play Video Previews, and turn off Low Power Mode if it's on.",
    other: 'Autoplay is blocked in this browser, so videos show a still picture instead.',
    close: 'Close',
  },
  points: {
    'proj-waterslop': ['A four-layer board in KiCad', 'A snap-fit case with no screws', 'Reads the digits on the chip', 'Set up from a Cardputer', 'Trained on simulated meters'],
    'proj-june': ['Three phones stream live over 5G', 'Driven from my web console', 'GPS and sensors report back', 'Laser and buzzer on command', 'About a second behind from 8 km away'],
    'proj-pip': ['Points things out on screen', 'Builds its own apps', 'A desktop for every chat', 'Plays tic-tac-toe with you', 'Each helper agent gets its own Pip'],
    'proj-lidar': ['Four sensors sweep the room', 'The scan fills in as it turns', 'Spin it around in your browser', '68,206 points, in colour'],
    'proj-beadreader': ['A private reader for a few friends', 'It remembers your page', 'See who is reading live', 'A content gate set per reader'],
    'proj-pantry': ['Scan the barcode', 'Pick when it expires', 'See what to eat first'],
    'proj-ruler': ['Roll the wheel along anything', 'It measures as it rolls', 'The length shows on screen'],
    'proj-spotify': ['Turn it to change the screen', 'The queue when tipped left', 'Lyrics in time with the song'],
    'proj-cadmouse': ['A wireless 3D mouse for Onshape', 'Turn it and the model turns', 'Zoom in on the details'],
    'proj-balancer': ['Let go and it stays up', 'The wheel catches every tip', 'Tuned live over Wi-Fi'],
    'proj-lumen': ['Speak in plain words', 'Whisper and DeepSeek parse it', 'The room responds'],
    'proj-ema': ['A live smart-home dashboard', 'Lights switch from the browser', 'The 3D room follows along'],
  } as Record<string, string[]>,
};
export type ReelCopy = typeof en;
export default en;
