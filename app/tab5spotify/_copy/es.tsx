import type { Tab5SpotifyCopy } from './en';

const LRCLIB = <a href="https://lrclib.net" target="_blank" rel="noopener">LRCLIB</a>;

const es: Tab5SpotifyCopy = {
  meta: {
    title: 'Tab5 Spotify | Braven Chiam',
    description: 'Tab5 Spotify convierte un M5Stack Tab5 en una pantalla de reproducción para Spotify, con la portada del álbum, botones para la música y letras que se iluminan palabra por palabra en siete estilos.',
    ogDescription: 'Una pantalla de reproducción para Spotify en un M5Stack Tab5, con letras que se iluminan palabra por palabra.',
  },
  ld: {
    headline: 'Tab5 Spotify',
    about: ['M5Stack Tab5', 'ESP32-P4', 'Spotify Web API', 'synced lyrics', 'LRCLIB'],
  },
  hero: {
    alt: 'El título Tab5 Spotify y una cuadrícula con los siete estilos, junto al Tab5 sobre un soporte blanco con una sola palabra de una letra llenando su pantalla',
    back: 'Volver a proyectos',
    tag: 'Proyecto de prácticas',
    title: <>Tab5 <em>Spotify</em></>,
    lead: 'Convertí un M5Stack Tab5 en una pantalla de reproducción para mi escritorio, y las letras se iluminan palabra por palabra mientras suena la canción.',
    builtWith: 'Hecho con',
    /** the key links: GitHub, Flashdeck */
    links: ['GitHub', 'Flashear firmware'],
    meta: 'Proyecto de prácticas en M5Stack, diciembre de 2026. M5Stack Tab5, Spotify Web API, LRCLIB, C++.',
  },
  chapters: 'Capítulos',
  /** the chapter rail, by section id */
  rail: {
    intro: 'Qué es', player: 'El reproductor', lyrics: 'Las letras', need: 'Qué necesitas',
    setup: 'Configurarlo', trouble: 'Si algo falla', share: 'Compartirlo', limits: 'Algunos límites',
  },
  intro: {
    h: 'Qué es',
    p1: 'Quería una pantalla en mi escritorio que mostrara lo que suena en Spotify y que iluminara las letras palabra por palabra mientras suena la canción. El Tab5 es un dispositivo pequeño de M5Stack con una pantalla táctil de 5 pulgadas, lo bastante grande para la portada del álbum, los botones y unas letras que se leen desde el otro lado de la habitación.',
    p2: 'Habla con Spotify por sí solo a través del Wi-Fi, así que una vez configurado no necesita ni un ordenador ni una app abierta en ningún sitio. Sigue lo que estés escuchando, sea en el móvil, en el portátil o en un altavoz.',
  },
  player: {
    h: 'El reproductor',
    alt: 'El Tab5 reproduciendo Sweet Boy de Malcolm Todd desde un MacBook, con la portada, el título y las dos líneas de letra que se están cantando',
    p1: 'La pantalla principal muestra la portada del álbum y, a su lado, el dispositivo que está reproduciendo, el título de la canción, el artista y una barra de progreso. El fondo toma el color de la portada, así que cada álbum tiene un aspecto propio.',
    p2: 'Justo encima de la barra de progreso ves la línea que se está cantando y la siguiente en letra más pequeña, así puedes seguir la canción sin abrir las letras completas.',
    h2: 'Botones y otros idiomas',
    alt2: 'El reproductor con un título de canción en coreano sobre una portada de cielo nocturno',
    p3: 'Los botones reproducen, pausan y saltan canciones, y al tocar la barra de progreso saltas a ese punto de la canción.',
    p4: 'Las canciones con títulos y letras en coreano o japonés también se ven bien, como la de esta imagen.',
  },
  lyrics: {
    h: 'Las letras',
    p1: <>Cuando pulsas <b>Lyrics</b>, la letra de la canción llena toda la pantalla y cada palabra se ilumina al cantarse. Hay siete estilos, desde una lista sencilla que se desplaza hasta letras enormes como las de un póster. Cada canción elige su propio estilo hasta que tocas la pantalla para cambiarlo, y cuando das con uno que te gusta, se queda para las canciones siguientes.</>,
    grid: 'Los siete estilos reproduciendo Red Flavor de Red Velvet al mismo tiempo',
    p2: 'Aquí tienes tres de ellos de cerca, cada uno con una canción distinta.',
    /** the three styles shown up close, in order: Classic, Brutal, Mix */
    styles: [
      {
        h: 'Classic',
        alt: 'El estilo Classic con Merry Christmas, Please Don’t Call de Bleachers, con la línea que se está cantando en blanco',
        p: 'Classic se parece a la pantalla de letras de Spotify, con las líneas sobre el color de la portada y la línea que se está cantando iluminándose palabra por palabra. Aquí suena Merry Christmas, Please Don’t Call de Bleachers.',
      },
      {
        h: 'Brutal',
        alt: 'El estilo Brutal con Her de JVKE, palabras enormes que aparecen una a una sobre colores que cambian',
        p: 'Brutal lanza palabras gigantes en minúsculas que se salen por los bordes, con un bloque detrás de la palabra que se está cantando, y se acerca a las palabras que se alargan. Aquí suena Her de JVKE.',
      },
      {
        h: 'Mix',
        alt: 'El estilo Mix con Moshi Moshi de Nozomi Kitay y GAL D, letra en japonés con la palabra actual resaltada en amarillo',
        p: 'Mix mezcla los otros estilos en uno, así que cada palabra llega con la tipografía y el movimiento de otro estilo. Aquí suena Moshi Moshi de Nozomi Kitay y GAL D, que se canta en japonés.',
      },
    ],
    p3: <>Las letras vienen de {LRCLIB}, una biblioteca de letras libre y gratuita, porque Spotify no comparte sus propias letras con otras apps. Cuando una canción no está, la pantalla lo dice.</>,
  },
  need: {
    h: 'Qué necesitas',
    items: [
      'Un M5Stack Tab5, un cable USB-C y un ordenador con Chrome o Edge para instalar el firmware.',
      <>Una cuenta de Spotify <b>Premium</b>, que Spotify exige para apps como esta.</>,
      'Un móvil u ordenador en la misma red Wi-Fi que el Tab5, para la configuración, que se hace una sola vez.',
    ],
  },
  setup: {
    h: 'Configurarlo',
    p: 'La configuración lleva unos cinco minutos, y todo lo que viene después del primer paso se hace desde el móvil o el portátil.',
    /** the title of the Flashdeck install card in the first step */
    embed: 'Instalar el firmware de Tab5 Spotify',
    install: {
      h: 'Instala el firmware',
      p: <>Conecta el Tab5 al ordenador con un cable USB-C y pulsa <b>Connect WebSerial</b> en la tarjeta de abajo, en Chrome o Edge, que instala el firmware desde <a href="https://flashdeck.shebang.pro/tab5-spotify" target="_blank" rel="noopener">Flashdeck</a> directamente desde el navegador en cerca de un minuto. El código fuente está en <a href="https://github.com/New-Kringster/Tab5Spotify" target="_blank" rel="noopener">GitHub</a> si prefieres compilarlo tú.</>,
    },
    wifi: {
      h: 'Conéctalo a tu Wi-Fi',
      p1: 'La primera vez que arranca, el Tab5 crea su propia redecita Wi-Fi y muestra un código QR para unirte a ella.',
      screenAlt: 'La pantalla de Wi-Fi del Tab5 con tres pasos, un código QR, el nombre de la red y una contraseña',
      p2: <>Escanea el código con la cámara del móvil y se abre la página de configuración, donde eliges tu Wi-Fi de casa, escribes su contraseña y pulsas <b>Save and connect</b>.</>,
      phoneAlt: 'La página de configuración en un móvil, pidiendo la red Wi-Fi y la contraseña',
    },
    page: {
      h: 'Abre la página de configuración',
      p: <>Cuando está en tu Wi-Fi, el Tab5 muestra otro código QR. Ábrelo en un móvil u ordenador conectado al mismo Wi-Fi, y la página te guía en el resto. Si quieres ver primero cómo es, <b>Try the demo</b> reproduce dos canciones inventadas sin necesitar una cuenta de Spotify.</>,
      screenAlt: 'La pantalla Set up Spotify del Tab5 con un código QR y un botón Try the demo',
      pageAlt: 'La página de configuración, pidiendo un Client ID de Spotify',
    },
    app: {
      h: 'Crea tu propia app de Spotify',
      p: 'Para que el Tab5 hable con Spotify, lo registras como app en el panel de desarrolladores de Spotify, lo que suena a más de lo que es, porque es solo un formulario corto.',
      steps: [
        <>Ve a <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a>, inicia sesión con tu cuenta de Spotify y pulsa <b>Create app</b>.</>,
        'Ponle el nombre y la descripción que quieras.',
        <>En <b>Redirect URIs</b>, pega exactamente <code>http://127.0.0.1:8888/callback</code> y pulsa <b>Add</b>.</>,
        <>Marca <b>Web API</b>, acepta las condiciones y pulsa <b>Save</b>.</>,
      ],
      formAlt: 'La parte de Redirect URIs, API y condiciones del formulario Create app de Spotify, ya rellenada',
      p2: <>Spotify muestra entonces la página de la app, y copias el <b>Client ID</b> de la parte de arriba.</>,
    },
    login: {
      h: 'Inicia sesión',
      p1: <>De vuelta en la página de configuración, pega el Client ID y pulsa <b>Save Client ID</b>, y debajo aparece una sección <b>Log in</b>.</>,
      loginAlt: 'La sección Log in de la página de configuración, con el botón Log in with Spotify',
      p2: <>Pulsa <b>Log in with Spotify</b> y luego <b>Agree</b> cuando Spotify pida permiso. La pestaña nueva acaba en una página que no carga, lo cual es normal, así que copia la dirección completa de esa pestaña, pégala en el cuadro de la página de configuración y pulsa <b>Finish login</b>.</>,
      finishAlt: 'La sección Log in con la dirección copiada pegada, lista para terminar el inicio de sesión',
    },
    done: 'Ahora pon algo en Spotify y el Tab5 lo recoge en unos segundos. Recuerda tu Wi-Fi y tu sesión, así que tras reiniciarse vuelve directo a la música.',
    again: 'Si más adelante necesitas la página de configuración otra vez, toca el engranaje de la esquina superior derecha del reproductor y el Tab5 vuelve a mostrar su código QR. Desde ahí puedes cambiar el Wi-Fi, probar la demo o cerrar sesión.',
    settingsAlt: 'La pantalla Settings del Tab5 con un código QR para la página de configuración y los botones Back y Stop the demo',
  },
  trouble: {
    h: 'Si algo falla',
    p1: <>Si el Tab5 dice <b>Spotify Premium needed</b>, la cuenta que creó la app de Spotify no tiene Premium. Pasar esa cuenta a Premium lo arregla, aunque Spotify puede tardar unas horas en notar el cambio.</>,
    premiumAlt: 'El reproductor diciendo Spotify Premium needed, con una portada vacía',
    p2: <>Si dice <b>Spotify no longer has this app</b>, la app se ha borrado del panel de desarrolladores, así que crea una nueva como en el cuarto paso y pega su Client ID en la página de configuración.</>,
  },
  share: {
    h: 'Compartirlo con amigos',
    p: <>Los amigos que tengan su propio Tab5 pueden instalarlo de la misma forma. Pueden crear su propia app de Spotify siguiendo los pasos de arriba, o puedes añadir hasta cinco de ellos a la tuya en <b>User Management</b>, en el panel de la app.</>,
  },
  limits: {
    h: 'Algunos límites',
    items: [
      'Las canciones en escrituras distintas de la latina, la coreana y la japonesa, como el tailandés o el árabe, muestran cuadros vacíos en lugar de letras.',
      'Instalar una versión nueva borra lo que recuerda el Tab5, así que después tendrás que configurar de nuevo el Wi-Fi y Spotify.',
    ],
  },
};

export default es;
