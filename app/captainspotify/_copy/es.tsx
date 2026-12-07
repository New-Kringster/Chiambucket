import type { CaptainSpotifyCopy } from './en';

const es: CaptainSpotifyCopy = {
  meta: {
    title: 'Captain Spotify | Braven Chiam',
    description: 'Captain Spotify convierte un M5Stack Chain Captain en un diminuto reproductor de Spotify que giras en la mano: de lado muestra el álbum, inclinado a la izquierda la cola y inclinado a la derecha las letras sincronizadas, mientras sus botones reproducen, pausan y saltan canciones.',
    ogDescription: 'Un diminuto reproductor de Spotify que giras en la mano, en un M5Stack Chain Captain.',
  },
  ld: {
    headline: 'Captain Spotify',
    about: ['M5Stack Chain Captain', 'ESP32-S3', 'Spotify Web API', 'synced lyrics', 'LRCLIB'],
  },
  hero: {
    alt: 'El Chain Captain sobre un portátil, mostrando la portada de Bleachers que también suena en la pantalla del portátil detrás de él',
    back: 'Volver a proyectos',
    tag: 'Proyecto de prácticas',
    title: <>Captain <em>Spotify</em></>,
    lead: 'Convertí un M5Stack Chain Captain en un pequeño reproductor de Spotify para mi escritorio. Lo giras en la mano para elegir lo que muestra, y sus botones controlan la música.',
    builtWith: 'Hecho con',
    /** the key links: GitHub, Flashdeck, M5Burner */
    links: ['GitHub', 'Flashear firmware', 'Instalar con M5Burner'],
    meta: 'Proyecto de prácticas en M5Stack, diciembre de 2026. M5Stack Chain Captain, Spotify Web API, LRCLIB, C++.',
  },
  chapters: 'Capítulos',
  /** the chapter rail, by section id */
  rail: {
    intro: 'Qué es', turn: 'Tres formas de sujetarlo', album: 'El álbum', queue: 'La cola', lyrics: 'Las letras',
    need: 'Qué necesitas', setup: 'Configurarlo', limits: 'Algunos límites',
  },
  intro: {
    h: 'Qué es',
    p1: 'Quería algo pequeño en mi escritorio que mostrara lo que suena en Spotify sin tener que abrir la app. El Chain Captain es un mando del tamaño de la palma de la mano, con pantalla cuadrada y cuatro botones, y lleva un sensor de movimiento dentro, así que sabe cómo lo sujetas. Captain Spotify lo aprovecha: giras el dispositivo para cambiar lo que muestra, y los botones controlan la música.',
    p2: 'Habla con Spotify por sí solo a través del Wi-Fi, así que una vez configurado no necesita ni un ordenador ni una app abierta en ningún sitio. Sigue lo que estés escuchando, sea en el móvil, en el portátil o en un altavoz.',
    /** Braven's own line above the Spotify player, then the player's title */
    song: '¡Una canción de otro nivel!',
    songTitle: 'Merry Christmas, Please Don’t Call de Bleachers en Spotify',
  },
  turn: {
    h: 'Tres formas de sujetarlo',
    p: 'Cada forma de sujetar el Captain le da una pantalla distinta, y la imagen gira para quedar derecha en cuanto lo apoyas en la nueva posición. Elige una posición abajo para girarlo.',
  },
  /** the pose widget (PoseDial): one entry per pose, left to right */
  dial: {
    label: 'El Chain Captain en tres posiciones',
    credit: 'El Chain Captain de este widget es la imagen oficial del producto de M5Stack, sacada de su documentación.',
    poses: [
      { name: 'A la izquierda', view: 'Cola', note: 'Las canciones que vienen están encima de la que suena ahora, y las que ya escuchaste, debajo.' },
      { name: 'De lado', view: 'Álbum', note: 'La portada con un disco que gira, el título y el artista, y una barra de progreso fina.' },
      { name: 'A la derecha', view: 'Letras', note: 'Las palabras de la canción al compás de la música, sobre el color de la portada.' },
    ],
  },
  album: {
    h: 'De lado: el álbum',
    alt: 'La pantalla del álbum: un disco sale de detrás de la portada de Bleachers y empieza a girar',
    p1: 'Cuando el Captain está de lado, como en la foto de arriba del todo, muestra la portada del álbum con un disco que sale de detrás. El disco gira mientras suena la canción y vuelve a entrar al pausar, con el título y el artista debajo y una barra de progreso fina. Si el título es demasiado largo, se desplaza como en la app de Spotify.',
    p2: <>En esta vista, <b>OK</b> reproduce y pausa, <b>NEXT</b> salta a la siguiente canción y <b>PREV</b> vuelve a la anterior.</>,
  },
  queue: {
    h: 'Inclinado a la izquierda: la cola',
    alt: 'La pantalla de la cola: entran las filas y luego el resaltado sube a las próximas canciones y vuelve a bajar',
    p1: 'Cuando lo inclinas a la izquierda, la pantalla se pone derecha y muestra tu cola, con las canciones que vienen arriba, la que suena ahora en verde en el medio y las que escuchaste antes debajo.',
    p2: <><b>NEXT</b> sube el resaltado a las canciones posteriores y <b>PREV</b> lo baja a las anteriores, y al pulsar <b>OK</b> suena la canción resaltada.</>,
    live: 'Elegir una canción de la cola en el Captain',
  },
  lyrics: {
    h: 'Inclinado a la derecha: las letras',
    alt: 'La pantalla de letras: las líneas suben mientras suena la canción, con la línea actual en blanco',
    p1: 'Cuando lo inclinas a la derecha, aparecen las letras, sincronizadas con la canción al estilo de la pantalla de letras de Spotify. La línea que se está cantando va en blanco, las ya cantadas se desvanecen encima, y el fondo toma el color de la portada del álbum.',
    p2: <>Aquí <b>OK</b> sigue reproduciendo y pausando, y con <b>NEXT</b> o <b>PREV</b> puedes echar un vistazo adelante o atrás durante unos segundos antes de que vuelva a la línea actual.</>,
    p3: 'En el vídeo de abajo el Captain está junto a la app de escritorio de Spotify, y los dos muestran la misma línea al mismo tiempo.',
    live: 'Las letras del Captain al compás de las de la app de Spotify',
    p4: <>Las letras vienen de <a href="https://lrclib.net" target="_blank" rel="noopener">LRCLIB</a>, una biblioteca de letras libre y gratuita, porque Spotify no comparte sus propias letras con otras apps. Cuando una canción no está, la pantalla lo dice.</>,
  },
  need: {
    h: 'Qué necesitas',
    items: [
      'Un M5Stack Chain Captain, un cable USB-C y un ordenador con Chrome o Edge para instalar el firmware.',
      <>Una cuenta de Spotify <b>Premium</b>, porque Spotify solo deja crear con una cuenta Premium la app de desarrollador que esto necesita, y controlar la reproducción también requiere Premium.</>,
      'Un móvil u ordenador en la misma red Wi-Fi que el Captain, para la configuración, que se hace una sola vez.',
    ],
  },
  setup: {
    h: 'Configurarlo',
    p: 'La configuración lleva unos cinco minutos, y todo lo que viene después del primer paso se hace desde el móvil o el portátil.',
    /** the title of the Flashdeck install card in the first step */
    embed: 'Instalar el firmware de Captain Spotify',
    install: {
      h: 'Instala el firmware',
      p: <>Conecta el Chain Captain al ordenador con un cable USB-C y pulsa <b>Connect WebSerial</b> en la tarjeta de abajo, en Chrome o Edge, que instala el firmware desde <a href="https://flashdeck.shebang.pro/captain-spotify" target="_blank" rel="noopener">Flashdeck</a> directamente desde el navegador. También puedes instalarlo con <a href="https://burner.m5stack.com/developers/2125797281419276290" target="_blank" rel="noopener">M5Burner</a>, y el código fuente está en <a href="https://github.com/New-Kringster/CaptainSpotify" target="_blank" rel="noopener">GitHub</a> si prefieres compilarlo tú.</>,
    },
    wifi: {
      h: 'Conéctalo a tu Wi-Fi',
      p1: <>La primera vez que arranca, el Captain crea su propia redecita Wi-Fi llamada <code>Captain-Spotify-</code> seguida de cuatro caracteres, y muestra un código QR para unirte a ella.</>,
      screenAlt: 'La pantalla de configuración del Captain con un código QR, el nombre de la red y una contraseña',
      p2: <>Escanea el código con la cámara del móvil, que se une a esa red y abre la página de configuración, donde escribes el nombre y la contraseña de tu Wi-Fi de casa y pulsas <b>Save and connect</b>.</>,
      phoneAlt: 'La página de configuración en un móvil, pidiendo la red Wi-Fi y la contraseña',
    },
    page: {
      h: 'Abre la página de configuración',
      p: 'Cuando está en tu Wi-Fi, el Captain muestra otro código QR con su dirección en tu red. Abre esa dirección en un móvil u ordenador conectado al mismo Wi-Fi, y la página te guía en el resto.',
      photoAlt: 'El Captain mostrando un código QR y la dirección de su página de configuración',
      pageAlt: 'La página de configuración, pidiendo un Client ID de Spotify',
    },
    app: {
      h: 'Crea tu propia app de Spotify',
      p: 'Spotify pide que cada dispositivo así tenga su propia app en el panel de desarrolladores de Spotify, lo que suena a más de lo que es, porque es solo un formulario corto.',
      steps: [
        <>Ve a <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a>, inicia sesión con tu cuenta de Spotify y pulsa <b>Create app</b>.</>,
        'Ponle el nombre y la descripción que quieras. La mía la llamé Captainify.',
        <>En <b>Redirect URIs</b>, pega exactamente <code>http://127.0.0.1:8888/callback</code> y pulsa <b>Add</b>.</>,
        <>Marca <b>Web API</b>, acepta las condiciones y pulsa <b>Save</b>.</>,
      ],
      formAlt: 'El formulario Create app de Spotify con la dirección de redirección añadida y Web API marcado',
      p2: <>Spotify muestra entonces la página de la app, y copias el <b>Client ID</b> de la parte de arriba.</>,
      idAlt: 'La página de la nueva app en el panel de Spotify, con el Client ID arriba',
    },
    login: {
      h: 'Inicia sesión',
      p1: <>De vuelta en la página de configuración del Captain, pega el Client ID y pulsa <b>Save Client ID</b>, y debajo aparece una sección <b>Log in</b>.</>,
      loginAlt: 'La página de configuración tras guardar el Client ID, con el botón Log in with Spotify',
      p2: <>Pulsa <b>Log in with Spotify</b>, y Spotify pregunta si deja que tu app vea lo que estás escuchando y controle la reproducción, así que pulsa <b>Agree</b>.</>,
      agreeAlt: 'Spotify pidiendo permiso para conectarse a la app',
      p3: 'La pestaña acaba entonces en una página que no carga, lo cual es normal, porque la dirección apunta de vuelta a tu propio ordenador. Copia la dirección completa de esa pestaña desde la barra de direcciones.',
      addressAlt: 'La barra de direcciones del navegador con la dirección que empieza por 127.0.0.1:8888/callback',
      p4: <>Pégala en el cuadro de la página de configuración y pulsa <b>Finish login</b>.</>,
      finishAlt: 'La página de configuración con la dirección copiada pegada, lista para terminar el inicio de sesión',
    },
    done: 'Ya está. Pon algo en Spotify donde quieras y el Captain lo recoge en unos segundos, y como recuerda tu Wi-Fi y tu sesión, vuelve directo a la música tras reiniciarse.',
    again: <>Si alguna vez necesitas la página de configuración otra vez, pulsa el botón rojo <b>ON/HOME</b> y el Captain muestra su dirección como código QR. La página también tiene un botón <b>Try the demo</b> que reproduce canciones inventadas, útil para lucirlo sin una cuenta de Spotify, y un botón <b>Log out</b>.</>,
  },
  limits: {
    h: 'Algunos límites',
    items: [
      'Spotify no tiene forma de saltar directo a una canción de la cola, así que elegir la tercera canción de arriba salta hacia delante tres veces, y elegir una canción que ya escuchaste la vuelve a poner desde su álbum o lista.',
      'Los títulos en escrituras como el japonés o el coreano aún no se muestran, porque las fuentes del dispositivo solo cubren letras latinas.',
      'Una canción que no está en LRCLIB muestra “No lyrics for this song” en lugar de la letra.',
    ],
    photoAlt: 'El Chain Captain mostrando la portada de Bleachers delante de un portátil que reproduce la misma canción',
  },
};
export default es;
