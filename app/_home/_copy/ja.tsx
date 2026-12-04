import type { HomeCopy } from './en';

const ja: HomeCopy = {
  meta: {
    title: 'Braven Chiam | ハードウェア、ソフトウェア、デザイン',
    description: 'Chiambucket は、シンガポールで工学を学ぶ Braven Chiam のポートフォリオです。5G ローバーや水道メーターリーダーなど、回路基板からクラウドまで自分で作っています。',
    keywords: 'Braven Chiam, Chiambucket, OCR Reader, DrumNet, Project June, 5G ローバー, BeadReader, Shebang, M5Stack, LoRA Messenger, ESP32, PCB 設計, KiCad, Onshape, Next.js, ホームラボ, 写真, シンガポール',
    ogDescription: '回路基板からクラウドまで自分で作っています。チップの上で読み取る水道メーターリーダー、5G ローバー、プライベートな電子書籍リーダーなど。',
    twitterTitle: 'Braven Chiam',
    twitterDescription: 'チップの上で読み取る水道メーターリーダー、5G ローバー、プライベートな電子書籍リーダーなど、僕の作品を紹介しています。',
  },
  ld: {
    jobTitle: '電子・コンピューター工学の学生',
    knowsAbout: [
      '電子工学', 'PCB 設計', '組み込みシステム', 'ESP32',
      'マイコン', '3D CAD', 'UI デザイン', '写真', 'セルフホスティング',
    ],
    juneHeadline: 'Project June、5G ローバー',
    juneAbout: '3 本のライブ WebRTC カメラ映像、MQTT のテレメトリー、ESP32-S3 のセンサー群、MOSFET のモータードライバー、2S3P のバッテリーパックを備えた 5G ローバー。3 週間で作りました。',
    juneKeywords: '5G ローバー, WebRTC, ESP32, MQTT, 自作 PCB, KiCAD, Onshape, テレメトリー',
    beadAbout: '招待制のプライベートな電子書籍リーダー。アクセスコードでの認証、一緒に読んでいる人がライブでわかる機能、SQL で守られた成人向けコンテンツの制限、テキストとウェブトゥーンの本、読書の記録、オフライン対応があります。Next.js、Supabase、Cloudflare R2 で作りました。',
    beadKeywords: 'プライベート電子書籍リーダー, 招待制, Next.js, Supabase, Cloudflare R2, 一緒に読む, オフライン PWA',
  },

  hero: {
    kicker: 'こんにちは。',
    line: '僕は Braven です。たいていのプロジェクトにはハードウェア、ソフトウェア、デザインが必要で、僕はその 3 つを全部自分でやるのが好きです。',
    artAlt: '描かれた朝の風景：セージ色の空の下、草の丘に立つカサマツ。右側の低いところに太陽',
    name: ['Braven', 'Chiam'],
    scroll: 'スクロール',
    annivTitle: 'Chiambucket は 2 周年',
    annivLine: 'ついにアーカイブ完成！2024〜2026年の全バージョン',
    annivGo: '全バージョンを見る',
  },

  hello: {
    said: 'ナンヤン・ポリテクニックで電子・コンピューター工学を学んでいる 3 年生です。始まりは、壊れたラジオを分解して仕組みを見たことでした。今は回路基板を設計し、ファームウェアを書き、Web アプリを作り、それらが動くホームラボも運用しています。',
    layersTitle: 'チップからクラウドまで',
    layers: [
      { name: 'ファームウェア', line: 'ESP32、Arduino、M5Stack のボード向けに C と C++ を書きます。合うときは MicroPython も。' },
      { name: 'ハードウェア', line: '回路図と基板は KiCad で描いて、家ではんだ付けします。SMD 部品もです。' },
      { name: 'ソフトウェア', line: 'Web アプリは Next.js と TypeScript で作り、小さな Python のサーバーは Docker で動かしています。' },
      { name: 'インフラ', line: '僕のプロジェクトは自前のホームラボで動いていて、サーバーや Docker、UniFi のネットワークは AI エージェントが管理しています。' },
      { name: 'デザイン', line: 'ケースは Onshape でモデリングし、Blender でレンダリング、UI は Figma でデザインし、映像は DaVinci Resolve で編集します。' },
    ],
    complete: '完成',
  },

  flagships: {
    'proj-waterslop': {
      badge: 'フラッグシップ作品',
      sub: 'バッテリーで動き、水道メーターをすべてチップの上で読み取るカメラです。',
      beats: [
        { title: 'KiCad で設計し、JLCPCB で製造した PCB', text: '4 層の基板は ESP32-S3 と OV2640 カメラを中心に組み、LoRa、バッテリー充電、LED ライトも載せています。' },
        { title: 'ネジを使わないケース', text: 'Onshape でモデリングしました。横のクリップでパチッと閉まり、基板は支柱で固定するので、工具は要りません。' },
        { title: 'DrumNET NN、デバイス上で動作', text: '69.3 万パラメータのネットワークがドラムを見つけ、各桁を 3 回読んで多数決をとります。すべて ESP32-S3 の上で、約 2 秒で終わります。' },
      ],
      kind: '個人作品',
      lead: 'この水道メーターリーダーは、基板とネジなしのケースから、チップの上でドラムを読み取るニューラルネットワーク DrumNet まで、最初から最後まで自分で作りました。なので、LoRaWAN で送るのは数字だけです。',
      stats: [{ v: '693K', l: 'パラメータ' }, { v: '約 2 秒', l: '1 回の読み取り' }, { v: '4 層', l: '自作 PCB' }, { v: 'LoRaWAN', l: '低消費電力通信' }],
      posterAlt: 'OCR Reader のポスター：完全垂直統合型の OCR 水道メーターソリューション DrumNet と、その基板',
      extra: 'レポートを開く',
    },
    'proj-june': {
      badge: '注目のハードウェア作品',
      sub: '電波さえあれば、どこからでも運転できる 5G ローバーです。',
      beats: [
        { title: '3 台のスマホから 3 本のライブ映像', text: 'スマホ 1 はメインの 5G ホットスポット兼前方カメラ、スマホ 2 は 2 台目のホットスポット兼左カメラ、スマホ 3 は右カメラです。それぞれが WebRTC で僕のコンソールに映像を送ります。' },
        { title: '夜の走行のテレメトリー', text: 'ESP32-S3 はスマホのホットスポットにつながり、GPS、気温、湿度、明るさの値を MQTT で 1 秒に約 10 回送り返します。' },
        { title: 'コントローラーから道路へ', text: '僕の Web コンソールから Xbox コントローラーで運転します。コマンドは MQTT で僕のサーバーを通り、映像は僕の TURN サーバーを通って戻ってきます。8 km 以上離れていても、遅れは約 1 秒です。' },
      ],
      kind: '個人作品',
      lead: '3 台のスマホが映像を僕のダッシュボードに送り、センサーがまわりの様子を伝えてくれる 5G ローバーです。最初のコンセプトから初走行まで 3 週間でした。',
      stats: [{ v: '3', l: 'ライブ映像' }, { v: '5G', l: 'モバイル回線' }, { v: '8+', l: '搭載センサー' }, { v: '3 週間', l: '構想から走行まで' }],
      posterAlt: 'Project June：土を巻き上げるローバーと、運転用コンソールと Xbox コントローラー',
      extra: '制作動画を見る',
    },
    'proj-pip': {
      badge: '注目のソフトウェア作品',
      sub: 'M5Stack でのインターン中に作った、AI エージェントが頭脳のデスクペットです。',
      beats: [
        { title: '指し示してくれる', text: 'Pip に何か見せてと頼むと、ページのスクリーンショットを撮り、画像の中からその部分を見つけて、円と矢印とメモを描き込んでくれます。' },
        { title: '自分でアプリを作る', text: 'Pip は頼めばアプリを書いて、引き出しにしまっておきます。タブレットで動く Lua スクリプトか、僕のサーバーから配信する Web アプリです。' },
        { title: 'チャットごとにデスクトップ', text: '上のピルを引き下げるとスポットライトバーが開きます。会話ごとに専用のデスクトップがあって、それぞれに Pip と色があります。' },
      ],
      kind: 'インターン作品、M5Stack',
      lead: 'M5Stack Tab5 の上のデスクペットで、頭脳は僕のサーバーで動く DeepSeek Harness です。なので、ブラウザを操作したり、自分でアプリを作ったり、僕のほかのエージェントを見守ったりできます。',
      stats: [{ v: '106 秒', l: 'タイマーアプリ作成' }, { v: 'Lua', l: 'ネイティブアプリ' }, { v: 'Docker', l: 'Web アプリ' }, { v: '1 つ', l: 'チャットごとの画面' }],
      posterAlt: 'M5Stack Tab5 に映る、電球を持ったシアン色のデスクペット Pip',
    },
  },
  card: {
    label: '{name}、{badge}',
    tools: 'ツール',
    read: '記事を読む',
    peek: 'ざっと見る',
  },
  peek: {
    label: 'プロジェクトの概要',
    close: '概要を閉じる',
  },

  june: {
    feeds: {
      left: { label: '左', phone: 'スマホ 2' },
      center: { label: '前方', phone: 'スマホ 1' },
      right: { label: '右', phone: 'スマホ 3' },
    },
    live: 'ライブ',
    tele: ['緯度', '経度', '衛星', '気温', '湿度', '速度'],
    place: '場所',
    placeName: 'センバワン公園',
    link: [
      { label: 'Xbox コントローラー', sub: 'Bluetooth でコンソールへ' },
      { label: '僕のサーバー', sub: 'MQTT、シグナリング、TURN' },
      { label: '3 台のスマホ', sub: '5G ホットスポットとカメラ' },
      { label: 'ESP32-S3', sub: 'モーターとセンサー' },
    ],
  },
  pip: {
    shots: [
      'Tab5 の細胞の図で、ミトコンドリアを丸で囲む Pip',
      'Tab5 のアプリの引き出しと NCIR Thermometer アプリ',
      'デスクトップを切り替える Tab5 のスポットライトバー',
    ],
  },

  gallery: {
    title: 'すべての作品',
    sub: '学校で、自分で、そしてインターンで作ったものを全部まとめています。',
    filters: '作品を表示',
    all: 'すべて',
    types: { personal: '個人', school: '学校', internship: 'インターン' },
    atM5: 'M5Stack にて',
    flagship: 'フラッグシップ',
    highlight: '注目',
    peek: '{title} の概要をざっと見る',
    read: '読む',
    soon: '記事は近日公開',
  },
  projects: {
    'proj-waterslop': { title: 'OCR Reader', blurb: 'バッテリーで動き、水道メーターを読み取るカメラです。ESP32-S3 の上のニューラルネットワークがドラムを読み、LoRaWAN で送るのは数字だけです。' },
    'proj-june': { title: 'Project June', blurb: '3 台のスマホが映像を僕のコンソールに送る 5G ローバーです。電波があればどこからでも Xbox コントローラーで運転できます。' },
    'proj-pip': { title: 'Pip', blurb: 'M5Stack Tab5 の上のデスクペットで、頭脳は AI エージェントのハーネスです。なので、ブラウザを操作したり、自分でアプリを作ったりできます。' },
    'proj-lidar': { title: 'Stack-chan LiDAR', blurb: 'Stack-chan の頭に載せた 4 つの距離センサーをサーボで部屋に向けて動かし、カメラで色をつけて 3D スキャンにします。' },
    'proj-beadreader': { title: 'BeadReader', blurb: '数人の友だちのためのプライベートな電子書籍リーダーです。ひとつのアクセスコードでサインインして、お互いが読んでいる様子をライブで見られます。' },
    'proj-pantry': { title: '賞味期限トラッカー', blurb: '冷蔵庫の扉に貼る賞味期限トラッカーです。バーコードを読み取って期限を選ぶと、先に食べるべきものを画面が教えてくれます。' },
    'proj-ruler': { title: 'スクロール定規', blurb: 'AtomS3R と Unit Scroll で作ったデジタル定規で、ホイールを転がしたものの長さを測れます。' },
    'proj-cadmouse': { title: '3D CAD マウス', blurb: 'Onshape 用のワイヤレス 3D マウスとして使える M5Stack Capsule です。手の中で回すと、モデルも一緒に回ります。' },
    'proj-balancer': { title: 'セルフバランス Core', blurb: '角ひとつで自分でバランスをとる CoreS3 です。背中の Roller485 がリアクションホイールになります。' },
    'proj-lora': { title: 'LoRA Messenger', blurb: 'LoRa でテキストを、ESP-NOW で荒めの双方向音声を送る 2 台の ESP32 ハンディ端末です。僕の初めての PCB に載っています。' },
    'proj-lumen': { title: 'LUMEN', blurb: 'ESP32 を使った音声操作の部屋です。Whisper と DeepSeek が話した言葉をひとつの JSON コマンドにして、MQTT で送ります。' },
    'proj-ema': { title: 'EMA スマートホーム', blurb: '評価 A をもらったチームのスマートホームです。4 つの BeagleBone Black のノードが SocketIO サーバーに報告し、ライブの 3D ダッシュボードで見られます。' },
    'proj-pandus': { title: 'Pandus ディスペンサー', blurb: '初めての学校の課題で、Arduino Uno で動く、6 つのパーツを 3D プリントしたシロップディスペンサーです。' },
    'proj-elecf': { title: 'ELEC-F コンセプト', blurb: 'M5Stack で作ったウォークイン冷凍庫のアラームで、誰かが中に閉じ込められるとカウントダウンを始めます。' },
    'proj-kauli': { title: 'Kauli コンセプト', blurb: 'コミュニケーションスキルの授業で提案した製品コンセプトで、Blender でレンダリングしました。' },
    'proj-sol': { title: 'Series One Light', blurb: 'ZeroMouse をベースにした超軽量ゲーミングマウスのシェルで、約 20 g まで軽くするのが目標です。' },
    'proj-copyboard': { title: 'Copy Board', blurb: '学校の開発ボードを KiCad で再現したものです。本物を家に持ち帰れなかったので作りました。' },
    'proj-mc': { title: 'Minecraft ライブマップ', blurb: '僕のホームラボの Docker で動く Paper サーバーで、ワールドのライブ Dynmap つきです。' },
    'proj-webdev': { title: 'Web 開発の課題', blurb: 'Web 開発の授業で、HTML と CSS で作った初めてのちゃんと動くサイトです。' },
  },  /** the three points over each project's summary clip on hover, in clip order (one per shot) */
  reels: {
    'proj-waterslop': ['A four-layer board in KiCad', 'A snap-fit case with no screws', 'Reads the meter on the chip'],
    'proj-june': ['Three phones stream live over 5G', 'GPS and sensors report back', 'Driven from over 8 km away'],
    'proj-pip': ['Points things out on screen', 'Builds its own apps', 'A desktop for every chat'],
    'proj-lidar': ['Four sensors sweep the room', 'The scan fills in as it turns', '68,206 points, in colour'],
    'proj-beadreader': ['A private reader for friends', 'It remembers your page', 'See who is reading live'],
    'proj-pantry': ['Scan the barcode', 'Pick when it expires', 'See what to eat first'],
    'proj-ruler': ['Roll the wheel along anything', 'It measures as it rolls', 'The length shows on screen'],
    'proj-cadmouse': ['A wireless 3D mouse for Onshape', 'Turn it and the model turns', 'Zoom in on the details'],
    'proj-balancer': ['Let go and it stays up', 'The wheel catches every tip', 'Tuned live over Wi-Fi'],
    'proj-lumen': ['Speak in plain words', 'Whisper and DeepSeek parse it', 'The room responds'],
    'proj-ema': ['A live smart-home dashboard', 'Lights switch from the browser', 'The 3D room follows along'],
  },


  bench: {
    title: '作業台の上',
    sub: '前回の記事から作ってきたもの。',
    items: {
      shebang: {
        name: 'Shebang',
        status: '僕のホスティング基盤',
        what: 'ひとつのアカウントで、サインイン、静的ページ、ファイルのホスティング、短縮リンク、プロジェクトごとの Postgres データベースが使えます。ひとつの REST API かひとつの MCP サーバーからアクセスできるので、コーディングエージェントが僕の代わりに公開してくれます。MCP クライアントはオープンソースで、npm にあります。',
        stack: ['Next.js 16', 'セルフホストの Supabase', 'Postgres', 'MCP', 'Docker'],
        link: 'GitHub の shebang-mcp',
      },
      pip: {
        name: 'Pip',
        status: '制作中',
        what: '家で動く AI エージェントと話す、M5Stack Tab5 の上のデスクの相棒です。いくつものデスクトップを切り替え、頼めば作れる小さなアプレットを動かし、カメラも使います。',
        stack: ['ESP32-P4', 'M5Stack Tab5', 'PlatformIO', 'Lua', 'Python'],
      },
      ncir: {
        name: 'NCIR 温度計のデモ',
        status: 'ファームウェア',
        what: 'NCIR と NCIR 2 センサーの赤外線温度を、M5Stack の画面にライブで表示します。NCIR 2 のファームウェアは、ベンダーのライブラリを使わずにセンサー自身の I2C レジスタマップとやりとりし、ひとつのコードベースが CoreS3 と昔ながらの Basic の両方で動きます。',
        stack: ['M5Stack CoreS3', 'C++', 'I2C', 'PlatformIO'],
      },
      flashdeck: {
        name: 'Flashdeck',
        status: 'ツール',
        what: 'ブラウザから書き込めるファームウェアの棚です。ESP32 をつなぐと、ESP Web Tools がそのチップ向けにビルドしたイメージを選んでくれます。サーバーは依存関係のないただの Python です。',
        stack: ['Python', 'Web Serial', 'ESP Web Tools'],
      },
    },
  },

  skills: {
    title: 'スキル',
    open: '{word}：{line}。詳細を開く',
    tiles: {
      hw: {
        word: 'ハードウェア', line: '自分で設計してはんだ付けする基板', title: '回路基板',
        blurb: '回路図を描いて KiCad で基板をレイアウトし、部品は自分ではんだ付けします。家でリフローする SMD 部品もです。',
        points: ['JLCPCB で作った OCR Reader の 4 層基板', '初めての PCB、LoRA Messenger の基板', '学校の ATmega328 開発ボードを一から再現したもの'],
        chips: ['KiCad', 'EAGLE', 'SMD リフロー', '回路図作成'],
        links: ['OCR Reader', 'LoRA Messenger'],
      },
      fw: {
        word: 'ファームウェア', line: 'C、C++、MicroPython', title: '使っているマイコン',
        blurb: '僕の作品のほとんどはマイコンで動いていて、ファームウェアは PlatformIO で C と C++ を、合うときは MicroPython で書きます。',
        points: ['ESP32、無線を使うものなら何でもこれ', 'M5Stack のボード、画面とボタンがすぐ欲しいときに', 'Arduino Uno と ATmega328、シンプルな作品に', 'BeagleBone Black、大きめのシステムの Linux の頭脳として'],
        chips: ['ESP32', 'M5Stack', 'Arduino', 'BeagleBone', 'PlatformIO', 'C / C++', 'MicroPython'],
        links: ['Project June', 'LUMEN'],
      },
      sw: {
        word: 'ソフトウェア', line: 'Web アプリと小さなサーバー', title: 'Web アプリとサーバー',
        blurb: 'Web アプリは Next.js と TypeScript で作り、Docker で動く小さな Python のサーバーを書きます。',
        points: ['BeadReader、Next.js、Supabase Postgres、Cloudflare R2 で', 'LUMEN、話した言葉を部屋のコマンドに変える FastAPI サーバー', 'Shebang、自前のホスティング基盤', 'このサイト、Vercel 上の Next.js'],
        chips: ['Next.js', 'TypeScript', 'Supabase', 'Postgres', 'Python', 'FastAPI', 'Docker'],
        links: ['BeadReader', 'LUMEN'],
      },
      cad: {
        word: '3D・CAD', line: '一発でぴったりのケース', title: 'ぴったり合うケース',
        blurb: 'ケースや部品は Onshape でモデリングし、Blender でレンダリングして、ぴったり合うまで 3D プリントします。',
        points: ['工具の要らない OCR Reader のケース', 'LoRA Messenger のハンディケース', '一回目のプリントでぴったり合った、6 パーツの Pandus ディスペンサーの本体'],
        chips: ['Onshape', 'Blender', '3D プリント'],
      },
      infra: {
        word: 'インフラ', line: 'エージェントが動かす家のクラウド', title: '自分だけのホームラボ',
        blurb: '僕のホームラボは、専用のサーバーで動く AI エージェントが運用していて、ほかのマシンや UniFi のネットワーク、Cloudflare もエージェントが操作します。',
        points: ['アプリのデプロイ、ネットワークの変更、サービスの修復を自分でこなすエージェント', 'Nginx Proxy Manager と CrowdSec の後ろのセルフホストのサービス', 'ハードウェアのプロジェクトが頼る coturn と MQTT のサーバー'],
        chips: ['Unraid', 'Docker', 'UniFi', 'Cloudflare', 'Nginx', 'Tailscale', 'Claude Code'],
        link: 'HomeLab を見る',
      },
      radio: {
        word: '無線', line: 'LoRa、ESP-NOW、MQTT、5G', title: '無線とライブ通信',
        blurb: '距離が必要なら LoRa、すばやい近距離通信なら ESP-NOW、テレメトリーには MQTT、モバイル回線でのライブ映像には WebRTC を使います。',
        points: ['Project June の 5G での 3 本のライブ WebRTC カメラ映像', 'LoRa での長距離テキストと ESP-NOW での双方向音声', 'OCR Reader からの LoRaWAN アップリンク'],
        chips: ['LoRa', 'LoRaWAN', 'ESP-NOW', 'MQTT', 'WebRTC', '5G'],
      },
      video: {
        word: '動画', line: '作品ごとに映像を', title: '作品ごとに映像を',
        blurb: '作品ごとに、DaVinci Resolve で短い映像をカットしてカラーグレーディングしています。',
        chips: ['DaVinci Resolve', 'Premiere Pro'],
        links: ['Project June の制作動画を見る'],
      },
      ui: {
        word: 'デザイン', line: 'UI とポスター', title: 'UI とポスター',
        blurb: 'UI は Figma と Spline でデザインし、ポスターは Photoshop で作ります。',
        points: ['Project June の操作コンソールと EMA スマートホームのダッシュボード', 'ELEC-F プロジェクトのポスター'],
        chips: ['Figma', 'Spline', 'Photoshop'],
        links: ['EMA スマートホームの UI'],
      },
      photo: {
        word: '写真', line: 'ほとんど旅行', title: '写真',
        blurb: '写真は自分の創造性をもっと探るきっかけになっています。ほとんどはニュージーランド、中国、ヨーロッパを旅したときの写真です。',
        link: 'すべてのアルバム',
      },
    },
  },

  lab: {
    tag: 'インフラ',
    title: 'HomeLab',
    sub: '家にある 5 台のマシンを、AI エージェントが動かしています。',
    lead: '写真ライブラリやファイルを保管し、Project June と LUMEN が使う MQTT と TURN のサーバーを動かしています。コンテナからネットワークまで、そのすべてを braven-agents 上のエージェントが管理しています。電気代は太陽光の売電クレジットでまかなっていて、このサイト自体は Vercel でホストしています。',
    facts: [{ v: '5', l: 'マシン' }, { v: '24 TB', l: '使える容量' }, { v: '38', l: 'セルフホスト' }],
    cta: 'HomeLab を見る',
  },

  photos: {
    title: '写真',
    sub: 'ニュージーランド、中国、ヨーロッパの写真。',
    alt: '{album} のアルバムの写真',
    albums: { nz: 'ニュージーランド', china: '中国', europe: 'ヨーロッパ', highlights: 'ハイライト' },
    more: 'すべてのアルバム',
  },

  contact: {
    title: 'お気軽にどうぞ。',
    email: 'メールする',
    all: 'すべての連絡方法',
  },
};
export default ja;
