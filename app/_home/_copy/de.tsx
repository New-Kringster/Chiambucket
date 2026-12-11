import type { HomeCopy } from './en';

/* The homepage's German words, in the shape of en.tsx. */
const de: HomeCopy = {
  meta: {
    title: 'Braven Chiam | Hardware, Software und Design',
    description: 'Das Portfolio von Braven Chiam, einem Ingenieurstudenten aus Singapur, der von der Platine bis in die Cloud baut, etwa einen 5G-Rover und einen Wasserzählerleser.',
    keywords: 'Braven Chiam, Chiambucket, OCR Reader, DrumNet, Project June, 5G-Rover, BeadReader, Shebang, M5Stack, LoRA Messenger, ESP32, Platinendesign, KiCad, Onshape, Next.js, Homelab, Fotografie, Singapur',
    ogDescription: 'Ich baue Dinge von der Platine bis hinauf in die Cloud, darunter einen eigenständigen Wasserzählerleser, einen 5G-Rover und eine private Lese-App für Bücher.',
    twitterTitle: 'Braven Chiam',
    twitterDescription: 'Zu meinen Projekten gehören eine Wasserzähler-Kamera, die direkt auf dem Chip liest, ein 5G-Rover und eine private Lese-App für Bücher.',
  },
  ld: {
    jobTitle: 'Student der Elektronik und Technischen Informatik',
    knowsAbout: [
      'Elektrotechnik', 'Platinendesign', 'Eingebettete Systeme', 'ESP32',
      'Mikrocontroller', '3D-CAD', 'UI-Design', 'Fotografie', 'Self-Hosting',
    ],
    juneHeadline: 'Project June, ein 5G-Rover',
    juneAbout: 'Ein 5G-Rover mit drei Live-Kamerabildern über WebRTC, MQTT-Telemetrie, einer Sensoreinheit mit ESP32-S3, einem MOSFET-Motortreiber und einem 2S3P-Akkupack, gebaut in drei Wochen.',
    juneKeywords: '5G-Rover, WebRTC, ESP32, MQTT, eigene Platine, KiCAD, Onshape, Telemetrie',
    beadAbout: 'Eine private Online-Lese-App nur auf Einladung, mit Anmeldung per Zugangscode, Live-Anzeige, wer gerade mitliest, einer per SQL durchgesetzten Sperre für explizite Inhalte, Text- und Webtoon-Büchern, Lesestatistiken und Offline-Modus. Gebaut mit Next.js, Supabase und Cloudflare R2.',
    beadKeywords: 'private Lese-App, nur auf Einladung, Next.js, Supabase, Cloudflare R2, gemeinsam lesen, Offline-PWA',
  },

  hero: {
    kicker: 'Hallo.',
    line: 'Ich bin Braven. Ich entwerfe die Hardware meiner Projekte und die Cloud-Infrastruktur, die sie trägt.',
    artAlt: 'Ein gemalter Morgen mit einer Schirmkiefer auf einem grasbewachsenen Hügel unter salbeigrünem Himmel und tiefstehender Sonne rechts',
    name: ['Braven', 'Chiam'],
    scroll: 'Weiter',
    annivTitle: 'Chiambucket wird zwei',
    annivLine: 'Endlich archiviert! Alle Versionen von 2024 bis 2026',
    annivGo: 'Alle Versionen',
  },

  hello: {
    said: 'Ich studiere im dritten Jahr Elektronik und Technische Informatik an der Nanyang Polytechnic. Los ging es damit, dass ich ein kaputtes Radio auseinandergenommen habe, um zu sehen, wie es funktioniert, und heute entwerfe ich Platinen, schreibe Firmware, baue Web-Apps und betreibe das Homelab, auf dem sie alle laufen.',
    layersTitle: 'Vom Chip bis in die Cloud',
    layers: [
      { name: 'Firmware', line: 'Ich schreibe C und C++ für ESP32-, Arduino- und M5Stack-Boards, und greife zu MicroPython, wenn es passt.' },
      { name: 'Hardware', line: 'Ich zeichne Schaltpläne und layoute Platinen in KiCad und löte sie dann zu Hause, winzige SMD-Bauteile inklusive.' },
      { name: 'Software', line: 'Ich baue Web-Apps mit Next.js und TypeScript dazu kleine Python-Server, die in Docker laufen.' },
      { name: 'Infrastruktur', line: 'Meine Projekte laufen auf meinem eigenen Homelab, wo KI-Agenten die Server, Docker und das UniFi-Netzwerk betreuen, damit ich es nicht muss.' },
      { name: 'Design', line: 'Ich modelliere Gehäuse in Onshape, rendere in Blender, gestalte Oberflächen in Figma und schneide in DaVinci Resolve zu jedem Projekt einen Film.' },
    ],
    complete: 'Fertig',
  },

  flagships: {
    'proj-waterslop': {
      badge: 'Vorzeigeprojekt',
      sub: 'Eine akkubetriebene Kamera, die einen Wasserzähler abliest, komplett auf dem Chip.',
      beats: [
        { title: 'Vierlagige Platine in KiCad', text: 'Sie ist um einen ESP32-S3 und eine OV2640-Kamera herum gebaut, mit LoRa, Akkuladung und LED-Beleuchtung auf derselben Platine.' },
        { title: 'Ein Gehäuse ohne Schrauben', text: 'Ich habe es in Onshape modelliert. Es rastet mit seitlichen Clips zu und hält die Platine auf Stiften, sodass es ganz ohne Werkzeug zusammengebaut wird.' },
        { title: 'DrumNet läuft auf dem Chip', text: 'Ein neuronales Netz mit 693K Parametern findet die Zählrollen, liest jede Ziffer dreimal und stimmt darüber ab, alles auf dem ESP32-S3 in etwa zwei Sekunden.' },
      ],
      kind: 'Eigenes Projekt',
      lead: 'Diesen Wasserzählerleser habe ich komplett selbst gebaut, von der Platine und dem schraubenlosen Gehäuse bis zu DrumNet, einem neuronalen Netz, das die Zählrollen direkt auf dem Chip liest, sodass nur die fertige Zahl über LoRaWAN rausgeht.',
      stats: [{ v: '693K', l: 'Parameter' }, { v: '~2 s', l: 'pro Messung' }, { v: '4 Lagen', l: 'eigenes PCB' }, { v: 'LoRaWAN', l: 'sparsamer Funk' }],
      posterAlt: 'Das OCR-Reader-Poster: DrumNet, eine komplett vertikal integrierte OCR-Lösung für Wasserzähler, und die Platine',
      extra: 'Bericht öffnen',
    },
    'proj-june': {
      badge: 'Hardware-Highlight',
      sub: 'Ein 5G-Rover, den ich überall fahren kann, wo es Empfang gibt.',
      beats: [
        { title: 'Drei Handys als Augen', text: 'Handy 1 schaut nach vorn, während Handy 2 und 3 nach links und rechts blicken. Jedes streamt sein Bild per WebRTC an meine Konsole, und zwei davon sind zugleich die 5G-Hotspots des Rovers.' },
        { title: 'Telemetrie von der Nachtfahrt', text: 'Während der Fahrt verbindet sich der ESP32-S3 mit einem Handy-Hotspot und schickt GPS, Temperatur, Luftfeuchtigkeit und Helligkeit etwa zehnmal pro Sekunde per MQTT zurück.' },
        { title: 'Vom Controller auf die Straße', text: 'Ich fahre ihn mit einem Xbox-Controller von meiner Web-Konsole aus. Die Befehle laufen per MQTT über meinen Server, und das Video kommt über meinen eigenen TURN-Server zurück, mit etwa einer Sekunde Verzögerung aus über 8 km Entfernung.' },
      ],
      kind: 'Eigenes Projekt',
      lead: 'Ein 5G-Rover, dessen drei Handys sein Bild an meine Konsole streamen, während seine Sensoren melden, was um ihn herum los ist, und vom ersten Konzept bis zur ersten Fahrt waren es drei Wochen.',
      stats: [{ v: '3', l: 'Live-Videostreams' }, { v: '5G', l: 'Mobilfunk' }, { v: '8+', l: 'Sensoren an Bord' }, { v: '3 Wochen', l: 'bis zur Fahrt' }],
      posterAlt: 'Project June: der Rover wirbelt Erde auf, daneben seine Fahrkonsole und ein Xbox-Controller',
      extra: 'Video ansehen',
    },
    'proj-pip': {
      badge: 'Software-Highlight',
      sub: 'Ein Schreibtisch-Haustier mit einem KI-Agenten als Gehirn, gebaut in meinem Praktikum bei M5Stack.',
      beats: [
        { title: 'Es zeigt dir Dinge', text: 'Bitte Pip, dir etwas zu zeigen, und es macht einen Screenshot, findet die Stelle, die du meinst, und zeichnet einen Kreis, einen Pfeil und eine kleine Notiz direkt darüber.' },
        { title: 'Es baut eigene Apps', text: 'Pip schreibt Apps, wenn ich darum bitte, und legt sie in einer Schublade ab, entweder als Lua-Skripte, die auf dem Tablet laufen, oder als Web-Apps, die es von meinem Server ausliefert.' },
        { title: 'Ein Desktop pro Chat', text: 'Ziehst du die Pille oben herunter, öffnet sich eine Spotlight-Leiste, und jede Unterhaltung bekommt ihren eigenen Desktop mit eigener Farbe und eigenem Pip.' },
      ],
      kind: 'Praktikumsprojekt, M5Stack',
      lead: 'Pip lebt auf einem M5Stack Tab5 und denkt über den DeepSeek Harness auf meinem Server, sodass es einen Browser steuern, Apps bauen und meine anderen Agenten im Auge behalten kann.',
      stats: [{ v: '106 s', l: 'für eine Timer-App' }, { v: 'Lua', l: 'native Applets' }, { v: 'Docker', l: 'Web-Applets' }, { v: '1 Desktop', l: 'pro Chat' }],
      posterAlt: 'Pip, ein cyanfarbenes Schreibtisch-Haustier mit einer Glühbirne, auf dem M5Stack Tab5',
    },
  },
  card: {
    label: '{name}, {badge}',
    tools: 'Tools',
    read: 'Artikel lesen',
  },

  june: {
    feeds: {
      left: { label: 'Links', phone: 'Handy 2' },
      center: { label: 'Vorne', phone: 'Handy 1' },
      right: { label: 'Rechts', phone: 'Handy 3' },
    },
    live: 'Live',
    tele: ['Breite', 'Länge', 'Satelliten', 'Temperatur', 'Feuchte', 'Tempo'],
    place: 'Ort',
    placeName: 'Sembawang Park',
    link: [
      { label: 'Xbox-Controller', sub: 'Bluetooth zur Konsole' },
      { label: 'Mein Server', sub: 'MQTT, Signaling, TURN' },
      { label: 'Drei Handys', sub: '5G-Hotspot und Kameras' },
      { label: 'ESP32-S3', sub: 'Motoren und Sensoren' },
    ],
  },
  pip: {
    shots: [
      'Pip kreist auf dem Tab5 die Mitochondrien in einem Zelldiagramm ein',
      'Die App-Schublade auf dem Tab5 mit der App NCIR Thermometer',
      'Die Spotlight-Leiste auf dem Tab5 beim Wechsel zwischen Desktops',
    ],
  },

  gallery: {
    title: 'Alle Projekte',
    sub: 'Alles, was ich für die Schule, im Praktikum und für mich selbst gebaut habe.',
    filters: 'Projekte zeigen',
    all: 'Alle',
    types: { personal: 'Eigene', school: 'Schule', internship: 'Praktikum' },
    atM5: 'bei M5Stack',
    flagship: 'Flaggschiff',
    highlight: 'Highlight',
    read: 'Lesen',
    soon: 'Artikel folgt bald',
  },
  projects: {
    'proj-waterslop': { title: 'OCR Reader', blurb: 'Eine akkubetriebene Kamera, die einen Wasserzähler abliest: Ein neuronales Netz auf einem ESP32-S3 liest die Ziffern, und nur die Zahl geht über LoRaWAN raus.' },
    'proj-june': { title: 'Project June', blurb: 'Ein 5G-Rover, dessen drei Handys Live-Video an meine Konsole streamen, und ich fahre ihn mit einem Xbox-Controller von überall, wo es Empfang gibt.' },
    'proj-pip': { title: 'Pip', blurb: 'Ein Schreibtisch-Haustier auf einem M5Stack Tab5 mit einem KI-Agenten-Harness als Gehirn, sodass es einen Browser steuern und eigene Apps schreiben kann.' },
    'proj-lidar': { title: 'Stack-chan LiDAR', blurb: 'Stack-chan schwenkt vier Abstandssensoren mit seinen Servos durch den Raum, und seine Kamera färbt die Punkte zu einem 3D-Scan ein.' },
    'proj-beadreader': { title: 'BeadReader', blurb: 'Eine private Lese-App für ein paar Freunde, die sich mit einem einzigen Zugangscode anmelden und einander live lesen sehen.' },
    'proj-pantry': { title: 'Haltbarkeits-Tracker', blurb: 'Ein Tracker fürs Ablaufdatum an der Kühlschranktür: Du scannst einen Barcode, wählst das Ablaufdatum, und der Bildschirm zeigt, was du zuerst essen solltest.' },
    'proj-ruler': { title: 'Scroll-Lineal', blurb: 'Ein digitales Lineal, gebaut aus einem AtomS3R und einer Unit Scroll, das alles misst, woran du sein Rad entlangrollst.' },
    'proj-spotify': { title: 'Captain Spotify', blurb: 'Ein kleiner Spotify-Player auf einem Chain Captain, der je nach Haltung das Album, die Queue oder den mitlaufenden Songtext zeigt.' },
    'proj-tab5spotify': { title: 'Tab5 Spotify', blurb: 'Ein Now-Playing-Bildschirm für Spotify auf einem Tab5, mit Songtexten, die in sieben Stilen Wort für Wort aufleuchten, von schlichten Zeilen bis zu großer Plakatschrift.' },
    'proj-cadmouse': { title: '3D-CAD-Maus', blurb: 'Eine M5Stack Capsule als kabellose 3D-Maus für Onshape, sodass sich das Modell dreht, wenn du sie in der Hand drehst.' },
    'proj-balancer': { title: 'Selbstbalancierender Core', blurb: 'Ein CoreS3, der irgendwie auf einer Ecke balanciert, mit dem Roller485 auf seinem Rücken, der sich als Reaktionsrad dreht.' },
    'proj-lora': { title: 'LoRA Messenger', blurb: 'Zwei ESP32-Handgeräte auf meiner allerersten Platine, die Text über LoRa und holprige Zwei-Wege-Sprache über ESP-NOW schicken.' },
    'proj-lumen': { title: 'LUMEN', blurb: 'Ein sprachgesteuerter Raum auf einem ESP32, in dem Whisper und DeepSeek Sprache in einen Befehl verwandeln, der über MQTT rausgeht.' },
    'proj-ema': { title: 'EMA Smart Home', blurb: 'Ein Smart Home im Team, das eine A-Note bekam, mit vier BeagleBone-Black-Knoten, die an ein Live-3D-Dashboard melden.' },
    'proj-pandus': { title: 'Pandus-Dispenser', blurb: 'Mein allererstes Schulprojekt, ein sechsteiliger, 3D-gedruckter Sirupspender, gesteuert von einem Arduino Uno.' },
    'proj-elecf': { title: 'ELEC-F-Konzept', blurb: 'Ein Alarm für begehbare Tiefkühlräume auf M5Stack, der herunterzählt, sobald jemand darin eingeschlossen wird.' },
    'proj-kauli': { title: 'Kauli-Konzept', blurb: 'Ein Produktkonzept, das ich für ein Modul zu Kommunikationsfähigkeiten gepitcht habe, gerendert in Blender.' },
    'proj-sol': { title: 'Series One Light', blurb: 'Ein ultraleichtes Gehäuse für eine Gaming-Maus, inspiriert von der ZeroMouse, das ich auf 20 g bringen will.' },
    'proj-copyboard': { title: 'Copy Board', blurb: 'Ein Nachbau des Dev-Boards meiner Schule in KiCad, weil ich das Original nicht mit nach Hause nehmen konnte.' },
    'proj-mc': { title: 'Minecraft-Livekarte', blurb: 'Ein Paper-Minecraft-Server in Docker auf meinem Homelab, mit einer Live-Dynmap der ganzen Welt.' },
    'proj-webdev': { title: 'Webentwicklung', blurb: 'Meine allererste funktionierende Website, von Hand in HTML und CSS geschrieben für den Webkurs.' },
  },


  bench: {
    title: 'In Arbeit',
    sub: 'Was ich seit dem letzten Artikel gebaut habe.',
    items: {
      shebang: {
        name: 'Shebang',
        status: 'Meine Hosting-Plattform',
        what: 'Ein Zuhause für Anmeldung, statische Seiten, Datei-Hosting, Kurzlinks und eine Datenbank für jedes Projekt, alles so aufgesetzt, dass meine Coding-Agenten für mich veröffentlichen können. Der Open-Source-MCP-Client ist auch auf npm.',
        stack: ['Next.js 16', 'Supabase, selbst gehostet', 'Postgres', 'MCP', 'Docker'],
        link: 'shebang-mcp auf GitHub',
      },
      pip: {
        name: 'Pip',
        status: 'In Arbeit',
        what: 'Ein Schreibtisch-Begleiter auf einem M5Stack Tab5, der mit meinem KI-Agenten zu Hause spricht, zwischen Desktops wechselt, auf Wunsch kleine Apps baut und sogar durch seine Kamera guckt.',
        stack: ['ESP32-P4', 'M5Stack Tab5', 'PlatformIO', 'Lua', 'Python'],
      },
      ncir: {
        name: 'NCIR-Thermometer-Demos',
        status: 'Firmware',
        what: 'Live-Demos der Infrarot-Temperatur für die Sensoren NCIR und NCIR 2 auf M5Stack-Bildschirmen. Der neuere kommt ohne Herstellerbibliothek aus und spricht direkt mit dem Sensor, und dieselbe Codebasis läuft auf dem CoreS3 und dem klassischen Basic.',
        stack: ['M5Stack CoreS3', 'C++', 'I2C', 'PlatformIO'],
      },
      flashdeck: {
        name: 'Flashdeck',
        status: 'Werkzeug',
        what: 'Ein Regal im Browser für meine Firmware, das erkennt, welchen ESP32 ich anstecke, und den passenden Build flasht, angetrieben von schlichtem Python ohne Abhängigkeiten.',
        stack: ['Python', 'Web Serial', 'ESP Web Tools'],
      },
    },
  },

  skills: {
    title: 'Fähigkeiten',
    open: '{word}: {line}. Details öffnen',
    tiles: {
      hw: {
        word: 'Hardware', line: 'Platinen entwerfen und löten', title: 'Platinen',
        blurb: 'Ich zeichne den Schaltplan und lege die Platine in KiCad an, dann löte ich alles selbst, SMD-Teile per Reflow zu Hause inklusive.',
        points: ['Die vierlagige Platine des OCR Reader, gefertigt von JLCPCB', 'Die Platine des LoRA Messenger, meine allererste', 'Ein Nachbau des ATmega328-Dev-Boards meiner Schule, von Grund auf'],
        chips: ['KiCad', 'EAGLE', 'SMD-Reflow', 'Schaltpläne'],
        links: ['OCR Reader', 'LoRA Messenger'],
      },
      fw: {
        word: 'Firmware', line: 'C, C++ und MicroPython', title: 'Meine Mikrocontroller',
        blurb: 'Die meisten meiner Projekte laufen auf einem Mikrocontroller, und die Firmware schreibe ich in C und C++ mit PlatformIO, oder in MicroPython, wenn ein schneller Prototyp mehr Sinn ergibt.',
        points: ['ESP32, meine erste Wahl für alles mit Funk', 'M5Stack-Boards, wenn ich schnell einen Bildschirm und Tasten brauche', 'Arduino Uno und der ATmega328 für einfachere Projekte', 'BeagleBone Black, wenn ein größeres Projekt volles Linux braucht'],
        chips: ['ESP32', 'M5Stack', 'Arduino', 'BeagleBone', 'PlatformIO', 'C / C++', 'MicroPython'],
        links: ['Project June', 'LUMEN'],
      },
      sw: {
        word: 'Software', line: 'Web-Apps und kleine Server', title: 'Web-Apps und Server',
        blurb: 'Ich baue Web-Apps mit Next.js und TypeScript und schreibe kleine Python-Server, die in Docker laufen.',
        points: ['BeadReader, mit Next.js, Supabase und Cloudflare R2', 'LUMEN, ein FastAPI-Server, der Sprache in Raumbefehle verwandelt', 'Shebang, meine eigene Hosting-Plattform', 'Diese Website, mit Next.js auf Vercel'],
        chips: ['Next.js', 'TypeScript', 'Supabase', 'Postgres', 'Python', 'FastAPI', 'Docker'],
        links: ['BeadReader', 'LUMEN'],
      },
      cad: {
        word: '3D und CAD', line: 'Gehäuse, die auf Anhieb passen', title: 'Gehäuse, die passen',
        blurb: 'Ich modelliere Gehäuse und Teile in Onshape, rendere sie in Blender und drucke so lange in 3D, bis die Passform stimmt.',
        points: ['Das schraubenlose Snap-Fit-Gehäuse des OCR Reader', 'Das Handgehäuse des LoRA Messenger', 'Der sechsteilige Korpus des Pandus-Dispensers, der beim ersten Druck passte'],
        chips: ['Onshape', 'Blender', '3D-Druck'],
      },
      infra: {
        word: 'Infrastruktur', line: 'Heimcloud, von Agenten betrieben', title: 'Ein eigenes Homelab',
        blurb: 'Mein Homelab wird von KI-Agenten auf einem eigenen Server betrieben, und sie betreuen die anderen Rechner, das UniFi-Netzwerk und Cloudflare.',
        points: ['Agenten, die selbstständig Apps deployen, das Netzwerk ändern und kaputte Dienste reparieren', 'Selbst gehostete Dienste hinter Nginx Proxy Manager und CrowdSec', 'Die coturn- und MQTT-Server, auf die meine Hardwareprojekte angewiesen sind'],
        chips: ['Unraid', 'Docker', 'UniFi', 'Cloudflare', 'Nginx', 'Tailscale', 'Claude Code'],
        link: 'HomeLab entdecken',
      },
      radio: {
        word: 'Funk', line: 'LoRa, ESP-NOW, MQTT und 5G', title: 'Funk und Live-Links',
        blurb: 'Ich nutze LoRa, wenn ich Reichweite brauche, ESP-NOW für schnelle lokale Verbindungen, MQTT für Telemetrie und WebRTC für Live-Video über 5G.',
        points: ['Drei Live-Kamerastreams per WebRTC über 5G bei Project June', 'Text über große Distanz per LoRa und Zwei-Wege-Sprache per ESP-NOW', 'LoRaWAN-Messwerte, die der OCR Reader sendet'],
        chips: ['LoRa', 'LoRaWAN', 'ESP-NOW', 'MQTT', 'WebRTC', '5G'],
      },
      video: {
        word: 'Video', line: 'Ein Film pro Projekt', title: 'Ein Film pro Projekt',
        blurb: 'Sobald ein Projekt läuft, schneide ich in DaVinci Resolve einen kurzen Film davon und mache das Color Grading.',
        chips: ['DaVinci Resolve', 'Premiere Pro'],
        links: ['Video zu Project June'],
      },
      ui: {
        word: 'Design', line: 'Oberflächen und Poster', title: 'Oberflächen und Poster',
        blurb: 'Ich gestalte Dashboards und Oberflächen in Figma und Spline und mache Poster in Photoshop.',
        points: ['Die Fahrkonsole von Project June und das Dashboard des EMA Smart Home', 'Das Poster zum ELEC-F-Projekt'],
        chips: ['Figma', 'Spline', 'Photoshop'],
        links: ['EMA-Smart-Home-UI'],
      },
      photo: {
        word: 'Fotografie', line: 'Meist auf Reisen', title: 'Fotos',
        blurb: 'Fotografie ist mein liebstes kreatives Ventil abseits von Schaltungen, und die meisten meiner Fotos stammen von Reisen durch Neuseeland, China und Europa.',
        link: 'Alle Alben',
      },
    },
  },

  lab: {
    tag: 'Infrastruktur',
    title: 'HomeLab',
    sub: 'Fünf Rechner zu Hause, betrieben von KI-Agenten.',
    lead: 'Auf ihnen liegen meine Fotobibliothek und Dateien, und sie betreiben die MQTT- und TURN-Server, die Project June und LUMEN nutzen, während die Agenten auf braven-agents alles verwalten, von den Containern bis zum Netzwerk. Gutschriften für eingespeisten Solarstrom decken die Stromrechnung, und diese Website selbst läuft auf Vercel.',
    facts: [{ v: '5', l: 'Rechner' }, { v: '24 TB', l: 'nutzbar' }, { v: '38', l: 'gehostete Apps' }],
    cta: 'HomeLab entdecken',
  },

  photos: {
    title: 'Fotografie',
    sub: 'Bilder aus Neuseeland, China und Europa.',
    alt: 'Ein Foto aus dem Album {album}',
    albums: { nz: 'Neuseeland', china: 'China', europe: 'Europa', highlights: 'Highlights' },
    more: 'Alle Alben',
  },

  contact: {
    title: 'Sag hallo.',
    email: 'Mail mir',
    all: 'Alle Wege zu mir',
  },
};

export default de;
