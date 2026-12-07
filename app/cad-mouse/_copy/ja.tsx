import type { CadMouseCopy } from './en';

const ja: CadMouseCopy = {
  meta: {
    title: '3D CAD マウス | Braven Chiam',
    description: 'M5Stack Capsule で作った、Onshape 用のワイヤレス 3D マウスです。ボタンをクリックして手の中で回すと、画面のモデルも一緒に回ります。Capsule が Bluetooth で 3Dconnexion の SpaceMouse になりすましているからです。',
    ogDescription: 'M5Stack Capsule を手の中で回すと、Onshape のモデルも一緒に回ります。',
  },
  ld: {
    headline: '3D CAD マウス',
    about: ['M5Stack Capsule', 'ESP32-S3', 'IMU', 'Bluetooth LE HID', '3D マウス', 'Onshape'],
  },
  hero: {
    alt: '縦に立てた M5Stack Capsule v1.1。カラフルなピンのラベルが正面を向き、USB-C ポートが下にあります',
    back: '作品一覧へ戻る',
    tag: 'インターン作品',
    title: <>3D CAD <em>マウス</em></>,
    lead: 'M5Stack Capsule を、Onshape 用のワイヤレス 3D マウスにしました。ボタンをクリックして手の中で回すと、画面のモデルも一緒に回ります。まるでパーツそのものを手に持っているみたいです。',
    builtWith: '使ったもの',
    burnerTitle: 'ファームウェアはまだ M5Burner にありません',
    burner: 'M5Burner で入れる',
    burnerSoon: '近日公開',
    meta: 'M5Stack でのインターン作品、2026年11月。M5Stack Capsule v1.1、Bluetooth LE、C++。',
  },
  chapters: '章',
  rail: {
    demo: 'デモ', try: '試す', use: '使い方', how: 'しくみ',
    spacemouse: 'SpaceMouse になりすます', turning: '手の動きについていく', stopping: 'きれいに止める',
    hardware: 'ハードウェア', setup: 'セットアップ',
  },
  demo: {
    h: 'デモ',
    p: '自分の机で、僕が作ったケースのひとつを Onshape で開いて撮影しました。回転をオンにすると、Capsule を回すのに合わせてパーツが回ったり傾いたりします。ボタンを押したままにすると、パーツを画面の上で動かしたり、ボタンの部分にズームしたりできます。',
    video: '手の中の Capsule を回して Onshape のオレンジ色のケースを回し、そのあとパンしてボタンの部分にズームしているところ',
    moments: [
      { label: 'パーツを回す', note: '回転がオンなので、パーツが手と一緒に回ったり傾いたりします' },
      { label: 'ひっくり返す', note: 'Capsule を大きく傾けると、裏側が見えます' },
      { label: '横に動かす', note: 'ボタンを押したままだと、パーツを横へパンして戻せます' },
      { label: 'ズームする', note: '押したままひねると、ボタンの部分にズームして、また戻ります' },
    ],
  },
  try: {
    h: '試す',
    p: 'これはデモに映っているケースで、自分の LoRA Messenger のために設計したものです。Onshape で開いていたのと同じモデルをここに読み込んでいます。ドラッグすると、Capsule を回したときと同じようにケースが回り、隣の Capsule がそのときの手とボタンの動きを見せます。',
    note: '本物の Capsule は手の回る速さを測るので、パーツは手と同じ角度だけ回ります。ここではドラッグがその代わりです。',
  },
  /** the simulator's words (CadSim) */
  sim: {
    /** the Capsule's light, by state */
    led: {
      ready: '緑の点滅：接続中、回転オフ',
      rotate: 'シアン：回転オン',
      pan: 'アンバー：ボタンを押している間',
      fit: '白く光る：全体表示',
    },
    viewport: 'CAD のビューに表示された LoRA Messenger のケース。ドラッグで回転、Shift を押しながらドラッグでパン、スクロールでズーム、ダブルクリックで全体表示します。矢印キーで回転、Shift と矢印キーでパン、プラスとマイナスでズーム、0 で全体表示します。',
    loading: 'ケースを読み込み中',
    failed: 'このブラウザでは 3D ビューを開始できませんでした。',
    hint: 'ドラッグしてケースを回す',
    zoomIn: '拡大',
    zoomOut: '縮小',
    fit: '全体表示',
    /** the key under the view: its two column heads, then each control with a mouse, with a touch screen, and as the Capsule's gesture */
    heads: { here: 'このビューでは', capsule: 'Capsule では' },
    moves: {
      rotate: { mouse: 'ドラッグ', touch: '1 本指でドラッグ', capsule: 'ボタンをクリックして手を回す' },
      pan: { mouse: '右ドラッグか Shift とドラッグ', touch: '2 本指でドラッグ', capsule: 'ボタンを押したまま Capsule を向ける' },
      zoom: { mouse: 'スクロール', touch: 'ピンチ', capsule: 'ボタンを押したままひねる' },
      fit: { mouse: 'ダブルクリック', touch: 'ダブルタップ', capsule: 'ボタンをダブルクリック' },
    },
  },
  use: {
    h: '使い方',
    p1: 'Capsule はラベルを自分のほうに向け、USB ポートを下にして縦に持ちます。ボタンはひとつだけで、それで全部できます。',
    parts: [
      { b: 'クリックで回転', s: 'クリックすると回転がオンになり、ライトがシアンになります。そこからもう一度クリックするまで、モデルが手の動きについてきます。回転が始まるのはクリックの 0.3 秒後です。それだけ待って、ダブルクリックではないことを確かめています。' },
      { b: '長押しでパンとズーム', s: 'ボタンを押したままにすると、回転が止まって代わりにパンになり、ライトはアンバーになります。Capsule を左右や上下に向けるとモデルがその方向に動き、ひねるとズームします。手を離すと回転に戻ります。' },
      { b: 'ダブルクリックで全体表示', s: 'ダブルクリックすると、モデル全体が画面に収まります。回転はそのままです。' },
    ],
    p2: 'パソコンを待っている間はライトが青くゆっくり明滅し、つながると数秒おきに緑に点滅します。高いクリック音は回転オン、低い音はオフの合図です。長い間使わないと、Capsule は自分で電源を切ります。',
  },
  how: {
    h: 'しくみ',
    p: 'Capsule には、IMU のジャイロスコープと加速度センサー、ボタン、Bluetooth があります。3D マウスに必要なものは全部そろっています。難しかったのは、Onshape にそれを聞いてもらうことでした。',
  },
  spacemouse: {
    h: 'SpaceMouse になりすます',
    p: 'Onshape は、SpaceMouse を作っている 3Dconnexion のドライバー経由でしか 3D マウスの入力を受け付けません。そこで Capsule は Bluetooth で同社の SpaceMouse Wireless として名乗り、その機種の ID とレポートの形式も同じにしています。あとはドライバーがやってくれます。Onshape の中には何もインストールしなくていいです。Bluetooth の部分は、前に作ったエアマウスのコードをもとにしました。それはもう Windows でも macOS でも動いていました。',
  },
  turning: {
    h: '手の動きについていく',
    p1: '本物の SpaceMouse は、キャップをどれだけ押したかを報告し、ドライバーがそれを速さに変えます。Capsule は代わりに、ジャイロスコープで測った手の回る速さを送ります。なので、ドライバーはモデルを手と同じ角度だけ回します。操縦しているというより、パーツを持っている感覚です。',
    p2: '加速度センサーは、どちらが下かを知るためだけに使っています。そのおかげで、Capsule をどう握っても軸が水平に保たれ、縦の軸のまわりに回せば、モデルはいつも画面の縦の軸のまわりに回ります。モデルを動かすのには使いませんでした。加速度センサーから求めた位置は 1 秒もしないうちにずれていくからです。パンを Capsule の向きで操作するのはそのためです。',
  },
  stopping: {
    h: 'きれいに止める',
    p1: 'ボタンを押すとすぐに出力が止まるので、親指の振動や手が止まるときの動きがモデルに伝わることはありません。手が動いている間、Capsule は本物の SpaceMouse と同じく 1 秒に 62.5 回レポートを送ります。手が止まると、ゼロを 3 回送り終えるまで送り続けます。最後のレポートがなくなるとモデルが回り続けてしまうからです。そのあとは静かになります。',
    p2: '動きの計算とボタンのジェスチャーは、ハードウェアのコードを含まないひとつのライブラリにまとめてあるので、書き込むたびに 19 個のユニットテストでパソコン上で確認しています。',
  },
  hardware: {
    h: 'ハードウェア',
    parts: [
      { b: 'M5Stack Capsule v1.1', s: 'は、これだけで完成です。何も足していません。ESP32-S3 がファームウェアと Bluetooth を動かし、BMI270 の IMU がジャイロスコープを 1 秒に 200 回読み、RGB LED とブザーで反応を返します。' },
      { b: 'ボタン', s: 'は Capsule の上にあり、3 つのジェスチャーを全部こなします。' },
      { b: '250 mAh のバッテリー', s: 'が中に入っているのでワイヤレスで使え、しばらく動かさないと自分で電源が切れます。' },
    ],
    holdAlt: 'モニターの前で Capsule を持ち、Onshape のケースが一緒に回っているところ',
    holdCaption: 'デモでケースを回しているところ',
  },
  setup: {
    h: 'セットアップ',
    /** the title of the Flashdeck install card in the flashing step */
    embed: '3D CAD Mouse のファームウェアをインストール',
    steps: [
      <>3Dconnexion の無料ドライバー 3DxWare をパソコンにインストールします。ブラウザーの Onshape が 3D マウスを聞けるようにする部分も入っています。</>,
      <>Capsule v1.1 を USB-C でパソコンにつなぎ、Chrome か Edge で下のカードの <b>Connect WebSerial</b> を押します。これで <a href="https://flashdeck.shebang.pro/3d-cad-mouse" target="_blank" rel="noopener">Flashdeck</a> からブラウザーで直接ファームウェアが書き込まれます。</>,
      <>パソコンの Bluetooth 設定を開いて、<b>Capsule CAD Mouse</b> とペアリングします。つながると音が鳴ります。</>,
      <>Onshape でモデルを開き、ボタンをクリックして Capsule を回します。</>,
    ],
    note: '今のところ試したのは Onshape だけです。3DxWare 経由で SpaceMouse を使えるほかのソフトでも同じように動くはずですが、まだテストしていません。バッテリーがどれくらい持つかもまだ測っていません。',
  },
};
export default ja;
