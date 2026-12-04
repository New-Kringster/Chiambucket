import type { Lang } from './i18n';

/* The fixed words in the shared article components (ArticleRecommendations, ArticleLightbox), in every
   language. They are short, so all languages ship together. The recommendation cards' titles and blurbs
   are longer and load per language from components/recs/<lang>.ts. */
export type ArticleShellCopy = {
  recs: {
    eyebrow: string; title: string;
    types: { personal: string; school: string; internship: string };
    /** the M5Stack mark on internship cards */
    atM5: string;
    read: string; soon: string; more: string;
  };
  lightbox: { label: string; close: string; zoom: string; fit: string };
};

export const ARTICLE_SHELL: Record<Lang, ArticleShellCopy> = {
  en: {
    recs: {
      eyebrow: 'More to explore', title: 'Other projects',
      types: { personal: 'Personal', school: 'School', internship: 'Internship' }, atM5: 'at M5Stack',
      read: 'Read article', soon: 'Coming soon', more: 'Show more projects',
    },
    lightbox: { label: 'Image viewer', close: 'Close image', zoom: 'Click to zoom · Esc to close', fit: 'Click to fit · Esc to close' },
  },
  zh: {
    recs: {
      eyebrow: '继续探索', title: '其他项目',
      types: { personal: '个人', school: '学校', internship: '实习' }, atM5: '在 M5Stack',
      read: '阅读文章', soon: '即将推出', more: '显示更多项目',
    },
    lightbox: { label: '图片查看器', close: '关闭图片', zoom: '点击放大 · Esc 关闭', fit: '点击还原 · Esc 关闭' },
  },
  ja: {
    recs: {
      eyebrow: 'もっと見る', title: 'ほかの作品',
      types: { personal: '個人', school: '学校', internship: 'インターン' }, atM5: 'M5Stack にて',
      read: '記事を読む', soon: '近日公開', more: 'ほかの作品も見る',
    },
    lightbox: { label: '画像ビューアー', close: '画像を閉じる', zoom: 'クリックで拡大 · Esc で閉じる', fit: 'クリックで全体表示 · Esc で閉じる' },
  },
  nl: {
    recs: {
      eyebrow: 'Meer ontdekken', title: 'Andere projecten',
      types: { personal: 'Eigen', school: 'School', internship: 'Stage' }, atM5: 'bij M5Stack',
      read: 'Lees artikel', soon: 'Binnenkort', more: 'Meer projecten',
    },
    lightbox: { label: 'Afbeeldingsviewer', close: 'Afbeelding sluiten', zoom: 'Klik om te zoomen · Esc om te sluiten', fit: 'Klik om passend te maken · Esc om te sluiten' },
  },
  de: {
    recs: {
      eyebrow: 'Mehr entdecken', title: 'Weitere Projekte',
      types: { personal: 'Eigene', school: 'Schule', internship: 'Praktikum' }, atM5: 'bei M5Stack',
      read: 'Artikel lesen', soon: 'Bald', more: 'Mehr Projekte',
    },
    lightbox: { label: 'Bildansicht', close: 'Bild schließen', zoom: 'Klicken zum Zoomen · Esc zum Schließen', fit: 'Klicken zum Einpassen · Esc zum Schließen' },
  },
  ru: {
    recs: {
      eyebrow: 'Что ещё посмотреть', title: 'Другие проекты',
      types: { personal: 'Личные', school: 'Учебные', internship: 'Стажировка' }, atM5: 'в M5Stack',
      read: 'Читать статью', soon: 'Скоро', more: 'Больше проектов',
    },
    lightbox: { label: 'Просмотр изображения', close: 'Закрыть изображение', zoom: 'Нажмите, чтобы увеличить · Esc, чтобы закрыть', fit: 'Нажмите, чтобы вписать · Esc, чтобы закрыть' },
  },
  fr: {
    recs: {
      eyebrow: 'À découvrir aussi', title: 'Autres projets',
      types: { personal: 'Perso', school: 'École', internship: 'Stage' }, atM5: 'chez M5Stack',
      read: 'Lire l’article', soon: 'Bientôt', more: 'Plus de projets',
    },
    lightbox: { label: 'Visionneuse d’images', close: 'Fermer l’image', zoom: 'Clique pour zoomer · Échap pour fermer', fit: 'Clique pour ajuster · Échap pour fermer' },
  },
  es: {
    recs: {
      eyebrow: 'Más para explorar', title: 'Otros proyectos',
      types: { personal: 'Personal', school: 'Escolar', internship: 'Prácticas' }, atM5: 'en M5Stack',
      read: 'Leer artículo', soon: 'Pronto', more: 'Más proyectos',
    },
    lightbox: { label: 'Visor de imágenes', close: 'Cerrar imagen', zoom: 'Haz clic para ampliar · Esc para cerrar', fit: 'Haz clic para ajustar · Esc para cerrar' },
  },
};
