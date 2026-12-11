import type { Tab5SpotifyCopy } from './en';

const LRCLIB = <a href="https://lrclib.net" target="_blank" rel="noopener">LRCLIB</a>;

const de: Tab5SpotifyCopy = {
  meta: {
    title: 'Tab5 Spotify | Braven Chiam',
    description: 'Tab5 Spotify macht aus einem M5Stack Tab5 einen Now-Playing-Bildschirm für Spotify, mit dem Albumcover, Buttons für die Musik und Songtexten, die Wort für Wort aufleuchten, in sieben Stilen.',
    ogDescription: 'Ein Now-Playing-Bildschirm für Spotify auf einem M5Stack Tab5, mit Songtexten, die Wort für Wort aufleuchten.',
  },
  ld: {
    headline: 'Tab5 Spotify',
    about: ['M5Stack Tab5', 'ESP32-P4', 'Spotify Web API', 'synced lyrics', 'LRCLIB'],
  },
  hero: {
    alt: 'Der Titel Tab5 Spotify und ein Raster mit den sieben Stilen, daneben das Tab5 auf einem weißen Ständer, dessen Bildschirm ein einzelnes Wort eines Songtexts füllt',
    back: 'Zurück zu den Projekten',
    tag: 'Praktikumsprojekt',
    title: <>Tab5 <em>Spotify</em></>,
    lead: 'Ich habe aus einem M5Stack Tab5 einen Now-Playing-Bildschirm für meinen Schreibtisch gemacht, und der Songtext leuchtet Wort für Wort auf, während der Song läuft.',
    builtWith: 'Gebaut mit',
    /** the key links: GitHub, Flashdeck */
    links: ['GitHub', 'Firmware flashen'],
    meta: 'Praktikumsprojekt bei M5Stack, Dezember 2026. M5Stack Tab5, Spotify Web API, LRCLIB, C++.',
  },
  chapters: 'Kapitel',
  /** the chapter rail, by section id */
  rail: {
    intro: 'Was es ist', player: 'Der Player', lyrics: 'Songtext', need: 'Du brauchst',
    setup: 'Einrichten', trouble: 'Wenn was schiefgeht', share: 'Teilen', limits: 'Grenzen',
  },
  intro: {
    h: 'Was es ist',
    p1: 'Ich wollte einen Bildschirm auf meinem Schreibtisch, der zeigt, was Spotify gerade spielt, und den Songtext Wort für Wort aufleuchten lässt, während der Song läuft. Das Tab5 ist ein kleines M5Stack-Gerät mit einem 5-Zoll-Touchscreen, der groß genug ist für das Albumcover, die Buttons und einen Songtext, den du quer durch den Raum lesen kannst.',
    p2: 'Es spricht von selbst über WLAN mit Spotify, also braucht es nach der Einrichtung weder einen Computer noch eine laufende App. Es folgt allem, was du abspielst, egal ob auf dem Handy, dem Laptop oder einem Lautsprecher.',
  },
  player: {
    h: 'Der Player',
    alt: 'Das Tab5 spielt Sweet Boy von Malcolm Todd von einem MacBook, mit dem Cover, dem Titel und den zwei Zeilen Songtext, die gerade gesungen werden',
    p1: 'Der Hauptbildschirm zeigt das Albumcover, und daneben das Gerät, auf dem gerade gespielt wird, den Songtitel, den Interpreten und einen Fortschrittsbalken. Der Hintergrund übernimmt seine Farbe vom Cover, sodass jedes Album seinen eigenen Look bekommt.',
    p2: 'Direkt über dem Fortschrittsbalken siehst du die Zeile, die gerade gesungen wird, und die nächste in kleinerer Schrift, damit du mitlesen kannst, ohne den ganzen Songtext zu öffnen.',
    h2: 'Buttons und andere Sprachen',
    alt2: 'Der Player mit einem koreanischen Songtitel über einem Cover mit Nachthimmel',
    p3: 'Die Buttons spielen ab, pausieren und überspringen, und ein Tipp auf den Fortschrittsbalken springt an diese Stelle im Song.',
    p4: 'Songs mit koreanischen oder japanischen Titeln und Texten werden ebenfalls richtig angezeigt, wie der auf diesem Bild.',
  },
  lyrics: {
    h: 'Der Songtext',
    p1: <>Wenn du auf <b>Lyrics</b> drückst, füllt der Songtext den ganzen Bildschirm, und jedes Wort leuchtet auf, während es gesungen wird. Es gibt sieben Stile, von einer schlichten scrollenden Liste bis zu großer, plakatartiger Schrift. Jeder Song wählt zuerst einen eigenen Stil, bis du auf den Bildschirm tippst, um ihn zu wechseln, und wenn du einen gefunden hast, der dir gefällt, bleibt er für die nächsten Songs.</>,
    grid: 'Alle sieben Stile, die im selben Moment Red Flavor von Red Velvet spielen',
    p2: 'Hier sind drei davon aus der Nähe, jeder mit einem anderen Song.',
    /** the three styles shown up close, in order: Classic, Brutal, Mix */
    styles: [
      {
        h: 'Classic',
        alt: 'Der Stil Classic mit Merry Christmas, Please Don’t Call von Bleachers, die gesungene Zeile in Weiß',
        p: 'Classic sieht aus wie Spotifys eigene Songtext-Ansicht, mit den Zeilen auf der Farbe des Covers und der gesungenen Zeile, die Wort für Wort aufleuchtet. Hier läuft Merry Christmas, Please Don’t Call von Bleachers.',
      },
      {
        h: 'Brutal',
        alt: 'Der Stil Brutal mit Her von JVKE, große Wörter, die eins nach dem anderen auf wechselnden Farben erscheinen',
        p: 'Brutal knallt riesige Wörter in Kleinbuchstaben herein, die über den Rand hinauslaufen, mit einem Block hinter dem gesungenen Wort, und bei gehaltenen Wörtern zoomt er nah heran. Hier läuft Her von JVKE.',
      },
      {
        h: 'Mix',
        alt: 'Der Stil Mix mit Moshi Moshi von Nozomi Kitay und GAL D, japanischer Songtext mit dem aktuellen Wort in Gelb hervorgehoben',
        p: 'Mix wirft die anderen Stile in einen Topf, sodass jedes Wort in der Schrift und Bewegung eines anderen Stils ankommt. Hier läuft Moshi Moshi von Nozomi Kitay und GAL D, das auf Japanisch gesungen wird.',
      },
    ],
    p3: <>Die Songtexte kommen von {LRCLIB}, einer kostenlosen, offenen Songtext-Bibliothek, weil Spotify seine eigenen Texte nicht mit anderen Apps teilt. Ist ein Song dort nicht zu finden, sagt der Bildschirm das.</>,
  },
  need: {
    h: 'Das brauchst du',
    items: [
      'Ein M5Stack Tab5, ein USB-C-Kabel und einen Computer mit Chrome oder Edge, um die Firmware zu installieren.',
      <>Einen Spotify-Account mit <b>Premium</b>, was Spotify für Apps wie diese verlangt.</>,
      'Ein Handy oder einen Computer im selben WLAN wie das Tab5, für die einmalige Einrichtung.',
    ],
  },
  setup: {
    h: 'Einrichten',
    p: 'Die Einrichtung dauert etwa fünf Minuten, und alles nach dem ersten Schritt machst du von deinem Handy oder Laptop aus.',
    /** the title of the Flashdeck install card in the first step */
    embed: 'Die Tab5-Spotify-Firmware installieren',
    install: {
      h: 'Die Firmware installieren',
      p: <>Steck das Tab5 mit einem USB-C-Kabel an deinen Computer und drück in Chrome oder Edge auf der Karte unten auf <b>Connect WebSerial</b>, womit du die Firmware von <a href="https://flashdeck.shebang.pro/tab5-spotify" target="_blank" rel="noopener">Flashdeck</a> in etwa einer Minute direkt aus dem Browser installierst. Den Quellcode gibt es auf <a href="https://github.com/New-Kringster/Tab5Spotify" target="_blank" rel="noopener">GitHub</a>, falls du ihn lieber selbst baust.</>,
    },
    wifi: {
      h: 'Mit deinem WLAN verbinden',
      p1: 'Beim ersten Start macht das Tab5 sein eigenes kleines WLAN auf und zeigt einen QR-Code, um beizutreten.',
      screenAlt: 'Der WLAN-Bildschirm des Tab5 mit drei Schritten, einem QR-Code, dem Netzwerknamen und einem Passwort',
      p2: <>Scann den Code mit der Kamera deines Handys, dann öffnet sich die Einrichtungsseite, wo du dein Heim-WLAN auswählst, sein Passwort eingibst und auf <b>Save and connect</b> drückst.</>,
      phoneAlt: 'Die Einrichtungsseite auf einem Handy, die nach WLAN-Netzwerk und Passwort fragt',
    },
    page: {
      h: 'Die Einrichtungsseite öffnen',
      p: <>Sobald es in deinem WLAN ist, zeigt das Tab5 einen weiteren QR-Code. Öffne ihn auf einem Handy oder Computer im selben WLAN, und die Seite führt dich durch den Rest. Wenn du vorher sehen willst, wie es aussieht, spielt <b>Try the demo</b> zwei erfundene Songs ab, ganz ohne Spotify-Account.</>,
      screenAlt: 'Der Bildschirm „Set up Spotify“ des Tab5 mit einem QR-Code und einem Button Try the demo',
      pageAlt: 'Die Einrichtungsseite, die nach einer Spotify Client ID fragt',
    },
    app: {
      h: 'Deine eigene Spotify-App erstellen',
      p: 'Damit das Tab5 mit Spotify sprechen kann, meldest du es im Entwickler-Dashboard von Spotify als App an, was nach mehr klingt, als es ist, denn es ist nur ein kurzes Formular.',
      steps: [
        <>Geh auf <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a>, melde dich mit deinem Spotify-Account an und drück auf <b>Create app</b>.</>,
        'Gib ihr einen beliebigen Namen und eine Beschreibung.',
        <>Füg unter <b>Redirect URIs</b> genau <code>http://127.0.0.1:8888/callback</code> ein und drück auf <b>Add</b>.</>,
        <>Setz den Haken bei <b>Web API</b>, stimm den Bedingungen zu und drück auf <b>Save</b>.</>,
      ],
      formAlt: 'Der Teil mit Redirect URIs, API und Bedingungen in Spotifys Create-app-Formular, ausgefüllt',
      p2: <>Spotify zeigt dann die Seite der App, und du kopierst oben die <b>Client ID</b>.</>,
    },
    login: {
      h: 'Anmelden',
      p1: <>Füg zurück auf der Einrichtungsseite die Client ID ein und drück auf <b>Save Client ID</b>, dann erscheint darunter ein <b>Log in</b>-Bereich.</>,
      loginAlt: 'Der Log-in-Bereich der Einrichtungsseite mit dem Button Log in with Spotify',
      p2: <>Drück auf <b>Log in with Spotify</b> und dann auf <b>Agree</b>, wenn Spotify um Erlaubnis fragt. Der neue Tab landet auf einer Seite, die nicht lädt, und das ist normal, also kopier die komplette Adresse dieses Tabs, füg sie in das Feld auf der Einrichtungsseite ein und drück auf <b>Finish login</b>.</>,
      finishAlt: 'Der Log-in-Bereich mit der eingefügten kopierten Adresse, bereit zum Abschließen der Anmeldung',
    },
    done: 'Spiel jetzt etwas auf Spotify ab, und das Tab5 greift es innerhalb weniger Sekunden auf. Es merkt sich dein WLAN und deine Anmeldung, also geht es nach einem Neustart direkt zurück zur Musik.',
    again: 'Brauchst du die Einrichtungsseite später noch mal, tipp auf das Zahnrad oben rechts im Player, und das Tab5 zeigt seinen QR-Code wieder. Von dort aus kannst du das WLAN ändern, die Demo ausprobieren oder dich abmelden.',
    settingsAlt: 'Der Einstellungsbildschirm des Tab5 mit einem QR-Code für die Einrichtungsseite und den Buttons Back und Stop the demo',
  },
  trouble: {
    h: 'Wenn was schiefgeht',
    p1: <>Sagt das Tab5 <b>Spotify Premium needed</b>, hat der Account, der die Spotify-App erstellt hat, kein Premium. Ein Upgrade dieses Accounts löst es, auch wenn Spotify ein paar Stunden brauchen kann, um die Änderung zu bemerken.</>,
    premiumAlt: 'Der Player mit der Meldung Spotify Premium needed und einem leeren Cover',
    p2: <>Sagt es <b>Spotify no longer has this app</b>, wurde die App im Entwickler-Dashboard gelöscht, also erstell wie im vierten Schritt eine neue und füg ihre Client ID auf der Einrichtungsseite ein.</>,
  },
  share: {
    h: 'Mit Freunden teilen',
    p: <>Freunde mit einem eigenen Tab5 können es auf dieselbe Weise installieren. Sie können mit den Schritten oben ihre eigene Spotify-App erstellen, oder du fügst bis zu fünf von ihnen unter <b>User Management</b> im Dashboard deiner App hinzu.</>,
  },
  limits: {
    h: 'Grenzen',
    items: [
      'Songs in anderen Schriften als Lateinisch, Koreanisch und Japanisch, etwa Thai oder Arabisch, zeigen leere Kästchen statt Buchstaben.',
      'Eine neue Version zu installieren löscht, was sich das Tab5 gemerkt hat, also musst du danach WLAN und Spotify noch mal einrichten.',
    ],
  },
};

export default de;
