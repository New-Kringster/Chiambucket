import type { HomeCopy } from './en';

/* The homepage in French. Same shape as en.tsx. */
const fr: HomeCopy = {
  meta: {
    title: 'Braven Chiam | Matériel, logiciel et design',
    description: 'Le portfolio de Braven Chiam, étudiant ingénieur à Singapour qui construit de la carte électronique au cloud, comme un rover 5G et un lecteur de compteur d’eau.',
    keywords: 'Braven Chiam, Chiambucket, OCR Reader, DrumNet, Project June, rover 5G, BeadReader, Shebang, M5Stack, LoRA Messenger, ESP32, conception de PCB, KiCad, Onshape, Next.js, homelab, photographie, Singapour',
    ogDescription: 'Je construis des choses de la carte électronique jusqu’au cloud, dont un lecteur de compteur d’eau autonome, un rover 5G et un lecteur de livres privé.',
    twitterTitle: 'Braven Chiam',
    twitterDescription: 'Parmi mes projets, une caméra de compteur d’eau qui lit directement sur la puce, un rover 5G et un lecteur de livres privé.',
  },
  ld: {
    jobTitle: 'Étudiant en génie électronique et informatique',
    knowsAbout: [
      'Génie électronique', 'Conception de PCB', 'Systèmes embarqués', 'ESP32',
      'Microcontrôleurs', 'CAO 3D', 'Design d’interface', 'Photographie', 'Auto-hébergement',
    ],
    juneHeadline: 'Project June, un rover 5G',
    juneAbout: 'Un rover 5G avec trois flux caméra WebRTC en direct, de la télémétrie MQTT, une suite de capteurs ESP32-S3, un driver moteur à MOSFET et une batterie 2S3P, construit en trois semaines.',
    juneKeywords: 'rover 5G, WebRTC, ESP32, MQTT, PCB sur mesure, KiCAD, Onshape, télémétrie',
    beadAbout: 'Un lecteur de livres en ligne privé, sur invitation uniquement, avec une connexion par code d’accès, une présence en direct pour lire ensemble, un filtre de contenu explicite appliqué en SQL, des livres en texte et en webtoon, des statistiques de lecture et un mode hors ligne. Construit avec Next.js, Supabase et Cloudflare R2.',
    beadKeywords: 'lecteur de livres privé, sur invitation, Next.js, Supabase, Cloudflare R2, lire ensemble, PWA hors ligne',
  },

  /* ── Start ── */
  hero: {
    kicker: 'Salut.',
    line: 'Moi, c’est Braven. Je conçois le matériel de mes projets et l’infrastructure cloud qui les soutient.',
    artAlt: 'Un matin peint : un pin parasol sur une colline herbeuse sous un ciel vert sauge, avec un soleil bas à droite',
    name: ['Braven', 'Chiam'],
    scroll: 'Défiler',
    annivTitle: 'Chiambucket a deux ans',
    annivLine: 'Enfin archivé ! Toutes les versions de 2024 à 2026',
    annivGo: 'Voir les versions',
  },

  /* ── Hello ── */
  hello: {
    said: 'Je suis en troisième année de génie électronique et informatique à Nanyang Polytechnic. J’ai commencé en démontant une radio cassée pour voir comment elle marchait, et maintenant je conçois des cartes électroniques, j’écris du firmware, je crée des applis web et je fais tourner le homelab sur lequel tout ça vit.',
    layersTitle: 'De la puce au cloud',
    layers: [
      { name: 'Firmware', line: 'J’écris du C et du C++ pour les cartes ESP32, Arduino et M5Stack, et je sors le MicroPython quand ça s’y prête.' },
      { name: 'Matériel', line: 'Je dessine les schémas et je route les cartes dans KiCad, puis je les soude chez moi, même les minuscules composants CMS.' },
      { name: 'Logiciel', line: 'Je crée des applis web en Next.js et TypeScript, plus de petits serveurs Python qui tournent dans Docker.' },
      { name: 'Infrastructure', line: 'Mes projets tournent sur mon propre homelab, où des agents IA s’occupent des serveurs, de Docker et du réseau UniFi à ma place.' },
      { name: 'Design', line: 'Je modélise les boîtiers dans Onshape, je fais les rendus dans Blender, je conçois les interfaces dans Figma et je monte un film de chaque projet dans DaVinci Resolve.' },
    ],
    complete: 'Complet',
  },

  /* ── The flagship chapters and their cards ── */
  flagships: {
    'proj-waterslop': {
      badge: 'Projet phare',
      sub: 'Une caméra sur batterie qui lit un compteur d’eau, entièrement sur la puce.',
      beats: [
        { title: 'Une carte à quatre couches dans KiCad', text: 'Elle est construite autour d’un ESP32-S3 et d’une caméra OV2640, avec LoRa, la charge de la batterie et des LED sur la même carte.' },
        { title: 'Un boîtier sans vis', text: 'Je l’ai modélisé dans Onshape, il se ferme avec des clips latéraux et tient la carte sur des plots, donc il se monte sans un seul outil.' },
        { title: 'DrumNet tourne sur la puce', text: 'Un réseau de neurones de 693K paramètres trouve les tambours, lit chaque chiffre trois fois et vote, le tout sur l’ESP32-S3 en environ deux secondes.' },
      ],
      kind: 'Projet perso',
      lead: 'J’ai construit ce lecteur de compteur d’eau de bout en bout, de la carte et du boîtier sans vis jusqu’à DrumNet, un réseau de neurones qui lit les tambours sur la puce, si bien que seul le nombre final part en LoRaWAN.',
      stats: [{ v: '693K', l: 'paramètres' }, { v: '~2 s', l: 'par lecture' }, { v: '4 couches', l: 'PCB sur mesure' }, { v: 'LoRaWAN', l: 'liaison basse conso' }],
      posterAlt: 'L’affiche de l’OCR Reader : DrumNet, une solution OCR de compteur d’eau entièrement intégrée verticalement, et la carte',
      extra: 'Voir le rapport',
    },
    'proj-june': {
      badge: 'Projet matériel à la une',
      sub: 'Un rover 5G que je peux piloter partout où il y a du réseau.',
      beats: [
        { title: 'Trois téléphones pour yeux', text: 'Le téléphone 1 regarde devant pendant que les téléphones 2 et 3 surveillent la gauche et la droite, chacun envoyant son image à ma console en WebRTC, et deux d’entre eux servent aussi de hotspots 5G au rover.' },
        { title: 'La télémétrie de la sortie de nuit', text: 'Pendant qu’il roule, l’ESP32-S3 se connecte à un hotspot de téléphone et renvoie son GPS, sa température, son humidité et sa luminosité en MQTT environ dix fois par seconde.' },
        { title: 'De la manette à la route', text: 'Je le pilote avec une manette Xbox depuis ma console web, les commandes passant par mon serveur en MQTT et la vidéo revenant par mon propre serveur TURN, avec environ une seconde de retard à plus de 8 km.' },
      ],
      kind: 'Projet perso',
      lead: 'Un rover 5G dont les trois téléphones envoient l’image à ma console pendant que ses capteurs décrivent ce qui l’entoure, et il est passé de la première idée au premier trajet en trois semaines.',
      stats: [{ v: '3', l: 'flux vidéo en direct' }, { v: '5G', l: 'liaison cellulaire' }, { v: '8+', l: 'capteurs embarqués' }, { v: '3 semaines', l: 'de l’idée à la route' }],
      posterAlt: 'Project June : le rover qui soulève la poussière à côté de sa console de pilotage et d’une manette Xbox',
      extra: 'Voir la vidéo',
    },
    'proj-pip': {
      badge: 'Projet logiciel à la une',
      sub: 'Un compagnon de bureau avec un agent IA pour cerveau, construit pendant mon stage chez M5Stack.',
      beats: [
        { title: 'Il te montre les choses', text: 'Demande à Pip de te montrer quelque chose, et il fait une capture d’écran, trouve l’élément que tu veux dire et dessine par-dessus un cercle, une flèche et une petite note.' },
        { title: 'Il crée ses propres applis', text: 'Pip écrit des applis quand je le lui demande et les range dans un tiroir, soit sous forme de scripts Lua qui tournent sur la tablette, soit sous forme d’applis web servies depuis mon serveur.' },
        { title: 'Un bureau par conversation', text: 'Tirer vers le bas la pilule en haut ouvre une barre spotlight, et chaque conversation a son propre bureau, avec sa couleur et son propre Pip.' },
      ],
      kind: 'Projet de stage, M5Stack',
      lead: 'Pip vit sur une M5Stack Tab5 et réfléchit grâce au DeepSeek Harness sur mon serveur, ce qui lui permet de piloter un navigateur, de créer des applis et de garder un œil sur mes autres agents.',
      stats: [{ v: '106 s', l: 'pour créer une appli minuteur' }, { v: 'Lua', l: 'applets natifs' }, { v: 'Docker', l: 'applets web' }, { v: '1 bureau', l: 'par conversation' }],
      posterAlt: 'Pip, un compagnon de bureau cyan avec une ampoule, sur la M5Stack Tab5',
    },
  },
  card: {
    label: '{name}, {badge}',
    tools: 'Outils',
    read: 'Lire l’article',
  },

  /* ── The set pieces ── */
  june: {
    feeds: {
      left: { label: 'Gauche', phone: 'Tél. 2' },
      center: { label: 'Avant', phone: 'Tél. 1' },
      right: { label: 'Droite', phone: 'Tél. 3' },
    },
    live: 'Direct',
    tele: ['Latitude', 'Longitude', 'Satellites', 'Température', 'Humidité', 'Vitesse'],
    place: 'Lieu',
    placeName: 'Sembawang Park',
    link: [
      { label: 'Manette Xbox', sub: 'Bluetooth vers la console' },
      { label: 'Mon serveur', sub: 'MQTT, signalisation, TURN' },
      { label: 'Trois téléphones', sub: 'Hotspot 5G et caméras' },
      { label: 'ESP32-S3', sub: 'Moteurs et capteurs' },
    ],
  },
  pip: {
    shots: [
      'Pip qui entoure les mitochondries sur un schéma de cellule, sur la Tab5',
      'Le tiroir d’applis de la Tab5 avec l’appli NCIR Thermometer',
      'La barre spotlight sur la Tab5, qui passe d’un bureau à l’autre',
    ],
  },

  /* ── Projects ── */
  gallery: {
    title: 'Tous les projets',
    sub: 'Tout ce que j’ai construit pour l’école, en stage et de mon côté.',
    filters: 'Afficher les projets',
    all: 'Tous',
    types: { personal: 'Perso', school: 'École', internship: 'Stage' },
    atM5: 'chez M5Stack',
    flagship: 'Phare',
    highlight: 'À la une',
    read: 'Lire',
    soon: 'Article bientôt',
  },
  projects: {
    'proj-waterslop': { title: 'OCR Reader', blurb: 'Une caméra sur batterie qui lit un compteur d’eau, où un réseau de neurones sur un ESP32-S3 lit les chiffres et seul le nombre part en LoRaWAN.' },
    'proj-june': { title: 'Project June', blurb: 'Un rover 5G dont les trois téléphones envoient de la vidéo en direct à ma console, et que je pilote avec une manette Xbox partout où il y a du réseau.' },
    'proj-pip': { title: 'Pip', blurb: 'Un compagnon de bureau sur une M5Stack Tab5 avec un harness d’agent IA pour cerveau, qui peut piloter un navigateur et écrire ses propres applis.' },
    'proj-lidar': { title: 'Stack-chan LiDAR', blurb: 'Stack-chan balaie une pièce avec quatre capteurs de distance grâce à ses servos, et sa caméra colore les points pour former un scan 3D.' },
    'proj-beadreader': { title: 'BeadReader', blurb: 'Un lecteur de livres privé pour quelques amis, qui se connectent avec un seul code d’accès et se voient lire en direct.' },
    'proj-pantry': { title: 'Pantry Expiry Tracker', blurb: 'Un suivi des dates de péremption pour la porte du frigo, où tu scannes un code-barres, tu choisis la date de péremption et l’écran montre quoi manger en premier.' },
    'proj-ruler': { title: 'Scroll Ruler', blurb: 'Une règle numérique construite avec un AtomS3R et un Unit Scroll, qui mesure tout ce le long de quoi tu fais rouler sa molette.' },
    'proj-spotify': { title: 'Captain Spotify', blurb: 'Un minuscule lecteur Spotify sur un Chain Captain qui montre l’album, la file ou les paroles synchronisées selon la façon dont tu le tiens.' },
    'proj-tab5spotify': { title: 'Tab5 Spotify', blurb: 'Un écran « en cours de lecture » pour Spotify sur un Tab5, avec des paroles qui s’allument mot après mot dans sept styles, des lignes simples aux grosses lettres façon affiche.' },
    'proj-cadmouse': { title: '3D CAD Mouse', blurb: 'Une M5Stack Capsule qui sert de souris 3D sans fil pour Onshape, si bien que le modèle tourne quand tu la tournes dans ta main.' },
    'proj-balancer': { title: 'Self-Balancing Core', blurb: 'Une CoreS3 qui tient on ne sait comment en équilibre sur un coin, avec le Roller485 dans son dos qui tourne comme roue de réaction.' },
    'proj-lora': { title: 'LoRA Messenger', blurb: 'Deux appareils portables ESP32 sur mon tout premier PCB, qui envoient du texte en LoRa et une voix bidirectionnelle un peu brute en ESP-NOW.' },
    'proj-lumen': { title: 'LUMEN', blurb: 'Une pièce pilotée à la voix sur un ESP32, où Whisper et DeepSeek transforment ce que tu dis en commande envoyée en MQTT.' },
    'proj-ema': { title: 'EMA Smart Home', blurb: 'Une maison connectée faite en équipe, qui a décroché un A, avec quatre nœuds BeagleBone Black qui remontent leurs données à un tableau de bord 3D en direct.' },
    'proj-pandus': { title: 'Pandus Dispenser', blurb: 'Mon tout premier projet d’école, un distributeur de sirop imprimé en 3D en six pièces et piloté par un Arduino Uno.' },
    'proj-elecf': { title: 'ELEC-F Concept', blurb: 'Une alarme de chambre froide sur M5Stack qui lance un compte à rebours dès que quelqu’un se retrouve enfermé.' },
    'proj-kauli': { title: 'Kauli Concept', blurb: 'Un concept de produit que j’ai présenté pour un module de communication, avec des rendus dans Blender.' },
    'proj-sol': { title: 'Series One Light', blurb: 'Une coque de souris gaming ultralégère inspirée de la ZeroMouse, que j’essaie de ramener à 20 g.' },
    'proj-copyboard': { title: 'Copy Board', blurb: 'Une recréation dans KiCad de la carte de dev de mon école, faite parce que je ne pouvais pas ramener l’originale chez moi.' },
    'proj-mc': { title: 'Minecraft Live Map', blurb: 'Un serveur Minecraft Paper dans Docker sur mon homelab, avec une Dynmap en direct de tout le monde.' },
    'proj-webdev': { title: 'Web Development Prj', blurb: 'Mon tout premier site qui marche, écrit à la main en HTML et CSS pour le cours de web.' },
  },


  /* ── On the bench ── */
  bench: {
    title: 'Sur l’établi',
    sub: 'Ce que j’ai construit depuis le dernier article.',
    items: {
      shebang: {
        name: 'Shebang',
        status: 'Mon hébergement',
        what: 'Un seul endroit pour la connexion, les pages statiques, l’hébergement de fichiers, les liens courts et une base de données pour chaque projet, le tout pensé pour que mes agents de code publient à ma place. Son client MCP open source est aussi sur npm.',
        stack: ['Next.js 16', 'Supabase auto-hébergé', 'Postgres', 'MCP', 'Docker'],
        link: 'shebang-mcp sur GitHub',
      },
      pip: {
        name: 'Pip',
        status: 'En cours',
        what: 'Un compagnon de bureau sur une M5Stack Tab5 qui parle à mon agent IA à la maison, passe d’un bureau à l’autre, crée de petites applis sur demande et jette même un œil avec sa caméra.',
        stack: ['ESP32-P4', 'M5Stack Tab5', 'PlatformIO', 'Lua', 'Python'],
      },
      ncir: {
        name: 'Démos thermomètre NCIR',
        status: 'Firmware',
        what: 'Des démos de température infrarouge en direct pour les capteurs NCIR et NCIR 2 sur des écrans M5Stack. Le plus récent se passe de la bibliothèque du fabricant pour parler directement au capteur, et la même base de code tourne sur la CoreS3 et sur la Basic classique.',
        stack: ['M5Stack CoreS3', 'C++', 'I2C', 'PlatformIO'],
      },
      flashdeck: {
        name: 'Flashdeck',
        status: 'Outils',
        what: 'Une étagère dans le navigateur pour mes firmwares, qui repère l’ESP32 que je branche et flashe la bonne version, avec du Python pur sans aucune dépendance.',
        stack: ['Python', 'Web Serial', 'ESP Web Tools'],
      },
    },
  },

  /* ── My skills ── */
  skills: {
    title: 'Mes compétences',
    open: '{word} : {line}. Voir les détails',
    tiles: {
      hw: {
        word: 'Matériel', line: 'Des cartes que je route et soude', title: 'Cartes électroniques',
        blurb: 'Je dessine le schéma et je route la carte dans KiCad, puis je soude tout moi-même, CMS en refusion à la maison compris.',
        points: ['La carte à quatre couches de l’OCR Reader, fabriquée par JLCPCB', 'La carte du LoRA Messenger, mon tout premier PCB', 'Une recréation de zéro de la carte de dev ATmega328 de mon école'],
        chips: ['KiCad', 'EAGLE', 'Refusion CMS', 'Saisie de schéma'],
        links: ['OCR Reader', 'LoRA Messenger'],
      },
      fw: {
        word: 'Firmware', line: 'C, C++ et MicroPython', title: 'Mes microcontrôleurs',
        blurb: 'La plupart de mes projets tournent sur un microcontrôleur, et j’écris le firmware en C et C++ avec PlatformIO, ou en MicroPython quand un prototype rapide a plus de sens.',
        points: ['L’ESP32, mon choix par défaut pour tout ce qui est sans fil', 'Les cartes M5Stack quand il me faut vite un écran et des boutons', 'L’Arduino Uno et l’ATmega328 pour les projets plus simples', 'La BeagleBone Black quand un projet plus gros demande un vrai Linux'],
        chips: ['ESP32', 'M5Stack', 'Arduino', 'BeagleBone', 'PlatformIO', 'C / C++', 'MicroPython'],
        links: ['Project June', 'LUMEN'],
      },
      sw: {
        word: 'Logiciel', line: 'Applis web et petits serveurs', title: 'Applis web et serveurs',
        blurb: 'Je crée des applis web en Next.js et TypeScript et j’écris de petits serveurs Python qui tournent dans Docker.',
        points: ['BeadReader, sur Next.js, Supabase et Cloudflare R2', 'LUMEN, un serveur FastAPI qui transforme la parole en commandes pour la pièce', 'Shebang, ma propre plateforme d’hébergement', 'Ce site, en Next.js sur Vercel'],
        chips: ['Next.js', 'TypeScript', 'Supabase', 'Postgres', 'Python', 'FastAPI', 'Docker'],
        links: ['BeadReader', 'LUMEN'],
      },
      cad: {
        word: '3D et CAO', line: 'Des boîtiers justes du premier coup', title: 'Des boîtiers qui s’ajustent',
        blurb: 'Je modélise boîtiers et pièces dans Onshape, je fais les rendus dans Blender et je continue d’imprimer en 3D jusqu’à ce que tout s’ajuste.',
        points: ['Le boîtier à clips sans vis de l’OCR Reader', 'Le boîtier portable du LoRA Messenger', 'Le corps en six pièces du distributeur Pandus, bon dès la première impression'],
        chips: ['Onshape', 'Blender', 'Impression 3D'],
      },
      infra: {
        word: 'Infrastructure', line: 'Un cloud géré par des agents', title: 'Mon propre homelab',
        blurb: 'Mon homelab est géré par des agents IA sur un serveur rien qu’à eux, et ils s’occupent des autres machines, du réseau UniFi et de Cloudflare.',
        points: ['Des agents qui déploient des applis, modifient le réseau et réparent tout seuls les services en panne', 'Des services auto-hébergés derrière Nginx Proxy Manager et CrowdSec', 'Les serveurs coturn et MQTT dont dépendent mes projets matériels'],
        chips: ['Unraid', 'Docker', 'UniFi', 'Cloudflare', 'Nginx', 'Tailscale', 'Claude Code'],
        link: 'Explorer le HomeLab',
      },
      radio: {
        word: 'Sans fil', line: 'LoRa, ESP-NOW, MQTT et 5G', title: 'Radios et liens en direct',
        blurb: 'J’utilise LoRa quand il me faut de la portée, ESP-NOW pour les liaisons locales rapides, MQTT pour la télémétrie et WebRTC pour la vidéo en direct en 5G.',
        points: ['Trois flux caméra WebRTC en direct en 5G sur Project June', 'Du texte longue portée en LoRa et de la voix bidirectionnelle en ESP-NOW', 'Les relevés LoRaWAN envoyés par l’OCR Reader'],
        chips: ['LoRa', 'LoRaWAN', 'ESP-NOW', 'MQTT', 'WebRTC', '5G'],
      },
      video: {
        word: 'Vidéo', line: 'Un film par projet', title: 'Un film par projet',
        blurb: 'Quand un projet marche, je monte et j’étalonne un court film dans DaVinci Resolve.',
        chips: ['DaVinci Resolve', 'Premiere Pro'],
        links: ['Voir le film de Project June'],
      },
      ui: {
        word: 'Design', line: 'Interfaces et affiches', title: 'Interfaces et affiches',
        blurb: 'Je conçois des tableaux de bord et des interfaces dans Figma et Spline, et je fais des affiches dans Photoshop.',
        points: ['La console de pilotage de Project June et le tableau de bord de la maison connectée EMA', 'L’affiche du projet ELEC-F'],
        chips: ['Figma', 'Spline', 'Photoshop'],
        links: ['L’interface EMA'],
      },
      photo: {
        word: 'Photo', line: 'Surtout en voyage', title: 'Photos',
        blurb: 'La photo est mon loisir créatif préféré loin des circuits, et la plupart de mes photos viennent de voyages en Nouvelle-Zélande, en Chine et en Europe.',
        link: 'Voir tous les albums',
      },
    },
  },

  /* ── HomeLab ── */
  lab: {
    tag: 'Infrastructure',
    title: 'HomeLab',
    sub: 'Cinq machines à la maison, gérées par des agents IA.',
    lead: 'Elles gardent ma photothèque et mes fichiers et font tourner les serveurs MQTT et TURN qu’utilisent Project June et LUMEN, pendant que les agents de braven-agents gèrent tout, des conteneurs jusqu’au réseau. Les crédits de revente solaire couvrent la facture d’électricité, et ce site, lui, est hébergé sur Vercel.',
    facts: [{ v: '5', l: 'machines' }, { v: '24 To', l: 'de stockage utile' }, { v: '38', l: 'applis auto-hébergées' }],
    cta: 'Explorer le HomeLab',
  },

  /* ── Photos ── */
  photos: {
    title: 'Photographie',
    sub: 'Des images de Nouvelle-Zélande, de Chine et d’Europe.',
    alt: 'Une photo de l’album {album}',
    albums: { nz: 'Nouvelle-Zélande', china: 'Chine', europe: 'Europe', highlights: 'Sélection' },
    more: 'Voir tous les albums',
  },

  /* ── Contact ── */
  contact: {
    title: 'Dis bonjour.',
    email: 'Écris-moi',
    all: 'Tous les moyens de me joindre',
  },
};

export default fr;
