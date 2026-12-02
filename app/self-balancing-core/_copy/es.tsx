import type { SelfBalancingCopy } from './en';

/* The Self-Balancing Core article's Spanish words. The CoreS3's screen keeps the firmware's own
   English label, so the copy names it as it appears (BALANCING). */
const es: SelfBalancingCopy = {
  meta: {
    title: 'Core autoequilibrado | Braven Chiam',
    description: 'Un M5Stack CoreS3 que se mantiene en equilibrio sobre una esquina él solo. La Unit Roller485 que lleva a la espalda gira para empujarlo de vuelta cada vez que empieza a caerse, y lo ajusté desde mi portátil por Wi-Fi.',
    ogDescription: 'Un CoreS3 que se sostiene solo sobre una esquina, recogido por la rueda que lleva a la espalda.',
  },
  ld: {
    headline: 'Core autoequilibrado',
    about: ['M5Stack CoreS3', 'Unit Roller485', 'ESP32-S3', 'rueda de reacción', 'autoequilibrado'],
  },
  hero: {
    alt: 'El CoreS3 inclinado sobre una esquina, con la Roller485 a la espalda y BALANCING en la pantalla',
    back: 'Volver a proyectos',
    tag: 'Proyecto de prácticas',
    title: <>Core <em>autoequilibrado</em></>,
    lead: 'Un CoreS3 que se mantiene en equilibrio sobre una esquina él solo. La Roller485 que lleva a la espalda gira para empujarlo de vuelta cada vez que empieza a caerse, y lo ajusté desde mi portátil por Wi-Fi.',
    builtWith: 'Hecho con',
    meta: 'Proyecto de prácticas en M5Stack, diciembre de 2026. M5Stack CoreS3 y Unit Roller485.',
  },
  chapters: 'Capítulos',
  rail: { demo: 'Demo', how: 'Cómo funciona', tuning: 'El ajuste', story: 'Hacer que se tenga en pie', hardware: 'Hardware' },
  demo: {
    h: 'Demo',
    p: 'Lo sujeto sobre su esquina hasta que se estabiliza y lo suelto, y se queda en pie solo mientras la rueda de su espalda gira hacia un lado y hacia el otro. Al final paro el motor y se cae.',
    video: 'El CoreS3 en equilibrio sobre una esquina en mi escritorio, las gráficas en directo en mi portátil, y el CoreS3 cayéndose cuando paro el motor',
    moments: [
      { label: 'Soltarlo', note: 'Lo sujeto sobre su esquina hasta que se estabiliza y luego retiro la mano' },
      { label: 'La rueda', note: 'La Roller485 de su espalda gira hacia un lado y hacia el otro para mantenerlo en pie' },
      { label: 'Las gráficas en directo', note: 'Mi portátil muestra cuánto se inclina y lo rápido que gira la rueda' },
      { label: 'Pararlo', note: 'Paro el motor y se cae de lado' },
    ],
  },
  how: {
    h: 'Cómo funciona',
    p1: 'El CoreS3 se apoya en una de sus esquinas, así que solo puede caer hacia la izquierda o hacia la derecha. La Roller485 de su espalda es un pequeño motor cuya parte exterior gira, y acelerarla en un sentido empuja al CoreS3 en el sentido contrario, así que cada vez que empieza a caerse, gira la rueda lo justo para volver a ponerse derecho.',
    p2: 'Comprueba hacia dónde se inclina cientos de veces por segundo con su sensor de movimiento integrado, y su pantalla muestra si está en equilibrio, cuánto se inclina y cuánta batería le queda.',
  },
  tuning: {
    h: 'El ajuste',
    p: 'El cable USB era tan rígido que lo sostenía por sí solo, así que lo ajusté sin cable. El CoreS3 sirve una página web por Wi-Fi con gráficas en directo de cuánto se inclina y lo rápido que gira la rueda, y con controles deslizantes que cambian la fuerza con la que reacciona mientras está en equilibrio.',
    alt: 'El CoreS3 en equilibrio sobre una esquina en mi escritorio, con BALANCING, la inclinación y la batería en la pantalla',
    caption: 'En equilibrio sobre mi escritorio',
  },
  story: {
    h: 'Hacer que se tenga en pie',
    p1: 'Al principio solo frenaba la caída, y había tres problemas por medio:',
    problems: [
      'Su sensor de movimiento creía que estaba girando cuando estaba quieto, así que se equivocaba sobre dónde estaba arriba.',
      'La parte que debía mantener la rueda lenta empujaba en el sentido contrario, así que la rueda llegaba a su velocidad máxima en un segundo y ya no le quedaba margen para recogerlo.',
      'El cable USB lo había estado sujetando, así que en cuanto lo desconecté se inclinaba hacia un lado.',
    ],
    p2: 'Con eso arreglado, se mantuvo en equilibrio casi seis minutos solo con la batería.',
  },
  hardware: {
    h: 'Hardware',
    parts: [
      { b: 'M5Stack CoreS3', s: 'Mide la inclinación, mueve el motor y muestra el estado en su pantalla.' },
      { b: 'Unit Roller485', s: 'El motor de su espalda, cuya parte exterior que gira es la rueda.' },
      { b: 'Base de batería', s: 'Una pequeña batería debajo que alimenta a los dos.' },
    ],
    p: 'Solo aguanta empujones pequeños, porque con los 5 V del CoreS3 la rueda no gira lo bastante rápido para los grandes. Una rueda más pesada o más voltaje ayudarían, pero quería que funcionara con una sola batería pequeña.',
  },
};
export default es;
