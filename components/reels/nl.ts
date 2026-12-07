/* The words for the project summary clips (components/ProjectReel.tsx): the
   play button's labels, and the points shown over each clip, one per shot, in
   clip order. A clip's shot count lives in its build, so a project's list must
   stay as long as its clip has shots. */
import type { ReelCopy } from './en';
const nl: ReelCopy = {
  /** the play button's aria-label before and while the clip plays */
  play: 'Speel de clip van {title} af',
  stop: 'Stop de clip van {title}',
  /** the note shown when the browser won't start videos by themselves (components/AutoplayNote.tsx) */
  autoplay: {
    ios: "Automatisch afspelen is geblokkeerd op dit apparaat. Zet het aan via Instellingen > Toegankelijkheid > Beweging > Speel voorvertoningen af, en zet de Energiebesparingsmodus uit als die aanstaat.",
    other: 'Automatisch afspelen is geblokkeerd in deze browser, dus video\'s tonen een stilstaand beeld.',
    close: 'Sluiten',
  },
  points: {
    'proj-waterslop': ['Vierlaagse print in KiCad', 'Klikbehuizing zonder schroeven', 'Leest de cijfers op de chip', 'Ingesteld vanaf een Cardputer', 'Getraind op gesimuleerde meters'],
    'proj-june': ['Drie telefoons streamen live via 5G', 'Bestuurd vanuit mijn webconsole', 'GPS en sensoren melden terug', 'Laser en zoemer op commando', "Zo'n seconde vertraging op 8 km"],
    'proj-pip': ['Wijst dingen aan op het scherm', 'Bouwt zijn eigen apps', 'Een bureaublad per chat', 'Speelt boter-kaas-en-eieren', 'Elke hulpagent krijgt een eigen Pip'],
    'proj-lidar': ['Vier sensoren scannen de kamer', 'De scan vult zich tijdens het draaien', 'Draai hem rond in je browser', '68.206 punten, in kleur'],
    'proj-beadreader': ['Een privélezer voor een paar vrienden', 'Onthoudt waar je was', 'Zie live wie er leest', 'Inhoudsfilter per lezer'],
    'proj-pantry': ['Scan de streepjescode', 'Kies de houdbaarheid', 'Zie wat eerst op moet'],
    'proj-ruler': ['Rol het wiel overal langs', 'Het meet terwijl het rolt', 'De lengte staat op het scherm'],
    'proj-spotify': ['Draai hem voor een ander scherm', 'De wachtrij als je naar links kantelt', 'Songtekst in de maat van het nummer'],
    'proj-cadmouse': ['Een draadloze 3D-muis voor Onshape', 'Draai en het model draait mee', 'Zoom in op de details'],
    'proj-balancer': ['Loslaten en hij blijft staan', 'Het wiel vangt elke val op', 'Live afgesteld via wifi'],
    'proj-lumen': ['Praat gewoon zoals je praat', 'Whisper en DeepSeek ontleden het', 'De kamer reageert'],
    'proj-ema': ['Een live smarthome-dashboard', 'Lampen schakel je in de browser', 'De 3D-kamer beweegt mee'],
  },
};
export default nl;
