import type { Lang } from '@/lib/i18n';
import type { Tab5SpotifyCopy } from './en';

/* Each language is its own chunk, so a visitor only downloads theirs. */
const LOADERS: Record<Lang, () => Promise<{ default: Tab5SpotifyCopy }>> = { en: () => import('./en'), zh: () => import('./zh'), ja: () => import('./ja'), nl: () => import('./nl'), de: () => import('./de'), ru: () => import('./ru'), fr: () => import('./fr'), es: () => import('./es') };

export async function loadTab5SpotifyCopy(lang: Lang): Promise<Tab5SpotifyCopy> {
  return (await (LOADERS[lang] ?? LOADERS.en!)()).default;
}
export type { Tab5SpotifyCopy };
