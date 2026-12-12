import type { Lang } from '@/lib/i18n';

const labels: Record<Lang, string[]> = {
  en: ['I build electronics, write software and take photographs. Based in Singapore.', 'Drag to turn', 'Assembly', 'Exploded', 'Tune the dial to explore my projects.', 'Previous', 'Next', 'Play clip', 'Stop clip', 'Reset view', 'Project dial'],
  de: ['Ich baue Elektronik, schreibe Software und fotografiere. Ich lebe in Singapur.', 'Zum Drehen ziehen', 'Montiert', 'Zerlegt', 'Dreh am Regler und entdecke meine Projekte.', 'Zurück', 'Weiter', 'Clip abspielen', 'Clip stoppen', 'Ansicht zurücksetzen', 'Projektauswahl'],
  nl: ['Ik bouw elektronica, schrijf software en fotografeer. Ik woon in Singapore.', 'Sleep om te draaien', 'Gemonteerd', 'Uit elkaar', 'Draai aan de knop om mijn projecten te ontdekken.', 'Vorige', 'Volgende', 'Clip afspelen', 'Clip stoppen', 'Weergave herstellen', 'Projectkiezer'],
  fr: ['Je vis à Singapour, où je conçois des circuits, je développe des logiciels et je fais de la photo.', 'Glisser pour tourner', 'Montage', 'Vue éclatée', 'Tournez la molette pour explorer mes projets.', 'Précédent', 'Suivant', 'Lire la vidéo', 'Arrêter la vidéo', 'Réinitialiser la vue', 'Sélecteur de projet'],
  es: ['Vivo en Singapur. Diseño circuitos, escribo software y hago fotos.', 'Arrastra para girar', 'Montaje', 'Despiece', 'Gira el dial para explorar mis proyectos.', 'Anterior', 'Siguiente', 'Reproducir vídeo', 'Detener vídeo', 'Restablecer vista', 'Selector de proyectos'],
  ru: ['Я живу в Сингапуре, собираю электронику, пишу программы и фотографирую.', 'Тяните для поворота', 'В сборе', 'По деталям', 'Поверните ручку, чтобы посмотреть мои проекты.', 'Назад', 'Далее', 'Смотреть ролик', 'Остановить ролик', 'Сбросить вид', 'Выбор проекта'],
  ja: ['シンガポールで電子工作やソフトウェア開発、写真撮影をしています。', 'ドラッグで回転', '組立図', '分解図', 'ダイヤルを回して作品をご覧ください。', '前へ', '次へ', '動画を再生', '動画を停止', '表示をリセット', '作品ダイヤル'],
  zh: ['我住在新加坡，做硬件、写软件，也拍照。', '拖动旋转', '组装', '拆解', '转动旋钮，看看我的项目。', '上一个', '下一个', '播放短片', '停止播放', '重置视角', '项目旋钮'],
};
export function words(lang: Lang) {
  const [intro, rotate, assemble, explode, tune, prev, next, play, stop, reset, dial] = labels[lang];
  return { intro, rotate, assemble, explode, tune, prev, next, play, stop, reset, dial };
}
