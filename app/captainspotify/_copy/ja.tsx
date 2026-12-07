import type { CaptainSpotifyCopy } from './en';

const ja: CaptainSpotifyCopy = {
  meta: {
    title: 'Captain Spotify | Braven Chiam',
    description: 'Captain Spotify は M5Stack Chain Captain を、手の中で回して使う小さな Spotify プレーヤーにします。横にするとアルバム、左に傾けるとキュー、右に傾けると同期した歌詞が出て、ボタンで再生、一時停止、スキップができます。',
    ogDescription: 'M5Stack Chain Captain で作った、手の中で回して使う小さな Spotify プレーヤーです。',
  },
  ld: {
    headline: 'Captain Spotify',
    about: ['M5Stack Chain Captain', 'ESP32-S3', 'Spotify Web API', '同期歌詞', 'LRCLIB'],
  },
  hero: {
    alt: 'ノートパソコンの上の Chain Captain。画面には Bleachers のジャケットが出ていて、後ろのノートパソコンの画面でも同じ曲が流れています',
    back: '作品一覧へ戻る',
    tag: 'インターン作品',
    title: <>Captain <em>Spotify</em></>,
    lead: 'M5Stack Chain Captain を、机に置いておく小さな Spotify プレーヤーにしました。手の中で回して表示する内容を選び、ボタンで音楽を操作します。',
    builtWith: '使ったもの',
    /** the key links: GitHub, Flashdeck, M5Burner */
    links: ['GitHub', 'ファームを書き込む', 'M5Burner で入れる'],
    meta: 'M5Stack でのインターン作品、2026年12月。M5Stack Chain Captain、Spotify Web API、LRCLIB、C++。',
  },
  chapters: '章',
  /** the chapter rail, by section id */
  rail: {
    intro: '概要', turn: '3つの持ち方', album: 'アルバム', queue: 'キュー', lyrics: '歌詞',
    need: '必要なもの', setup: 'セットアップ', limits: '制限',
  },
  intro: {
    h: '概要',
    p1: 'アプリを開かなくても Spotify の再生中の曲がわかる、小さなものを机に置きたいと思いました。Chain Captain は手のひらサイズのコントローラーで、四角い画面とボタンが 4 つあり、中にはモーションセンサーも入っているので、どちら向きに持っているかがわかります。Captain Spotify はそれを使っています。本体を回すと表示が変わり、ボタンで音楽を操作できます。',
    p2: 'Wi-Fi で Spotify と直接やり取りするので、セットアップしたあとはパソコンも、どこかで動かしておくアプリも要りません。スマホでもノートパソコンでもスピーカーでも、再生しているものにそのままついてきます。',
    /** Braven's own line above the Spotify player, then the player's title */
    song: '最高すぎる一曲！',
    songTitle: 'Spotify の Bleachers「Merry Christmas, Please Don’t Call」',
  },
  turn: {
    h: '3つの持ち方',
    p: '持ち方ごとに Captain の画面が変わり、新しい向きに置くとすぐに絵が立て直されます。下からポーズを選んで回してみてください。',
  },
  /** the pose widget (PoseDial): one entry per pose, left to right */
  dial: {
    label: '3つのポーズの Chain Captain',
    credit: 'このウィジェットの Chain Captain は、M5Stack のドキュメントにある公式の製品画像です。',
    poses: [
      { name: '左に傾ける', view: 'キュー', note: 'これから流れる曲が今の曲の上に、聴いた曲が下に並びます。' },
      { name: '横にする', view: 'アルバム', note: 'ジャケットと回るレコード、曲名とアーティスト名、細い進行バーが出ます。' },
      { name: '右に傾ける', view: '歌詞', note: '曲に合わせて歌詞が進みます。背景はジャケットの色です。' },
    ],
  },
  album: {
    h: '横にする：アルバム',
    alt: 'アルバムの画面：Bleachers のジャケットの後ろからレコードが出てきて、回り始めます',
    p1: 'いちばん上の写真のように Captain を横にして置くと、ジャケットが表示され、その後ろからレコードが滑り出てきます。曲が流れている間はレコードが回り、一時停止すると滑って戻ります。下には曲名とアーティスト名、細い進行バーが出ます。曲名が長くて収まらないときは、Spotify アプリと同じようにスクロールします。',
    p2: <>この画面では、<b>OK</b> で再生と一時停止、<b>NEXT</b> で次の曲、<b>PREV</b> で前の曲に戻ります。</>,
  },
  queue: {
    h: '左に傾ける：キュー',
    alt: 'キューの画面：行が滑り込んできて、ハイライトが次の曲まで上がり、また下がります',
    p1: '左に傾けると、画面が立て直されてキューが出ます。これから流れる曲が上、今流れている曲が緑色で真ん中、聴いた曲が下に並びます。',
    p2: <><b>NEXT</b> でハイライトが後ろの曲へ上がり、<b>PREV</b> で前の曲へ下がります。<b>OK</b> を押すと、ハイライトした曲が再生されます。</>,
    live: 'Captain でキューから曲を選ぶところ',
  },
  lyrics: {
    h: '右に傾ける：歌詞',
    alt: '歌詞の画面：曲に合わせて行が上へ動き、今の行が白で表示されます',
    p1: '右に傾けると、曲に同期した歌詞が出ます。Spotify の歌詞画面のような見た目です。歌っている行は白、歌い終わった行は上で薄くなり、背景はジャケットの色になります。',
    p2: <>ここでも <b>OK</b> で再生と一時停止ができて、<b>NEXT</b> や <b>PREV</b> を押すと数秒だけ先や前を覗けます。そのあと今の行に戻ります。</>,
    p3: '下の動画では、Captain を Spotify のデスクトップアプリの隣に置いていて、どちらも同じ瞬間に同じ行を表示しています。',
    live: 'Captain の歌詞が Spotify アプリの歌詞と同じタイミングで進むところ',
    p4: <>歌詞は、無料でオープンな歌詞ライブラリの <a href="https://lrclib.net" target="_blank" rel="noopener">LRCLIB</a> から取っています。Spotify は自分の歌詞をほかのアプリに共有してくれないからです。曲が見つからないときは、画面にそう出ます。</>,
  },
  need: {
    h: '必要なもの',
    items: [
      'M5Stack Chain Captain と USB-C ケーブル、ファームを書き込むための Chrome か Edge が入ったパソコン。',
      <>Spotify の <b>Premium</b> アカウント。必要な開発者アプリを作れるのは Premium アカウントだけで、再生の操作にも Premium が要るからです。</>,
      'Captain と同じ Wi-Fi につながったスマホかパソコン。最初の一度のセットアップに使います。',
    ],
  },
  setup: {
    h: 'セットアップ',
    p: 'セットアップには 5 分ほどかかります。最初の手順のあとは、すべてスマホかノートパソコンで進めます。',
    /** the title of the Flashdeck install card in the first step */
    embed: 'Captain Spotify のファームを入れる',
    install: {
      h: 'ファームを入れる',
      p: <>Chain Captain を USB-C ケーブルでパソコンにつなぎ、Chrome か Edge で下のカードの <b>Connect WebSerial</b> を押すと、<a href="https://flashdeck.shebang.pro/captain-spotify" target="_blank" rel="noopener">Flashdeck</a> からブラウザだけでファームを書き込めます。<a href="https://burner.m5stack.com/developers/2125797281419276290" target="_blank" rel="noopener">M5Burner</a> で入れることもできますし、自分でビルドしたい人向けにソースコードも <a href="https://github.com/New-Kringster/CaptainSpotify" target="_blank" rel="noopener">GitHub</a> にあります。</>,
    },
    wifi: {
      h: 'Wi-Fi につなぐ',
      p1: <>初めて起動すると、Captain は <code>Captain-Spotify-</code> のあとに 4 文字がついた名前の小さな Wi-Fi ネットワークを自分で作り、参加用の QR コードを表示します。</>,
      screenAlt: 'QR コードとネットワーク名、パスワードが出ている Captain のセットアップ画面',
      p2: <>スマホのカメラでコードを読み取ると、そのネットワークに参加してセットアップページが開きます。そこで自宅の Wi-Fi の名前とパスワードを入力して、<b>Save and connect</b> を押します。</>,
      phoneAlt: 'Wi-Fi ネットワークとパスワードを聞いてくる、スマホのセットアップページ',
    },
    page: {
      h: 'セットアップページを開く',
      p: 'Wi-Fi につながると、Captain がネットワーク上の自分のアドレスを示す QR コードをもう一つ表示します。同じ Wi-Fi につながったスマホかパソコンでそのアドレスを開くと、残りはページが案内してくれます。',
      photoAlt: 'QR コードとセットアップページのアドレスを表示している Captain',
      pageAlt: 'Spotify の Client ID を聞いてくる、セットアップページ',
    },
    app: {
      h: '自分の Spotify アプリを作る',
      p: 'Spotify は、こうしたデバイスごとに Spotify の開発者ダッシュボードで専用のアプリを作るよう求めます。大変そうに聞こえますが、短いフォームを埋めるだけです。',
      steps: [
        <><a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a> を開いて Spotify アカウントでログインし、<b>Create app</b> を押します。</>,
        '名前と説明は何でも大丈夫です。私は Captainify という名前にしました。',
        <><b>Redirect URIs</b> のところに <code>http://127.0.0.1:8888/callback</code> をそのまま貼り付けて、<b>Add</b> を押します。</>,
        <><b>Web API</b> にチェックを入れ、規約に同意して <b>Save</b> を押します。</>,
      ],
      formAlt: 'リダイレクトのアドレスを追加して Web API にチェックを入れた、Spotify の Create app フォーム',
      p2: <>すると Spotify がそのアプリのページを表示するので、上の方にある <b>Client ID</b> をコピーします。</>,
      idAlt: 'Spotify のダッシュボードにある新しいアプリのページ。上に Client ID が出ています',
    },
    login: {
      h: 'ログインする',
      p1: <>Captain のセットアップページに戻って Client ID を貼り付け、<b>Save Client ID</b> を押すと、下に <b>Log in</b> のセクションが現れます。</>,
      loginAlt: 'Client ID を保存したあとのセットアップページ。Log in with Spotify ボタンが出ています',
      p2: <><b>Log in with Spotify</b> を押すと、Spotify が、あなたのアプリに再生中の曲を見せて再生を操作させてよいか聞いてくるので、<b>Agree</b> を押します。</>,
      agreeAlt: 'アプリとの接続の許可を求める Spotify',
      p3: 'そのあとタブは読み込めないページで止まりますが、これで正常です。アドレスがあなた自身のパソコンを指しているからです。そのタブのアドレスをアドレスバーから全部コピーします。',
      addressAlt: '127.0.0.1:8888/callback で始まるアドレスが出ているブラウザのアドレスバー',
      p4: <>それをセットアップページの欄に貼り付けて、<b>Finish login</b> を押します。</>,
      finishAlt: 'コピーしたアドレスを貼り付けて、ログインを完了できる状態のセットアップページ',
    },
    done: 'これで完了です。どこかで Spotify を再生すれば、Captain が数秒で拾ってくれます。Wi-Fi とログインを覚えているので、再起動してもそのまま音楽の画面に戻ります。',
    again: <>またセットアップページが必要になったら、赤い <b>ON/HOME</b> ボタンを押すと、Captain が自分のアドレスを QR コードで表示します。ページには、作り物の曲を流す <b>Try the demo</b> ボタンもあって、Spotify アカウントがなくても見せびらかせます。<b>Log out</b> ボタンもあります。</>,
  },
  limits: {
    h: '制限',
    items: [
      'Spotify にはキューの曲へ直接ジャンプする方法がないので、3 曲先を選ぶと 3 回スキップします。前に聴いた曲を選ぶと、そのアルバムかプレイリストから再生し直します。',
      '日本語や韓国語などの文字のタイトルはまだ表示できません。本体のフォントがラテン文字しか入っていないからです。',
      'LRCLIB にない曲では、歌詞の代わりに「No lyrics for this song」と表示されます。',
    ],
    photoAlt: 'Bleachers のジャケットを表示している Chain Captain と、その前で同じ曲を流しているノートパソコン',
  },
};
export default ja;
