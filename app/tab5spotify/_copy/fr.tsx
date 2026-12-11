import type { Tab5SpotifyCopy } from './en';

const LRCLIB = <a href="https://lrclib.net" target="_blank" rel="noopener">LRCLIB</a>;

const fr: Tab5SpotifyCopy = {
  meta: {
    title: 'Tab5 Spotify | Braven Chiam',
    description: 'Tab5 Spotify transforme un M5Stack Tab5 en écran « en cours de lecture » pour Spotify, avec la pochette de l’album, des boutons pour la musique et des paroles qui s’allument mot après mot dans sept styles.',
    ogDescription: 'Un écran « en cours de lecture » pour Spotify sur un M5Stack Tab5, avec des paroles qui s’allument mot après mot.',
  },
  ld: {
    headline: 'Tab5 Spotify',
    about: ['M5Stack Tab5', 'ESP32-P4', 'Spotify Web API', 'synced lyrics', 'LRCLIB'],
  },
  hero: {
    alt: 'Le titre Tab5 Spotify et une grille des sept styles, à côté du Tab5 sur un support blanc dont l’écran est rempli par un seul mot des paroles',
    back: 'Retour aux projets',
    tag: 'Projet de stage',
    title: <>Tab5 <em>Spotify</em></>,
    lead: 'J’ai transformé un M5Stack Tab5 en écran « en cours de lecture » pour mon bureau, et les paroles s’allument mot après mot pendant que le morceau passe.',
    builtWith: 'Fait avec',
    /** the key links: GitHub, Flashdeck */
    links: ['GitHub', 'Flasher le firmware'],
    meta: 'Projet de stage chez M5Stack, décembre 2026. M5Stack Tab5, Spotify Web API, LRCLIB, C++.',
  },
  chapters: 'Chapitres',
  /** the chapter rail, by section id */
  rail: {
    intro: 'C’est quoi', player: 'Le lecteur', lyrics: 'Les paroles', need: 'Ce qu’il faut',
    setup: 'La mise en route', trouble: 'Si ça coince', share: 'Le partage', limits: 'Quelques limites',
  },
  intro: {
    h: 'C’est quoi',
    p1: 'Je voulais un écran sur mon bureau qui montre ce que Spotify joue et qui allume les paroles mot après mot pendant que le morceau passe. Le Tab5 est un petit appareil M5Stack avec un écran tactile de 5 pouces, assez grand pour la pochette, les boutons et des paroles qu’on peut lire depuis l’autre bout de la pièce.',
    p2: 'Il parle à Spotify tout seul en Wi-Fi, donc une fois réglé il n’a besoin ni d’un ordinateur ni d’une appli qui tourne quelque part. Il suit ce que tu écoutes, que ce soit sur ton téléphone, ton ordinateur ou une enceinte.',
  },
  player: {
    h: 'Le lecteur',
    alt: 'Le Tab5 qui joue Sweet Boy de Malcolm Todd depuis un MacBook, avec la pochette, le titre et les deux lignes de paroles en cours',
    p1: 'L’écran principal montre la pochette de l’album, et à côté l’appareil qui joue, le titre du morceau, l’artiste et une barre de progression. Le fond prend la couleur de la pochette, donc chaque album a son propre look.',
    p2: 'Juste au-dessus de la barre de progression, tu vois la ligne chantée et la suivante en plus petit, ce qui te permet de suivre sans ouvrir les paroles en plein écran.',
    h2: 'Boutons et autres langues',
    alt2: 'Le lecteur avec un titre de morceau en coréen sur une pochette de ciel nocturne',
    p3: 'Les boutons lancent, mettent en pause et passent les morceaux, et un appui sur la barre de progression saute à cet endroit du morceau.',
    p4: 'Les morceaux dont le titre et les paroles sont en coréen ou en japonais s’affichent bien aussi, comme celui de cette image.',
  },
  lyrics: {
    h: 'Les paroles',
    p1: <>Quand tu appuies sur <b>Lyrics</b>, les paroles du morceau remplissent tout l’écran et chaque mot s’allume au moment où il est chanté. Il y a sept styles, d’une simple liste qui défile à de grosses lettres façon affiche. Chaque morceau choisit son propre style jusqu’à ce que tu touches l’écran pour en changer, et quand tu en as trouvé un qui te plaît, il reste pour les morceaux suivants.</>,
    grid: 'Les sept styles qui jouent Red Flavor de Red Velvet au même moment',
    p2: 'En voici trois de près, chacun avec un morceau différent.',
    /** the three styles shown up close, in order: Classic, Brutal, Mix */
    styles: [
      {
        h: 'Classic',
        alt: 'Le style Classic avec Merry Christmas, Please Don’t Call de Bleachers, la ligne chantée en blanc',
        p: 'Classic ressemble à l’écran de paroles de Spotify lui-même, avec les lignes sur la couleur de la pochette et la ligne chantée qui s’allume mot après mot. Ici, il joue Merry Christmas, Please Don’t Call de Bleachers.',
      },
      {
        h: 'Brutal',
        alt: 'Le style Brutal avec Her de JVKE, de gros mots qui apparaissent un à un sur des couleurs qui changent',
        p: 'Brutal fait claquer de gros mots en minuscules qui débordent des bords, avec un bloc derrière le mot chanté, et il zoome sur les mots tenus. Ici, il joue Her de JVKE.',
      },
      {
        h: 'Mix',
        alt: 'Le style Mix avec Moshi Moshi de Nozomi Kitay et GAL D, des paroles en japonais avec le mot en cours surligné en jaune',
        p: 'Mix mélange les autres styles en un seul, donc chaque mot arrive avec la typo et le mouvement d’un autre style. Ici, il joue Moshi Moshi de Nozomi Kitay et GAL D, qui est chanté en japonais.',
      },
    ],
    p3: <>Les paroles viennent de {LRCLIB}, une bibliothèque de paroles libre et gratuite, parce que Spotify ne partage pas ses propres paroles avec d’autres applis. Quand un morceau n’y est pas, l’écran le dit.</>,
  },
  need: {
    h: 'Ce qu’il faut',
    items: [
      'Un M5Stack Tab5, un câble USB-C et un ordinateur avec Chrome ou Edge pour installer le firmware.',
      <>Un compte Spotify <b>Premium</b>, que Spotify exige pour des applis comme celle-ci.</>,
      'Un téléphone ou un ordinateur sur le même réseau Wi-Fi que le Tab5, pour la configuration, à faire une seule fois.',
    ],
  },
  setup: {
    h: 'La mise en route',
    p: 'La mise en route prend environ cinq minutes, et tout ce qui suit la première étape se fait depuis ton téléphone ou ton ordinateur.',
    /** the title of the Flashdeck install card in the first step */
    embed: 'Installer le firmware Tab5 Spotify',
    install: {
      h: 'Installe le firmware',
      p: <>Branche le Tab5 à ton ordinateur avec un câble USB-C et appuie sur <b>Connect WebSerial</b> sur la carte ci-dessous, dans Chrome ou Edge, ce qui installe le firmware depuis <a href="https://flashdeck.shebang.pro/tab5-spotify" target="_blank" rel="noopener">Flashdeck</a> directement depuis le navigateur en environ une minute. Le code source est sur <a href="https://github.com/New-Kringster/Tab5Spotify" target="_blank" rel="noopener">GitHub</a> si tu préfères le compiler toi-même.</>,
    },
    wifi: {
      h: 'Connecte-le à ton Wi-Fi',
      p1: 'La première fois qu’il démarre, le Tab5 crée son propre petit réseau Wi-Fi et affiche un QR code pour le rejoindre.',
      screenAlt: 'L’écran Wi-Fi du Tab5 avec trois étapes, un QR code, le nom du réseau et un mot de passe',
      p2: <>Scanne le code avec l’appareil photo de ton téléphone et la page de configuration s’ouvre, où tu choisis ton Wi-Fi de la maison, tapes son mot de passe et appuies sur <b>Save and connect</b>.</>,
      phoneAlt: 'La page de configuration sur un téléphone, qui demande le réseau Wi-Fi et le mot de passe',
    },
    page: {
      h: 'Ouvre la page de configuration',
      p: <>Une fois sur ton Wi-Fi, le Tab5 affiche un autre QR code. Ouvre-le sur un téléphone ou un ordinateur connecté au même Wi-Fi, et la page te guide pour le reste. Si tu veux d’abord voir à quoi ça ressemble, <b>Try the demo</b> joue deux morceaux inventés sans avoir besoin d’un compte Spotify.</>,
      screenAlt: 'L’écran Set up Spotify du Tab5 avec un QR code et un bouton Try the demo',
      pageAlt: 'La page de configuration, qui demande un Client ID Spotify',
    },
    app: {
      h: 'Crée ta propre appli Spotify',
      p: 'Pour que le Tab5 puisse parler à Spotify, tu l’enregistres comme une appli dans le tableau de bord développeur de Spotify, ce qui paraît plus compliqué que ça ne l’est, parce que ce n’est qu’un court formulaire.',
      steps: [
        <>Va sur <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a>, connecte-toi avec ton compte Spotify et appuie sur <b>Create app</b>.</>,
        'Donne-lui n’importe quel nom et description.',
        <>Sous <b>Redirect URIs</b>, colle exactement <code>http://127.0.0.1:8888/callback</code> et appuie sur <b>Add</b>.</>,
        <>Coche <b>Web API</b>, accepte les conditions et appuie sur <b>Save</b>.</>,
      ],
      formAlt: 'La partie Redirect URIs, API et conditions du formulaire Create app de Spotify, remplie',
      p2: <>Spotify affiche ensuite la page de l’appli, et tu copies le <b>Client ID</b> tout en haut.</>,
    },
    login: {
      h: 'Connecte-toi',
      p1: <>De retour sur la page de configuration, colle le Client ID et appuie sur <b>Save Client ID</b>, et une section <b>Log in</b> apparaît en dessous.</>,
      loginAlt: 'La section Log in de la page de configuration, avec le bouton Log in with Spotify',
      p2: <>Appuie sur <b>Log in with Spotify</b>, puis sur <b>Agree</b> quand Spotify demande l’autorisation. Le nouvel onglet finit sur une page qui ne se charge pas, ce qui est normal, alors copie l’adresse complète de cet onglet, colle-la dans la case de la page de configuration et appuie sur <b>Finish login</b>.</>,
      finishAlt: 'La section Log in avec l’adresse copiée collée, prête à terminer la connexion',
    },
    done: 'Lance maintenant quelque chose sur Spotify, et le Tab5 le repère en quelques secondes. Il retient ton Wi-Fi et ta connexion, donc après un redémarrage il retourne directement à la musique.',
    again: 'Si tu as de nouveau besoin de la page de configuration, touche l’engrenage en haut à droite du lecteur et le Tab5 affiche à nouveau son QR code. De là, tu peux changer de Wi-Fi, essayer la démo ou te déconnecter.',
    settingsAlt: 'L’écran Settings du Tab5 avec un QR code pour la page de configuration et les boutons Back et Stop the demo',
  },
  trouble: {
    h: 'Si ça coince',
    p1: <>Si le Tab5 affiche <b>Spotify Premium needed</b>, c’est que le compte qui a créé l’appli Spotify n’a pas Premium. Passer ce compte en Premium règle le problème, même si Spotify peut mettre quelques heures à le remarquer.</>,
    premiumAlt: 'Le lecteur qui affiche Spotify Premium needed, avec une pochette vide',
    p2: <>Si c’est <b>Spotify no longer has this app</b>, l’appli a été supprimée du tableau de bord développeur, alors crées-en une nouvelle comme à la quatrième étape et colle son Client ID sur la page de configuration.</>,
  },
  share: {
    h: 'Le partager avec des amis',
    p: <>Des amis qui ont leur propre Tab5 peuvent l’installer de la même façon. Ils peuvent créer leur propre appli Spotify en suivant les étapes ci-dessus, ou tu peux en ajouter jusqu’à cinq à la tienne sous <b>User Management</b> dans le tableau de bord de l’appli.</>,
  },
  limits: {
    h: 'Quelques limites',
    items: [
      'Les morceaux dans des écritures autres que latine, coréenne et japonaise, comme le thaï ou l’arabe, affichent des cases vides à la place des lettres.',
      'Installer une nouvelle version efface ce que le Tab5 retient, donc il faudra ensuite refaire la configuration du Wi-Fi et de Spotify.',
    ],
  },
};
export default fr;
