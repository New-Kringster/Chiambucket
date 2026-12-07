import type { Metadata } from 'next';
import CaptainSpotifyArticle from '../../captainspotify/Article';
import { loadCaptainSpotifyCopy } from '../../captainspotify/_copy';
import { langMeta } from '@/lib/langMeta';
import type { Lang } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  const m = langMeta('/captainspotify', lang, (await loadCaptainSpotifyCopy(lang)).meta);
  return { ...m, openGraph: { ...m.openGraph, type: 'article', images: [{ url: '/images/captainspotify-og.jpg' }] } };
}

export default async function LangCaptainSpotifyPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <CaptainSpotifyArticle lang={lang} />;
}
