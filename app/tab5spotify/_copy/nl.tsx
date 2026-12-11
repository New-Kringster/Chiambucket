import type { Tab5SpotifyCopy } from './en';

const LRCLIB = <a href="https://lrclib.net" target="_blank" rel="noopener">LRCLIB</a>;

const nl: Tab5SpotifyCopy = {
  meta: {
    title: 'Tab5 Spotify | Braven Chiam',
    description: 'Tab5 Spotify maakt van een M5Stack Tab5 een Now Playing-scherm voor Spotify, met de albumcover, knoppen voor de muziek en songteksten die woord voor woord oplichten in zeven stijlen.',
    ogDescription: 'Een Now Playing-scherm voor Spotify op een M5Stack Tab5, met songteksten die woord voor woord oplichten.',
  },
  ld: {
    headline: 'Tab5 Spotify',
    about: ['M5Stack Tab5', 'ESP32-P4', 'Spotify Web API', 'synced lyrics', 'LRCLIB'],
  },
  hero: {
    alt: 'De titel Tab5 Spotify en een raster met de zeven stijlen, naast de Tab5 op een witte standaard met één woord van een songtekst dat het hele scherm vult',
    back: 'Terug naar projecten',
    tag: 'Stageproject',
    title: <>Tab5 <em>Spotify</em></>,
    lead: 'Ik maakte van een M5Stack Tab5 een Now Playing-scherm voor op mijn bureau, en de songtekst licht woord voor woord op terwijl het nummer speelt.',
    builtWith: 'Gemaakt met',
    /** the key links: GitHub, Flashdeck */
    links: ['GitHub', 'Flash de firmware'],
    meta: 'Stageproject bij M5Stack, december 2026. M5Stack Tab5, Spotify Web API, LRCLIB, C++.',
  },
  chapters: 'Hoofdstukken',
  /** the chapter rail, by section id */
  rail: {
    intro: 'Wat het is', player: 'De speler', lyrics: 'De tekst', need: 'Benodigdheden',
    setup: 'Instellen', trouble: 'Bij problemen', share: 'Delen', limits: 'Beperkingen',
  },
  intro: {
    h: 'Wat het is',
    p1: 'Ik wilde een scherm op mijn bureau dat laat zien wat Spotify afspeelt en de songtekst woord voor woord laat oplichten terwijl het nummer speelt. De Tab5 is een klein M5Stack-apparaat met een aanraakscherm van 5 inch, groot genoeg voor de albumcover, de knoppen en een songtekst die je vanaf de andere kant van de kamer kunt lezen.',
    p2: 'Hij praat zelf met Spotify via wifi, dus als hij eenmaal is ingesteld heeft hij geen computer of draaiende app nodig. Hij volgt alles wat je afspeelt, of dat nu op je telefoon, je laptop of een speaker is.',
  },
  player: {
    h: 'De speler',
    alt: 'De Tab5 speelt Sweet Boy van Malcolm Todd af vanaf een MacBook, met de cover, de titel en de twee regels songtekst die worden gezongen',
    p1: 'Het hoofdscherm laat de albumcover zien, en ernaast het apparaat dat afspeelt, de titel van het nummer, de artiest en een voortgangsbalk. De achtergrond neemt zijn kleur van de cover, dus elk album krijgt een eigen look.',
    p2: 'Net boven de voortgangsbalk zie je de regel die gezongen wordt en de regel erna in kleinere letters, zodat je mee kunt lezen zonder de volledige songtekst te openen.',
    h2: 'Knoppen en andere talen',
    alt2: 'De speler met een Koreaanse nummertitel op een cover met een nachtelijke sterrenhemel',
    p3: 'Met de knoppen speel je af, pauzeer je en sla je over, en als je op de voortgangsbalk tikt, spring je naar die plek in het nummer.',
    p4: 'Nummers met Koreaanse of Japanse titels en teksten worden ook goed getoond, zoals die op deze afbeelding.',
  },
  lyrics: {
    h: 'De tekst',
    p1: <>Als je op <b>Lyrics</b> drukt, vult de songtekst het hele scherm en licht elk woord op terwijl het gezongen wordt. Er zijn zeven stijlen, van een gewone scrollende lijst tot grote letters als op een poster. Elk nummer kiest een eigen stijl totdat je op het scherm tikt om die te veranderen, en als je er een hebt gevonden die je mooi vindt, blijft die staan voor de nummers erna.</>,
    grid: 'Alle zeven stijlen die op hetzelfde moment Red Flavor van Red Velvet afspelen',
    p2: 'Hier zie je er drie van van dichtbij, elk met een ander nummer.',
    /** the three styles shown up close, in order: Classic, Brutal, Mix */
    styles: [
      {
        h: 'Classic',
        alt: 'De stijl Classic met Merry Christmas, Please Don’t Call van Bleachers, waarbij de regel die gezongen wordt wit is',
        p: 'Classic lijkt op Spotify’s eigen tekstscherm, met de regels op de kleur van de cover en de regel die gezongen wordt die woord voor woord oplicht. Hier speelt hij Merry Christmas, Please Don’t Call van Bleachers.',
      },
      {
        h: 'Brutal',
        alt: 'De stijl Brutal met Her van JVKE, grote woorden die een voor een verschijnen op wisselende kleuren',
        p: 'Brutal knalt reusachtige woorden in kleine letters het scherm op die over de randen lopen, met een blok achter het woord dat gezongen wordt, en hij zoomt in op de woorden die worden aangehouden. Hier speelt hij Her van JVKE.',
      },
      {
        h: 'Mix',
        alt: 'De stijl Mix met Moshi Moshi van Nozomi Kitay en GAL D, Japanse songtekst waarbij het huidige woord geel is gemarkeerd',
        p: 'Mix husselt de andere stijlen door elkaar, zodat elk woord binnenkomt in de letters en de beweging van een andere stijl. Hier speelt hij Moshi Moshi van Nozomi Kitay en GAL D, dat in het Japans wordt gezongen.',
      },
    ],
    p3: <>De songteksten komen van {LRCLIB}, een gratis en open bibliotheek met songteksten, omdat Spotify zijn eigen teksten niet met andere apps deelt. Als een nummer er niet in staat, zegt het scherm dat.</>,
  },
  need: {
    h: 'Wat je nodig hebt',
    items: [
      'Een M5Stack Tab5, een USB-C-kabel en een computer met Chrome of Edge om de firmware te installeren.',
      <>Een Spotify-account met <b>Premium</b>, dat Spotify voor apps als deze vereist.</>,
      'Een telefoon of computer op hetzelfde wifi-netwerk als de Tab5, voor de eenmalige installatie.',
    ],
  },
  setup: {
    h: 'Instellen',
    p: 'Het instellen duurt ongeveer vijf minuten, en alles na de eerste stap doe je vanaf je telefoon of laptop.',
    /** the title of the Flashdeck install card in the first step */
    embed: 'Installeer de Tab5 Spotify-firmware',
    install: {
      h: 'Installeer de firmware',
      p: <>Sluit de Tab5 met een USB-C-kabel aan op je computer en druk in Chrome of Edge op <b>Connect WebSerial</b> op de kaart hieronder, waarmee je de firmware van <a href="https://flashdeck.shebang.pro/tab5-spotify" target="_blank" rel="noopener">Flashdeck</a> in ongeveer een minuut rechtstreeks vanuit de browser installeert. De broncode staat op <a href="https://github.com/New-Kringster/Tab5Spotify" target="_blank" rel="noopener">GitHub</a> als je hem liever zelf bouwt.</>,
    },
    wifi: {
      h: 'Verbind hem met je wifi',
      p1: 'De eerste keer dat hij opstart, maakt de Tab5 zijn eigen kleine wifi-netwerk en laat hij een QR-code zien om erbij aan te sluiten.',
      screenAlt: 'Het wifi-scherm van de Tab5 met drie stappen, een QR-code, de netwerknaam en een wachtwoord',
      p2: <>Scan de code met de camera van je telefoon, dan opent de installatiepagina, waar je je thuiswifi kiest, het wachtwoord invult en op <b>Save and connect</b> drukt.</>,
      phoneAlt: 'De installatiepagina op een telefoon, die om het wifi-netwerk en het wachtwoord vraagt',
    },
    page: {
      h: 'Open de installatiepagina',
      p: <>Als hij eenmaal op je wifi zit, laat de Tab5 nog een QR-code zien. Open die op een telefoon of computer op dezelfde wifi, en de pagina loopt de rest met je door. Als je eerst wilt zien hoe het eruitziet, speelt <b>Try the demo</b> twee verzonnen nummers af zonder dat je een Spotify-account nodig hebt.</>,
      screenAlt: 'Het scherm Set up Spotify van de Tab5 met een QR-code en een knop Try the demo',
      pageAlt: 'De installatiepagina, die om een Spotify Client ID vraagt',
    },
    app: {
      h: 'Maak je eigen Spotify-app',
      p: 'Om de Tab5 met Spotify te laten praten, registreer je hem als app in het ontwikkelaarsdashboard van Spotify, wat meer klinkt dan het is, want het is gewoon een kort formulier.',
      steps: [
        <>Ga naar <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a>, log in met je Spotify-account en druk op <b>Create app</b>.</>,
        'Geef hem een willekeurige naam en beschrijving.',
        <>Plak onder <b>Redirect URIs</b> precies <code>http://127.0.0.1:8888/callback</code> en druk op <b>Add</b>.</>,
        <>Vink <b>Web API</b> aan, ga akkoord met de voorwaarden en druk op <b>Save</b>.</>,
      ],
      formAlt: 'Het deel van het Create app-formulier van Spotify met de Redirect URIs, de API en de voorwaarden, ingevuld',
      p2: <>Spotify laat dan de pagina van de app zien, en je kopieert de <b>Client ID</b> bovenaan.</>,
    },
    login: {
      h: 'Inloggen',
      p1: <>Plak op de installatiepagina de Client ID en druk op <b>Save Client ID</b>, en daaronder verschijnt een <b>Log in</b>-gedeelte.</>,
      loginAlt: 'Het Log in-gedeelte van de installatiepagina, met de knop Log in with Spotify',
      p2: <>Druk op <b>Log in with Spotify</b> en druk op <b>Agree</b> als Spotify om toestemming vraagt. Het nieuwe tabblad eindigt op een pagina die niet laadt, en dat hoort zo, dus kopieer het hele adres van dat tabblad, plak het in het vak op de installatiepagina en druk op <b>Finish login</b>.</>,
      finishAlt: 'Het Log in-gedeelte met het gekopieerde adres erin geplakt, klaar om het inloggen af te ronden',
    },
    done: 'Speel nu iets af op Spotify en de Tab5 pakt het binnen een paar seconden op. Hij onthoudt je wifi en je login, dus na een herstart gaat hij meteen terug naar de muziek.',
    again: 'Heb je de installatiepagina later weer nodig, tik dan op het tandwiel rechtsboven in de speler en de Tab5 laat zijn QR-code opnieuw zien. Vanaf daar kun je de wifi veranderen, de demo proberen of uitloggen.',
    settingsAlt: 'Het scherm Settings van de Tab5 met een QR-code voor de installatiepagina en de knoppen Back en Stop the demo',
  },
  trouble: {
    h: 'Als er iets misgaat',
    p1: <>Als de Tab5 <b>Spotify Premium needed</b> zegt, heeft het account dat de Spotify-app maakte geen Premium. Dat account upgraden lost het op, al kan Spotify er een paar uur over doen om de verandering op te merken.</>,
    premiumAlt: 'De speler die zegt Spotify Premium needed, met een lege cover',
    p2: <>Als er <b>Spotify no longer has this app</b> staat, is de app verwijderd uit het ontwikkelaarsdashboard, dus maak een nieuwe zoals in de vierde stap en plak de Client ID ervan op de installatiepagina.</>,
  },
  share: {
    h: 'Delen met vrienden',
    p: <>Vrienden met een eigen Tab5 kunnen hem op dezelfde manier installeren. Ze kunnen hun eigen Spotify-app maken met de stappen hierboven, of je kunt er maximaal vijf aan de jouwe toevoegen onder <b>User Management</b> in het dashboard van de app.</>,
  },
  limits: {
    h: 'Beperkingen',
    items: [
      'Nummers in andere schriften dan Latijn, Koreaans en Japans, zoals Thai of Arabisch, tonen lege vakjes in plaats van letters.',
      'Als je een nieuwe versie installeert, wordt gewist wat de Tab5 onthoudt, dus daarna moet je de wifi en Spotify opnieuw instellen.',
    ],
  },
};
export default nl;
