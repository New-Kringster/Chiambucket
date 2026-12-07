import type { CaptainSpotifyCopy } from './en';

const de: CaptainSpotifyCopy = {
  meta: {
    title: 'Captain Spotify | Braven Chiam',
    description: 'Captain Spotify macht aus einem M5Stack Chain Captain einen kleinen Spotify-Player, den du in der Hand drehst: Auf der Seite zeigt er das Album, nach links gekippt die Queue und nach rechts gekippt die mitlaufenden Songtexte, und mit den Tasten spielst du ab, pausierst und überspringst.',
    ogDescription: 'Ein kleiner Spotify-Player, den du in der Hand drehst, auf einem M5Stack Chain Captain.',
  },
  ld: {
    headline: 'Captain Spotify',
    about: ['M5Stack Chain Captain', 'ESP32-S3', 'Spotify Web API', 'synced lyrics', 'LRCLIB'],
  },
  hero: {
    alt: 'Der Chain Captain auf einem Laptop, mit dem Bleachers-Cover, das auch auf dem Bildschirm des Laptops dahinter läuft',
    back: 'Zurück zu den Projekten',
    tag: 'Praktikumsprojekt',
    title: <>Captain <em>Spotify</em></>,
    lead: 'Ich habe aus einem M5Stack Chain Captain einen kleinen Spotify-Player für meinen Schreibtisch gemacht. Du drehst ihn in der Hand, um zu wählen, was er zeigt, und mit den Tasten steuerst du die Musik.',
    builtWith: 'Gebaut mit',
    /** the key links: GitHub, Flashdeck, M5Burner */
    links: ['GitHub', 'Firmware flashen', 'Mit M5Burner installieren'],
    meta: 'Praktikumsprojekt bei M5Stack, Dezember 2026. M5Stack Chain Captain, Spotify Web API, LRCLIB, C++.',
  },
  chapters: 'Kapitel',
  /** the chapter rail, by section id */
  rail: {
    intro: 'Was es ist', turn: 'Drei Haltungen', album: 'Das Album', queue: 'Die Queue', lyrics: 'Songtext',
    need: 'Du brauchst', setup: 'Einrichten', limits: 'Grenzen',
  },
  intro: {
    h: 'Was es ist',
    p1: 'Ich wollte etwas Kleines auf meinem Schreibtisch, das zeigt, was Spotify gerade spielt, ohne dass ich die App öffnen muss. Der Chain Captain ist ein handtellergroßer Controller mit quadratischem Bildschirm und vier Tasten, und er hat einen Bewegungssensor eingebaut, sodass er weiß, wie du ihn hältst. Captain Spotify nutzt das: Du drehst das Gerät, um zu ändern, was es zeigt, und mit den Tasten steuerst du die Musik.',
    p2: 'Er spricht von selbst über WLAN mit Spotify, also braucht er nach der Einrichtung weder einen Computer noch eine laufende App. Er folgt allem, was du abspielst, egal ob auf dem Handy, dem Laptop oder einem Lautsprecher.',
    /** Braven's own line above the Spotify player, then the player's title */
    song: 'Ein absolut legendärer Song!',
    songTitle: 'Merry Christmas, Please Don’t Call von Bleachers auf Spotify',
  },
  turn: {
    h: 'Drei Arten, ihn zu halten',
    p: 'Jede Haltung des Captain gibt ihm einen anderen Bildschirm, und das Bild dreht sich mit, sodass es aufrecht bleibt, sobald du ihn in der neuen Lage abstellst. Wähl unten eine Haltung, um ihn zu drehen.',
  },
  /** the pose widget (PoseDial): one entry per pose, left to right */
  dial: {
    label: 'Der Chain Captain in drei Haltungen',
    credit: 'Der Chain Captain in diesem Widget ist das offizielle Produktbild von M5Stack aus der Dokumentation.',
    poses: [
      { name: 'Nach links', view: 'Queue', note: 'Die kommenden Songs stehen über dem, der gerade läuft, und die schon gespielten darunter.' },
      { name: 'Liegend', view: 'Album', note: 'Das Cover mit einer sich drehenden Schallplatte, Titel und Interpret und ein dünner Fortschrittsbalken.' },
      { name: 'Nach rechts', view: 'Songtext', note: 'Die Worte des Songs im Takt der Musik, auf der Farbe des Covers.' },
    ],
  },
  album: {
    h: 'Auf der Seite: das Album',
    alt: 'Der Album-Bildschirm: Eine Schallplatte schiebt sich hinter dem Bleachers-Cover hervor und beginnt sich zu drehen',
    p1: 'Wenn der Captain auf der Seite liegt, so wie auf dem Foto ganz oben, zeigt er das Albumcover mit einer Schallplatte, die sich dahinter hervorschiebt. Die Platte dreht sich, solange der Song läuft, und schiebt sich beim Pausieren zurück, und darunter stehen Titel und Interpret mit einem dünnen Fortschrittsbalken. Ist der Titel zu lang, scrollt er wie in der Spotify-App.',
    p2: <>In dieser Ansicht spielt <b>OK</b> ab und pausiert, <b>NEXT</b> springt zum nächsten Song und <b>PREV</b> zurück zum vorherigen.</>,
  },
  queue: {
    h: 'Nach links gekippt: die Queue',
    alt: 'Der Queue-Bildschirm: Zeilen schieben sich herein, dann wandert die Markierung zu den nächsten Songs hoch und wieder runter',
    p1: 'Wenn du ihn nach links kippst, steht der Bildschirm wieder aufrecht und zeigt deine Queue, mit den kommenden Songs oben, dem aktuellen Song in Grün in der Mitte und den schon gespielten darunter.',
    p2: <><b>NEXT</b> bewegt die Markierung hoch zu späteren Songs und <b>PREV</b> runter zu früheren, und mit <b>OK</b> spielst du den markierten Song ab.</>,
    live: 'Einen Song aus der Queue auf dem Captain wählen',
  },
  lyrics: {
    h: 'Nach rechts gekippt: der Songtext',
    alt: 'Der Songtext-Bildschirm: Zeilen wandern nach oben, während der Song läuft, die aktuelle Zeile in Weiß',
    p1: 'Wenn du ihn nach rechts kippst, bekommst du den Songtext, passend zum Song, im Stil von Spotifys Songtext-Ansicht. Die Zeile, die gerade gesungen wird, ist weiß, die schon gesungenen verblassen darüber, und der Hintergrund übernimmt seine Farbe vom Albumcover.',
    p2: <><b>OK</b> spielt auch hier ab und pausiert, und mit <b>NEXT</b> oder <b>PREV</b> schaust du ein paar Sekunden voraus oder zurück, bevor er zur aktuellen Zeile zurückkehrt.</>,
    p3: 'Im Clip unten steht der Captain neben der Spotify-Desktop-App, und beide zeigen zur selben Zeit dieselbe Zeile.',
    live: 'Der Songtext des Captain läuft im Takt mit dem Songtext in der Spotify-App',
    p4: <>Die Songtexte kommen von <a href="https://lrclib.net" target="_blank" rel="noopener">LRCLIB</a>, einer kostenlosen, offenen Songtext-Bibliothek, weil Spotify seine eigenen Texte nicht mit anderen Apps teilt. Ist ein Song dort nicht zu finden, sagt der Bildschirm das.</>,
  },
  need: {
    h: 'Das brauchst du',
    items: [
      'Einen M5Stack Chain Captain, ein USB-C-Kabel und einen Computer mit Chrome oder Edge, um die Firmware zu installieren.',
      <>Einen Spotify-Account mit <b>Premium</b>, weil Spotify nur Premium-Accounts die dafür nötige Entwickler-App erstellen lässt und die Steuerung der Wiedergabe ebenfalls Premium braucht.</>,
      'Ein Handy oder einen Computer im selben WLAN wie der Captain, für die einmalige Einrichtung.',
    ],
  },
  setup: {
    h: 'Einrichten',
    p: 'Die Einrichtung dauert etwa fünf Minuten, und alles nach dem ersten Schritt machst du von deinem Handy oder Laptop aus.',
    /** the title of the Flashdeck install card in the first step */
    embed: 'Die Captain-Spotify-Firmware installieren',
    install: {
      h: 'Die Firmware installieren',
      p: <>Steck den Chain Captain mit einem USB-C-Kabel an deinen Computer und drück in Chrome oder Edge auf der Karte unten auf <b>Connect WebSerial</b>, womit du die Firmware von <a href="https://flashdeck.shebang.pro/captain-spotify" target="_blank" rel="noopener">Flashdeck</a> direkt aus dem Browser installierst. Du kannst sie auch mit <a href="https://burner.m5stack.com/developers/2125797281419276290" target="_blank" rel="noopener">M5Burner</a> installieren, und den Quellcode gibt es auf <a href="https://github.com/New-Kringster/CaptainSpotify" target="_blank" rel="noopener">GitHub</a>, falls du ihn lieber selbst baust.</>,
    },
    wifi: {
      h: 'Mit deinem WLAN verbinden',
      p1: <>Beim ersten Start macht der Captain sein eigenes kleines WLAN mit dem Namen <code>Captain-Spotify-</code> gefolgt von vier Zeichen auf und zeigt einen QR-Code, um beizutreten.</>,
      screenAlt: 'Der Einrichtungsbildschirm des Captain mit einem QR-Code, dem Netzwerknamen und einem Passwort',
      p2: <>Scann den Code mit der Kamera deines Handys, dann tritt es diesem Netzwerk bei und öffnet die Einrichtungsseite, wo du Namen und Passwort deines Heim-WLANs eingibst und auf <b>Save and connect</b> drückst.</>,
      phoneAlt: 'Die Einrichtungsseite auf einem Handy, die nach WLAN-Netzwerk und Passwort fragt',
    },
    page: {
      h: 'Die Einrichtungsseite öffnen',
      p: 'Sobald er in deinem WLAN ist, zeigt der Captain einen weiteren QR-Code mit seiner Adresse in deinem Netzwerk. Öffne diese Adresse auf einem Handy oder Computer im selben WLAN, und die Seite führt dich durch den Rest.',
      photoAlt: 'Der Captain mit einem QR-Code und der Adresse seiner Einrichtungsseite',
      pageAlt: 'Die Einrichtungsseite, die nach einer Spotify Client ID fragt',
    },
    app: {
      h: 'Deine eigene Spotify-App erstellen',
      p: 'Spotify verlangt, dass jedes Gerät wie dieses eine eigene App im Entwickler-Dashboard von Spotify hat, was nach mehr klingt, als es ist, denn es ist nur ein kurzes Formular.',
      steps: [
        <>Geh auf <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a>, melde dich mit deinem Spotify-Account an und drück auf <b>Create app</b>.</>,
        'Gib ihr einen beliebigen Namen und eine Beschreibung. Meine habe ich Captainify genannt.',
        <>Füg unter <b>Redirect URIs</b> genau <code>http://127.0.0.1:8888/callback</code> ein und drück auf <b>Add</b>.</>,
        <>Setz den Haken bei <b>Web API</b>, stimm den Bedingungen zu und drück auf <b>Save</b>.</>,
      ],
      formAlt: 'Spotifys Create-app-Formular mit der hinzugefügten Redirect-Adresse und angehaktem Web API',
      p2: <>Spotify zeigt dann die Seite der App, und du kopierst oben die <b>Client ID</b>.</>,
      idAlt: 'Die Seite der neuen App im Spotify-Dashboard, mit der Client ID oben',
    },
    login: {
      h: 'Anmelden',
      p1: <>Füg zurück auf der Einrichtungsseite des Captain die Client ID ein und drück auf <b>Save Client ID</b>, dann erscheint darunter ein <b>Log in</b>-Bereich.</>,
      loginAlt: 'Die Einrichtungsseite nach dem Speichern der Client ID, mit dem Button Log in with Spotify',
      p2: <>Drück auf <b>Log in with Spotify</b>, und Spotify fragt, ob deine App sehen darf, was du spielst, und die Wiedergabe steuern darf, also drück auf <b>Agree</b>.</>,
      agreeAlt: 'Spotify fragt um Erlaubnis, sich mit der App zu verbinden',
      p3: 'Der Tab landet dann auf einer Seite, die nicht lädt, und das ist normal, weil die Adresse auf deinen eigenen Computer zurückzeigt. Kopier die komplette Adresse dieses Tabs aus der Adressleiste.',
      addressAlt: 'Die Adressleiste des Browsers mit der Adresse, die mit 127.0.0.1:8888/callback beginnt',
      p4: <>Füg sie in das Feld auf der Einrichtungsseite ein und drück auf <b>Finish login</b>.</>,
      finishAlt: 'Die Einrichtungsseite mit der eingefügten kopierten Adresse, bereit zum Abschließen der Anmeldung',
    },
    done: 'Das war’s. Spiel irgendwo etwas auf Spotify ab, und der Captain greift es innerhalb weniger Sekunden auf, und weil er sich dein WLAN und deine Anmeldung merkt, geht er nach einem Neustart direkt zurück zur Musik.',
    again: <>Brauchst du die Einrichtungsseite irgendwann noch mal, drück die rote <b>ON/HOME</b>-Taste, und der Captain zeigt seine Adresse als QR-Code. Die Seite hat außerdem einen <b>Try the demo</b>-Button, der erfundene Songs abspielt, praktisch zum Vorzeigen ohne Spotify-Account, und einen <b>Log out</b>-Button.</>,
  },
  limits: {
    h: 'Grenzen',
    items: [
      'Spotify bietet keine Möglichkeit, direkt zu einem Song in der Queue zu springen, also überspringt die Wahl des dritten Songs darüber dreimal nach vorn, und wenn du einen schon gespielten Song wählst, läuft er noch mal aus seinem Album oder seiner Playlist.',
      'Titel in Schriften wie Japanisch oder Koreanisch werden noch nicht angezeigt, weil die Schriften auf dem Gerät nur lateinische Buchstaben abdecken.',
      'Ein Song, der nicht in LRCLIB steht, zeigt statt des Songtexts „No lyrics for this song“.',
    ],
    photoAlt: 'Der Chain Captain mit dem Bleachers-Cover vor einem Laptop, auf dem derselbe Song läuft',
  },
};
export default de;
