import type { CaptainSpotifyCopy } from './en';

const nl: CaptainSpotifyCopy = {
  meta: {
    title: 'Captain Spotify | Braven Chiam',
    description: 'Captain Spotify maakt van een M5Stack Chain Captain een kleine Spotify-speler die je in je hand draait: op zijn kant laat hij het album zien, naar links gekanteld de wachtrij en naar rechts gekanteld de meelopende songteksten, terwijl je met de knoppen afspeelt, pauzeert en overslaat.',
    ogDescription: 'Een kleine Spotify-speler die je in je hand draait, op een M5Stack Chain Captain.',
  },
  ld: {
    headline: 'Captain Spotify',
    about: ['M5Stack Chain Captain', 'ESP32-S3', 'Spotify Web API', 'synced lyrics', 'LRCLIB'],
  },
  hero: {
    alt: 'De Chain Captain op een laptop, met de Bleachers-cover die ook op het scherm van de laptop erachter speelt',
    back: 'Terug naar projecten',
    tag: 'Stageproject',
    title: <>Captain <em>Spotify</em></>,
    lead: 'Ik maakte van een M5Stack Chain Captain een kleine Spotify-speler voor op mijn bureau. Je draait hem in je hand om te kiezen wat hij laat zien, en met de knoppen bedien je de muziek.',
    builtWith: 'Gemaakt met',
    /** the key links: GitHub, Flashdeck, M5Burner */
    links: ['GitHub', 'Flash de firmware', 'Installeer met M5Burner'],
    meta: 'Stageproject bij M5Stack, december 2026. M5Stack Chain Captain, Spotify Web API, LRCLIB, C++.',
  },
  chapters: 'Hoofdstukken',
  /** the chapter rail, by section id */
  rail: {
    intro: 'Wat het is', turn: 'Drie houdingen', album: 'Het album', queue: 'De wachtrij', lyrics: 'De tekst',
    need: 'Benodigdheden', setup: 'Instellen', limits: 'Beperkingen',
  },
  intro: {
    h: 'Wat het is',
    p1: 'Ik wilde iets kleins op mijn bureau dat laat zien wat Spotify afspeelt, zonder dat ik de app hoef te openen. De Chain Captain is een controller ter grootte van je handpalm met een vierkant scherm en vier knoppen, en hij heeft een bewegingssensor aan boord, dus hij weet hoe je hem vasthoudt. Captain Spotify gebruikt dat: je draait het apparaat om te veranderen wat het laat zien, en met de knoppen bedien je de muziek.',
    p2: 'Hij praat zelf met Spotify via wifi, dus als hij eenmaal is ingesteld heeft hij geen computer of draaiende app nodig. Hij volgt alles wat je afspeelt, of dat nu op je telefoon, je laptop of een speaker is.',
    /** Braven's own line above the Spotify player, then the player's title */
    song: 'Een absolute topper van een nummer!',
    songTitle: 'Merry Christmas, Please Don’t Call van Bleachers op Spotify',
  },
  turn: {
    h: 'Drie manieren om hem vast te houden',
    p: 'Elke houding van de Captain geeft hem een ander scherm, en het beeld draait mee zodat het rechtop blijft zodra je hem in de nieuwe stand neerzet. Kies hieronder een houding om hem te draaien.',
  },
  /** the pose widget (PoseDial): one entry per pose, left to right */
  dial: {
    label: 'De Chain Captain in drie houdingen',
    credit: 'De Chain Captain in deze widget is de eigen productfoto van M5Stack, uit de documentatie.',
    poses: [
      { name: 'Naar links', view: 'Wachtrij', note: 'De nummers die eraan komen staan boven het nummer dat nu speelt, en wat je al hebt gehoord staat eronder.' },
      { name: 'Op zijn kant', view: 'Album', note: 'De cover met een draaiende plaat, de titel en artiest, en een dunne voortgangsbalk.' },
      { name: 'Naar rechts', view: 'Tekst', note: 'De woorden van het nummer in de maat van de muziek, op de kleur van de cover.' },
    ],
  },
  album: {
    h: 'Op zijn kant: het album',
    alt: 'Het albumscherm: een plaat schuift achter de Bleachers-cover vandaan en begint te draaien',
    p1: 'Als de Captain op zijn kant staat, zoals op de foto bovenaan, laat hij de albumcover zien met een plaat die erachter vandaan schuift. De plaat draait terwijl het nummer speelt en schuift terug als je pauzeert, en eronder staan de titel en artiest met een dunne voortgangsbalk. Past de titel er niet in, dan scrolt hij zoals in de Spotify-app.',
    p2: <>In dit scherm speelt <b>OK</b> af en pauzeert hij, gaat <b>NEXT</b> naar het volgende nummer en brengt <b>PREV</b> je terug naar het vorige.</>,
  },
  queue: {
    h: 'Naar links gekanteld: de wachtrij',
    alt: 'Het wachtrijscherm: rijen schuiven binnen, dan gaat de markering omhoog naar de volgende nummers en weer omlaag',
    p1: 'Als je hem naar links kantelt, draait het scherm rechtop en zie je je wachtrij, met de komende nummers bovenaan, het nummer dat nu speelt in het groen in het midden en wat je eerder hoorde eronder.',
    p2: <>Met <b>NEXT</b> ga je met de markering omhoog naar latere nummers en met <b>PREV</b> omlaag naar eerdere, en als je op <b>OK</b> drukt, speelt het gemarkeerde nummer af.</>,
    live: 'Een nummer kiezen uit de wachtrij op de Captain',
  },
  lyrics: {
    h: 'Naar rechts gekanteld: de songtekst',
    alt: 'Het tekstscherm: regels schuiven omhoog terwijl het nummer speelt, met de huidige regel in wit',
    p1: 'Als je hem naar rechts kantelt, krijg je de songtekst, gelijkgetrokken met het nummer in de stijl van Spotify’s tekstscherm. De regel die gezongen wordt is wit, de regels die al geweest zijn vervagen erboven, en de achtergrond neemt zijn kleur van de albumcover.',
    p2: <><b>OK</b> speelt hier nog steeds af en pauzeert, en met <b>NEXT</b> of <b>PREV</b> kijk je een paar seconden vooruit of terug voordat hij terugkeert naar de huidige regel.</>,
    p3: 'In de clip hieronder staat de Captain naast de Spotify-desktopapp, en allebei laten ze op hetzelfde moment dezelfde regel zien.',
    live: 'De songtekst van de Captain loopt gelijk met de tekst in de Spotify-app',
    p4: <>De songteksten komen van <a href="https://lrclib.net" target="_blank" rel="noopener">LRCLIB</a>, een gratis en open bibliotheek met songteksten, omdat Spotify zijn eigen teksten niet met andere apps deelt. Als een nummer er niet in staat, zegt het scherm dat.</>,
  },
  need: {
    h: 'Wat je nodig hebt',
    items: [
      'Een M5Stack Chain Captain, een USB-C-kabel en een computer met Chrome of Edge om de firmware te installeren.',
      <>Een Spotify-account met <b>Premium</b>, omdat Spotify alleen Premium-accounts de ontwikkelaarsapp laat maken die hiervoor nodig is, en voor het bedienen van het afspelen is ook Premium nodig.</>,
      'Een telefoon of computer op hetzelfde wifi-netwerk als de Captain, voor de eenmalige installatie.',
    ],
  },
  setup: {
    h: 'Instellen',
    p: 'Het instellen duurt ongeveer vijf minuten, en alles na de eerste stap doe je vanaf je telefoon of laptop.',
    /** the title of the Flashdeck install card in the first step */
    embed: 'Installeer de Captain Spotify-firmware',
    install: {
      h: 'Installeer de firmware',
      p: <>Sluit de Chain Captain met een USB-C-kabel aan op je computer en druk in Chrome of Edge op <b>Connect WebSerial</b> op de kaart hieronder, waarmee je de firmware van <a href="https://flashdeck.shebang.pro/captain-spotify" target="_blank" rel="noopener">Flashdeck</a> rechtstreeks vanuit de browser installeert. Je kunt hem ook installeren met <a href="https://burner.m5stack.com/developers/2125797281419276290" target="_blank" rel="noopener">M5Burner</a>, en de broncode staat op <a href="https://github.com/New-Kringster/CaptainSpotify" target="_blank" rel="noopener">GitHub</a> als je hem liever zelf bouwt.</>,
    },
    wifi: {
      h: 'Verbind hem met je wifi',
      p1: <>De eerste keer dat hij opstart, maakt de Captain zijn eigen kleine wifi-netwerk met de naam <code>Captain-Spotify-</code> gevolgd door vier tekens, en hij laat een QR-code zien om erbij aan te sluiten.</>,
      screenAlt: 'Het installatiescherm van de Captain met een QR-code, de netwerknaam en een wachtwoord',
      p2: <>Scan de code met de camera van je telefoon, dan sluit die aan op dat netwerk en opent de installatiepagina, waar je de naam en het wachtwoord van je thuiswifi invult en op <b>Save and connect</b> drukt.</>,
      phoneAlt: 'De installatiepagina op een telefoon, die om het wifi-netwerk en het wachtwoord vraagt',
    },
    page: {
      h: 'Open de installatiepagina',
      p: 'Als hij eenmaal op je wifi zit, laat de Captain nog een QR-code zien met zijn adres op jouw netwerk. Open dat adres op een telefoon of computer op dezelfde wifi, en de pagina loopt de rest met je door.',
      photoAlt: 'De Captain met een QR-code en het adres van zijn installatiepagina',
      pageAlt: 'De installatiepagina, die om een Spotify Client ID vraagt',
    },
    app: {
      h: 'Maak je eigen Spotify-app',
      p: 'Spotify wil dat elk apparaat als dit een eigen app heeft in het ontwikkelaarsdashboard van Spotify, wat meer klinkt dan het is, want het is gewoon een kort formulier.',
      steps: [
        <>Ga naar <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a>, log in met je Spotify-account en druk op <b>Create app</b>.</>,
        'Geef hem een willekeurige naam en beschrijving. Ik noemde de mijne Captainify.',
        <>Plak onder <b>Redirect URIs</b> precies <code>http://127.0.0.1:8888/callback</code> en druk op <b>Add</b>.</>,
        <>Vink <b>Web API</b> aan, ga akkoord met de voorwaarden en druk op <b>Save</b>.</>,
      ],
      formAlt: 'Het Create app-formulier van Spotify met het redirectadres toegevoegd en Web API aangevinkt',
      p2: <>Spotify laat dan de pagina van de app zien, en je kopieert de <b>Client ID</b> bovenaan.</>,
      idAlt: 'De pagina van de nieuwe app in het dashboard van Spotify, met de Client ID bovenaan',
    },
    login: {
      h: 'Inloggen',
      p1: <>Plak op de installatiepagina van de Captain de Client ID en druk op <b>Save Client ID</b>, en daaronder verschijnt een <b>Log in</b>-gedeelte.</>,
      loginAlt: 'De installatiepagina na het opslaan van de Client ID, met de knop Log in with Spotify',
      p2: <>Druk op <b>Log in with Spotify</b>, en Spotify vraagt of je app mag zien wat je afspeelt en het afspelen mag bedienen, dus druk op <b>Agree</b>.</>,
      agreeAlt: 'Spotify vraagt toestemming om verbinding te maken met de app',
      p3: 'Het tabblad eindigt dan op een pagina die niet laadt, en dat hoort zo, want het adres wijst terug naar je eigen computer. Kopieer het hele adres van dat tabblad uit de adresbalk.',
      addressAlt: 'De adresbalk van de browser met het adres dat begint met 127.0.0.1:8888/callback',
      p4: <>Plak het in het vak op de installatiepagina en druk op <b>Finish login</b>.</>,
      finishAlt: 'De installatiepagina met het gekopieerde adres erin geplakt, klaar om het inloggen af te ronden',
    },
    done: 'Dat was het. Speel ergens iets af op Spotify en de Captain pakt het binnen een paar seconden op, en omdat hij je wifi en je login onthoudt, gaat hij na een herstart meteen terug naar de muziek.',
    again: <>Heb je de installatiepagina ooit weer nodig, druk dan op de rode <b>ON/HOME</b>-knop en de Captain laat zijn adres zien als QR-code. De pagina heeft ook een <b>Try the demo</b>-knop die verzonnen nummers afspeelt, handig om hem te showen zonder Spotify-account, en een <b>Log out</b>-knop.</>,
  },
  limits: {
    h: 'Beperkingen',
    items: [
      'Spotify kan niet rechtstreeks naar een nummer in de wachtrij springen, dus als je het derde nummer erboven kiest, wordt er drie keer vooruit gesprongen, en als je een nummer kiest dat je eerder hoorde, speelt het opnieuw af vanuit zijn album of afspeellijst.',
      'Titels in schriften als Japans of Koreaans worden nog niet getoond, omdat de lettertypen op het apparaat alleen Latijnse letters bevatten.',
      'Een nummer dat niet in LRCLIB staat, toont “No lyrics for this song” in plaats van de songtekst.',
    ],
    photoAlt: 'De Chain Captain met de Bleachers-cover voor een laptop die hetzelfde nummer afspeelt',
  },
};
export default nl;
