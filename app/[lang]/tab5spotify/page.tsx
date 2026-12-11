import type { Metadata } from 'next';
import Tab5SpotifyArticle from '../../tab5spotify/Article';
import { loadTab5SpotifyCopy } from '../../tab5spotify/_copy';
import { langMeta } from '@/lib/langMeta';
import type { Lang } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  const m = langMeta('/tab5spotify', lang, (await loadTab5SpotifyCopy(lang)).meta);
  return { ...m, openGraph: { ...m.openGraph, type: 'article', images: [{ url: '/images/tab5spotify-og.jpg' }] } };
}

export default async function LangTab5SpotifyPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <Tab5SpotifyArticle lang={lang} />;
}
