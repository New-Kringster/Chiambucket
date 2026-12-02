import type { SelfBalancingCopy } from './en';

const nl: SelfBalancingCopy = {
  meta: {
    title: 'Zelfbalancerende Core | Braven Chiam',
    description: 'Een M5Stack CoreS3 die uit zichzelf op één hoek balanceert. De Unit Roller485 op zijn rug draait om hem weer omhoog te duwen zodra hij begint te kantelen, en ik heb hem via wifi vanaf mijn laptop afgesteld.',
    ogDescription: 'Een CoreS3 die uit zichzelf op één hoek blijft staan, opgevangen door het wiel op zijn rug.',
  },
  ld: {
    headline: 'Zelfbalancerende Core',
    about: ['M5Stack CoreS3', 'Unit Roller485', 'ESP32-S3', 'reactiewiel', 'zelfbalancerend'],
  },
  hero: {
    alt: 'De CoreS3 gekanteld op één hoek, met de Roller485 op zijn rug en BALANCING op het scherm',
    back: 'Terug naar projecten',
    tag: 'Stageproject',
    title: <>Zelf&shy;balancerende <em>Core</em></>,
    lead: 'Een CoreS3 die uit zichzelf op één hoek balanceert. De Roller485 op zijn rug draait om hem weer omhoog te duwen zodra hij begint te kantelen, en ik heb hem via wifi vanaf mijn laptop afgesteld.',
    builtWith: 'Gemaakt met',
    meta: 'Stageproject bij M5Stack, december 2026. M5Stack CoreS3 en Unit Roller485.',
  },
  chapters: 'Hoofdstukken',
  rail: { demo: 'Demo', how: 'Hoe het werkt', tuning: 'Afstellen', story: 'Hem laten staan', hardware: 'Hardware' },
  demo: {
    h: 'Demo',
    p: 'Ik houd hem op zijn hoek tot hij zich vangt en laat dan los, en hij blijft uit zichzelf staan terwijl het wiel op zijn rug heen en weer draait. Aan het eind zet ik de motor uit en valt hij om.',
    video: 'De CoreS3 die op één hoek op mijn bureau balanceert, de live grafieken op mijn laptop, en de CoreS3 die omvalt zodra ik de motor uitzet',
    moments: [
      { label: 'Loslaten', note: 'Ik houd hem op zijn hoek tot hij zich vangt en haal dan mijn hand weg' },
      { label: 'Het wiel', note: 'De Roller485 op zijn rug draait de ene en de andere kant op om hem overeind te houden' },
      { label: 'De live grafieken', note: 'Mijn laptop laat zien hoe hij helt en hoe snel het wiel draait' },
      { label: 'Stoppen', note: 'Ik zet de motor uit en hij valt op zijn zij' },
    ],
  },
  how: {
    h: 'Hoe het werkt',
    p1: 'De CoreS3 staat op een van zijn hoeken, dus hij kan alleen naar links of naar rechts vallen. De Roller485 op zijn rug is een kleine motor waarvan de buitenkant draait, en als die de ene kant op versnelt, duwt dat de CoreS3 de andere kant op. Zodra hij begint te kantelen, laat hij het wiel dus net genoeg draaien om zichzelf weer omhoog te duwen.',
    p2: 'Met zijn ingebouwde bewegingssensor kijkt hij honderden keren per seconde welke kant hij op helt, en zijn scherm laat zien of hij balanceert, hoe ver hij helt en hoeveel batterij er nog over is.',
  },
  tuning: {
    h: 'Afstellen',
    p: 'De USB-kabel was stijf genoeg om hem in zijn eentje overeind te houden, dus heb ik hem zonder kabel afgesteld. De CoreS3 serveert via wifi een webpagina met live grafieken van hoe hij helt en hoe snel het wiel draait, en met schuifjes die bepalen hoe sterk hij reageert terwijl hij balanceert.',
    alt: 'De CoreS3 die op één hoek op mijn bureau balanceert, met BALANCING, de helling en de batterij op het scherm',
    caption: 'Balanceren op mijn bureau',
  },
  story: {
    h: 'Hem laten staan',
    p1: 'In het begin remde hij zijn val alleen af, en er zaten drie problemen in de weg:',
    problems: [
      'Zijn bewegingssensor dacht dat hij draaide terwijl hij stilstond, dus hij zat ernaast met welke kant boven was.',
      'Het deel dat het wiel langzaam moest houden, duwde de verkeerde kant op, dus het wiel zat binnen een seconde op zijn topsnelheid en had niets meer over om hem mee op te vangen.',
      'De USB-kabel had hem overeind gehouden, dus hij helde naar één kant zodra ik hem loskoppelde.',
    ],
    p2: 'Toen die opgelost waren, balanceerde hij bijna zes minuten op alleen de batterij.',
  },
  hardware: {
    h: 'Hardware',
    parts: [
      { b: 'M5Stack CoreS3', s: 'Meet de helling, stuurt de motor aan en toont de status op zijn scherm.' },
      { b: 'Unit Roller485', s: 'De motor op zijn rug, waarvan de draaiende buitenkant het wiel is.' },
      { b: 'Batterijbasis', s: 'Een kleine batterij eronder die allebei van stroom voorziet.' },
    ],
    p: 'Hij kan alleen kleine duwtjes opvangen, want op de 5 V van de CoreS3 kan het wiel niet snel genoeg draaien voor grotere. Een zwaarder wiel of een hogere spanning zou helpen, maar ik wilde dat hij op die ene kleine batterij liep.',
  },
};

export default nl;
