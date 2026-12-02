import type { SelfBalancingCopy } from './en';

/* The Self-Balancing Core article in French. Same shape as en.tsx. */
const fr: SelfBalancingCopy = {
  meta: {
    title: 'Self-Balancing Core | Braven Chiam',
    description: 'Une M5Stack CoreS3 qui tient en équilibre toute seule sur un coin. L’Unit Roller485 fixé dans son dos tourne pour la redresser dès qu’elle commence à basculer, et je l’ai réglée depuis mon portable en Wi-Fi.',
    ogDescription: 'Une CoreS3 qui tient toute seule sur un coin, rattrapée par la roue fixée dans son dos.',
  },
  ld: {
    headline: 'Self-Balancing Core',
    about: ['M5Stack CoreS3', 'Unit Roller485', 'ESP32-S3', 'roue de réaction', 'auto-équilibrage'],
  },
  hero: {
    alt: 'La CoreS3 penchée sur un coin, le Roller485 dans son dos et BALANCING affiché à l’écran',
    back: 'Retour aux projets',
    tag: 'Projet de stage',
    title: <>Self-Balancing <em>Core</em></>,
    lead: 'Une CoreS3 qui tient en équilibre toute seule sur un coin. Le Roller485 fixé dans son dos tourne pour la redresser dès qu’elle commence à basculer, et je l’ai réglée depuis mon portable en Wi-Fi.',
    builtWith: 'Fait avec',
    meta: 'Projet de stage chez M5Stack, décembre 2026. M5Stack CoreS3 et Unit Roller485.',
  },
  chapters: 'Chapitres',
  rail: { demo: 'Démo', how: 'Comment ça marche', tuning: 'Le réglage', story: 'La faire tenir debout', hardware: 'Matériel' },
  demo: {
    h: 'Démo',
    p: 'Je la tiens sur son coin jusqu’à ce qu’elle se rattrape, puis je la lâche, et elle reste debout toute seule pendant que la roue dans son dos tourne dans un sens puis dans l’autre. À la fin, je coupe le moteur et elle tombe.',
    video: 'La CoreS3 en équilibre sur un coin sur mon bureau, les graphiques en direct sur mon portable, puis la CoreS3 qui tombe quand je coupe le moteur',
    moments: [
      { label: 'Je la lâche', note: 'Je la tiens sur son coin jusqu’à ce qu’elle se rattrape, puis je retire ma main' },
      { label: 'La roue', note: 'Le Roller485 dans son dos tourne dans un sens puis dans l’autre pour la garder debout' },
      { label: 'Les graphiques en direct', note: 'Mon portable montre comment elle penche et à quelle vitesse tourne la roue' },
      { label: 'L’arrêt', note: 'Je coupe le moteur et elle tombe sur le côté' },
    ],
  },
  how: {
    h: 'Comment ça marche',
    p1: 'La CoreS3 tient sur un de ses coins, donc elle ne peut tomber que vers la gauche ou vers la droite. Le Roller485 dans son dos est un petit moteur dont l’extérieur tourne, et le faire accélérer dans un sens pousse la CoreS3 dans l’autre. Alors dès qu’elle commence à basculer, elle fait tourner la roue juste assez pour se redresser.',
    p2: 'Elle vérifie de quel côté elle penche des centaines de fois par seconde grâce à son capteur de mouvement intégré, et son écran indique si elle est en équilibre, à quel point elle penche et combien de batterie il lui reste.',
  },
  tuning: {
    h: 'Le réglage',
    p: 'Le câble USB était assez rigide pour la tenir debout à lui seul, alors je l’ai réglée sans câble. La CoreS3 sert une page web en Wi-Fi avec des graphiques en direct de son inclinaison et de la vitesse de la roue, et des curseurs qui changent la force de ses réactions pendant qu’elle tient en équilibre.',
    alt: 'La CoreS3 en équilibre sur un coin sur mon bureau, l’écran affichant BALANCING, l’inclinaison et la batterie',
    caption: 'En équilibre sur mon bureau',
  },
  story: {
    h: 'La faire tenir debout',
    p1: 'Au début, elle ne faisait que ralentir sa chute, et trois problèmes la bloquaient :',
    problems: [
      'Son capteur de mouvement croyait qu’elle tournait alors qu’elle ne bougeait pas, donc elle se trompait sur le sens du haut.',
      'La partie censée garder la roue lente poussait dans le mauvais sens, donc la roue atteignait sa vitesse maximale en moins d’une seconde et n’avait plus de marge pour la rattraper.',
      'Le câble USB la soutenait depuis le début, donc elle penchait d’un côté dès que je le débranchais.',
    ],
    p2: 'Une fois ces problèmes réglés, elle a tenu en équilibre presque six minutes sur sa seule batterie.',
  },
  hardware: {
    h: 'Matériel',
    parts: [
      { b: 'M5Stack CoreS3', s: 'Mesure l’inclinaison, pilote le moteur et affiche son état à l’écran.' },
      { b: 'Unit Roller485', s: 'Le moteur dans son dos, dont l’extérieur qui tourne sert de roue.' },
      { b: 'Base batterie', s: 'Une petite batterie en dessous qui alimente les deux.' },
    ],
    p: 'Elle ne rattrape que les petites poussées, parce qu’avec les 5 V de la CoreS3 la roue ne peut pas tourner assez vite pour les plus fortes. Une roue plus lourde ou une tension plus élevée aiderait, mais je voulais qu’elle tourne sur une seule petite batterie.',
  },
};

export default fr;
