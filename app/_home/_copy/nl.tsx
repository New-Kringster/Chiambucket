import type { HomeCopy } from './en';

/* De Nederlandse woorden van de homepage, in dezelfde vorm als en.tsx. */
const nl: HomeCopy = {
  meta: {
    title: 'Braven Chiam | Hardware, software en design',
    description: 'Het portfolio van Braven Chiam, een engineeringstudent in Singapore die bouwt van printplaat tot cloud, zoals een 5G-rover en een watermeterlezer.',
    keywords: 'Braven Chiam, Chiambucket, OCR Reader, DrumNet, Project June, 5G-rover, BeadReader, Shebang, M5Stack, LoRA Messenger, ESP32, PCB-ontwerp, KiCad, Onshape, Next.js, homelab, fotografie, Singapore',
    ogDescription: 'Ik bouw dingen van printplaat tot in de cloud, zoals een zelfstandige watermeterlezer, een 5G-rover en een privé-boekenlezer.',
    twitterTitle: 'Braven Chiam',
    twitterDescription: 'Mijn projecten zijn onder meer een watermetercamera die op de chip leest, een 5G-rover en een privé-boekenlezer.',
  },
  ld: {
    jobTitle: 'Student Electronic and Computer Engineering',
    knowsAbout: [
      'Elektrotechniek', 'PCB-ontwerp', 'Embedded systemen', 'ESP32',
      'Microcontrollers', '3D-CAD', 'UI-ontwerp', 'Fotografie', 'Selfhosting',
    ],
    juneHeadline: 'Project June, een 5G-rover',
    juneAbout: 'Een 5G-rover met drie live WebRTC-camerabeelden, MQTT-telemetrie, een ESP32-S3-sensorpakket, een MOSFET-motordriver en een 2S3P-accupakket, gebouwd in drie weken.',
    juneKeywords: '5G-rover, WebRTC, ESP32, MQTT, eigen PCB, KiCAD, Onshape, telemetrie',
    beadAbout: 'Een privé-boekenlezer, alleen op uitnodiging, met inloggen via een toegangscode, live zien wie er samen leest, een filter voor expliciete inhoud dat in SQL wordt afgedwongen, tekst- en webtoonboeken, leesstatistieken en offline gebruik. Gebouwd met Next.js, Supabase en Cloudflare R2.',
    beadKeywords: 'privé-boekenlezer, alleen op uitnodiging, Next.js, Supabase, Cloudflare R2, samen lezen, offline PWA',
  },

  /* ── Start ── */
  hero: {
    kicker: 'Hoi.',
    line: 'Ik ben Braven. Ik ontwerp de hardware van mijn projecten en de cloudinfrastructuur die ze ondersteunt.',
    artAlt: 'Een geschilderd ochtendtafereel met een parasolden op een grazige heuvel onder een saliegroene lucht en een lage zon aan de rechterkant',
    name: ['Braven', 'Chiam'],
    scroll: 'Scroll',
    annivTitle: 'Chiambucket wordt twee',
    annivLine: 'Eindelijk gearchiveerd! Alle versies van 2024 tot 2026',
    annivGo: 'Alle versies',
  },

  /* ── Hallo ── */
  hello: {
    said: 'Ik zit in mijn derde jaar Electronic and Computer Engineering aan Nanyang Polytechnic. Ik ben begonnen met het uit elkaar halen van een kapotte radio om te zien hoe die werkte, en nu ontwerp ik printplaten, schrijf ik firmware, bouw ik webapps en draai ik het homelab waar ze allemaal op leven.',
    layersTitle: 'Van chip tot cloud',
    layers: [
      { name: 'Firmware', line: 'Ik schrijf C en C++ voor ESP32-, Arduino- en M5Stack-boards, en pak MicroPython erbij als dat beter past.' },
      { name: 'Hardware', line: 'Ik teken schema’s en ontwerp printplaten in KiCad, en soldeer ze thuis, ook piepkleine SMD-onderdelen.' },
      { name: 'Software', line: 'Ik bouw webapps in Next.js en TypeScript, plus kleine Python-servers die in Docker draaien.' },
      { name: 'Infrastructuur', line: 'Mijn projecten draaien op mijn eigen homelab, waar AI-agents de servers, Docker en het UniFi-netwerk beheren, zodat ik dat niet hoef te doen.' },
      { name: 'Design', line: 'Ik modelleer behuizingen in Onshape, render in Blender, ontwerp interfaces in Figma en monteer van elk project een film in DaVinci Resolve.' },
    ],
    complete: 'Compleet',
  },

  flagships: {
    'proj-waterslop': {
      badge: 'Topproject',
      sub: 'Een camera op een batterij die een watermeter afleest, helemaal op de chip.',
      beats: [
        { title: 'Een vierlaags board in KiCad', text: 'Het is gebouwd rond een ESP32-S3 en een OV2640-camera, met LoRa, batterijlading en ledlampjes op hetzelfde board.' },
        { title: 'Een behuizing zonder schroeven', text: 'Ik heb hem in Onshape gemodelleerd. Hij klikt dicht met clips aan de zijkant en houdt het board op pootjes vast, dus hij gaat in elkaar zonder één stuk gereedschap.' },
        { title: 'DrumNet draait op de chip', text: 'Een neuraal netwerk met 693K parameters vindt de rollen, leest elk cijfer drie keer en stemt erover, allemaal op de ESP32-S3 in zo’n twee seconden.' },
      ],
      kind: 'Eigen project',
      lead: 'Ik heb deze watermeterlezer van begin tot eind gebouwd, van het board en de behuizing zonder schroeven tot DrumNet, een neuraal netwerk dat de rollen op de chip leest, zodat alleen het uiteindelijke getal via LoRaWAN de deur uit gaat.',
      stats: [{ v: '693K', l: 'parameters' }, { v: '~2 s', l: 'per meting' }, { v: '4-laags', l: 'eigen PCB' }, { v: 'LoRaWAN', l: 'zuinige link' }],
      posterAlt: 'De poster van de OCR Reader: DrumNet, een volledig verticaal geïntegreerde OCR-oplossing voor watermeters, en het board',
      extra: 'Open het verslag',
    },
    'proj-june': {
      badge: 'Uitgelicht hardwareproject',
      sub: 'Een 5G-rover die ik overal kan besturen waar bereik is.',
      beats: [
        { title: 'Drie telefoons als ogen', text: 'Telefoon 1 kijkt vooruit terwijl telefoon 2 en 3 links en rechts meekijken. Elk streamt zijn beeld via WebRTC naar mijn console, en twee ervan zijn ook de 5G-hotspots van de rover.' },
        { title: 'Telemetrie van de nachtrit', text: 'Tijdens het rijden maakt de ESP32-S3 verbinding met een telefoonhotspot en stuurt hij zijn GPS, temperatuur, luchtvochtigheid en lichtmetingen zo’n tien keer per seconde via MQTT terug.' },
        { title: 'Van controller tot de weg', text: 'Ik bestuur hem met een Xbox-controller vanuit mijn webconsole. De commando’s gaan via MQTT door mijn server en het beeld komt terug via mijn eigen TURN-server, zo’n seconde achter vanaf meer dan 8 km afstand.' },
      ],
      kind: 'Eigen project',
      lead: 'Een 5G-rover waarvan drie telefoons het beeld naar mijn console streamen, terwijl zijn sensoren melden wat er om hem heen is, en van het eerste idee tot de eerste rit duurde het drie weken.',
      stats: [{ v: '3', l: 'live videostreams' }, { v: '5G', l: 'mobiele link' }, { v: '8+', l: 'boordsensoren' }, { v: '3 weken', l: 'van idee tot rit' }],
      posterAlt: 'Project June: de rover die stof opwerpt naast zijn besturingsconsole en een Xbox-controller',
      extra: 'Bekijk de bouw',
    },
    'proj-pip': {
      badge: 'Uitgelicht softwareproject',
      sub: 'Een bureauhuisdier met een AI-agent als brein, gebouwd tijdens mijn stage bij M5Stack.',
      beats: [
        { title: 'Het wijst dingen aan', text: 'Vraag Pip je iets te laten zien en het maakt een screenshot, zoekt het stukje dat je bedoelt en tekent er direct een cirkel, een pijl en een kleine notitie overheen.' },
        { title: 'Het bouwt zijn eigen apps', text: 'Pip schrijft apps als ik erom vraag en bewaart ze in een la, als Lua-scripts die op de tablet draaien of als webapps die het vanaf mijn server aanbiedt.' },
        { title: 'Een bureaublad per chat', text: 'Als je de pil bovenaan omlaag trekt, opent een spotlightbalk, en elk gesprek krijgt zijn eigen bureaublad met een eigen kleur en een eigen Pip.' },
      ],
      kind: 'Stageproject, M5Stack',
      lead: 'Pip woont op een M5Stack Tab5 en denkt via de DeepSeek Harness op mijn server, zodat het een browser kan bedienen, apps kan bouwen en een oogje kan houden op mijn andere agents.',
      stats: [{ v: '106 s', l: 'voor een timer-app' }, { v: 'Lua', l: 'eigen applets' }, { v: 'Docker', l: 'webapplets' }, { v: '1 bureaublad', l: 'per chat' }],
      posterAlt: 'Pip, een cyaan bureauhuisdier met een gloeilamp, op de M5Stack Tab5',
    },
  },
  card: {
    label: '{name}, {badge}',
    tools: 'Tools',
    read: 'Lees het artikel',
  },

  /* ── De decorstukken ── */
  june: {
    feeds: {
      left: { label: 'Links', phone: 'Telefoon 2' },
      center: { label: 'Voor', phone: 'Telefoon 1' },
      right: { label: 'Rechts', phone: 'Telefoon 3' },
    },
    live: 'Live',
    tele: ['Breedte', 'Lengte', 'Satellieten', 'Temperatuur', 'Vocht', 'Snelheid'],
    place: 'Plek',
    placeName: 'Sembawang Park',
    link: [
      { label: 'Xbox-controller', sub: 'Bluetooth naar de console' },
      { label: 'Mijn server', sub: 'MQTT, signalering, TURN' },
      { label: 'Drie telefoons', sub: '5G-hotspot en camera’s' },
      { label: 'ESP32-S3', sub: 'Motoren en sensoren' },
    ],
  },
  pip: {
    shots: [
      'Pip omcirkelt de mitochondriën op een celdiagram op de Tab5',
      'De appla op de Tab5 met de NCIR Thermometer-app',
      'De spotlightbalk op de Tab5, die wisselt tussen bureaubladen',
    ],
  },

  /* ── Projecten ── */
  gallery: {
    title: 'Alle projecten',
    sub: 'Alles wat ik heb gebouwd voor school, tijdens mijn stage en op eigen houtje.',
    filters: 'Toon projecten',
    all: 'Alle',
    types: { personal: 'Eigen', school: 'School', internship: 'Stage' },
    atM5: 'bij M5Stack',
    flagship: 'Topproject',
    highlight: 'Uitgelicht',
    read: 'Lees',
    soon: 'Artikel volgt binnenkort',
  },
  projects: {
    'proj-waterslop': { title: 'OCR Reader', blurb: 'Een camera op een batterij die een watermeter afleest, waarbij een neuraal netwerk op een ESP32-S3 de cijfers leest en alleen het getal via LoRaWAN wordt verstuurd.' },
    'proj-june': { title: 'Project June', blurb: 'Een 5G-rover waarvan drie telefoons live video naar mijn console streamen, en ik bestuur hem met een Xbox-controller vanaf elke plek met bereik.' },
    'proj-pip': { title: 'Pip', blurb: 'Een bureauhuisdier op een M5Stack Tab5 met een AI-agentharness als brein, zodat het een browser kan bedienen en zijn eigen apps kan schrijven.' },
    'proj-lidar': { title: 'Stack-chan LiDAR', blurb: 'Stack-chan zwaait met zijn servo’s vier afstandssensoren door een kamer, en zijn camera kleurt de punten in tot een 3D-scan.' },
    'proj-beadreader': { title: 'BeadReader', blurb: 'Een privé-boekenlezer voor een paar vrienden, die inloggen met één toegangscode en elkaar live kunnen zien lezen.' },
    'proj-pantry': { title: 'Houdbaarheidstracker', blurb: 'Een houdbaarheidstracker voor op de koelkastdeur: je scant een barcode, kiest de houdbaarheidsdatum en het scherm laat zien wat je het eerst moet opeten.' },
    'proj-ruler': { title: 'Scroll Ruler', blurb: 'Een digitale liniaal gebouwd uit een AtomS3R en een Unit Scroll, die alles meet waar je het wieltje langs rolt.' },
    'proj-spotify': { title: 'Captain Spotify', blurb: 'Een kleine Spotify-speler op een Chain Captain die het album, de wachtrij of de meelopende songtekst laat zien, afhankelijk van hoe je hem vasthoudt.' },
    'proj-tab5spotify': { title: 'Tab5 Spotify', blurb: 'Een Now Playing-scherm voor Spotify op een Tab5, met songteksten die woord voor woord oplichten in zeven stijlen, van gewone regels tot grote posterletters.' },
    'proj-cadmouse': { title: '3D CAD-muis', blurb: 'Een M5Stack Capsule die werkt als draadloze 3D-muis voor Onshape, zodat het model meedraait als je hem in je hand draait.' },
    'proj-balancer': { title: 'Zelfbalancerende Core', blurb: 'Een CoreS3 die op de een of andere manier op één hoek balanceert, met de Roller485 op zijn rug als reactiewiel.' },
    'proj-lora': { title: 'LoRA Messenger', blurb: 'Twee ESP32-handhelds op mijn allereerste PCB, die tekst sturen via LoRa en ruwe tweewegspraak via ESP-NOW.' },
    'proj-lumen': { title: 'LUMEN', blurb: 'Een kamer die je met je stem bedient, op een ESP32, waar Whisper en DeepSeek wat je zegt omzetten in een commando dat via MQTT gaat.' },
    'proj-ema': { title: 'EMA Smart Home', blurb: 'Een smart home dat we als team bouwden en dat een A haalde, met vier BeagleBone Black-nodes die rapporteren aan een live 3D-dashboard.' },
    'proj-pandus': { title: 'Pandus Dispenser', blurb: 'Mijn allereerste schoolproject, een 3D-geprinte siroopdispenser van zes onderdelen, aangestuurd door een Arduino Uno.' },
    'proj-elecf': { title: 'ELEC-F Concept', blurb: 'Een alarm voor een walk-in vriezer op M5Stack, dat begint af te tellen als er iemand binnen wordt opgesloten.' },
    'proj-kauli': { title: 'Kauli Concept', blurb: 'Een productconcept dat ik pitchte voor een module over communicatievaardigheden, gerenderd in Blender.' },
    'proj-sol': { title: 'Series One Light', blurb: 'Een ultralichte gamingmuisbehuizing naar het voorbeeld van de ZeroMouse, die ik terug probeer te brengen naar 20 g.' },
    'proj-copyboard': { title: 'Copy Board', blurb: 'Een namaak in KiCad van het devboard van mijn school, gemaakt omdat ik het origineel niet mee naar huis mocht nemen.' },
    'proj-mc': { title: 'Minecraft Live Map', blurb: 'Een Paper-Minecraftserver in Docker op mijn homelab, met een live Dynmap van de hele wereld.' },
    'proj-webdev': { title: 'Webdev-project', blurb: 'Mijn allereerste werkende website, met de hand geschreven in HTML en CSS voor de les webontwikkeling.' },
  },


  /* ── Op de werkbank ── */
  bench: {
    title: 'Op de werkbank',
    sub: 'Dingen die ik heb gebouwd sinds het laatste artikel.',
    items: {
      shebang: {
        name: 'Shebang',
        status: 'Mijn hostingplatform',
        what: 'Eén plek voor inloggen, statische pagina’s, bestandshosting, korte links en een database voor elk project, allemaal zo ingericht dat mijn codeeragents voor me kunnen publiceren. De open-source MCP-client staat ook op npm.',
        stack: ['Next.js 16', 'Zelfgehoste Supabase', 'Postgres', 'MCP', 'Docker'],
        link: 'shebang-mcp op GitHub',
      },
      pip: {
        name: 'Pip',
        status: 'Bezig',
        what: 'Een bureaumaatje op een M5Stack Tab5 dat praat met mijn AI-agent thuis, wisselt tussen bureaubladen, op verzoek kleine apps bouwt en zelfs door zijn camera meekijkt.',
        stack: ['ESP32-P4', 'M5Stack Tab5', 'PlatformIO', 'Lua', 'Python'],
      },
      ncir: {
        name: 'NCIR-thermometerdemo’s',
        status: 'Firmware',
        what: 'Demo’s met live infraroodtemperatuur voor de NCIR- en NCIR 2-sensoren op M5Stack-schermen. De nieuwere slaat de bibliotheek van de fabrikant over en praat rechtstreeks met de sensor, en dezelfde codebase draait op zowel de CoreS3 als de klassieke Basic.',
        stack: ['M5Stack CoreS3', 'C++', 'I2C', 'PlatformIO'],
      },
      flashdeck: {
        name: 'Flashdeck',
        status: 'Tooling',
        what: 'Een plank in de browser voor mijn firmware die herkent welke ESP32 ik aansluit en de bijpassende build flasht, aangedreven door gewoon Python zonder dependencies.',
        stack: ['Python', 'Web Serial', 'ESP Web Tools'],
      },
    },
  },

  /* ── Wat ik kan ── */
  skills: {
    title: 'Wat ik kan',
    open: '{word}: {line}. Open de details',
    tiles: {
      hw: {
        word: 'Hardware', line: 'Boards die ik ontwerp en soldeer', title: 'Printplaten',
        blurb: 'Ik teken het schema en ontwerp het board in KiCad, en daarna soldeer ik alles zelf, SMD-onderdelen die ik thuis reflow inbegrepen.',
        points: ['Het vierlaagse board van de OCR Reader, gemaakt door JLCPCB', 'Het board van de LoRA Messenger, mijn allereerste PCB', 'Een zelfgemaakte namaak van het ATmega328-devboard van mijn school'],
        chips: ['KiCad', 'EAGLE', 'SMD-reflow', 'Schema-ontwerp'],
        links: ['OCR Reader', 'LoRA Messenger'],
      },
      fw: {
        word: 'Firmware', line: 'C, C++ en MicroPython', title: 'Microcontrollers waarmee ik bouw',
        blurb: 'De meeste van mijn projecten draaien op een microcontroller, en ik schrijf de firmware in C en C++ met PlatformIO, of in MicroPython als een snel prototype meer zin heeft.',
        points: ['ESP32, mijn standaard voor alles wat draadloos is', 'M5Stack-boards als ik snel een scherm en knoppen nodig heb', 'Arduino Uno en de ATmega328 voor simpelere projecten', 'BeagleBone Black als een groter project volledig Linux nodig heeft'],
        chips: ['ESP32', 'M5Stack', 'Arduino', 'BeagleBone', 'PlatformIO', 'C / C++', 'MicroPython'],
        links: ['Project June', 'LUMEN'],
      },
      sw: {
        word: 'Software', line: 'Webapps en kleine servers', title: 'Webapps en servers',
        blurb: 'Ik bouw webapps in Next.js en TypeScript, plus kleine Python-servers die in Docker draaien.',
        points: ['BeadReader, op Next.js, Supabase en Cloudflare R2', 'LUMEN, een FastAPI-server die spraak omzet in commando’s voor de kamer', 'Shebang, mijn eigen hostingplatform', 'Deze site, in Next.js op Vercel'],
        chips: ['Next.js', 'TypeScript', 'Supabase', 'Postgres', 'Python', 'FastAPI', 'Docker'],
        links: ['BeadReader', 'LUMEN'],
      },
      cad: {
        word: '3D en CAD', line: 'Behuizingen die meteen passen', title: 'Behuizingen die passen',
        blurb: 'Ik modelleer behuizingen en onderdelen in Onshape, render ze in Blender en blijf 3D-printen tot alles goed past.',
        points: ['De snap-fit-behuizing van de OCR Reader, zonder schroeven', 'De handheldbehuizing van de LoRA Messenger', 'De dispenser van Pandus in zes delen, die bij de eerste print al paste'],
        chips: ['Onshape', 'Blender', '3D-printen'],
      },
      infra: {
        word: 'Infrastructuur', line: 'Thuiscloud beheerd door agents', title: 'Een eigen homelab',
        blurb: 'Mijn homelab wordt gerund door AI-agents op een eigen server, en zij beheren de andere machines, het UniFi-netwerk en Cloudflare.',
        points: ['Agents die zelf apps deployen, het netwerk aanpassen en kapotte diensten repareren', 'Zelfgehoste diensten achter Nginx Proxy Manager en CrowdSec', 'De coturn- en MQTT-servers waar mijn hardwareprojecten op leunen'],
        chips: ['Unraid', 'Docker', 'UniFi', 'Cloudflare', 'Nginx', 'Tailscale', 'Claude Code'],
        link: 'Ontdek het HomeLab',
      },
      radio: {
        word: 'Draadloos', line: 'LoRa, ESP-NOW, MQTT en 5G', title: 'Radio’s en live links',
        blurb: 'Ik gebruik LoRa als ik bereik nodig heb, ESP-NOW voor snelle lokale links, MQTT voor telemetrie en WebRTC voor live video via 5G.',
        points: ['Drie live WebRTC-camerastreams via 5G bij Project June', 'Tekst over lange afstand via LoRa en tweewegspraak via ESP-NOW', 'LoRaWAN-metingen die de OCR Reader verstuurt'],
        chips: ['LoRa', 'LoRaWAN', 'ESP-NOW', 'MQTT', 'WebRTC', '5G'],
      },
      video: {
        word: 'Video', line: 'Een film bij elk project', title: 'Een film bij elk project',
        blurb: 'Als een project werkt, monteer en grade ik er een korte film van in DaVinci Resolve.',
        chips: ['DaVinci Resolve', 'Premiere Pro'],
        links: ['Bekijk de bouw van Project June'],
      },
      ui: {
        word: 'Design', line: 'Interfaces en posters', title: 'Interfaces en posters',
        blurb: 'Ik ontwerp dashboards en interfaces in Figma en Spline en maak posters in Photoshop.',
        points: ['De rijconsole van Project June en het smarthomedashboard van EMA', 'De poster van het ELEC-F-project'],
        chips: ['Figma', 'Spline', 'Photoshop'],
        links: ['EMA smarthome-UI'],
      },
      photo: {
        word: 'Fotografie', line: 'Vooral op reis', title: 'Foto’s',
        blurb: 'Fotografie is mijn favoriete creatieve uitlaatklep buiten de elektronica, en de meeste foto’s komen van reizen naar Nieuw-Zeeland, China en Europa.',
        link: 'Alle albums',
      },
    },
  },

  /* ── HomeLab ── */
  lab: {
    tag: 'Infrastructuur',
    title: 'HomeLab',
    sub: 'Vijf machines thuis, gerund door AI-agents.',
    lead: 'Ze bewaren mijn fotobibliotheek en bestanden en draaien de MQTT- en TURN-servers die Project June en LUMEN gebruiken, terwijl de agents op braven-agents alles beheren, van de containers tot het netwerk. Het tegoed voor teruggeleverde zonne-energie dekt de stroomrekening, en deze site zelf staat op Vercel.',
    facts: [{ v: '5', l: 'machines' }, { v: '24 TB', l: 'netto opslag' }, { v: '38', l: 'zelfgehoste apps' }],
    cta: 'Ontdek het HomeLab',
  },

  /* ── Foto’s ── */
  photos: {
    title: 'Fotografie',
    sub: 'Beelden uit Nieuw-Zeeland, China en Europa.',
    alt: 'Een foto uit het album {album}',
    albums: { nz: 'Nieuw-Zeeland', china: 'China', europe: 'Europa', highlights: 'Uitgelicht' },
    more: 'Alle albums',
  },

  /* ── Contact ── */
  contact: {
    title: 'Zeg hallo.',
    email: 'Mail me',
    all: 'Overal waar je me vindt',
  },
};

export default nl;
