import type { HomeCopy } from './en';

/* The homepage's Spanish words. */
const es: HomeCopy = {
  meta: {
    title: 'Braven Chiam | Hardware, software y diseño',
    description: 'Chiambucket es el portafolio de Braven Chiam, estudiante de ingeniería en Singapur que construye desde la placa hasta la nube, como un rover 5G y un lector de contadores de agua.',
    keywords: 'Braven Chiam, Chiambucket, OCR Reader, DrumNet, Project June, rover 5G, BeadReader, Shebang, M5Stack, LoRA Messenger, ESP32, diseño de PCB, KiCad, Onshape, Next.js, homelab, fotografía, Singapur',
    ogDescription: 'Construyo cosas desde la placa de circuito hasta la nube, como un lector de contadores de agua que lee en el propio chip, un rover 5G y un lector de libros privado.',
    twitterTitle: 'Braven Chiam',
    twitterDescription: 'Entre mis proyectos hay un lector de contadores de agua que lee en el propio chip, un rover 5G y un lector de libros privado.',
  },
  ld: {
    jobTitle: 'Estudiante de Ingeniería Electrónica y de Computadores',
    knowsAbout: [
      'Ingeniería electrónica', 'Diseño de PCB', 'Sistemas embebidos', 'ESP32',
      'Microcontroladores', 'CAD 3D', 'Diseño de interfaces', 'Fotografía', 'Autoalojamiento',
    ],
    juneHeadline: 'Project June, un rover 5G',
    juneAbout: 'Un rover 5G con tres cámaras en directo por WebRTC, telemetría MQTT, un conjunto de sensores con ESP32-S3, un driver de motores con MOSFET y una batería 2S3P, construido en tres semanas.',
    juneKeywords: 'rover 5G, WebRTC, ESP32, MQTT, PCB a medida, KiCAD, Onshape, telemetría',
    beadAbout: 'Un lector de libros en línea, privado y solo por invitación, con acceso por código, presencia en directo para leer juntos, un filtro de contenido explícito impuesto en SQL, libros de texto y webtoons, estadísticas de lectura y modo sin conexión. Hecho con Next.js, Supabase y Cloudflare R2.',
    beadKeywords: 'lector de libros privado, solo por invitación, Next.js, Supabase, Cloudflare R2, leer juntos, PWA sin conexión',
  },

  hero: {
    kicker: '¡Hola!',
    line: 'Soy Braven. Casi todos los proyectos necesitan hardware, software y diseño, y me gusta hacer las tres cosas yo mismo.',
    artAlt: 'Una mañana pintada: un pino piñonero en una colina verde bajo un cielo color salvia, con el sol bajo a la derecha',
    name: ['Braven', 'Chiam'],
    scroll: 'Desliza',
    annivTitle: 'Chiambucket cumple dos años',
    annivLine: '¡Por fin archivado! Todas las versiones de 2024 a 2026',
    annivGo: 'Ver cada versión',
  },

  hello: {
    said: 'Estoy en tercer año de Ingeniería Electrónica y de Computadores en Nanyang Polytechnic. Empecé desmontando una radio rota para ver cómo funcionaba, y ahora diseño placas de circuito, escribo firmware, creo aplicaciones web y gestiono el homelab donde viven.',
    layersTitle: 'Del chip a la nube',
    layers: [
      { name: 'Firmware', line: 'Escribo C y C++ para placas ESP32, Arduino y M5Stack, o MicroPython cuando encaja mejor.' },
      { name: 'Hardware', line: 'Dibujo esquemas y placas en KiCad y las sueldo en casa, componentes SMD incluidos.' },
      { name: 'Software', line: 'Creo aplicaciones web con Next.js y TypeScript y monto pequeños servidores en Python con Docker.' },
      { name: 'Infraestructura', line: 'Mis proyectos funcionan en mi propio homelab, donde agentes de IA gestionan los servidores, Docker y la red UniFi.' },
      { name: 'Diseño', line: 'Modelo carcasas en Onshape, renderizo en Blender, diseño interfaces en Figma y edito vídeos en DaVinci Resolve.' },
    ],
    complete: 'Completo',
  },

  flagships: {
    'proj-waterslop': {
      badge: 'Proyecto insignia',
      sub: 'Una cámara con batería que lee un contador de agua, todo dentro del chip.',
      beats: [
        { title: 'PCB diseñada en KiCad y fabricada por JLCPCB', text: 'La placa de cuatro capas gira en torno a un ESP32-S3 y una cámara OV2640, y lleva LoRa, carga de batería y luces LED.' },
        { title: 'Una carcasa sin tornillos', text: 'La modelé en Onshape: se cierra a presión con clips laterales y sujeta la placa sobre unos postes, sin herramientas.' },
        { title: 'Red DrumNET, en el propio chip', text: 'Una red de 693K parámetros encuentra los tambores, lee cada dígito tres veces y lo somete a votación, todo en el ESP32-S3 en unos dos segundos.' },
      ],
      kind: 'Proyecto personal',
      lead: 'Construí este lector de contadores de agua de principio a fin, desde la placa y una carcasa sin tornillos hasta DrumNet, una red neuronal que lee los tambores en el chip, así que solo el número sale por LoRaWAN.',
      stats: [{ v: '693K', l: 'parámetros' }, { v: '~2 s', l: 'por lectura' }, { v: '4 capas', l: 'PCB propia' }, { v: 'LoRaWAN', l: 'bajo consumo' }],
      posterAlt: 'El póster de OCR Reader: DrumNet, una solución OCR para contadores de agua totalmente integrada en vertical, y la placa',
      extra: 'Abrir el informe',
    },
    'proj-june': {
      badge: 'Hardware destacado',
      sub: 'Un rover 5G que puedo conducir en cualquier sitio con cobertura.',
      beats: [
        { title: 'Tres vídeos en directo desde tres móviles', text: 'El móvil 1 es el punto de acceso 5G principal y la cámara frontal, el móvil 2 es el segundo punto de acceso y la cámara izquierda, y el móvil 3 es la cámara derecha. Cada uno envía su imagen a mi consola por WebRTC.' },
        { title: 'Telemetría de la ruta nocturna', text: 'El ESP32-S3 se conecta al punto de acceso del móvil y envía su GPS, temperatura, humedad y luz por MQTT, unas diez veces por segundo.' },
        { title: 'Del mando a la carretera', text: 'Lo conduzco con un mando de Xbox desde mi consola web. Los comandos viajan por MQTT a través de mi servidor y el vídeo vuelve por mi servidor TURN, con un segundo de retraso más o menos desde más de 8 km.' },
      ],
      kind: 'Proyecto personal',
      lead: 'Un rover 5G cuyos tres móviles envían su imagen a mi panel mientras sus sensores cuentan lo que hay alrededor. Pasaron tres semanas desde la primera idea hasta la primera conducción.',
      stats: [{ v: '3', l: 'vídeos en directo' }, { v: '5G', l: 'red móvil' }, { v: '8+', l: 'sensores a bordo' }, { v: '3 semanas', l: 'de idea a ruta' }],
      posterAlt: 'Project June: el rover levantando tierra junto a su consola de conducción y un mando de Xbox',
      extra: 'Ver el montaje',
    },
    'proj-pip': {
      badge: 'Software destacado',
      sub: 'Una mascota de escritorio con un agente de IA como cerebro, hecha durante mis prácticas en M5Stack.',
      beats: [
        { title: 'Te señala las cosas', text: 'Pídele a Pip que te enseñe algo: hace una captura de la página, encuentra la parte en la imagen y dibuja encima un círculo, una flecha y una nota.' },
        { title: 'Crea sus propias apps', text: 'Pip escribe apps cuando se lo pido y las guarda en un cajón, ya sean scripts de Lua que corren en la tableta o apps web que sirve desde mi servidor.' },
        { title: 'Un escritorio por chat', text: 'Al bajar la píldora de arriba se abre la barra de búsqueda, y cada conversación tiene su propio escritorio con su propio Pip y su color.' },
      ],
      kind: 'Proyecto de prácticas, M5Stack',
      lead: 'Una mascota de escritorio en una M5Stack Tab5 cuyo cerebro es el DeepSeek Harness de mi servidor, así que puede manejar un navegador, crear sus propias apps y vigilar a mis otros agentes.',
      stats: [{ v: '106 s', l: 'crear un temporizador' }, { v: 'Lua', l: 'applets nativos' }, { v: 'Docker', l: 'applets web' }, { v: '1 escritorio', l: 'por cada chat' }],
      posterAlt: 'Pip, una mascota de escritorio cian con una bombilla, en la M5Stack Tab5',
    },
  },
  card: {
    label: '{name}, {badge}',
    tools: 'Herramientas',
    read: 'Leer el artículo',
    peek: 'Vista rápida',
  },
  peek: {
    label: 'Resumen del proyecto',
    close: 'Cerrar el resumen',
  },

  june: {
    feeds: {
      left: { label: 'Izq.', phone: 'Móvil 2' },
      center: { label: 'Frente', phone: 'Móvil 1' },
      right: { label: 'Der.', phone: 'Móvil 3' },
    },
    live: 'En vivo',
    tele: ['Latitud', 'Longitud', 'Satélites', 'Temperatura', 'Humedad', 'Velocidad'],
    place: 'Lugar',
    placeName: 'Sembawang Park',
    link: [
      { label: 'Mando de Xbox', sub: 'Bluetooth a la consola' },
      { label: 'Mi servidor', sub: 'MQTT, señalización, TURN' },
      { label: 'Tres móviles', sub: 'Punto de acceso 5G y cámaras' },
      { label: 'ESP32-S3', sub: 'Motores y sensores' },
    ],
  },
  pip: {
    shots: [
      'Pip rodeando las mitocondrias en un diagrama de una célula en la Tab5',
      'El cajón de apps de la Tab5 con la app NCIR Thermometer',
      'La barra de búsqueda de la Tab5, cambiando entre escritorios',
    ],
  },

  gallery: {
    title: 'Mis proyectos',
    sub: 'Todo lo que he construido, en clase, por mi cuenta y en prácticas.',
    filters: 'Mostrar proyectos',
    all: 'Todos',
    types: { personal: 'Personal', school: 'Escolar', internship: 'Prácticas' },
    atM5: 'en M5Stack',
    flagship: 'Insignia',
    highlight: 'Destacado',
    peek: 'Ver un resumen de {title}',
    read: 'Leer',
    soon: 'Artículo pronto',
  },
  projects: {
    'proj-waterslop': { title: 'OCR Reader', blurb: 'Una cámara con batería que lee un contador de agua: una red neuronal en un ESP32-S3 lee los tambores y solo el número sale por LoRaWAN.' },
    'proj-june': { title: 'Project June', blurb: 'Un rover 5G cuyos tres móviles envían su imagen a mi consola, y que conduzco con un mando de Xbox desde cualquier sitio con cobertura.' },
    'proj-pip': { title: 'Pip', blurb: 'Una mascota de escritorio en una M5Stack Tab5 con un agente de IA como cerebro, así que puede manejar un navegador y crear sus propias apps.' },
    'proj-lidar': { title: 'Stack-chan LiDAR', blurb: 'Cuatro sensores de distancia en la cabeza de Stack-chan, que sus servos pasean por la habitación y su cámara colorea hasta formar un escaneo 3D.' },
    'proj-beadreader': { title: 'BeadReader', blurb: 'Un lector de libros privado para unos cuantos amigos, que entran con un único código de acceso y se ven leyendo en directo.' },
    'proj-pantry': { title: 'Control de caducidad', blurb: 'Un control de caducidad para la puerta de la nevera: escaneas un código de barras, eliges cuándo caduca y la pantalla te dice qué comer primero.' },
    'proj-ruler': { title: 'Regla Scroll', blurb: 'Una regla digital hecha con un AtomS3R y una Unit Scroll que mide todo aquello sobre lo que haces rodar su rueda.' },
    'proj-cadmouse': { title: 'Ratón CAD 3D', blurb: 'Una M5Stack Capsule que funciona como ratón 3D inalámbrico para Onshape, así que el modelo gira cuando la giras en la mano.' },
    'proj-balancer': { title: 'Core autoequilibrado', blurb: 'Un CoreS3 que se mantiene en equilibrio sobre una esquina él solo, con la Roller485 de su espalda como rueda de reacción.' },
    'proj-lora': { title: 'LoRA Messenger', blurb: 'Dos dispositivos de mano con ESP32 que envían texto por LoRa y voz bidireccional, algo tosca, por ESP-NOW, en mi primera PCB.' },
    'proj-lumen': { title: 'LUMEN', blurb: 'Una habitación controlada por voz con un ESP32, donde Whisper y DeepSeek convierten lo que dices en un comando JSON enviado por MQTT.' },
    'proj-ema': { title: 'EMA Smart Home', blurb: 'Una casa inteligente en equipo, con nota A, donde cuatro nodos BeagleBone Black informan a un servidor SocketIO con un panel 3D en directo.' },
    'proj-pandus': { title: 'Pandus Dispenser', blurb: 'Mi primer proyecto escolar fue un dispensador de sirope impreso en 3D, de seis piezas y controlado por un Arduino Uno.' },
    'proj-elecf': { title: 'ELEC-F Concept', blurb: 'Una alarma para cámaras frigoríficas en M5Stack que inicia una cuenta atrás cuando alguien se queda encerrado dentro.' },
    'proj-kauli': { title: 'Kauli Concept', blurb: 'Un concepto de producto que presenté para una asignatura de comunicación, renderizado en Blender.' },
    'proj-sol': { title: 'Series One Light', blurb: 'Una carcasa ultraligera de ratón gaming basada en el ZeroMouse, que quiero dejar en unos 20 g.' },
    'proj-copyboard': { title: 'Copy Board', blurb: 'Una recreación en KiCad de la placa de desarrollo de mi escuela, porque no podía llevarme la original a casa.' },
    'proj-mc': { title: 'Mapa vivo de Minecraft', blurb: 'Un servidor Paper en Docker en mi homelab, con un Dynmap del mundo en directo.' },
    'proj-webdev': { title: 'Proyecto web', blurb: 'Mi primera web que funcionaba, en HTML y CSS, para mi clase de desarrollo web.' },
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


  bench: {
    title: 'En el taller',
    sub: 'Lo que he estado construyendo desde el último artículo.',
    items: {
      shebang: {
        name: 'Shebang',
        status: 'Mi plataforma de hosting',
        what: 'Me da una sola cuenta para el inicio de sesión, páginas estáticas, alojamiento de archivos, enlaces cortos y una base de datos Postgres por proyecto, todo accesible con una API REST o un servidor MCP, para que mis agentes de programación publiquen por mí. El cliente MCP es de código abierto y está en npm.',
        stack: ['Next.js 16', 'Supabase autoalojado', 'Postgres', 'MCP', 'Docker'],
        link: 'shebang-mcp en GitHub',
      },
      pip: {
        name: 'Pip',
        status: 'En curso',
        what: 'Un compañero de escritorio en una M5Stack Tab5 que habla con un agente de IA que corre en casa. Cambia entre varios escritorios, ejecuta pequeños applets que puede crear cuando se lo pides y usa su cámara.',
        stack: ['ESP32-P4', 'M5Stack Tab5', 'PlatformIO', 'Lua', 'Python'],
      },
      ncir: {
        name: 'Demos del termómetro NCIR',
        status: 'Firmware',
        what: 'Muestran la temperatura por infrarrojos en directo en pantallas M5Stack para los sensores NCIR y NCIR 2. El firmware del NCIR 2 habla directamente con el mapa de registros I2C del sensor, sin librería del fabricante, y un mismo código corre en la CoreS3 y en la clásica Basic.',
        stack: ['M5Stack CoreS3', 'C++', 'I2C', 'PlatformIO'],
      },
      flashdeck: {
        name: 'Flashdeck',
        status: 'Herramienta',
        what: 'Una estantería para mi firmware con un flasheador en el navegador, así que cuando conecto un ESP32, ESP Web Tools elige la imagen compilada para ese chip. El servidor es Python puro, sin dependencias.',
        stack: ['Python', 'Web Serial', 'ESP Web Tools'],
      },
    },
  },

  skills: {
    title: 'Habilidades',
    open: '{word}: {line}. Ver los detalles',
    tiles: {
      hw: {
        word: 'Hardware', line: 'Placas que diseño y sueldo', title: 'Placas de circuito',
        blurb: 'Dibujo el esquema y diseño la placa en KiCad, y luego sueldo los componentes yo mismo, incluidos los SMD que refundo en casa.',
        points: ['La placa de cuatro capas de OCR Reader, fabricada por JLCPCB', 'La placa de LoRA Messenger, mi primera PCB', 'Una recreación desde cero de la placa de desarrollo ATmega328 de mi escuela'],
        chips: ['KiCad', 'EAGLE', 'Soldadura SMD', 'Esquemáticos'],
        links: ['OCR Reader', 'LoRA Messenger'],
      },
      fw: {
        word: 'Firmware', line: 'C, C++ y MicroPython', title: 'Los microcontroladores que uso',
        blurb: 'Casi todos mis proyectos corren en un microcontrolador, y escribo el firmware en C y C++ con PlatformIO, o en MicroPython cuando encaja mejor.',
        points: ['ESP32, mi opción por defecto para todo lo inalámbrico', 'Placas M5Stack cuando necesito una pantalla y botones con prisa', 'Arduino Uno y el ATmega328 para proyectos más sencillos', 'BeagleBone Black como cerebro Linux de un sistema más grande'],
        chips: ['ESP32', 'M5Stack', 'Arduino', 'BeagleBone', 'PlatformIO', 'C / C++', 'MicroPython'],
        links: ['Project June', 'LUMEN'],
      },
      sw: {
        word: 'Software', line: 'Apps web y servidores', title: 'Apps web y servidores',
        blurb: 'Creo aplicaciones web con Next.js y TypeScript y escribo pequeños servidores en Python que corren en Docker.',
        points: ['BeadReader, con Next.js, Supabase Postgres y Cloudflare R2', 'LUMEN, un servidor FastAPI que convierte la voz en comandos para la habitación', 'Shebang, mi propia plataforma de hosting', 'Esta web, en Next.js sobre Vercel'],
        chips: ['Next.js', 'TypeScript', 'Supabase', 'Postgres', 'Python', 'FastAPI', 'Docker'],
        links: ['BeadReader', 'LUMEN'],
      },
      cad: {
        word: '3D y CAD', line: 'Carcasas que encajan a la primera', title: 'Carcasas que encajan',
        blurb: 'Modelo carcasas y piezas en Onshape, renderizo en Blender e imprimo en 3D hasta que encajan bien.',
        points: ['La carcasa sin herramientas de OCR Reader', 'La carcasa de mano de LoRA Messenger', 'El cuerpo de seis piezas del dispensador Pandus, que encajó a la primera impresión'],
        chips: ['Onshape', 'Blender', 'Impresión 3D'],
      },
      infra: {
        word: 'Infraestructura', line: 'Una nube llevada por agentes', title: 'Un homelab propio',
        blurb: 'Mi homelab lo llevan agentes de IA desde un servidor propio, y controlan las demás máquinas, la red UniFi y Cloudflare.',
        points: ['Agentes que despliegan apps, cambian la red y arreglan servicios por su cuenta', 'Servicios autoalojados detrás de Nginx Proxy Manager y CrowdSec', 'Servidores coturn y MQTT de los que dependen mis proyectos de hardware'],
        chips: ['Unraid', 'Docker', 'UniFi', 'Cloudflare', 'Nginx', 'Tailscale', 'Claude Code'],
        link: 'Ver el HomeLab',
      },
      radio: {
        word: 'Inalámbrico', line: 'LoRa, ESP-NOW, MQTT y 5G', title: 'Radios y enlaces en vivo',
        blurb: 'Uso LoRa para el alcance, ESP-NOW para enlaces locales rápidos, MQTT para la telemetría y WebRTC para vídeo en directo por red móvil.',
        points: ['Tres cámaras en directo por WebRTC sobre 5G en Project June', 'Texto de largo alcance por LoRa y voz bidireccional por ESP-NOW', 'Envíos LoRaWAN desde OCR Reader'],
        chips: ['LoRa', 'LoRaWAN', 'ESP-NOW', 'MQTT', 'WebRTC', '5G'],
      },
      video: {
        word: 'Vídeo', line: 'Un vídeo por proyecto', title: 'Un vídeo por proyecto',
        blurb: 'Monto y etalono un vídeo corto de mis proyectos en DaVinci Resolve.',
        chips: ['DaVinci Resolve', 'Premiere Pro'],
        links: ['Ver el montaje de Project June'],
      },
      ui: {
        word: 'Diseño', line: 'Interfaces y pósteres', title: 'Interfaces y pósteres',
        blurb: 'Diseño interfaces en Figma y Spline y hago pósteres en Photoshop.',
        points: ['La consola de Project June y el panel de la casa inteligente EMA', 'El póster del proyecto ELEC-F'],
        chips: ['Figma', 'Spline', 'Photoshop'],
        links: ['Interfaz de EMA'],
      },
      photo: {
        word: 'Fotografía', line: 'Sobre todo de viajes', title: 'Fotos',
        blurb: 'La fotografía me ayuda a explorar más mi creatividad, y casi todas mis fotos son de viajes por Nueva Zelanda, China y Europa.',
        link: 'Ver todos los álbumes',
      },
    },
  },

  lab: {
    tag: 'Infraestructura',
    title: 'HomeLab',
    sub: 'Cinco máquinas en casa, gestionadas por agentes de IA.',
    lead: 'Guardan mi fototeca y mis archivos y ejecutan los servidores MQTT y TURN que usan Project June y LUMEN, y los agentes de braven-agents lo gestionan todo, desde los contenedores hasta la red. Los créditos por la energía solar que exporto pagan su electricidad, y esta web, en cambio, está alojada en Vercel.',
    facts: [{ v: '5', l: 'máquinas' }, { v: '24 TB', l: 'útiles' }, { v: '38', l: 'apps propias' }],
    cta: 'Ver el HomeLab',
  },

  photos: {
    title: 'Fotografía',
    sub: 'Fotos de Nueva Zelanda, China y Europa.',
    alt: 'Una foto del álbum {album}',
    albums: { nz: 'Nueva Zelanda', china: 'China', europe: 'Europa', highlights: 'Favoritas' },
    more: 'Ver todos los álbumes',
  },

  contact: {
    title: '¡Salúdame!',
    email: 'Escríbeme',
    all: 'Todas las vías de contacto',
  },
};

export default es;
