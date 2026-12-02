import type { Metadata } from 'next';
import SelfBalancingArticle from '../../self-balancing-core/Article';
import { loadSelfBalancingCopy } from '../../self-balancing-core/_copy';
import { langMeta } from '@/lib/langMeta';
import type { Lang } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  const m = langMeta('/self-balancing-core', lang, (await loadSelfBalancingCopy(lang)).meta);
  return { ...m, openGraph: { ...m.openGraph, type: 'article', images: [{ url: '/images/self-balancing-core-pf-context.webp' }] } };
}

export default async function LangSelfBalancingPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <SelfBalancingArticle lang={lang} />;
}
