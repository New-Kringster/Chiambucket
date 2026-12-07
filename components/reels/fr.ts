/* The words for the project summary clips (components/ProjectReel.tsx): the
   play button's labels, and the points shown over each clip, one per shot, in
   clip order. A clip's shot count lives in its build, so a project's list must
   stay as long as its clip has shots. */
import type { ReelCopy } from './en';
const fr: ReelCopy = {
  /** the play button's aria-label before and while the clip plays */
  play: 'Lancer le clip {title}',
  stop: 'Arrêter le clip {title}',
  /** the note shown when the browser won't start videos by themselves (components/AutoplayNote.tsx) */
  autoplay: {
    ios: 'La lecture automatique est bloquée sur cet appareil. Pour l’activer, va dans Réglages > Accessibilité > Animation > Lecture automatique des extraits vidéo, et désactive le mode Économie d’énergie s’il est activé.',
    other: 'La lecture automatique est bloquée dans ce navigateur, donc les vidéos s’affichent en image fixe.',
    close: 'Fermer',
  },
  points: {
    'proj-waterslop': ['Une carte à quatre couches dans KiCad', 'Un boîtier à clips, sans vis', 'Lit les chiffres sur la puce', 'Réglé depuis une Cardputer', 'Entraîné sur des compteurs simulés'],
    'proj-june': ['Trois téléphones filment en direct en 5G', 'Piloté depuis ma console web', 'Le GPS et les capteurs remontent', 'Laser et buzzer sur commande', 'Environ une seconde de retard à 8 km'],
    'proj-pip': ['Montre les choses à l’écran', 'Crée ses propres applis', 'Un bureau par conversation', 'Joue au morpion avec toi', 'Chaque agent aidant a son Pip'],
    'proj-lidar': ['Quatre capteurs balaient la pièce', 'Le scan se remplit en tournant', 'Fais-le pivoter dans ton navigateur', '68 206 points, en couleur'],
    'proj-beadreader': ['Un lecteur privé pour quelques amis', 'Il retient ta page', 'Vois qui lit en direct', 'Un filtre de contenu par lecteur'],
    'proj-pantry': ['Scanne le code-barres', 'Choisis la date de péremption', 'Vois quoi manger en premier'],
    'proj-ruler': ['Fais rouler la molette sur tout', 'Il mesure en roulant', 'La longueur s’affiche à l’écran'],
    'proj-spotify': ['Tourne-le pour changer d’écran', 'La file en penchant à gauche', 'Paroles en rythme avec le morceau'],
    'proj-cadmouse': ['Une souris 3D sans fil pour Onshape', 'Tourne-la, le modèle tourne', 'Zoome sur les détails'],
    'proj-balancer': ['Lâche-le, il reste debout', 'La roue rattrape chaque bascule', 'Réglé en direct en Wi-Fi'],
    'proj-lumen': ['Parle avec des mots simples', 'Whisper et DeepSeek l’analysent', 'La pièce répond'],
    'proj-ema': ['Un tableau de bord de maison connectée', 'Les lumières s’allument du navigateur', 'La pièce 3D suit le mouvement'],
  } as Record<string, string[]>,
};
export default fr;
