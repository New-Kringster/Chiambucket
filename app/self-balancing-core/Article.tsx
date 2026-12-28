/* The Self-Balancing Core article, rendered in any language: the English page (page.tsx) and
   app/[lang]/self-balancing-core/page.tsx both render it. Its words come from ./_copy. */
import ArtImg from '../../components/ArtImg';
import ArtCover from '../../components/ArtCover';
import ArticleScrollSpy from '../../components/ArticleScrollSpy';
import AiMark from '../../components/AiMark';
import ArticleRecommendations from '../../components/ArticleRecommendations';
import DemoVideo from '../pantry/DemoVideo';
import { loadSelfBalancingCopy } from './_copy';
import { HTML_LANG, localize, type Lang } from '@/lib/i18n';
import '../pantry/pantry.css';

export const URL = 'https://www.chiambucket.com/self-balancing-core';

const BackArrow = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const I = '/images/self-balancing-core/';
const V = '/videos/self-balancing-core/';
/* the chapter rail, by section id */
const RAIL = ['demo', 'how', 'tuning', 'story', 'hardware'] as const;
const MOMENTS = [0, 7, 33, 48]; // the demo's moments, in seconds
const SHOP = [
  'https://shop.m5stack.com/products/m5stack-cores3-esp32s3-lotsdevelopment-kit',
  'https://shop.m5stack.com/products/roller485-unit-with-bldc-motor-stm32',
];

export default async function SelfBalancingArticle({ lang }: { lang: Lang }) {
  const c = await loadSelfBalancingCopy(lang);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: c.ld.headline,
    description: c.meta.description,
    image: 'https://www.chiambucket.com/images/self-balancing-core-pf-context.webp',
    author: { '@type': 'Person', name: 'Braven Chiam', url: 'https://www.chiambucket.com/' },
    publisher: { '@type': 'Person', name: 'Braven Chiam' },
    mainEntityOfPage: lang === 'en' ? URL : 'https://www.chiambucket.com' + localize('/self-balancing-core', lang),
    about: c.ld.about,
    ...(lang === 'en' ? {} : { inLanguage: HTML_LANG[lang] }),
  };

  return (
    <main className="art pt">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticleScrollSpy />

      <header className="art-hero">
        <ArtCover phone="40vw" src={I + 'cover.webp'} alt={c.hero.alt} />
        <div className="art-hero-scrim"></div>
        <div className="art-hero-inner hp-section">
          <a className="art-back" href={localize('/#projects', lang)}><BackArrow /> {c.hero.back}</a>
          <div className="art-tags">
            <AiMark project="proj-balancer" />
            <span className="hp-md-tag internship"><i className="hp-m5" aria-hidden="true" />{c.hero.tag}</span>
          </div>
          {/* the title takes two lines up to 392 px; its stand-in font is 3 px narrower and would fit it on one at 390, then jump */}
          {['en', 'fr'].includes(lang) && <style>{'@media (max-width: 392px) { .art-title { padding-inline-end: 4px; } }'}</style>}
          <h1 className="art-title">{c.hero.title}</h1>
          <p className="art-lead">{c.hero.lead}</p>
          <div className="art-toolrow">
            <span className="hp-key">{c.hero.builtWith}</span>
            <div className="icon-stack">
              <img src="/images/esp-icon.webp" alt="ESP32-S3" width={30} height={30} loading="lazy" decoding="async" />
              <img src="/images/PlatformIO-icon.webp" alt="PlatformIO" width={30} height={30} loading="lazy" decoding="async" />
            </div>
          </div>
          <p className="pt-meta">{c.hero.meta}</p>
        </div>
      </header>

      <div className="art-body hp-section">
        <aside className="art-rail">
          <div className="art-rail-inner">
            <span className="hp-eyebrow">{c.chapters}</span>
            <nav className="art-chapters article-chapter-wrapper">
              {RAIL.map((id) => <a key={id} href={`#${id}`}>{c.rail[id]}</a>)}
            </nav>
          </div>
        </aside>

        <div className="art-content">
          <section id="demo" className="art-section" data-reveal>
            <h2>{c.demo.h}</h2>
            <p>{c.demo.p}</p>
            <DemoVideo base={V} label={c.demo.video} moments={MOMENTS.map((t, i) => ({ t, ...c.demo.moments[i] }))} />
          </section>

          <section id="how" className="art-section" data-reveal>
            <h2>{c.how.h}</h2>
            <p>{c.how.p1}</p>
            <p>{c.how.p2}</p>
          </section>

          <section id="tuning" className="art-section" data-reveal>
            <h2>{c.tuning.h}</h2>
            <p>{c.tuning.p}</p>
            <figure className="art-fig">
              <ArtImg src={I + 'desk.webp'} w={1400} h={1018} alt={c.tuning.alt} />
              <figcaption>{c.tuning.caption}</figcaption>
            </figure>
          </section>

          <section id="story" className="art-section" data-reveal>
            <h2>{c.story.h}</h2>
            <p>{c.story.p1}</p>
            <ul>
              {c.story.problems.map((x) => <li key={x}>{x}</li>)}
            </ul>
            <p>{c.story.p2}</p>
          </section>

          <section id="hardware" className="art-section" data-reveal>
            <h2>{c.hardware.h}</h2>
            <ul className="pt-parts">
              {c.hardware.parts.map((x, i) => (
                <li key={i}>{SHOP[i] ? <a href={SHOP[i]} target="_blank" rel="noopener"><b>{x.b}</b></a> : <b>{x.b}</b>}<span>{x.s}</span></li>
              ))}
            </ul>
            <p>{c.hardware.p}</p>
          </section>
        </div>
      </div>
      <ArticleRecommendations exclude="proj-balancer" lang={lang} />
    </main>
  );
}
