import type { HomeCopy } from './en';

/* The homepage's Spanish words. */
const es: HomeCopy = {
  meta: {
    title: 'Braven Chiam | Hardware, software y diseño',
    description: 'El portafolio de Braven Chiam, estudiante de ingeniería en Singapur que construye desde la placa de circuito hasta la nube, como un rover 5G y un lector de contadores de agua.',
    keywords: 'Braven Chiam, Chiambucket, OCR Reader, DrumNet, Project June, rover 5G, BeadReader, Shebang, M5Stack, LoRA Messenger, ESP32, diseño de PCB, KiCad, Onshape, Next.js, homelab, fotografía, Singapur',
    ogDescription: 'Construyo cosas desde la placa de circuito hasta la nube, como un lector de contadores de agua autónomo, un rover 5G y un lector de libros privado.',
    twitterTitle: 'Braven Chiam',
    twitterDescription: 'Entre mis proyectos hay una cámara para contadores de agua que lee en el propio chip, un rover 5G y un lector de libros privado.',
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
    line: 'Soy Braven. Diseño el hardware de mis proyectos y la infraestructura en la nube que los respalda.',
    artAlt: 'Una mañana pintada con un pino piñonero en una colina verde bajo un cielo color salvia y el sol bajo a la derecha',
    name: ['Braven', 'Chiam'],
    scroll: 'Desliza',
    annivTitle: 'Chiambucket cumple dos años',
    annivLine: '¡Por fin archivado! Todas las versiones de 2024 a 2026',
    annivGo: 'Ver cada versión',
  },

  hello: {
    said: 'Estoy en tercer año de Ingeniería Electrónica y de Computadores en Nanyang Polytechnic. Me enganché desmontando una radio rota para ver cómo funcionaba, y ahora diseño placas de circuito, escribo firmware, creo aplicaciones web y gestiono el homelab donde viven todas.',
    layersTitle: 'Del chip a la nube',
    layers: [
      { name: 'Firmware', line: 'Escribo C y C++ para placas ESP32, Arduino y M5Stack, y recurro a MicroPython cuando encaja mejor.' },
      { name: 'Hardware', line: 'Dibujo esquemas y diseño placas en KiCad, y luego las sueldo en casa, hasta los diminutos componentes SMD.' },
      { name: 'Software', line: 'Creo aplicaciones web con Next.js y TypeScript y pequeños servidores en Python que corren en Docker.' },
      { name: 'Infraestructura', line: 'Mis proyectos funcionan en mi propio homelab, donde agentes de IA se encargan de los servidores, Docker y la red UniFi para que yo no tenga que hacerlo.' },
      { name: 'Diseño', line: 'Modelo carcasas en Onshape, renderizo en Blender, diseño interfaces en Figma y monto un vídeo de cada proyecto en DaVinci Resolve.' },
    ],
    complete: 'Completo',
  },

  flagships: {
    'proj-waterslop': {
      badge: 'Proyecto insignia',
      sub: 'Un lector de contadores de agua a batería',
      beats: [
        { title: 'Diseño de una PCB propia de cuatro capas', text: 'Gira en torno a un ESP32-S3 y una cámara OV2640, con LoRa, carga de batería y luces LED en la misma placa.' },
        { title: 'Una carcasa a presión', text: 'La carcasa, modelada en Onshape, se cierra sin herramientas con clips laterales.' },
        { title: 'DrumNet corre en el chip', text: 'Una red neuronal propia de 693 000 parámetros funciona de forma eficiente en el chip y reduce el consumo de energía.' },
      ],
      kind: 'Proyecto personal',
      lead: 'Este lector de contadores de agua funciona con un ESP32-S3 y DrumNet, una red neuronal que diseñé a medida. Fotografía y lee el contador en menos de dos segundos y envía las lecturas por LoRaWAN a una pasarela remota para almacenarlas.',
      stats: [{ v: '693K', l: 'parámetros' }, { v: '~2 s', l: 'por lectura' }, { v: '4 capas', l: 'PCB propia' }, { v: 'LoRaWAN', l: 'bajo consumo' }],
      posterAlt: 'El póster de OCR Reader: DrumNet, una solución OCR para contadores de agua totalmente integrada en vertical, y la placa',
      extra: 'Abrir el informe',
    },
    'proj-june': {
      badge: 'Hardware destacado',
      sub: 'Un vehículo teledirigido que va adonde haya cobertura móvil',
      beats: [
        { title: 'Tres cámaras en directo', text: 'Tres móviles apuntan en distintas direcciones y transmiten vídeo a mi consola por WebRTC. Dos de ellos también sirven de puntos de acceso 5G para el vehículo.' },
        { title: 'Telemetría detallada', text: 'Los datos del GPS, la temperatura, la humedad y la luz se envían por MQTT unas diez veces por segundo.' },
        { title: 'Control con mando de Xbox', text: 'Lo conduzco con un mando de Xbox desde mi consola web: los comandos pasan por mi servidor con MQTT y el vídeo vuelve por mi propio servidor TURN, con un segundo de retraso desde más de 8 km.' },
      ],
      kind: 'Proyecto personal',
      lead: 'Puedo conducir este vehículo desde cualquier parte del mundo a través de la red móvil. Tiene un montón de extras que lo hacen muy divertido de conducir.',
      stats: [{ v: '3', l: 'vídeos en directo' }, { v: '5G', l: 'red móvil' }, { v: '8+', l: 'sensores a bordo' }, { v: '3 semanas', l: 'de idea a ruta' }],
      posterAlt: 'Project June: el rover levantando tierra junto a su consola de conducción y un mando de Xbox',
      extra: 'Ver el montaje',
    },
    'proj-pip': {
      badge: 'Software destacado',
      sub: '¡Un agente de escritorio con DeepSeek DSH y un montón de funciones!',
      beats: [
        { title: 'Dibujar en pantalla', text: 'Pip puede dibujar y escribir en cualquier parte de la pantalla para señalarte algo.' },
        { title: 'Crea sus propias apps', text: 'Pip puede crear scripts de Lua que se ejecutan en la propia tableta o aplicaciones web completas que se transmiten a ella. Con estas herramientas se puede crear casi cualquier cosa.' },
        { title: 'Organiza tus agentes', text: 'Tira hacia abajo de la barra superior para abrir Spotlight. Desliza para cambiar de agente y escribe para hablar con él. Puedes gestionar varios agentes a la vez.' },
      ],
      kind: 'Proyecto de prácticas, M5Stack',
      lead: 'Pip funciona en una M5Stack Tab5. Con DeepSeek Harness puede hacer cosas increíbles, como manejar el ordenador para navegar por la web o crear aplicaciones que usen los sensores y periféricos de la Tab5.',
      stats: [{ v: '106 s', l: 'crear un temporizador' }, { v: 'Lua', l: 'applets nativos' }, { v: 'Docker', l: 'applets web' }, { v: '1 escritorio', l: 'por cada chat' }],
      posterAlt: 'Pip, una mascota de escritorio cian con una bombilla, en la M5Stack Tab5',
    },
  },
  card: {
    label: '{name}, {badge}',
    tools: 'Herramientas',
    read: 'Leer el artículo',
  },

  june: {
    feeds: {
      left: { label: 'Izq.', phone: 'Móvil 2' },
      center: { label: 'Frente', phone: 'Móvil 1' },
      right: { label: 'Der.', phone: 'Móvil 3' },
    },
    live: 'En vivo',
    tele: ['Latitud', 'Longitud', 'Satélites', 'Temperatura', 'Humedad', 'Velocidad'],
    place: 'Ubicación',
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
    sub: 'Todo lo que he construido para clase, en prácticas y por mi cuenta.',
    filters: 'Mostrar proyectos',
    all: 'Todos',
    types: { personal: 'Personal', school: 'Escolar', internship: 'Prácticas' },
    atM5: 'en M5Stack',
    flagship: 'Insignia',
    highlight: 'Destacado',
    read: 'Leer',
    soon: 'Artículo pronto',
  },
  projects: {
    'proj-waterslop': { title: 'OCR Reader', blurb: 'Una cámara con batería que lee un contador de agua: una red neuronal en un ESP32-S3 lee los dígitos y solo el número sale por LoRaWAN.' },
    'proj-june': { title: 'Project June', blurb: 'Un rover 5G cuyos tres móviles envían vídeo en directo a mi consola, y lo conduzco con un mando de Xbox desde cualquier sitio con cobertura.' },
    'proj-pip': { title: 'Pip', blurb: 'Una mascota de escritorio en una M5Stack Tab5 con un agente de IA como cerebro, así que puede manejar un navegador y escribir sus propias apps.' },
    'proj-lidar': { title: 'Stack-chan LiDAR', blurb: 'Stack-chan barre una habitación con cuatro sensores de distancia moviendo sus servos, y su cámara colorea los puntos hasta formar un escaneo 3D.' },
    'proj-beadreader': { title: 'BeadReader', blurb: 'Un lector de libros privado para unos cuantos amigos, que entran con un único código de acceso y se ven leyendo en directo.' },
    'proj-pantry': { title: 'Control de caducidad', blurb: 'Un control de caducidad para la puerta de la nevera: escaneas un código de barras, eliges la fecha de caducidad y la pantalla te dice qué comer primero.' },
    'proj-ruler': { title: 'Regla Scroll', blurb: 'Una regla digital construida con un AtomS3R y una Unit Scroll que mide todo aquello sobre lo que haces rodar su rueda.' },
    'proj-spotify': { title: 'Captain Spotify', blurb: 'Un diminuto reproductor de Spotify en un Chain Captain que muestra el álbum, la cola o las letras sincronizadas según cómo lo sujetes.' },
    'proj-tab5spotify': { title: 'Tab5 Spotify', blurb: 'Una pantalla de reproducción para Spotify en un Tab5, con letras que se iluminan palabra por palabra en siete estilos, desde líneas sencillas hasta letras enormes como de póster.' },
    'proj-cadmouse': { title: 'Ratón CAD 3D', blurb: 'Una M5Stack Capsule que funciona como ratón 3D inalámbrico para Onshape, así que el modelo gira cuando la giras en la mano.' },
    'proj-balancer': { title: 'Core autoequilibrado', blurb: 'Un CoreS3 que, no se sabe cómo, se mantiene en equilibrio sobre una esquina, con la Roller485 de su espalda girando como rueda de reacción.' },
    'proj-lora': { title: 'LoRA Messenger', blurb: 'Dos dispositivos de mano con ESP32 en mi primerísima PCB que envían texto por LoRa y voz bidireccional, algo tosca, por ESP-NOW.' },
    'proj-lumen': { title: 'LUMEN', blurb: 'Una habitación controlada por voz con un ESP32, donde Whisper y DeepSeek convierten lo que dices en un comando enviado por MQTT.' },
    'proj-ema': { title: 'EMA Smart Home', blurb: 'Una casa inteligente en equipo que sacó una A, con cuatro nodos BeagleBone Black que informan a un panel 3D en directo.' },
    'proj-pandus': { title: 'Pandus Dispenser', blurb: 'Mi primerísimo proyecto escolar, un dispensador de sirope impreso en 3D, de seis piezas y controlado por un Arduino Uno.' },
    'proj-elecf': { title: 'ELEC-F Concept', blurb: 'Una alarma para cámaras frigoríficas en M5Stack que empieza una cuenta atrás cuando alguien se queda encerrado dentro.' },
    'proj-kauli': { title: 'Kauli Concept', blurb: 'Un concepto de producto que presenté para una asignatura de comunicación, renderizado en Blender.' },
    'proj-sol': { title: 'Series One Light', blurb: 'Una carcasa ultraligera de ratón gaming inspirada en el ZeroMouse, que intento dejar en 20 g.' },
    'proj-copyboard': { title: 'Copy Board', blurb: 'Una recreación en KiCad de la placa de desarrollo de mi escuela, porque no podía llevarme la original a casa.' },
    'proj-mc': { title: 'Mapa vivo de Minecraft', blurb: 'Un servidor de Minecraft Paper en Docker en mi homelab, con un Dynmap en directo de todo el mundo.' },
    'proj-webdev': { title: 'Proyecto web', blurb: 'Mi primerísima web que funcionaba, escrita a mano en HTML y CSS para la clase de web.' },
  },


  bench: {
    title: 'En el taller',
    sub: 'Cosas que he construido desde el último artículo.',
    items: {
      shebang: {
        name: 'Shebang',
        status: 'Mi plataforma de hosting',
        what: 'Un solo lugar para el inicio de sesión, páginas estáticas, alojamiento de archivos, enlaces cortos y una base de datos para cada proyecto, todo preparado para que mis agentes de programación publiquen por mí. Su cliente MCP de código abierto también está en npm.',
        stack: ['Next.js 16', 'Supabase autoalojado', 'Postgres', 'MCP', 'Docker'],
        link: 'shebang-mcp en GitHub',
      },
      pip: {
        name: 'Pip',
        status: 'En curso',
        what: 'Un compañero de escritorio en una M5Stack Tab5 que habla con mi agente de IA de casa, cambia entre escritorios, crea pequeñas apps cuando se lo pido y hasta se asoma con su cámara.',
        stack: ['ESP32-P4', 'M5Stack Tab5', 'PlatformIO', 'Lua', 'Python'],
      },
      ncir: {
        name: 'Demos del termómetro NCIR',
        status: 'Firmware',
        what: 'Demos de temperatura por infrarrojos en directo para los sensores NCIR y NCIR 2 en pantallas M5Stack. El más nuevo se salta la librería del fabricante para hablar directamente con el sensor, y el mismo código corre en la CoreS3 y en la clásica Basic.',
        stack: ['M5Stack CoreS3', 'C++', 'I2C', 'PlatformIO'],
      },
      flashdeck: {
        name: 'Flashdeck',
        status: 'Herramienta',
        what: 'Una estantería en el navegador para mi firmware que detecta el ESP32 que conecto y flashea la compilación que le corresponde, con Python puro y cero dependencias.',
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
        blurb: 'Dibujo el esquema y diseño la placa en KiCad, y luego lo sueldo todo yo mismo, incluidos los SMD que refundo en casa.',
        points: ['La placa de cuatro capas de OCR Reader, fabricada por JLCPCB', 'La placa de LoRA Messenger, mi primerísima PCB', 'Una recreación desde cero de la placa de desarrollo ATmega328 de mi escuela'],
        chips: ['KiCad', 'EAGLE', 'Soldadura SMD', 'Esquemáticos'],
        links: ['OCR Reader', 'LoRA Messenger'],
      },
      fw: {
        word: 'Firmware', line: 'C, C++ y MicroPython', title: 'Los microcontroladores que uso',
        blurb: 'Casi todos mis proyectos corren en un microcontrolador, y escribo el firmware en C y C++ con PlatformIO, o en MicroPython cuando un prototipo rápido tiene más sentido.',
        points: ['ESP32, mi opción por defecto para todo lo inalámbrico', 'Placas M5Stack cuando necesito una pantalla y botones con prisa', 'Arduino Uno y el ATmega328 para proyectos más sencillos', 'BeagleBone Black cuando un proyecto más grande necesita Linux completo'],
        chips: ['ESP32', 'M5Stack', 'Arduino', 'BeagleBone', 'PlatformIO', 'C / C++', 'MicroPython'],
        links: ['Project June', 'LUMEN'],
      },
      sw: {
        word: 'Software', line: 'Apps web y servidores', title: 'Apps web y servidores',
        blurb: 'Creo aplicaciones web con Next.js y TypeScript y escribo pequeños servidores en Python que corren en Docker.',
        points: ['BeadReader, con Next.js, Supabase y Cloudflare R2', 'LUMEN, un servidor FastAPI que convierte la voz en comandos para la habitación', 'Shebang, mi propia plataforma de hosting', 'Esta web, en Next.js sobre Vercel'],
        chips: ['Next.js', 'TypeScript', 'Supabase', 'Postgres', 'Python', 'FastAPI', 'Docker'],
        links: ['BeadReader', 'LUMEN'],
      },
      cad: {
        word: '3D y CAD', line: 'Carcasas que encajan a la primera', title: 'Carcasas que encajan',
        blurb: 'Modelo carcasas y piezas en Onshape, los renderizo en Blender y sigo imprimiendo en 3D hasta que encajan bien.',
        points: ['La carcasa a presión sin tornillos de OCR Reader', 'La carcasa de mano de LoRA Messenger', 'El cuerpo de seis piezas del dispensador Pandus, que encajó a la primera impresión'],
        chips: ['Onshape', 'Blender', 'Impresión 3D'],
      },
      infra: {
        word: 'Infraestructura', line: 'Una nube llevada por agentes', title: 'Un homelab propio',
        blurb: 'Mi homelab lo llevan agentes de IA desde un servidor propio, y se encargan de las demás máquinas, la red UniFi y Cloudflare.',
        points: ['Agentes que despliegan apps, cambian la red y arreglan servicios rotos por su cuenta', 'Servicios autoalojados detrás de Nginx Proxy Manager y CrowdSec', 'Los servidores coturn y MQTT de los que dependen mis proyectos de hardware'],
        chips: ['Unraid', 'Docker', 'UniFi', 'Cloudflare', 'Nginx', 'Tailscale', 'Claude Code'],
        link: 'Ver el HomeLab',
      },
      radio: {
        word: 'Inalámbrico', line: 'LoRa, ESP-NOW, MQTT y 5G', title: 'Radios y enlaces en vivo',
        blurb: 'Uso LoRa cuando necesito alcance, ESP-NOW para enlaces locales rápidos, MQTT para la telemetría y WebRTC para vídeo en directo por 5G.',
        points: ['Tres cámaras en directo por WebRTC sobre 5G en Project June', 'Texto de largo alcance por LoRa y voz bidireccional por ESP-NOW', 'Lecturas enviadas por LoRaWAN desde OCR Reader'],
        chips: ['LoRa', 'LoRaWAN', 'ESP-NOW', 'MQTT', 'WebRTC', '5G'],
      },
      video: {
        word: 'Vídeo', line: 'Un vídeo por proyecto', title: 'Un vídeo por proyecto',
        blurb: 'Cuando un proyecto funciona, monto y etalono un vídeo corto en DaVinci Resolve.',
        chips: ['DaVinci Resolve', 'Premiere Pro'],
        links: ['Ver el montaje de Project June'],
      },
      ui: {
        word: 'Diseño', line: 'Interfaces y pósteres', title: 'Interfaces y pósteres',
        blurb: 'Diseño paneles e interfaces en Figma y Spline, y hago pósteres en Photoshop.',
        points: ['La consola de conducción de Project June y el panel de la casa inteligente EMA', 'El póster del proyecto ELEC-F'],
        chips: ['Figma', 'Spline', 'Photoshop'],
        links: ['Interfaz de EMA'],
      },
      photo: {
        word: 'Fotografía', line: 'Sobre todo de viajes', title: 'Fotos',
        blurb: 'La fotografía es mi vía creativa favorita lejos de los circuitos, y casi todas mis fotos son de viajes por Nueva Zelanda, China y Europa.',
        link: 'Ver todos los álbumes',
      },
    },
  },

  lab: {
    tag: 'Infraestructura',
    title: 'HomeLab',
    sub: 'Aquí funcionan mis proyectos que necesitan la nube.',
    lead: 'Aquí se ejecuta todo lo que mantiene en marcha mis proyectos. También es el hogar de mis agentes de IA, que tienen todo lo necesario para crear lo que les pida.',
    facts: [{ v: '5', l: 'máquinas' }, { v: '24 TB', l: 'útiles' }, { v: '38', l: 'apps propias' }],
    cta: 'Ver el HomeLab',
  },

  photos: {
    title: 'Fotografía',
    sub: 'de Nueva Zelanda, China y Europa.',
    alt: 'Una foto del álbum {album}',
    albums: { nz: 'Nueva Zelanda', china: 'China', europe: 'Europa', highlights: 'Favoritas' },
    more: 'Ver todos los álbumes',
  },

  contact: {
    title: '¡Salúdame!',
    email: 'Escríbeme',
    all: 'Contáctame',
  },
};

export default es;
