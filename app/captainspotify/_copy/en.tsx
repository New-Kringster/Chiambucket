/* The Captain Spotify article's words in English. Other languages fill the same shape (./<lang>.tsx).
   Words that must match a screen (the device's own labels, Spotify's and the setup page's buttons,
   the redirect address) stay in English in every language. */
const en = {
  meta: {
    title: 'Captain Spotify | Braven Chiam',
    description: 'Captain Spotify turns an M5Stack Chain Captain into a tiny Spotify player you turn in your hand: on its side it shows the album, tipped left the queue and tipped right the synced lyrics, while its buttons play, pause and skip.',
    ogDescription: 'A tiny Spotify player you turn in your hand, on an M5Stack Chain Captain.',
  },
  ld: {
    headline: 'Captain Spotify',
    about: ['M5Stack Chain Captain', 'ESP32-S3', 'Spotify Web API', 'synced lyrics', 'LRCLIB'],
  },
  hero: {
    alt: 'The Chain Captain on a laptop, showing the Bleachers cover that is also playing on the laptop’s screen behind it',
    back: 'Back to projects',
    tag: 'Internship project',
    title: <>Captain <em>Spotify</em></>,
    lead: 'I turned an M5Stack Chain Captain into a little Spotify player for my desk. You turn it in your hand to choose what it shows, and its buttons control the music.',
    builtWith: 'Built with',
    /** the key links: GitHub, Flashdeck, M5Burner */
    links: ['GitHub', 'Flash the firmware', 'Install with M5Burner'],
    meta: 'Internship project at M5Stack, December 2026. M5Stack Chain Captain, Spotify Web API, LRCLIB, C++.',
  },
  chapters: 'Chapters',
  /** the chapter rail, by section id */
  rail: {
    intro: 'What it is', turn: 'Three ways to hold it', album: 'The album', queue: 'The queue', lyrics: 'The lyrics',
    need: 'What you need', setup: 'Setting it up', limits: 'A few limits',
  },
  intro: {
    h: 'What it is',
    p1: 'I wanted something small on my desk that shows what Spotify is playing without my having to open the app. The Chain Captain is a palm-sized controller with a square screen and four buttons, and it has a motion sensor inside, so it knows which way you’re holding it. Captain Spotify uses that: you turn the device to change what it shows, and the buttons control the music.',
    p2: 'It talks to Spotify by itself over Wi-Fi, so once it’s set up it doesn’t need a computer or an app running anywhere. It follows whatever you’re playing, whether that’s on your phone, your laptop or a speaker.',
    /** Braven's own line above the Spotify player, then the player's title */
    song: 'Absolute goat of a song!',
    songTitle: 'Merry Christmas, Please Don’t Call by Bleachers on Spotify',
  },
  turn: {
    h: 'Three ways to hold it',
    p: 'Each way you hold the Captain gives it a different screen, and the picture turns to stay upright as soon as you put it down in the new position. Pick a pose below to turn it.',
  },
  /** the pose widget (PoseDial): one entry per pose, left to right */
  dial: {
    label: 'The Chain Captain in three poses',
    credit: 'The Chain Captain in this widget is M5Stack’s own product picture, from its documentation.',
    poses: [
      { name: 'Tipped left', view: 'Queue', note: 'The songs coming up sit above the one playing now, and the ones you played sit below it.' },
      { name: 'On its side', view: 'Album', note: 'The cover with a spinning record, the title and artist, and a thin progress bar.' },
      { name: 'Tipped right', view: 'Lyrics', note: 'The words of the song in time with the music, on the colour of the cover.' },
    ],
  },
  album: {
    h: 'On its side: the album',
    alt: 'The album screen: a record slides out from behind the Bleachers cover and starts to spin',
    p1: 'When the Captain sits on its side, the way it stands in the photo at the top, it shows the album cover with a record sliding out from behind it. The record turns while the song plays and slides back in when you pause, while the song title and artist sit underneath with a thin progress bar. If the title is too long to fit, it scrolls the way it does in the Spotify app.',
    p2: <>In this view <b>OK</b> plays and pauses, <b>NEXT</b> skips to the next song and <b>PREV</b> goes back to the previous one.</>,
  },
  queue: {
    h: 'Tipped to the left: the queue',
    alt: 'The queue screen: rows slide in, then the highlight moves up to the next songs and back down',
    p1: 'When you tip it to the left, the screen turns upright and shows your queue, with the songs coming up above, the song playing now in green in the middle and the songs you played before below.',
    p2: <><b>NEXT</b> moves the highlight up to later songs and <b>PREV</b> moves it down to earlier ones, and pressing <b>OK</b> plays the highlighted song.</>,
    live: 'Choosing a song from the queue on the Captain',
  },
  lyrics: {
    h: 'Tipped to the right: the lyrics',
    alt: 'The lyrics screen: lines move up as the song plays, with the current line in white',
    p1: 'When you tip it to the right, you get the lyrics, synced to the song in the style of Spotify’s lyrics screen. The line being sung is white, the lines already sung fade above it, and the background takes its colour from the album cover.',
    p2: <><b>OK</b> still plays and pauses here, and <b>NEXT</b> or <b>PREV</b> lets you peek ahead or back for a few seconds before it returns to the current line.</>,
    p3: 'In the clip below the Captain sits next to the Spotify desktop app, and both show the same line at the same time.',
    live: 'The Captain’s lyrics keeping time with the lyrics in the Spotify app',
    p4: <>The lyrics come from <a href="https://lrclib.net" target="_blank" rel="noopener">LRCLIB</a>, a free and open lyrics library, because Spotify doesn’t share its own lyrics with other apps. When a song isn’t there, the screen says so.</>,
  },
  need: {
    h: 'What you need',
    items: [
      'An M5Stack Chain Captain, a USB-C cable and a computer with Chrome or Edge to install the firmware.',
      <>A Spotify <b>Premium</b> account, because Spotify only lets Premium accounts create the developer app this needs, and controlling playback needs Premium as well.</>,
      'A phone or computer on the same Wi-Fi network as the Captain, for the one-time setup.',
    ],
  },
  setup: {
    h: 'Setting it up',
    p: 'Setup takes about five minutes, and everything after the first step happens from your phone or laptop.',
    /** the title of the Flashdeck install card in the first step */
    embed: 'Install the Captain Spotify firmware',
    install: {
      h: 'Install the firmware',
      p: <>Plug the Chain Captain into your computer with a USB-C cable and press <b>Connect WebSerial</b> on the card below in Chrome or Edge, which installs the firmware from <a href="https://flashdeck.shebang.pro/captain-spotify" target="_blank" rel="noopener">Flashdeck</a> straight from the browser. You can also install it with <a href="https://burner.m5stack.com/developers/2125797281419276290" target="_blank" rel="noopener">M5Burner</a>, and the source code is on <a href="https://github.com/New-Kringster/CaptainSpotify" target="_blank" rel="noopener">GitHub</a> if you’d rather build it yourself.</>,
    },
    wifi: {
      h: 'Connect it to your Wi-Fi',
      p1: <>The first time it starts, the Captain makes its own small Wi-Fi network called <code>Captain-Spotify-</code> followed by four characters, and it shows a QR code for joining it.</>,
      screenAlt: 'The Captain’s setup screen with a QR code, the network name and a password',
      p2: <>Scan the code with your phone’s camera and it joins that network and opens the setup page, where you type your home Wi-Fi name and password and press <b>Save and connect</b>.</>,
      phoneAlt: 'The setup page on a phone, asking for the Wi-Fi network and password',
    },
    page: {
      h: 'Open the setup page',
      p: 'Once it’s on your Wi-Fi, the Captain shows another QR code with its address on your network. Open that address on a phone or computer connected to the same Wi-Fi, and the page walks you through the rest.',
      photoAlt: 'The Captain showing a QR code and the address of its setup page',
      pageAlt: 'The setup page, asking for a Spotify Client ID',
    },
    app: {
      h: 'Make your own Spotify app',
      p: 'Spotify asks every device like this to have its own app in Spotify’s developer dashboard, which sounds like more than it is, because it’s just a short form.',
      steps: [
        <>Go to <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a>, log in with your Spotify account and press <b>Create app</b>.</>,
        'Give it any name and description. I called mine Captainify.',
        <>Under <b>Redirect URIs</b>, paste <code>http://127.0.0.1:8888/callback</code> exactly and press <b>Add</b>.</>,
        <>Tick <b>Web API</b>, agree to the terms and press <b>Save</b>.</>,
      ],
      formAlt: 'Spotify’s Create app form with the redirect address added and Web API ticked',
      p2: <>Spotify then shows the app’s page, and you copy the <b>Client ID</b> from the top of it.</>,
      idAlt: 'The new app’s page in Spotify’s dashboard, with the Client ID at the top',
    },
    login: {
      h: 'Log in',
      p1: <>Back on the Captain’s setup page, paste the Client ID and press <b>Save Client ID</b>, and a <b>Log in</b> section appears underneath.</>,
      loginAlt: 'The setup page after saving the Client ID, showing the Log in with Spotify button',
      p2: <>Press <b>Log in with Spotify</b>, and Spotify asks whether to let your app see what you’re playing and control playback, so press <b>Agree</b>.</>,
      agreeAlt: 'Spotify asking for permission to connect to the app',
      p3: 'The tab then ends on a page that doesn’t load, which is expected, because the address points back at your own computer. Copy that tab’s whole address from the address bar.',
      addressAlt: 'The browser’s address bar showing the address that starts with 127.0.0.1:8888/callback',
      p4: <>Paste it into the box on the setup page and press <b>Finish login</b>.</>,
      finishAlt: 'The setup page with the copied address pasted in, ready to finish logging in',
    },
    done: 'That’s it. Play something on Spotify anywhere and the Captain picks it up within a few seconds, and because it remembers your Wi-Fi and your login, it goes straight back to the music after a restart.',
    again: <>If you ever need the setup page again, press the red <b>ON/HOME</b> button and the Captain shows its address as a QR code. The page also has a <b>Try the demo</b> button that plays made-up songs, which is handy for showing it off without a Spotify account, and a <b>Log out</b> button.</>,
  },
  limits: {
    h: 'A few limits',
    items: [
      'Spotify has no way to jump straight to a song in the queue, so choosing the third song up skips forward three times, and choosing a song you played earlier replays it from its album or playlist.',
      'Titles in scripts like Japanese or Korean don’t display yet, because the fonts on the device cover Latin letters only.',
      'A song that isn’t in LRCLIB shows “No lyrics for this song” in place of the lyrics.',
    ],
    photoAlt: 'The Chain Captain showing the Bleachers cover in front of a laptop playing the same song',
  },
};
export type CaptainSpotifyCopy = typeof en;
export default en;
