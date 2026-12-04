/* The homepage's English words. Every other language fills the same shape.
   Project text is keyed by the project ids in ../content.ts, skill tiles by their
   tile keys and photo albums by album id; content.ts keeps the images, URLs,
   icons, types and flags. Product names in tool icons stay in content.ts. */
const en = {
  meta: {
    title: 'Braven Chiam | Hardware, software and design',
    description: 'Chiambucket is Braven Chiam’s portfolio, featuring the hardware, software and design they build in Singapore, from a 5G rover to a water meter reader.',
    keywords: 'Braven Chiam, Chiambucket, OCR Reader, DrumNet, Project June, 5G rover, BeadReader, Shebang, M5Stack, LoRA Messenger, ESP32, PCB design, KiCad, Onshape, Next.js, homelab, photography, Singapore',
    ogDescription: 'I build things from the circuit board up to the cloud, including a self-contained water meter reader, a 5G rover and a private book reader.',
    twitterTitle: 'Braven Chiam',
    twitterDescription: 'I build hardware, software and design, from a water meter camera and a 5G rover to a private book reader.',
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
    line: 'I’m Braven. Most builds need hardware, software and design, and I’d rather do all three myself.',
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
    said: 'I’m a third-year Electronic and Computer Engineering student at Nanyang Polytechnic. Taking apart a broken radio to see how it worked got me started, and I still like building the whole thing myself, from the board up to the homelab.',
    layersTitle: 'From the chip to the cloud',
    /** the layers of a build, from the chip to the cloud */
    layers: [
      { name: 'Firmware', line: 'I write the code that lives on the microcontrollers, in C++ or MicroPython.' },
      { name: 'Hardware', line: 'I design my own circuit boards and solder them at home, tiny parts and all.' },
      { name: 'Software', line: 'I build web apps, dashboards and small servers for whatever a project needs.' },
      { name: 'Infrastructure', line: 'Most of my projects run on my own homelab, looked after by AI agents so I don’t have to.' },
      { name: 'Design', line: 'I model 3D-printed cases, lay out interfaces and cut a short film to show off each build.' },
    ],
    complete: 'Complete',
  },

  /* ── The flagship chapters and their cards, by project id. The chapter's tag is
     the card's badge and its title is the project's title (projects below). ── */
  flagships: {
    'proj-waterslop': {
      badge: 'Flagship project',
      sub: 'A battery-powered camera that reads a water meter all by itself.',
      /** one beat per stretch of the pinned scene */
      beats: [
        { title: 'A custom four-layer board', text: 'I packed the camera, battery charger, LED lights and long-range radio onto one board.' },
        { title: 'A case with no screws', text: 'The shell clicks shut with side clips and holds the board on posts, so you never need a screwdriver.' },
        { title: 'DrumNet runs on the chip', text: 'A 693K-parameter model finds the drums, reads each digit three times and votes on the winner in about two seconds.' },
      ],
      kind: 'Personal project',
      lead: 'I built the whole reader from scratch, pairing a custom board and snap-fit case with DrumNet so the chip reads the digits itself and only sends out the final number.',
      stats: [{ v: '693K', l: 'parameter model' }, { v: '~2 s', l: 'per reading' }, { v: '4-layer', l: 'custom PCB' }, { v: 'LoRaWAN', l: 'low-power link' }],
      posterAlt: 'The OCR Reader poster: DrumNet, a fully vertically-integrated OCR water meter solution, and the board',
      extra: 'Open the report',
    },
    'proj-june': {
      badge: 'Highlighted hardware build',
      sub: 'A 5G rover I can drive anywhere there is signal.',
      beats: [
        { title: 'Three phones for eyes', text: 'Three phones handle the front, left and right views while streaming live to my console, and two of them double as 5G hotspots so the rover stays online.' },
        { title: 'Telemetry from the night run', text: 'While it rolls along, its sensor board hops onto a phone hotspot and sends back its location and readings about ten times a second.' },
        { title: 'From a controller to the road', text: 'I steer with an Xbox controller in my browser while commands and video bounce through my home server, keeping delay to about a second even from over 8 km away.' },
      ],
      kind: 'Personal project',
      lead: 'I went from first concept to first drive in three weeks, combining three phones and onboard sensors so I can steer this 5G rover from my web console.',
      stats: [{ v: '3', l: 'live video streams' }, { v: '5G', l: 'cellular link' }, { v: '8+', l: 'onboard sensors' }, { v: '3 weeks', l: 'concept to drive' }],
      posterAlt: 'Project June: the rover kicking up dirt beside its driving console and an Xbox controller',
      extra: 'Watch the build',
    },
    'proj-pip': {
      badge: 'Highlighted software build',
      sub: 'A desk pet with an AI agent for a brain, built during my internship at M5Stack.',
      beats: [
        { title: 'It points things out', text: 'Ask Pip where something is and it snaps the screen, spots what you mean and doodles a circle, arrow and little note right on top.' },
        { title: 'It builds its own apps', text: 'Ask for a quick tool and Pip writes one on the spot, tucking it into a drawer to run either on the tablet or from my server.' },
        { title: 'A desktop for every chat', text: 'Swipe down from the top to switch spaces, because every conversation gets its own desktop, its own colour and its own Pip.' },
      ],
      kind: 'Internship project, M5Stack',
      lead: 'Pip lives on an M5Stack Tab5 and thinks through the DeepSeek Harness on my server, so it can drive a browser, build apps and keep tabs on my other agents.',
      stats: [{ v: '106 s', l: 'to build a timer app' }, { v: 'Lua', l: 'native applets' }, { v: 'Docker', l: 'web applets' }, { v: '1 desktop', l: 'for every chat' }],
      posterAlt: 'Pip, a cyan desk pet with a light bulb, on the M5Stack Tab5',
    },
    'proj-lidar': {
      badge: 'Featured project',
      sub: 'A makeshift LiDAR on M5Stack’s little robot, built during my internship.',
      beats: [
        { title: 'It sweeps the room', text: 'Stack-chan slowly pans its head in small steps to measure distance across the room, and you’re watching a real scan fill in as it turns.' },
        { title: 'Quick, Normal or Fine', text: 'Quick wraps up in under a minute when I just want the shape of a room, while Fine takes its time to capture far more detail.' },
        { title: 'Coloured by its own camera', text: 'Its camera paints real colour onto all 68,206 points, and you can spin the finished 3D room around in any browser on the same Wi-Fi.' },
      ],
      kind: 'Internship project, M5Stack',
      lead: 'Four distance sensors sit on Stack-chan’s head while its servos sweep the room, turning depth readings and camera photos into a 3D scan in your browser.',
      stats: [{ v: '68,206', l: 'points in one scan' }, { v: '256°', l: 'widest sweep' }, { v: '4', l: 'ToF sensors' }, { v: '54 s', l: 'for a Quick scan' }],
      posterAlt: 'Stack-chan with four Unit ToF4M distance sensors on its head',
    },
    'proj-beadreader': {
      badge: 'Highlighted project',
      sub: 'A private book reader for a few friends.',
      beats: [
        { title: 'It remembers your page', text: 'You can see how far everyone has read, and tapping your own name drops you straight back onto the exact line where you left off.' },
        { title: 'Reading together', text: 'Friends on the same book light up with a green ring and chapter number, so you can send a quick wave or note that fades away in seconds and is never saved.' },
      ],
      kind: 'Personal project',
      lead: 'A cosy reader where I share books and webtoons with friends behind one access code, and anyone on the same book can see who else is reading along.',
      stats: [{ v: 'Live', l: 'read-together presence' }, { v: 'SQL', l: 'enforced content gate' }, { v: 'Offline', l: 'works without a connection' }, { v: '1 click', l: 'to deploy your own' }],
      posterAlt: 'BeadReader on three phones: the sign-in screen, a chapter and the library',
      extra: 'GitHub',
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
      { label: 'My server', sub: 'Commands and video' },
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
  lidar: {
    cloudAlt: 'The finished scan in the camera\'s colours: the walls and ceiling of a room corner',
  },
  bead: {
    /** the readers in the scene; each avatar shows the name's first letter */
    mara: 'Mara',
    jae: 'Jae',
    sam: 'Sam',
    here: 'You were here',
    readingNow: 'reading now',
    pct: '{n}%',
    rowSub: 'On chapter {ch} of {of} · read {time}',
    readTime: '{h}h {m}m',
    maraPhone: 'Mara’s phone',
    maraScreen: 'Mara’s screen',
    waved: 'Braven waved at you',
    noteFrom: 'Braven',
    note: 'loved that twist!',
    onlineNow: 'Online now',
    readingHere: 'Reading here · ch {ch}',
    elsewhere: '{book} · ch {ch}',
    otherBook: 'The Hobbit',
    browsing: 'Browsing',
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
    'proj-waterslop': { title: 'OCR Reader', blurb: 'A battery-powered camera that reads water meter digits right on the chip, then sends just the final number out over a low-power link.' },
    'proj-june': { title: 'Project June', blurb: 'A 5G rover using three phones for live video that I steer with an Xbox controller from anywhere there is signal.' },
    'proj-pip': { title: 'Pip', blurb: 'A tablet desk pet powered by an AI agent at home, so it can browse the web and write little apps on request.' },
    'proj-lidar': { title: 'Stack-chan LiDAR', blurb: 'Stack-chan sweeps four distance sensors across a room and colours the points with its camera to make a 3D room scan.' },
    'proj-beadreader': { title: 'BeadReader', blurb: 'A private book reader where a few friends share one access code and can see who else is reading along.' },
    'proj-pantry': { title: 'Pantry Expiry Tracker', blurb: 'Scan a barcode at the fridge door, pick the expiry date and the screen shows what to eat before it goes bad.' },
    'proj-ruler': { title: 'Scroll Ruler', blurb: 'A small digital ruler that measures whatever you roll its little wheel along.' },
    'proj-cadmouse': { title: '3D CAD Mouse', blurb: 'A wireless motion mouse for Onshape that rotates your 3D model however you tilt it in your hand.' },
    'proj-balancer': { title: 'Self-Balancing Core', blurb: 'A CoreS3 that somehow balances on a single corner using a spinning reaction wheel on its back.' },
    'proj-lora': { title: 'LoRA Messenger', blurb: 'Two handhelds on my very first custom board that handle long-range texts and rough two-way voice.' },
    'proj-lumen': { title: 'LUMEN', blurb: 'A voice-controlled room setup that listens to plain speech and turns it into room commands.' },
    'proj-ema': { title: 'EMA Smart Home', blurb: 'A team smart-home project that earned an A, connecting four boards to a live 3D dashboard.' },
    'proj-pandus': { title: 'Pandus Dispenser', blurb: 'My very first school project, a six-part 3D-printed syrup dispenser run by an Arduino.' },
    'proj-elecf': { title: 'ELEC-F Concept', blurb: 'A walk-in freezer alarm that starts counting down if someone gets shut inside.' },
    'proj-kauli': { title: 'Kauli Concept', blurb: 'A product concept I pitched for a communication class, complete with 3D renders.' },
    'proj-sol': { title: 'Series One Light', blurb: 'An ultralight gaming mouse shell inspired by the ZeroMouse that I’m trying to get down to 20 g.' },
    'proj-copyboard': { title: 'Copy Board', blurb: 'A from-scratch copy of my school’s dev board, built because I couldn’t bring one home.' },
    'proj-mc': { title: 'Minecraft Live Map', blurb: 'A Minecraft server on my homelab with a live map of the whole world.' },
    'proj-webdev': { title: 'Web Development Prj', blurb: 'My very first working website, built from scratch back in web class.' },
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
        blurb: 'I design the schematics and board layouts myself, then solder everything at home, including the tiny parts.',
        points: ['The OCR Reader’s custom four-layer board', 'The LoRA Messenger, my very first custom PCB', 'A home-made copy of my school’s dev board'],
        chips: ['KiCad', 'EAGLE', 'SMD reflow', 'Schematic capture'],
        links: ['OCR Reader', 'LoRA Messenger'],
      },
      fw: {
        word: 'Firmware', line: 'C, C++ and MicroPython', title: 'Microcontrollers I build with',
        blurb: 'Most of my builds run on microcontrollers, written in C or C++, or in MicroPython when a quick prototype makes more sense.',
        points: ['ESP32, my default for anything wireless', 'M5Stack boards when I need a screen and buttons in a hurry', 'Arduino Uno for simpler, stripped-back builds', 'BeagleBone Black when a larger build needs full Linux'],
        chips: ['ESP32', 'M5Stack', 'Arduino', 'BeagleBone', 'PlatformIO', 'C / C++', 'MicroPython'],
        links: ['Project June', 'LUMEN'],
      },
      sw: {
        word: 'Software', line: 'Web apps and small servers', title: 'Web apps and servers',
        blurb: 'I build web apps and small servers to give my projects a proper interface and a home online.',
        points: ['BeadReader, a private book reader for friends', 'LUMEN, a small server that turns speech into room commands', 'Shebang, my own hosting platform', 'This portfolio site itself'],
        chips: ['Next.js', 'TypeScript', 'Supabase', 'Postgres', 'Python', 'FastAPI', 'Docker'],
        links: ['BeadReader', 'LUMEN'],
      },
      cad: {
        word: '3D and CAD', line: 'Cases that fit the first time', title: 'Enclosures that fit',
        blurb: 'I model custom cases, render them in 3D and tweak the prints until everything fits just right.',
        points: ['The OCR Reader’s screwless snap-fit case', 'The LoRA Messenger’s handheld case', 'The six-part Pandus dispenser body, which fit on the first print'],
        chips: ['Onshape', 'Blender', '3D printing'],
      },
      infra: {
        word: 'Infrastructure', line: 'A home cloud run by agents', title: 'A homelab of my own',
        blurb: 'AI agents on their own server run my homelab, looking after the other machines and keeping the home network healthy.',
        points: ['Agents that deploy apps, tweak the network and fix broken services on their own', 'Self-hosted apps running behind my own proxy and security setup', 'The video and messaging servers my hardware projects rely on'],
        chips: ['Unraid', 'Docker', 'UniFi', 'Cloudflare', 'Nginx', 'Tailscale', 'Claude Code'],
        link: 'Explore the HomeLab',
      },
      radio: {
        word: 'Wireless', line: 'Radios, sensors and 5G', title: 'Radios and live links',
        blurb: 'I pair each build with the right wireless link, from long-range radio and quick local hops to live 5G video.',
        points: ['Three live camera streams over 5G on Project June', 'Long-range texts and quick two-way voice on LoRA Messenger', 'Low-power meter readings sent out from the OCR Reader'],
        chips: ['LoRa', 'LoRaWAN', 'ESP-NOW', 'MQTT', 'WebRTC', '5G'],
      },
      video: {
        word: 'Video', line: 'A film for every build', title: 'A film for every build',
        blurb: 'Once a build works, I cut and grade a short film to show it.',
        chips: ['DaVinci Resolve', 'Premiere Pro'],
        links: ['Watch the Project June build'],
      },
      ui: {
        word: 'Design', line: 'Interfaces and posters', title: 'Interfaces and posters',
        blurb: 'I design dashboards, 3D interfaces and posters for my projects.',
        points: ['The Project June driving console and the EMA smart-home dashboard', 'The ELEC-F project poster'],
        chips: ['Figma', 'Spline', 'Photoshop'],
        links: ['EMA smart-home UI'],
      },
      photo: {
        word: 'Photography', line: 'Mostly travel', title: 'Photos',
        blurb: 'Photography is my favourite creative outlet away from circuits, mostly from trips across New Zealand, China and Europe.',
        link: 'See every album',
      },
    },
  },

  /* ── HomeLab ── */
  lab: {
    tag: 'Infrastructure',
    title: 'HomeLab',
    sub: 'Five machines at home, run by AI agents.',
    lead: 'They store my photos and files and run the servers behind Project June and LUMEN, while the agents on braven-agents look after the apps and network. Solar export credits cover the power bill, and this site itself lives on Vercel.',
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
