/*
  "More to explore" at the end of every article: three project cards, and a button for the rest. Rendered on the
  server, so the cards' words are in the page and cost no script; the pictures, the summary clips and the other
  cards load when the reader gets near them (RecCards, NearReel, RecsGrid). `lang` is the page's language. The
  fixed words are in lib/articleShell.ts; the cards' titles, blurbs and image alts are in components/recs/<lang>.ts.
*/
import RecCards from './RecCards';
import RecsGrid from './RecsGrid';
import type { Lang } from '@/lib/i18n';
import { ARTICLE_SHELL } from '@/lib/articleShell';
import type { RecsCopy } from './recs/en';

export default async function ArticleRecommendations({ exclude, lang = 'en' }: { exclude: string; lang?: Lang }) {
  const ui = ARTICLE_SHELL[lang].recs;
  const copy: RecsCopy = (await import(`./recs/${lang}`)).default;
  return (
    <section className="hp-band arec-section">
      <div className="hp-section">
        <div className="arec-header" data-reveal>
          <span className="hp-eyebrow">{ui.eyebrow}</span>
          <h2>{ui.title}</h2>
        </div>
        <RecsGrid exclude={exclude} lang={lang} label={ui.more}>
          <RecCards exclude={exclude} lang={lang} copy={copy} />
        </RecsGrid>
      </div>
    </section>
  );
}
