/* The words for the project summary clips (components/ProjectReel.tsx): the
   play button's labels, and the points shown over each clip, one per shot, in
   clip order. A clip's shot count lives in its build, so a project's list must
   stay as long as its clip has shots. */
import type { ReelCopy } from './en';
const de: ReelCopy = {
  /** the play button's aria-label before and while the clip plays */
  play: 'Clip zu {title} abspielen',
  stop: 'Clip zu {title} stoppen',
  /** the note shown when the browser won't start videos by themselves (components/AutoplayNote.tsx) */
  autoplay: {
    ios: 'Autoplay ist auf diesem Gerät blockiert. Zum Einschalten gehst du zu Einstellungen > Bedienungshilfen > Bewegung > Autom. Videovorschau und schaltest den Stromsparmodus aus, falls er an ist.',
    other: 'Autoplay ist in diesem Browser blockiert, deshalb zeigen Videos nur ein Standbild.',
    close: 'Schließen',
  },
  points: {
    'proj-waterslop': ['Vierlagige Platine in KiCad', 'Snap-Fit-Gehäuse ohne Schrauben', 'Liest die Ziffern auf dem Chip', 'Einrichtung per Cardputer', 'Mit simulierten Zählern trainiert'],
    'proj-june': ['Drei Handys streamen live über 5G', 'Gesteuert von meiner Web-Konsole', 'GPS und Sensoren melden zurück', 'Laser und Summer auf Befehl', 'Rund eine Sekunde Verzögerung aus 8 km'],
    'proj-pip': ['Zeigt Dinge auf dem Bildschirm', 'Baut seine eigenen Apps', 'Ein Desktop für jeden Chat', 'Spielt Tic-Tac-Toe mit dir', 'Jeder Helfer-Agent bekommt sein Pip'],
    'proj-lidar': ['Vier Sensoren scannen den Raum', 'Der Scan füllt sich beim Drehen', 'Im Browser frei drehbar', '68.206 Punkte, in Farbe'],
    'proj-beadreader': ['Ein privater Reader für ein paar Freunde', 'Er merkt sich deine Seite', 'Live sehen, wer gerade liest', 'Inhaltsfilter pro Leser'],
    'proj-pantry': ['Barcode scannen', 'Ablaufdatum wählen', 'Sehen, was zuerst dran ist'],
    'proj-ruler': ['Rad über alles rollen', 'Es misst beim Rollen', 'Die Länge erscheint auf dem Display'],
    'proj-spotify': ['Drehen wechselt den Bildschirm', 'Nach links gekippt: die Queue', 'Songtext im Takt des Songs'],
    'proj-cadmouse': ['Kabellose 3D-Maus für Onshape', 'Du drehst, das Modell dreht sich', 'Details ganz nah heranzoomen'],
    'proj-balancer': ['Loslassen, und er bleibt stehen', 'Das Rad fängt jedes Kippen ab', 'Live per WLAN abgestimmt'],
    'proj-lumen': ['Sprich ganz normal', 'Whisper und DeepSeek werten es aus', 'Der Raum reagiert'],
    'proj-ema': ['Live-Dashboard fürs Smart Home', 'Lichter schalten im Browser', 'Der 3D-Raum zieht mit'],
  },
};
export default de;
