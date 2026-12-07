import type { CaptainSpotifyCopy } from './en';

const fr: CaptainSpotifyCopy = {
  meta: {
    title: 'Captain Spotify | Braven Chiam',
    description: 'Captain Spotify transforme un M5Stack Chain Captain en minuscule lecteur Spotify que tu tournes dans ta main : à plat sur le côté il affiche l’album, penché à gauche la file d’attente et penché à droite les paroles synchronisées, pendant que ses boutons lancent, mettent en pause et passent les morceaux.',
    ogDescription: 'Un minuscule lecteur Spotify que tu tournes dans ta main, sur un M5Stack Chain Captain.',
  },
  ld: {
    headline: 'Captain Spotify',
    about: ['M5Stack Chain Captain', 'ESP32-S3', 'Spotify Web API', 'synced lyrics', 'LRCLIB'],
  },
  hero: {
    alt: 'Le Chain Captain posé sur un ordinateur portable, qui affiche la pochette de Bleachers que l’ordinateur joue aussi sur son écran derrière lui',
    back: 'Retour aux projets',
    tag: 'Projet de stage',
    title: <>Captain <em>Spotify</em></>,
    lead: 'J’ai transformé un M5Stack Chain Captain en petit lecteur Spotify pour mon bureau. Tu le tournes dans ta main pour choisir ce qu’il affiche, et ses boutons commandent la musique.',
    builtWith: 'Fait avec',
    /** the key links: GitHub, Flashdeck, M5Burner */
    links: ['GitHub', 'Flasher le firmware', 'Installer avec M5Burner'],
    meta: 'Projet de stage chez M5Stack, décembre 2026. M5Stack Chain Captain, Spotify Web API, LRCLIB, C++.',
  },
  chapters: 'Chapitres',
  /** the chapter rail, by section id */
  rail: {
    intro: 'C’est quoi', turn: 'Trois façons de le tenir', album: 'L’album', queue: 'La file', lyrics: 'Les paroles',
    need: 'Ce qu’il faut', setup: 'La mise en route', limits: 'Quelques limites',
  },
  intro: {
    h: 'C’est quoi',
    p1: 'Je voulais un petit objet sur mon bureau qui montre ce que Spotify joue sans que j’aie à ouvrir l’appli. Le Chain Captain est une télécommande qui tient dans la paume, avec un écran carré et quatre boutons, et il a un capteur de mouvement à l’intérieur, donc il sait dans quel sens tu le tiens. Captain Spotify s’en sert : tu tournes l’appareil pour changer ce qu’il affiche, et les boutons commandent la musique.',
    p2: 'Il parle à Spotify tout seul en Wi-Fi, donc une fois réglé il n’a besoin ni d’un ordinateur ni d’une appli qui tourne quelque part. Il suit ce que tu écoutes, que ce soit sur ton téléphone, ton ordinateur ou une enceinte.',
    /** Braven's own line above the Spotify player, then the player's title */
    song: 'Un morceau absolument culte\u202f!',
    songTitle: 'Merry Christmas, Please Don’t Call de Bleachers sur Spotify',
  },
  turn: {
    h: 'Trois façons de le tenir',
    p: 'Chaque façon de tenir le Captain lui donne un écran différent, et l’image se tourne pour rester droite dès que tu le poses dans la nouvelle position. Choisis une position ci-dessous pour le tourner.',
  },
  /** the pose widget (PoseDial): one entry per pose, left to right */
  dial: {
    label: 'Le Chain Captain dans trois positions',
    credit: 'Le Chain Captain de ce widget est la photo produit officielle de M5Stack, tirée de sa documentation.',
    poses: [
      { name: 'Penché à gauche', view: 'File', note: 'Les morceaux à venir sont au-dessus de celui qui joue, et ceux que tu as écoutés en dessous.' },
      { name: 'Sur le côté', view: 'Album', note: 'La pochette avec un disque qui tourne, le titre et l’artiste, et une fine barre de progression.' },
      { name: 'Penché à droite', view: 'Paroles', note: 'Les mots du morceau en rythme avec la musique, sur la couleur de la pochette.' },
    ],
  },
  album: {
    h: 'Sur le côté : l’album',
    alt: 'L’écran album : un disque sort de derrière la pochette de Bleachers et se met à tourner',
    p1: 'Quand le Captain est posé sur le côté, comme sur la photo tout en haut, il affiche la pochette de l’album avec un disque qui sort de derrière. Le disque tourne pendant le morceau et rentre quand tu mets en pause, avec le titre et l’artiste dessous et une fine barre de progression. Si le titre est trop long, il défile comme dans l’appli Spotify.',
    p2: <>Dans cette vue, <b>OK</b> lance et met en pause, <b>NEXT</b> passe au morceau suivant et <b>PREV</b> revient au précédent.</>,
  },
  queue: {
    h: 'Penché à gauche\u202f: la file',
    alt: 'L’écran file : les lignes arrivent, puis la sélection monte vers les prochains morceaux et redescend',
    p1: 'Quand tu le penches à gauche, l’écran se redresse et montre ta file d’attente, avec les morceaux à venir au-dessus, le morceau en cours en vert au milieu et ceux que tu as écoutés avant en dessous.',
    p2: <><b>NEXT</b> monte la sélection vers les morceaux suivants et <b>PREV</b> la descend vers les précédents, et un appui sur <b>OK</b> lance le morceau sélectionné.</>,
    live: 'Choisir un morceau dans la file sur le Captain',
  },
  lyrics: {
    h: 'Penché à droite : les paroles',
    alt: 'L’écran paroles : les lignes montent pendant le morceau, la ligne en cours en blanc',
    p1: 'Quand tu le penches à droite, tu as les paroles, synchronisées avec le morceau comme sur l’écran de paroles de Spotify. La ligne chantée est en blanc, celles déjà chantées s’estompent au-dessus, et le fond prend la couleur de la pochette.',
    p2: <><b>OK</b> lance et met toujours en pause ici, et <b>NEXT</b> ou <b>PREV</b> te laisse jeter un œil en avance ou en arrière pendant quelques secondes avant de revenir à la ligne en cours.</>,
    p3: 'Dans la vidéo ci-dessous, le Captain est posé à côté de l’appli de bureau Spotify, et les deux montrent la même ligne en même temps.',
    live: 'Les paroles du Captain au même rythme que celles de l’appli Spotify',
    p4: <>Les paroles viennent de <a href="https://lrclib.net" target="_blank" rel="noopener">LRCLIB</a>, une bibliothèque de paroles libre et gratuite, parce que Spotify ne partage pas ses propres paroles avec d’autres applis. Quand un morceau n’y est pas, l’écran le dit.</>,
  },
  need: {
    h: 'Ce qu’il faut',
    items: [
      'Un M5Stack Chain Captain, un câble USB-C et un ordinateur avec Chrome ou Edge pour installer le firmware.',
      <>Un compte Spotify <b>Premium</b>, parce que Spotify ne laisse que les comptes Premium créer l’appli développeur dont il a besoin, et que commander la lecture demande aussi Premium.</>,
      'Un téléphone ou un ordinateur sur le même réseau Wi-Fi que le Captain, pour la configuration, à faire une seule fois.',
    ],
  },
  setup: {
    h: 'La mise en route',
    p: 'La mise en route prend environ cinq minutes, et tout ce qui suit la première étape se fait depuis ton téléphone ou ton ordinateur.',
    /** the title of the Flashdeck install card in the first step */
    embed: 'Installer le firmware Captain Spotify',
    install: {
      h: 'Installe le firmware',
      p: <>Branche le Chain Captain à ton ordinateur avec un câble USB-C et appuie sur <b>Connect WebSerial</b> sur la carte ci-dessous, dans Chrome ou Edge, ce qui installe le firmware depuis <a href="https://flashdeck.shebang.pro/captain-spotify" target="_blank" rel="noopener">Flashdeck</a> directement depuis le navigateur. Tu peux aussi l’installer avec <a href="https://burner.m5stack.com/developers/2125797281419276290" target="_blank" rel="noopener">M5Burner</a>, et le code source est sur <a href="https://github.com/New-Kringster/CaptainSpotify" target="_blank" rel="noopener">GitHub</a> si tu préfères le compiler toi-même.</>,
    },
    wifi: {
      h: 'Connecte-le à ton Wi-Fi',
      p1: <>La première fois qu’il démarre, le Captain crée son propre petit réseau Wi-Fi appelé <code>Captain-Spotify-</code> suivi de quatre caractères, et il affiche un QR code pour le rejoindre.</>,
      screenAlt: 'L’écran de configuration du Captain avec un QR code, le nom du réseau et un mot de passe',
      p2: <>Scanne le code avec l’appareil photo de ton téléphone, il rejoint ce réseau et ouvre la page de configuration, où tu tapes le nom et le mot de passe de ton Wi-Fi et appuies sur <b>Save and connect</b>.</>,
      phoneAlt: 'La page de configuration sur un téléphone, qui demande le réseau Wi-Fi et le mot de passe',
    },
    page: {
      h: 'Ouvre la page de configuration',
      p: 'Une fois sur ton Wi-Fi, le Captain affiche un autre QR code avec son adresse sur ton réseau. Ouvre cette adresse sur un téléphone ou un ordinateur connecté au même Wi-Fi, et la page te guide pour le reste.',
      photoAlt: 'Le Captain qui affiche un QR code et l’adresse de sa page de configuration',
      pageAlt: 'La page de configuration, qui demande un Client ID Spotify',
    },
    app: {
      h: 'Crée ta propre appli Spotify',
      p: 'Spotify demande à chaque appareil de ce genre d’avoir sa propre appli dans le tableau de bord développeur de Spotify, ce qui paraît plus compliqué que ça ne l’est, parce que ce n’est qu’un court formulaire.',
      steps: [
        <>Va sur <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a>, connecte-toi avec ton compte Spotify et appuie sur <b>Create app</b>.</>,
        'Donne-lui n’importe quel nom et description. J’ai appelé la mienne Captainify.',
        <>Sous <b>Redirect URIs</b>, colle exactement <code>http://127.0.0.1:8888/callback</code> et appuie sur <b>Add</b>.</>,
        <>Coche <b>Web API</b>, accepte les conditions et appuie sur <b>Save</b>.</>,
      ],
      formAlt: 'Le formulaire Create app de Spotify avec l’adresse de redirection ajoutée et Web API coché',
      p2: <>Spotify affiche ensuite la page de l’appli, et tu copies le <b>Client ID</b> tout en haut.</>,
      idAlt: 'La page de la nouvelle appli dans le tableau de bord de Spotify, avec le Client ID en haut',
    },
    login: {
      h: 'Connecte-toi',
      p1: <>De retour sur la page de configuration du Captain, colle le Client ID et appuie sur <b>Save Client ID</b>, et une section <b>Log in</b> apparaît en dessous.</>,
      loginAlt: 'La page de configuration après l’enregistrement du Client ID, avec le bouton Log in with Spotify',
      p2: <>Appuie sur <b>Log in with Spotify</b>, et Spotify demande s’il faut laisser ton appli voir ce que tu écoutes et commander la lecture, alors appuie sur <b>Agree</b>.</>,
      agreeAlt: 'Spotify qui demande l’autorisation de se connecter à l’appli',
      p3: 'L’onglet finit alors sur une page qui ne se charge pas, ce qui est normal, parce que l’adresse renvoie vers ton propre ordinateur. Copie l’adresse complète de cet onglet dans la barre d’adresse.',
      addressAlt: 'La barre d’adresse du navigateur avec l’adresse qui commence par 127.0.0.1:8888/callback',
      p4: <>Colle-la dans la case de la page de configuration et appuie sur <b>Finish login</b>.</>,
      finishAlt: 'La page de configuration avec l’adresse copiée collée, prête à terminer la connexion',
    },
    done: 'Et voilà. Lance quelque chose sur Spotify, où que ce soit, et le Captain le repère en quelques secondes, et comme il retient ton Wi-Fi et ta connexion, il retourne directement à la musique après un redémarrage.',
    again: <>Si tu as de nouveau besoin de la page de configuration, appuie sur le bouton rouge <b>ON/HOME</b> et le Captain affiche son adresse sous forme de QR code. La page a aussi un bouton <b>Try the demo</b> qui joue des morceaux inventés, pratique pour le montrer sans compte Spotify, et un bouton <b>Log out</b>.</>,
  },
  limits: {
    h: 'Quelques limites',
    items: [
      'Spotify ne permet pas de sauter directement à un morceau de la file, donc choisir le troisième morceau à venir avance trois fois, et choisir un morceau déjà écouté le rejoue depuis son album ou sa playlist.',
      'Les titres dans des écritures comme le japonais ou le coréen ne s’affichent pas encore, parce que les polices de l’appareil ne couvrent que les lettres latines.',
      'Un morceau qui n’est pas dans LRCLIB affiche « No lyrics for this song » à la place des paroles.',
    ],
    photoAlt: 'Le Chain Captain qui affiche la pochette de Bleachers devant un ordinateur portable qui joue le même morceau',
  },
};
export default fr;
