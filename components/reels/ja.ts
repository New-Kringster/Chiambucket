/* The words for the project summary clips (components/ProjectReel.tsx): the
   play button's labels, and the points shown over each clip, one per shot, in
   clip order. A clip's shot count lives in its build, so a project's list must
   stay as long as its clip has shots. */
import type { ReelCopy } from './en';
const ja: ReelCopy = {
  /** the play button's aria-label before and while the clip plays */
  play: '{title} のクリップを再生',
  stop: '{title} のクリップを停止',
  /** the note shown when the browser won't start videos by themselves (components/AutoplayNote.tsx) */
  autoplay: {
    ios: 'このデバイスでは自動再生がブロックされています。オンにするには、設定 > アクセシビリティ > 動作 > ビデオプレビュー自動再生 を開き、低電力モードがオンならオフにしてください。',
    other: 'このブラウザでは自動再生がブロックされているため、動画は静止画で表示されます。',
    close: '閉じる',
  },
  points: {
    'proj-waterslop': ['KiCad で作った 4 層基板', 'ネジなしのスナップフィットケース', 'チップの上で桁を読み取る', 'Cardputer から設定', 'シミュレーションのメーターで学習'],
    'proj-june': ['3 台のスマホが 5G でライブ配信', '僕の Web コンソールから運転', 'GPS とセンサーが報告', 'レーザーとブザーを操作', '8 km 先でも遅れは約 1 秒'],
    'proj-pip': ['画面の上で指し示す', '自分でアプリを作る', 'チャットごとにデスクトップ', '三目並べで遊べる', 'ヘルパーごとに専用の Pip'],
    'proj-lidar': ['4 つのセンサーが部屋を走査', '回るほどスキャンが埋まる', 'ブラウザでぐるぐる回せる', '68,206 点、カラーで'],
    'proj-beadreader': ['友だち向けのプライベートリーダー', '読んだページを覚えている', '誰が読んでいるかライブで見える', '読む人ごとにコンテンツ制限'],
    'proj-pantry': ['バーコードをスキャン', '賞味期限を選ぶ', '先に食べるものがわかる'],
    'proj-ruler': ['何でもホイールで転がす', '転がしながら測る', '長さが画面に出る'],
    'proj-spotify': ['回すと画面が変わる', '左に傾けるとキュー', '歌詞が曲に合う'],
    'proj-cadmouse': ['Onshape 用のワイヤレス 3D マウス', '回すとモデルも回る', '細部にズーム'],
    'proj-balancer': ['手を離しても立ったまま', 'ホイールが傾きを受け止める', 'Wi-Fi 越しにリアルタイム調整'],
    'proj-lumen': ['ふつうの言葉で話す', 'Whisper と DeepSeek が解釈', '部屋が反応する'],
    'proj-ema': ['ライブのスマートホームダッシュボード', 'ブラウザから照明を切り替え', '3D の部屋も連動'],
  },
};
export default ja;
