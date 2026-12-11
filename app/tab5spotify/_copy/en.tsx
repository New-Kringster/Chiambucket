/* The Tab5 Spotify article's words in English. Other languages fill the same shape (./<lang>.tsx).
   Words that must match a screen (the Tab5's own labels, Spotify's and the setup page's buttons,
   the redirect address) stay in English in every language. */
const LRCLIB = <a href="https://lrclib.net" target="_blank" rel="noopener">LRCLIB</a>;

const en = {
  meta: {
    title: 'Tab5 Spotify | Braven Chiam',
    description: 'Tab5 Spotify turns an M5Stack Tab5 into a Now Playing screen for Spotify, with the album cover, buttons for the music and lyrics that light up word by word in seven styles.',
    ogDescription: 'A Now Playing screen for Spotify on an M5Stack Tab5, with lyrics that light up word by word.',
  },
  ld: {
    headline: 'Tab5 Spotify',
    about: ['M5Stack Tab5', 'ESP32-P4', 'Spotify Web API', 'synced lyrics', 'LRCLIB'],
  },
  hero: {
    alt: 'The title Tab5 Spotify and a grid of the seven lyric styles, next to the Tab5 on a white stand with one word of a lyric filling its screen',
    back: 'Back to projects',
    tag: 'Internship project',
    title: <>Tab5 <em>Spotify</em></>,
    lead: 'I turned an M5Stack Tab5 into a Now Playing screen for my desk, and the lyrics light up word by word as the song goes.',
    builtWith: 'Built with',
    /** the key links: GitHub, Flashdeck */
    links: ['GitHub', 'Flash the firmware'],
    meta: 'Internship project at M5Stack, December 2026. M5Stack Tab5, Spotify Web API, LRCLIB, C++.',
  },
  chapters: 'Chapters',
  /** the chapter rail, by section id */
  rail: {
    intro: 'What it is', player: 'The player', lyrics: 'The lyrics', need: 'What you need',
    setup: 'Setting it up', trouble: 'If something goes wrong', share: 'Sharing it', limits: 'A few limits',
  },
  intro: {
    h: 'What it is',
    p1: 'I wanted a screen on my desk that shows what Spotify is playing and lights up the lyrics word by word as the song goes. The Tab5 is a small M5Stack device with a 5-inch touch screen, which is big enough for the album cover, the buttons and lyrics you can read from across the room.',
    p2: 'It talks to Spotify by itself over Wi-Fi, so once it’s set up it doesn’t need a computer or an app running anywhere. It follows whatever you’re playing, whether that’s on your phone, your laptop or a speaker.',
  },
  player: {
    h: 'The player',
    alt: 'The Tab5 playing Sweet Boy by Malcolm Todd from a MacBook, with the cover, the title and the two lines of lyrics being sung',
    p1: 'The main screen shows the album cover, and beside it the device that’s playing, the song title, the artist and a progress bar. The background takes its colour from the cover, so each album gets a look of its own.',
    p2: 'Just above the progress bar you’ll see the line being sung and the one after it in smaller type, which lets you follow along without opening the full lyrics.',
    h2: 'Buttons and other languages',
    alt2: 'The player with a Korean song title over a night-sky cover',
    p3: 'The buttons play, pause and skip, and tapping the progress bar jumps to that point in the song.',
    p4: 'Songs with Korean or Japanese titles and lyrics show properly as well, like the one in this picture.',
  },
  lyrics: {
    h: 'The lyrics',
    p1: <>When you press <b>Lyrics</b>, the song’s lyrics fill the whole screen and each word lights up as it’s sung. There are seven styles, ranging from a plain scrolling list to big, poster-like type. Each song picks a style of its own until you tap the screen to change it, and once you’ve found one you like, it stays for the songs after it.</>,
    grid: 'All seven styles playing Red Flavor by Red Velvet at the same moment',
    p2: 'Here are three of them up close, each with a different song.',
    /** the three styles shown up close, in order: Classic, Brutal, Mix */
    styles: [
      {
        h: 'Classic',
        alt: 'The Classic style with Merry Christmas, Please Don’t Call by Bleachers, the line being sung in white',
        p: 'Classic looks like Spotify’s own lyrics screen, with the lines on the cover’s colour and the line being sung lighting up word by word. Here it’s playing Merry Christmas, Please Don’t Call by Bleachers.',
      },
      {
        h: 'Brutal',
        alt: 'The Brutal style with Her by JVKE, big words appearing one by one on changing colours',
        p: 'Brutal slams in giant lowercase words that run off the edges, with a block behind the word being sung, and it moves in close on the words that are held. Here it’s playing Her by JVKE.',
      },
      {
        h: 'Mix',
        alt: 'The Mix style with Moshi Moshi by Nozomi Kitay and GAL D, Japanese lyrics with the current word highlighted in yellow',
        p: 'Mix mashes the other styles into one, so each word arrives in another style’s type and movement. Here it’s playing Moshi Moshi by Nozomi Kitay and GAL D, which is sung in Japanese.',
      },
    ],
    p3: <>The lyrics come from {LRCLIB}, a free and open lyrics library, because Spotify doesn’t share its own lyrics with other apps. When a song isn’t there, the screen tells you so.</>,
  },
  need: {
    h: 'What you need',
    items: [
      'An M5Stack Tab5, a USB-C cable and a computer with Chrome or Edge to install the firmware.',
      <>A Spotify <b>Premium</b> account, which Spotify requires for apps like this one.</>,
      'A phone or computer on the same Wi-Fi network as the Tab5, for the one-time setup.',
    ],
  },
  setup: {
    h: 'Setting it up',
    p: 'Setup takes about five minutes, and everything after the first step happens from your phone or laptop.',
    /** the title of the Flashdeck install card in the first step */
    embed: 'Install the Tab5 Spotify firmware',
    install: {
      h: 'Install the firmware',
      p: <>Plug the Tab5 into your computer with a USB-C cable and press <b>Connect WebSerial</b> on the card below in Chrome or Edge, which installs the firmware from <a href="https://flashdeck.shebang.pro/tab5-spotify" target="_blank" rel="noopener">Flashdeck</a> straight from the browser in about a minute. The source code is on <a href="https://github.com/New-Kringster/Tab5Spotify" target="_blank" rel="noopener">GitHub</a> if you’d rather build it yourself.</>,
    },
    wifi: {
      h: 'Connect it to your Wi-Fi',
      p1: 'The first time it starts, the Tab5 makes its own small Wi-Fi network and shows a QR code for joining it.',
      screenAlt: 'The Tab5’s Wi-Fi screen with three steps, a QR code, the network name and a password',
      p2: <>Scan the code with your phone’s camera and the setup page opens, where you pick your home Wi-Fi, type its password and press <b>Save and connect</b>.</>,
      phoneAlt: 'The setup page on a phone, asking for the Wi-Fi network and password',
    },
    page: {
      h: 'Open the setup page',
      p: <>Once it’s on your Wi-Fi, the Tab5 shows another QR code. Open it on a phone or computer connected to the same Wi-Fi, and the page walks you through the rest. If you’d like to see what it looks like first, <b>Try the demo</b> plays two made-up songs without needing a Spotify account.</>,
      screenAlt: 'The Tab5’s Set up Spotify screen with a QR code and a Try the demo button',
      pageAlt: 'The setup page, asking for a Spotify Client ID',
    },
    app: {
      h: 'Make your own Spotify app',
      p: 'To let the Tab5 talk to Spotify, you register it as an app in Spotify’s developer dashboard, which sounds like more than it is, because it’s only a short form.',
      steps: [
        <>Go to <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a>, log in with your Spotify account and press <b>Create app</b>.</>,
        'Give it any name and description you like.',
        <>Under <b>Redirect URIs</b>, paste <code>http://127.0.0.1:8888/callback</code> exactly and press <b>Add</b>.</>,
        <>Tick <b>Web API</b>, agree to the terms and press <b>Save</b>.</>,
      ],
      formAlt: 'The Redirect URIs, API and terms part of Spotify’s Create app form, filled in',
      p2: <>Spotify then shows the app’s page, and you copy the <b>Client ID</b> from the top of it.</>,
    },
    login: {
      h: 'Log in',
      p1: <>Back on the setup page, paste the Client ID and press <b>Save Client ID</b>, and a <b>Log in</b> section appears underneath.</>,
      loginAlt: 'The Log in section of the setup page, with the Log in with Spotify button',
      p2: <>Press <b>Log in with Spotify</b>, then press <b>Agree</b> when Spotify asks for permission. The new tab ends on a page that doesn’t load, which is expected, so copy that tab’s whole address, paste it into the box on the setup page and press <b>Finish login</b>.</>,
      finishAlt: 'The Log in section with the copied address pasted in, ready to finish logging in',
    },
    done: 'Now play something on Spotify, and the Tab5 picks it up within a few seconds. It remembers your Wi-Fi and your login, so after a restart it goes straight back to the music.',
    again: 'If you need the setup page again later, tap the gear in the top right corner of the player and the Tab5 shows its QR code once more. From there you can change the Wi-Fi, try the demo or log out.',
    settingsAlt: 'The Tab5’s Settings screen with a QR code for the setup page and Back and Stop the demo buttons',
  },
  trouble: {
    h: 'If something goes wrong',
    p1: <>If the Tab5 says <b>Spotify Premium needed</b>, the account that made the Spotify app doesn’t have Premium. Upgrading that account fixes it, although Spotify can take a few hours to notice the change.</>,
    premiumAlt: 'The player saying Spotify Premium needed, with an empty cover',
    p2: <>If it says <b>Spotify no longer has this app</b>, the app has been deleted from the developer dashboard, so make a new one as in the fourth step and paste its Client ID on the setup page.</>,
  },
  share: {
    h: 'Sharing it with friends',
    p: <>Friends with their own Tab5 can install it the same way. They can make their own Spotify app by following the steps above, or you can add up to five of them to yours under <b>User Management</b> in the app’s dashboard.</>,
  },
  limits: {
    h: 'A few limits',
    items: [
      'Songs in scripts other than Latin, Korean and Japanese, such as Thai or Arabic, show empty boxes instead of letters.',
      'Installing a new version erases what the Tab5 remembers, so you’ll need to set up the Wi-Fi and Spotify again afterwards.',
    ],
  },
};

export type Tab5SpotifyCopy = typeof en;
export default en;
