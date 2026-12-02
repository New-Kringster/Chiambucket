import type { SelfBalancingCopy } from './en';

/* The Self-Balancing Core article's German words, in the shape of en.tsx. */
const de: SelfBalancingCopy = {
  meta: {
    title: 'Selbstbalancierender Core | Braven Chiam',
    description: 'Ein M5Stack CoreS3, der ganz allein auf einer Ecke balanciert. Die Unit Roller485 auf seinem Rücken dreht sich und drückt ihn wieder hoch, sobald er zu kippen beginnt, und eingestellt habe ich ihn per Wi-Fi von meinem Laptop aus.',
    ogDescription: 'Ein CoreS3, der allein auf einer Ecke steht, aufgefangen vom Rad auf seinem Rücken.',
  },
  ld: {
    headline: 'Selbstbalancierender Core',
    about: ['M5Stack CoreS3', 'Unit Roller485', 'ESP32-S3', 'Reaktionsrad', 'selbstbalancierend'],
  },
  hero: {
    alt: 'Der CoreS3 auf eine Ecke gekippt, mit dem Roller485 auf dem Rücken und BALANCING auf dem Bildschirm',
    back: 'Zu den Projekten',
    tag: 'Praktikumsprojekt',
    title: <>Selbstbalancierender <em>Core</em></>,
    lead: 'Ein CoreS3, der ganz allein auf einer Ecke balanciert. Der Roller485 auf seinem Rücken dreht sich und drückt ihn wieder hoch, sobald er zu kippen beginnt, und eingestellt habe ich ihn per Wi-Fi von meinem Laptop aus.',
    builtWith: 'Gebaut mit',
    meta: 'Praktikumsprojekt bei M5Stack, Dezember 2026. M5Stack CoreS3 und Unit Roller485.',
  },
  chapters: 'Kapitel',
  /** the chapter rail, by section id */
  rail: { demo: 'Demo', how: 'Funktionsweise', tuning: 'Feinabstimmung', story: 'Zum Stehen bringen', hardware: 'Hardware' },
  demo: {
    h: 'Demo',
    p: 'Ich halte ihn auf seiner Ecke, bis er sich fängt, und lasse dann los. Er bleibt von selbst stehen, während das Rad auf seinem Rücken hin und her dreht. Am Ende schalte ich den Motor ab, und er kippt um.',
    video: 'Der CoreS3 balanciert auf einer Ecke auf meinem Schreibtisch, daneben die Live-Graphen auf meinem Laptop, und am Ende kippt er um, als ich den Motor abschalte',
    /** the four moment cards, in time order */
    moments: [
      { label: 'Loslassen', note: 'Ich halte ihn auf seiner Ecke, bis er sich fängt, und nehme dann die Hand weg' },
      { label: 'Das Rad', note: 'Der Roller485 auf seinem Rücken dreht sich mal in die eine, mal in die andere Richtung und hält ihn oben' },
      { label: 'Die Live-Graphen', note: 'Mein Laptop zeigt, wie er sich neigt und wie schnell sich das Rad dreht' },
      { label: 'Abschalten', note: 'Ich schalte den Motor ab, und er kippt auf die Seite' },
    ],
  },
  how: {
    h: 'Funktionsweise',
    p1: 'Der CoreS3 steht auf einer seiner Ecken, kann also nur nach links oder rechts fallen. Der Roller485 auf seinem Rücken ist ein kleiner Motor, dessen Außenseite sich dreht, und wenn er ihn in die eine Richtung hochdreht, wird der CoreS3 in die andere gedrückt. Sobald er also zu kippen beginnt, dreht er das Rad gerade so weit, dass er sich wieder aufrichtet.',
    p2: 'Mit seinem eingebauten Bewegungssensor prüft er hunderte Male pro Sekunde, in welche Richtung er sich neigt, und sein Bildschirm zeigt, ob er balanciert, wie stark er sich neigt und wie viel Akku noch übrig ist.',
  },
  tuning: {
    h: 'Feinabstimmung',
    p: 'Das USB-Kabel war so steif, dass es ihn allein schon aufrecht hielt, also habe ich ihn ohne Kabel eingestellt. Der CoreS3 stellt per Wi-Fi eine Webseite bereit, mit Live-Graphen dazu, wie er sich neigt und wie schnell sich das Rad dreht, und mit Schiebereglern, die verändern, wie stark er reagiert, während er balanciert.',
    alt: 'Der CoreS3 balanciert auf einer Ecke auf meinem Schreibtisch, sein Bildschirm zeigt BALANCING, die Neigung und den Akkustand',
    caption: 'Balancieren auf meinem Schreibtisch',
  },
  story: {
    h: 'Zum Stehen bringen',
    p1: 'Anfangs bremste er seinen Sturz nur ab, und drei Probleme standen im Weg:',
    problems: [
      'Sein Bewegungssensor glaubte, er drehe sich, obwohl er stillstand, und so lag er falsch damit, wo oben ist.',
      'Der Teil, der das Rad langsam halten sollte, drückte in die falsche Richtung, sodass das Rad innerhalb einer Sekunde seine Höchstgeschwindigkeit erreichte und nichts mehr übrig hatte, um ihn aufzufangen.',
      'Das USB-Kabel hatte ihn gestützt, also neigte er sich zur Seite, sobald ich es abzog.',
    ],
    p2: 'Als diese behoben waren, balancierte er fast sechs Minuten lang allein mit dem Akku.',
  },
  hardware: {
    h: 'Hardware',
    parts: [
      { b: 'M5Stack CoreS3', s: 'Misst die Neigung, steuert den Motor und zeigt den Zustand auf seinem Bildschirm.' },
      { b: 'Unit Roller485', s: 'Der Motor auf seinem Rücken, dessen drehende Außenseite das Rad ist.' },
      { b: 'Akkubasis', s: 'Ein kleiner Akku darunter, der beide versorgt.' },
    ],
    p: 'Er fängt nur kleine Stöße ab, weil sich das Rad mit den 5 V des CoreS3 für größere nicht schnell genug drehen kann. Ein schwereres Rad oder eine höhere Spannung würden helfen, aber ich wollte, dass er mit dem einen kleinen Akku läuft.',
  },
};
export default de;
