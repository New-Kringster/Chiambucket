import type { Tab5SpotifyCopy } from './en';

const LRCLIB = <a href="https://lrclib.net" target="_blank" rel="noopener">LRCLIB</a>;

const ja: Tab5SpotifyCopy = {
  meta: {
    title: 'Tab5 Spotify | Braven Chiam',
    description: 'Tab5 Spotify は M5Stack Tab5 を、Spotify の Now Playing 画面にします。アルバムのジャケット、音楽を操作するボタン、7 つのスタイルで 1 語ずつ光る歌詞が表示されます。',
    ogDescription: 'M5Stack Tab5 で作った Spotify の Now Playing 画面です。歌詞が 1 語ずつ光ります。',
  },
  ld: {
    headline: 'Tab5 Spotify',
    about: ['M5Stack Tab5', 'ESP32-P4', 'Spotify Web API', '同期歌詞', 'LRCLIB'],
  },
  hero: {
    alt: 'タイトル「Tab5 Spotify」と 7 つの歌詞スタイルを並べた画像。その横に白いスタンドに立てた Tab5 があり、画面いっぱいに歌詞の 1 語が表示されています',
    back: '作品一覧へ戻る',
    tag: 'インターン作品',
    title: <>Tab5 <em>Spotify</em></>,
    lead: 'M5Stack Tab5 を、机に置いておく Now Playing 画面にしました。曲に合わせて歌詞が 1 語ずつ光ります。',
    builtWith: '使ったもの',
    /** the key links: GitHub, Flashdeck */
    links: ['GitHub', 'ファームを書き込む'],
    meta: 'M5Stack でのインターン作品、2026年12月。M5Stack Tab5、Spotify Web API、LRCLIB、C++。',
  },
  chapters: '章',
  /** the chapter rail, by section id */
  rail: {
    intro: '概要', player: 'プレーヤー', lyrics: '歌詞', need: '必要なもの',
    setup: 'セットアップ', trouble: '困ったときは', share: '共有', limits: '制限',
  },
  intro: {
    h: '概要',
    p1: '机の上に、Spotify で今流れている曲を表示して、歌詞を 1 語ずつ光らせてくれる画面がほしいと思いました。Tab5 は 5 インチのタッチスクリーンがついた M5Stack の小さなデバイスで、アルバムのジャケットもボタンも、部屋の向こうから読める歌詞も表示できる大きさです。',
    p2: 'Wi-Fi で Spotify と直接やり取りするので、セットアップしたあとはパソコンも、どこかで動かしておくアプリも要りません。スマホでもノートパソコンでもスピーカーでも、再生しているものにそのままついてきます。',
  },
  player: {
    h: 'プレーヤー',
    alt: 'MacBook から Malcolm Todd の Sweet Boy を再生している Tab5。ジャケットと曲名、歌っている 2 行の歌詞が出ています',
    p1: 'メイン画面にはアルバムのジャケットが出て、その横に再生しているデバイス、曲名、アーティスト名、進行バーが並びます。背景の色はジャケットから取っているので、アルバムごとに違う雰囲気になります。',
    p2: '進行バーのすぐ上には、歌っている行と次の行が小さめの文字で出るので、歌詞の全画面を開かなくても追いかけられます。',
    h2: 'ボタンと他の言語',
    alt2: '夜空のジャケットに韓国語の曲名が出ているプレーヤー',
    p3: 'ボタンで再生、一時停止、スキップができて、進行バーをタップすると曲のその位置へ飛びます。',
    p4: '韓国語や日本語の曲名と歌詞も、この写真のようにきちんと表示されます。',
  },
  lyrics: {
    h: '歌詞',
    p1: <><b>Lyrics</b> を押すと、曲の歌詞が画面いっぱいに広がり、歌われた語から順に光ります。スタイルは 7 つあって、シンプルにスクロールするリストから、ポスターのような大きな文字まであります。曲ごとに自分のスタイルが選ばれ、画面をタップすると変えられて、気に入ったものを見つけるとそのあとの曲にも続きます。</>,
    grid: 'Red Velvet の Red Flavor を、7 つのスタイルすべてで同じ瞬間に表示したところ',
    p2: 'そのうち 3 つを、それぞれ別の曲で近くから見てみましょう。',
    /** the three styles shown up close, in order: Classic, Brutal, Mix */
    styles: [
      {
        h: 'Classic',
        alt: 'Bleachers の Merry Christmas, Please Don’t Call を表示した Classic スタイル。歌っている行が白で出ています',
        p: 'Classic は Spotify 自身の歌詞画面のような見た目で、ジャケットの色の上に行が並び、歌っている行が 1 語ずつ光ります。ここでは Bleachers の Merry Christmas, Please Don’t Call を再生しています。',
      },
      {
        h: 'Brutal',
        alt: 'JVKE の Her を表示した Brutal スタイル。大きな語が、変わっていく色の上に 1 つずつ現れます',
        p: 'Brutal は、端からはみ出す巨大な小文字の語を叩きつけるように出します。歌っている語の後ろにはブロックが入り、伸ばしている語にはぐっと寄っていきます。ここでは JVKE の Her を再生しています。',
      },
      {
        h: 'Mix',
        alt: 'Nozomi Kitay と GAL D の Moshi Moshi を表示した Mix スタイル。日本語の歌詞で、今の語が黄色くハイライトされています',
        p: 'Mix は他のスタイルを 1 つに混ぜたもので、語ごとに別のスタイルの文字と動きで現れます。ここでは Nozomi Kitay と GAL D の Moshi Moshi を再生していて、日本語で歌われる曲です。',
      },
    ],
    p3: <>歌詞は、無料でオープンな歌詞ライブラリの {LRCLIB} から取っています。Spotify は自分の歌詞をほかのアプリに共有してくれないからです。曲が見つからないときは、画面にそう出ます。</>,
  },
  need: {
    h: '必要なもの',
    items: [
      'M5Stack Tab5 と USB-C ケーブル、ファームを書き込むための Chrome か Edge が入ったパソコン。',
      <>Spotify の <b>Premium</b> アカウント。このようなアプリには Spotify が Premium を求めているからです。</>,
      'Tab5 と同じ Wi-Fi につながったスマホかパソコン。最初の一度のセットアップに使います。',
    ],
  },
  setup: {
    h: 'セットアップ',
    p: 'セットアップには 5 分ほどかかります。最初の手順のあとは、すべてスマホかノートパソコンで進めます。',
    /** the title of the Flashdeck install card in the first step */
    embed: 'Tab5 Spotify のファームを入れる',
    install: {
      h: 'ファームを入れる',
      p: <>Tab5 を USB-C ケーブルでパソコンにつなぎ、Chrome か Edge で下のカードの <b>Connect WebSerial</b> を押すと、<a href="https://flashdeck.shebang.pro/tab5-spotify" target="_blank" rel="noopener">Flashdeck</a> からブラウザだけで、1 分ほどでファームを書き込めます。自分でビルドしたい人向けに、ソースコードも <a href="https://github.com/New-Kringster/Tab5Spotify" target="_blank" rel="noopener">GitHub</a> にあります。</>,
    },
    wifi: {
      h: 'Wi-Fi につなぐ',
      p1: '初めて起動すると、Tab5 は小さな Wi-Fi ネットワークを自分で作り、参加用の QR コードを表示します。',
      screenAlt: '3 つの手順と QR コード、ネットワーク名、パスワードが出ている Tab5 の Wi-Fi 画面',
      p2: <>スマホのカメラでコードを読み取るとセットアップページが開くので、そこで自宅の Wi-Fi を選び、パスワードを入力して、<b>Save and connect</b> を押します。</>,
      phoneAlt: 'Wi-Fi ネットワークとパスワードを聞いてくる、スマホのセットアップページ',
    },
    page: {
      h: 'セットアップページを開く',
      p: <>Wi-Fi につながると、Tab5 がもう一つ QR コードを表示します。同じ Wi-Fi につながったスマホかパソコンで開くと、残りはページが案内してくれます。先にどんな感じか見たいときは、<b>Try the demo</b> を押すと、Spotify アカウントなしで作り物の曲を 2 曲流せます。</>,
      screenAlt: 'QR コードと Try the demo ボタンが出ている、Tab5 の Set up Spotify 画面',
      pageAlt: 'Spotify の Client ID を聞いてくる、セットアップページ',
    },
    app: {
      h: '自分の Spotify アプリを作る',
      p: 'Tab5 が Spotify とやり取りできるように、Spotify の開発者ダッシュボードでアプリとして登録します。大変そうに聞こえますが、短いフォームを埋めるだけです。',
      steps: [
        <><a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a> を開いて Spotify アカウントでログインし、<b>Create app</b> を押します。</>,
        '名前と説明は何でも大丈夫です。',
        <><b>Redirect URIs</b> のところに <code>http://127.0.0.1:8888/callback</code> をそのまま貼り付けて、<b>Add</b> を押します。</>,
        <><b>Web API</b> にチェックを入れ、規約に同意して <b>Save</b> を押します。</>,
      ],
      formAlt: 'Redirect URIs、API、規約の部分を埋めた、Spotify の Create app フォーム',
      p2: <>すると Spotify がそのアプリのページを表示するので、上の方にある <b>Client ID</b> をコピーします。</>,
    },
    login: {
      h: 'ログインする',
      p1: <>セットアップページに戻って Client ID を貼り付け、<b>Save Client ID</b> を押すと、下に <b>Log in</b> のセクションが現れます。</>,
      loginAlt: 'Log in with Spotify ボタンが出ている、セットアップページの Log in セクション',
      p2: <><b>Log in with Spotify</b> を押し、Spotify が許可を求めてきたら <b>Agree</b> を押します。新しいタブは読み込めないページで止まりますが、これで正常です。そのタブのアドレスを全部コピーして、セットアップページの欄に貼り付け、<b>Finish login</b> を押します。</>,
      finishAlt: 'コピーしたアドレスを貼り付けて、ログインを完了できる状態の Log in セクション',
    },
    done: 'これで完了です。Spotify で何か再生すれば、Tab5 が数秒で拾ってくれます。Wi-Fi とログインを覚えているので、再起動してもそのまま音楽の画面に戻ります。',
    again: 'またセットアップページが必要になったら、プレーヤーの右上にある歯車をタップすると、Tab5 が QR コードをもう一度表示します。そこから Wi-Fi を変えたり、デモを試したり、ログアウトしたりできます。',
    settingsAlt: 'セットアップページの QR コードと、Back ボタン、Stop the demo ボタンが出ている Tab5 の Settings 画面',
  },
  trouble: {
    h: '困ったときは',
    p1: <>Tab5 に <b>Spotify Premium needed</b> と出たら、Spotify アプリを作ったアカウントが Premium ではありません。そのアカウントをアップグレードすれば直りますが、Spotify が変更に気づくまで数時間かかることがあります。</>,
    premiumAlt: 'ジャケットが空のまま、Spotify Premium needed と出ているプレーヤー',
    p2: <><b>Spotify no longer has this app</b> と出たら、そのアプリが開発者ダッシュボードから削除されています。4 つ目の手順と同じように新しく作って、その Client ID をセットアップページに貼り付けてください。</>,
  },
  share: {
    h: '友だちと共有する',
    p: <>自分の Tab5 を持っている友だちも、同じ方法で入れられます。上の手順で自分の Spotify アプリを作ってもらうか、あなたのアプリのダッシュボードの <b>User Management</b> で、最大 5 人まで追加できます。</>,
  },
  limits: {
    h: '制限',
    items: [
      'タイ語やアラビア語など、ラテン文字、韓国語、日本語以外の文字の曲は、文字の代わりに空の四角が表示されます。',
      '新しいバージョンを入れると Tab5 が覚えていたことが消えるので、そのあとで Wi-Fi と Spotify をもう一度セットアップする必要があります。',
    ],
  },
};
export default ja;
