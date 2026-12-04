/* The homepage's English words. Every other language fills the same shape.
   Project text is keyed by the project ids in ../content.ts, skill tiles by their
   tile keys and photo albums by album id; content.ts keeps the images, URLs,
   icons, types and flags. Product names in tool icons stay in content.ts. */
const en = {
  meta: {
    title: 'Braven Chiam | Hardware, software and design',
    description: 'The portfolio of Braven Chiam, an engineering student in Singapore who builds from the circuit board to the cloud, like a 5G rover and a water meter reader.',
    keywords: 'Braven Chiam, Chiambucket, OCR Reader, DrumNet, Project June, 5G rover, BeadReader, Shebang, M5Stack, LoRA Messenger, ESP32, PCB design, KiCad, Onshape, Next.js, homelab, photography, Singapore',
    ogDescription: 'I build things from the circuit board up to the cloud, including a self-contained water meter reader, a 5G rover and a private book reader.',
    twitterTitle: 'Braven Chiam',
    twitterDescription: 'My projects include a water meter camera that reads on the chip, a 5G rover and a private book reader.',
  },
  /** the prose in the page's JSON-LD (names of people, sites and projects stay in code) */
  ld: {
    jobTitle: 'Electronic and Computer Engineering student',
    knowsAbout: [
      'Electronics Engineering', 'PCB Design', 'Embedded Systems', 'ESP32',
      'Microcontrollers', '3D CAD', 'UI Design', 'Photography', 'Self-hosting',
    ],
    juneHeadline: 'Project June, a 5G rover',
    juneAbout: 'A 5G rover with three live WebRTC camera feeds, MQTT telemetry, an ESP32-S3 sensor suite, a MOSFET motor driver and a 2S3P battery pack, built in three weeks.',
    juneKeywords: '5G rover, WebRTC, ESP32, MQTT, custom PCB, KiCAD, Onshape, telemetry',
    beadAbout: 'A private, invite-only online book reader with access-code auth, live read-together presence, an SQL-enforced explicit-content gate, text and webtoon books, reading stats and offline support. Built with Next.js, Supabase and Cloudflare R2.',
    beadKeywords: 'private book reader, invite-only, Next.js, Supabase, Cloudflare R2, reading together, offline PWA',
  },

  /* ── Start ── */
  hero: {
    kicker: 'Hello.',
    line: 'I’m Braven. I design the hardware of my projects and the cloud infrastructure that backs them up.',
    artAlt: 'A painted morning scene with a stone pine on a grassy hill under a sage sky and a low sun on the right',
    /** the name in glass, one entry per word */
    name: ['Braven', 'Chiam'],
    scroll: 'Scroll',
    annivTitle: 'Chiambucket turns two',
    annivLine: 'Finally archived! All versions from 2024 to 2026',
    annivGo: 'See every version',
  },

  /* ── Hello ── */
  hello: {
    said: 'I’m a third-year Electronic and Computer Engineering student at Nanyang Polytechnic. I got started by taking apart a broken radio to see how it worked, and now I design circuit boards, write firmware, build web apps and run the homelab they all live on.',
    layersTitle: 'From the chip to the cloud',
    /** the layers of a build, from the chip to the cloud */
    layers: [
      { name: 'Firmware', line: 'I write C and C++ for ESP32, Arduino and M5Stack boards, and reach for MicroPython when it suits.' },
      { name: 'Hardware', line: 'I draw schematics and lay out boards in KiCad, then solder them at home, tiny SMD parts included.' },
      { name: 'Software', line: 'I build web apps in Next.js and TypeScript, plus small Python servers that run in Docker.' },
      { name: 'Infrastructure', line: 'My projects run on my own homelab, where AI agents look after the servers, Docker and the UniFi network so I don’t have to.' },
      { name: 'Design', line: 'I model enclosures in Onshape, render in Blender, design interfaces in Figma and cut a film of each build in DaVinci Resolve.' },
    ],
    complete: 'Complete',
  },

  /* ── The flagship chapters and their cards, by project id. The chapter's tag is
     the card's badge and its title is the project's title (projects below). ── */
  flagships: {
    'proj-waterslop': {
      badge: 'Flagship project',
      sub: 'A battery-powered camera that reads a water meter, entirely on the chip.',
      /** one beat per stretch of the pinned scene */
      beats: [
        { title: 'A four-layer board in KiCad', text: 'It’s built around an ESP32-S3 and an OV2640 camera, with LoRa, battery charging and LED lights on the same board.' },
        { title: 'A case with no screws', text: 'I modelled it in Onshape, and it snaps shut with side clips and holds the board on posts, so it goes together without a single tool.' },
        { title: 'DrumNet runs on the chip', text: 'A 693K-parameter neural network finds the drums, reads each digit three times and votes on it, all on the ESP32-S3 in about two seconds.' },
      ],
      kind: 'Personal project',
      lead: 'I built this water meter reader end to end, from the board and the screwless case to DrumNet, a neural network that reads the drums on the chip, so only the final number goes out over LoRaWAN.',
      stats: [{ v: '693K', l: 'parameter model' }, { v: '~2 s', l: 'per reading' }, { v: '4-layer', l: 'custom PCB' }, { v: 'LoRaWAN', l: 'low-power link' }],
      posterAlt: 'The OCR Reader poster: DrumNet, a fully vertically-integrated OCR water meter solution, and the board',
      extra: 'Open the report',
    },
    'proj-june': {
      badge: 'Highlighted hardware build',
      sub: 'A 5G rover I can drive anywhere there is signal.',
      beats: [
        { title: 'Three phones for eyes', text: 'Phone 1 looks ahead while phones 2 and 3 watch the left and right, each streaming its view to my console over WebRTC, and two of them double as the rover’s 5G hotspots.' },
        { title: 'Telemetry from the night run', text: 'While it drives, the ESP32-S3 joins a phone hotspot and sends its GPS, temperature, humidity and light readings back over MQTT about ten times a second.' },
        { title: 'From a controller to the road', text: 'I drive it with an Xbox controller from my web console, with commands going through my server over MQTT and video coming back through my own TURN server, about a second behind from over 8 km away.' },
      ],
      kind: 'Personal project',
      lead: 'A 5G rover whose three phones stream its view to my console while its sensors report what’s around it, and it went from first concept to first drive in three weeks.',
      stats: [{ v: '3', l: 'live video streams' }, { v: '5G', l: 'cellular link' }, { v: '8+', l: 'onboard sensors' }, { v: '3 weeks', l: 'concept to drive' }],
      posterAlt: 'Project June: the rover kicking up dirt beside its driving console and an Xbox controller',
      extra: 'Watch the build',
    },
    'proj-pip': {
      badge: 'Highlighted software build',
      sub: 'A desk pet with an AI agent for a brain, built during my internship at M5Stack.',
      beats: [
        { title: 'It points things out', text: 'Ask Pip to show you something and it takes a screenshot, finds the part you mean and draws a circle, an arrow and a little note right over it.' },
        { title: 'It builds its own apps', text: 'Pip writes apps when I ask and keeps them in a drawer, either as Lua scripts that run on the tablet or as web apps it serves from my server.' },
        { title: 'A desktop for every chat', text: 'Pulling down the pill at the top opens a spotlight bar, and every conversation gets its own desktop with its own colour and its own Pip.' },
      ],
      kind: 'Internship project, M5Stack',
      lead: 'Pip lives on an M5Stack Tab5 and thinks through the DeepSeek Harness on my server, so it can drive a browser, build apps and keep tabs on my other agents.',
      stats: [{ v: '106 s', l: 'to build a timer app' }, { v: 'Lua', l: 'native applets' }, { v: 'Docker', l: 'web applets' }, { v: '1 desktop', l: 'for every chat' }],
      posterAlt: 'Pip, a cyan desk pet with a light bulb, on the M5Stack Tab5',
    },
  },
  /** the flagship card's own words */
  card: {
    /** the card's aria-label */
    label: '{name}, {badge}',
    tools: 'Tools',
    read: 'Read the article',
    peek: 'Peek summary',
  },
  /** the peek reader's dialog */
  peek: {
    label: 'Project summary',
    close: 'Close the summary',
  },

  /* ── The set pieces ── */
  june: {
    feeds: {
      left: { label: 'Left', phone: 'Phone 2' },
      center: { label: 'Front', phone: 'Phone 1' },
      right: { label: 'Right', phone: 'Phone 3' },
    },
    live: 'Live',
    /** the telemetry readings' labels, in the order of TELE in SetPieces.tsx */
    tele: ['Latitude', 'Longitude', 'Satellites', 'Temperature', 'Humidity', 'Speed'],
    place: 'Place',
    placeName: 'Sembawang Park',
    /** the signal path, from the controller to the rover */
    link: [
      { label: 'Xbox controller', sub: 'Bluetooth to the console' },
      { label: 'My server', sub: 'MQTT, signalling, TURN' },
      { label: 'Three phones', sub: '5G hotspot and cameras' },
      { label: 'ESP32-S3', sub: 'Motors and sensors' },
    ],
  },
  pip: {
    /** the recordings' stills on the tablet, in beat order */
    shots: [
      'Pip circling the mitochondria on a cell diagram on the Tab5',
      'The app drawer on the Tab5 with the NCIR Thermometer app',
      'The spotlight bar on the Tab5, switching between desktops',
    ],
  },

  /* ── Projects ── */
  gallery: {
    title: 'All projects',
    sub: 'Everything I’ve built for school, on internship and on my own.',
    filters: 'Show projects',
    all: 'All',
    types: { personal: 'Personal', school: 'School', internship: 'Internship' },
    atM5: 'at M5Stack',
    flagship: 'Flagship',
    highlight: 'Highlight',
    peek: 'Peek at a summary of {title}',
    read: 'Read',
    soon: 'Write-up coming soon',
  },
  /** every project's title and gallery blurb, by project id */
  projects: {
    'proj-waterslop': { title: 'OCR Reader', blurb: 'A battery-powered camera that reads a water meter, where a neural network on an ESP32-S3 reads the digits and only the number goes out over LoRaWAN.' },
    'proj-june': { title: 'Project June', blurb: 'A 5G rover whose three phones stream live video to my console, and I drive it with an Xbox controller from anywhere with signal.' },
    'proj-pip': { title: 'Pip', blurb: 'A desk pet on an M5Stack Tab5 with an AI agent harness for a brain, so it can drive a browser and write its own apps.' },
    'proj-lidar': { title: 'Stack-chan LiDAR', blurb: 'Stack-chan sweeps four distance sensors across a room with its servos, and its camera colours the points into a 3D scan.' },
    'proj-beadreader': { title: 'BeadReader', blurb: 'A private book reader for a few friends, who sign in with one access code and can see each other reading live.' },
    'proj-pantry': { title: 'Pantry Expiry Tracker', blurb: 'An expiry tracker for the fridge door, where you scan a barcode, pick the expiry date and the screen shows what to eat first.' },
    'proj-ruler': { title: 'Scroll Ruler', blurb: 'A digital ruler built from an AtomS3R and a Unit Scroll that measures whatever you roll its wheel along.' },
    'proj-cadmouse': { title: '3D CAD Mouse', blurb: 'An M5Stack Capsule that works as a wireless 3D mouse for Onshape, so the model turns as you turn it in your hand.' },
    'proj-balancer': { title: 'Self-Balancing Core', blurb: 'A CoreS3 that somehow balances on one corner, with the Roller485 on its back spinning as a reaction wheel.' },
    'proj-lora': { title: 'LoRA Messenger', blurb: 'Two ESP32 handhelds on my very first PCB that send text over LoRa and rough two-way voice over ESP-NOW.' },
    'proj-lumen': { title: 'LUMEN', blurb: 'A voice-controlled room on an ESP32, where Whisper and DeepSeek turn what you say into a command sent over MQTT.' },
    'proj-ema': { title: 'EMA Smart Home', blurb: 'A team smart home that earned an A, with four BeagleBone Black nodes reporting to a live 3D dashboard.' },
    'proj-pandus': { title: 'Pandus Dispenser', blurb: 'My very first school project, a six-part 3D-printed syrup dispenser run by an Arduino Uno.' },
    'proj-elecf': { title: 'ELEC-F Concept', blurb: 'A walk-in freezer alarm on M5Stack that starts counting down when someone gets shut inside.' },
    'proj-kauli': { title: 'Kauli Concept', blurb: 'A product concept I pitched for a communication-skills module, rendered in Blender.' },
    'proj-sol': { title: 'Series One Light', blurb: 'An ultralight gaming mouse shell inspired by the ZeroMouse that I’m trying to get down to 20 g.' },
    'proj-copyboard': { title: 'Copy Board', blurb: 'A KiCad recreation of my school’s dev board, made because I couldn’t bring the original home.' },
    'proj-mc': { title: 'Minecraft Live Map', blurb: 'A Paper Minecraft server in Docker on my homelab, with a live Dynmap of the whole world.' },
    'proj-webdev': { title: 'Web Development Prj', blurb: 'My very first working website, written by hand in HTML and CSS for web class.' },
  },  /** the three points over each project's summary clip on hover, in clip order (one per shot) */
  reels: {
    'proj-waterslop': ['A four-layer board in KiCad', 'A snap-fit case with no screws', 'Reads the meter on the chip'],
    'proj-june': ['Three phones stream live over 5G', 'GPS and sensors report back', 'Driven from over 8 km away'],
    'proj-pip': ['Points things out on screen', 'Builds its own apps', 'A desktop for every chat'],
    'proj-lidar': ['Four sensors sweep the room', 'The scan fills in as it turns', '68,206 points, in colour'],
    'proj-beadreader': ['A private reader for friends', 'It remembers your page', 'See who is reading live'],
    'proj-pantry': ['Scan the barcode', 'Pick when it expires', 'See what to eat first'],
    'proj-ruler': ['Roll the wheel along anything', 'It measures as it rolls', 'The length shows on screen'],
    'proj-cadmouse': ['A wireless 3D mouse for Onshape', 'Turn it and the model turns', 'Zoom in on the details'],
    'proj-balancer': ['Let go and it stays up', 'The wheel catches every tip', 'Tuned live over Wi-Fi'],
    'proj-lumen': ['Speak in plain words', 'Whisper and DeepSeek parse it', 'The room responds'],
    'proj-ema': ['A live smart-home dashboard', 'Lights switch from the browser', 'The 3D room follows along'],
  },


  /* ── On the bench (off the page while SHOW_BENCH is false), by bench key ── */
  bench: {
    title: 'On the bench',
    sub: 'Things I’ve built since the last write-up.',
    items: {
      shebang: {
        name: 'Shebang',
        status: 'My hosting platform',
        what: 'One home for sign-in, static pages, file hosting, short links and a database for every project, all set up so my coding agents can publish for me. Its open-source MCP client is on npm too.',
        stack: ['Next.js 16', 'Self-hosted Supabase', 'Postgres', 'MCP', 'Docker'],
        link: 'shebang-mcp on GitHub',
      },
      pip: {
        name: 'Pip',
        status: 'In progress',
        what: 'A desk companion on an M5Stack Tab5 that talks to my home AI agent, switches between desktops, builds small apps on request and even peeks through its camera.',
        stack: ['ESP32-P4', 'M5Stack Tab5', 'PlatformIO', 'Lua', 'Python'],
      },
      ncir: {
        name: 'NCIR thermometer demos',
        status: 'Firmware',
        what: 'Live infrared temperature demos for the NCIR and NCIR 2 sensors on M5Stack screens. The newer one skips the vendor library to talk straight to the sensor, and the same codebase runs on both the CoreS3 and the classic Basic.',
        stack: ['M5Stack CoreS3', 'C++', 'I2C', 'PlatformIO'],
      },
      flashdeck: {
        name: 'Flashdeck',
        status: 'Tooling',
        what: 'A browser shelf for my firmware that spots whichever ESP32 I plug in and flashes the matching build, powered by plain Python with zero dependencies.',
        stack: ['Python', 'Web Serial', 'ESP Web Tools'],
      },
    },
  },

  /* ── My skills: each tile's words and its pop-up, by tile key. The pop-up's
     eyebrow is the tile's word; `links` are the labels of its buttons, in order. ── */
  skills: {
    title: 'My skills',
    /** a tile's aria-label */
    open: '{word}: {line}. Open the details',
    tiles: {
      hw: {
        word: 'Hardware', line: 'Boards I lay out and solder', title: 'Circuit boards',
        blurb: 'I draw the schematic and lay out the board in KiCad, then solder everything myself, SMD parts reflowed at home included.',
        points: ['The OCR Reader’s four-layer board, made by JLCPCB', 'The LoRA Messenger board, my very first PCB', 'A from-scratch recreation of my school’s ATmega328 dev board'],
        chips: ['KiCad', 'EAGLE', 'SMD reflow', 'Schematic capture'],
        links: ['OCR Reader', 'LoRA Messenger'],
      },
      fw: {
        word: 'Firmware', line: 'C, C++ and MicroPython', title: 'Microcontrollers I build with',
        blurb: 'Most of my builds run on a microcontroller, and I write the firmware in C and C++ with PlatformIO, or in MicroPython when a quick prototype makes more sense.',
        points: ['ESP32, my default for anything wireless', 'M5Stack boards when I need a screen and buttons in a hurry', 'Arduino Uno and the ATmega328 for simpler builds', 'BeagleBone Black when a larger build needs full Linux'],
        chips: ['ESP32', 'M5Stack', 'Arduino', 'BeagleBone', 'PlatformIO', 'C / C++', 'MicroPython'],
        links: ['Project June', 'LUMEN'],
      },
      sw: {
        word: 'Software', line: 'Web apps and small servers', title: 'Web apps and servers',
        blurb: 'I build web apps in Next.js and TypeScript and write small Python servers that run in Docker.',
        points: ['BeadReader, on Next.js, Supabase and Cloudflare R2', 'LUMEN, a FastAPI server that turns speech into room commands', 'Shebang, my own hosting platform', 'This site, in Next.js on Vercel'],
        chips: ['Next.js', 'TypeScript', 'Supabase', 'Postgres', 'Python', 'FastAPI', 'Docker'],
        links: ['BeadReader', 'LUMEN'],
      },
      cad: {
        word: '3D and CAD', line: 'Cases that fit the first time', title: 'Enclosures that fit',
        blurb: 'I model enclosures and parts in Onshape, render them in Blender and keep 3D printing until the fit is right.',
        points: ['The OCR Reader’s screwless snap-fit case', 'The LoRA Messenger’s handheld case', 'The six-part Pandus dispenser body, which fit on the first print'],
        chips: ['Onshape', 'Blender', '3D printing'],
      },
      infra: {
        word: 'Infrastructure', line: 'A home cloud run by agents', title: 'A homelab of my own',
        blurb: 'My homelab is run by AI agents on a server of their own, and they look after the other machines, the UniFi network and Cloudflare.',
        points: ['Agents that deploy apps, change the network and fix broken services on their own', 'Self-hosted services behind Nginx Proxy Manager and CrowdSec', 'The coturn and MQTT servers my hardware projects rely on'],
        chips: ['Unraid', 'Docker', 'UniFi', 'Cloudflare', 'Nginx', 'Tailscale', 'Claude Code'],
        link: 'Explore the HomeLab',
      },
      radio: {
        word: 'Wireless', line: 'LoRa, ESP-NOW, MQTT and 5G', title: 'Radios and live links',
        blurb: 'I use LoRa when I need range, ESP-NOW for quick local links, MQTT for telemetry and WebRTC for live video over 5G.',
        points: ['Three live WebRTC camera streams over 5G on Project June', 'Long-range text over LoRa and two-way voice over ESP-NOW', 'LoRaWAN readings sent out from the OCR Reader'],
        chips: ['LoRa', 'LoRaWAN', 'ESP-NOW', 'MQTT', 'WebRTC', '5G'],
      },
      video: {
        word: 'Video', line: 'A film for every build', title: 'A film for every build',
        blurb: 'Once a build works, I cut and grade a short film of it in DaVinci Resolve.',
        chips: ['DaVinci Resolve', 'Premiere Pro'],
        links: ['Watch the Project June build'],
      },
      ui: {
        word: 'Design', line: 'Interfaces and posters', title: 'Interfaces and posters',
        blurb: 'I design dashboards and interfaces in Figma and Spline, and make posters in Photoshop.',
        points: ['The Project June driving console and the EMA smart-home dashboard', 'The ELEC-F project poster'],
        chips: ['Figma', 'Spline', 'Photoshop'],
        links: ['EMA smart-home UI'],
      },
      photo: {
        word: 'Photography', line: 'Mostly travel', title: 'Photos',
        blurb: 'Photography is my favourite creative outlet away from circuits, and most of my photos come from trips to New Zealand, China and Europe.',
        link: 'See every album',
      },
    },
  },

  /* ── HomeLab ── */
  lab: {
    tag: 'Infrastructure',
    title: 'HomeLab',
    sub: 'Five machines at home, run by AI agents.',
    lead: 'They hold my photo library and files and run the MQTT and TURN servers that Project June and LUMEN use, while the agents on braven-agents manage everything from the containers to the network. Solar export credits cover the power bill, and this site itself is hosted on Vercel.',
    facts: [{ v: '5', l: 'machines' }, { v: '24 TB', l: 'usable storage' }, { v: '38', l: 'self-hosted apps' }],
    cta: 'Explore the HomeLab',
  },

  /* ── Photos ── */
  photos: {
    title: 'Photography',
    sub: 'Frames from New Zealand, China and Europe.',
    alt: 'A photo from the {album} album',
    albums: { nz: 'New Zealand', china: 'China', europe: 'Europe', highlights: 'Highlights' },
    more: 'See every album',
  },

  /* ── Contact ── */
  contact: {
    /** set word by word, split at the spaces */
    title: 'Say hello.',
    email: 'Email me',
    all: 'All the ways to reach me',
  },
};

export type HomeCopy = typeof en;
export default en;
