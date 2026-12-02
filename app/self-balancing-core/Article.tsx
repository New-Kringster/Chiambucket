/* The Self-Balancing Core article, rendered in any language: the English page (page.tsx) and
   app/[lang]/self-balancing-core/page.tsx both render it. Its words come from ./_copy. */
import ArticleScrollSpy from '../../components/ArticleScrollSpy';
import AiMark from '../../components/AiMark';
import ArticleRecommendations from '../../components/ArticleRecommendations';
import DemoVideo from '../pantry/DemoVideo';
import BalanceSim from './BalanceSim';
import { loadSelfBalancingCopy } from './_copy';
import { HTML_LANG, localize, type Lang } from '@/lib/i18n';
import '../pantry/pantry.css';
import './balance.css';

export const URL = 'https://www.chiambucket.com/self-balancing-core';

const BackArrow = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const I = '/images/self-balancing-core/';
const V = '/videos/self-balancing-core/';
/* the chapter rail: section id, and whether it is a sub-chapter */
const RAIL = [['demo'], ['try'], ['how'], ['wheel', 1], ['loop', 1], ['tuning', 1], ['story'], ['gyro', 1], ['sign', 1], ['ceiling', 1], ['cable', 1], ['hardware']] as const;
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
    <main className="art pt sb">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticleScrollSpy />

      <header className="art-hero">
        <div className="art-hero-bg"><img src={I + 'cover.webp'} alt={c.hero.alt} /></div>
        <div className="art-hero-scrim"></div>
        <div className="art-hero-inner hp-section">
          <a className="art-back" href={localize('/#projects', lang)}><BackArrow /> {c.hero.back}</a>
          <div className="art-tags">
            <AiMark project="proj-balancer" />
            <span className="hp-md-tag internship"><i className="hp-m5" aria-hidden="true" />{c.hero.tag}</span>
          </div>
          <h1 className="art-title">{c.hero.title}</h1>
          <p className="art-lead">{c.hero.lead}</p>
          <div className="art-toolrow">
            <span className="hp-key">{c.hero.builtWith}</span>
            <div className="icon-stack">
              <img src="/images/esp-icon.webp" alt="ESP32-S3" />
              <img src="/images/PlatformIO-icon.webp" alt="PlatformIO" />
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
              {RAIL.map(([id, sub]) => <a key={id} href={`#${id}`} className={sub ? 'sub' : undefined}>{c.rail[id]}</a>)}
            </nav>
          </div>
        </aside>

        <div className="art-content">
          <section id="demo" className="art-section" data-reveal>
            <h2>{c.demo.h}</h2>
            <p>{c.demo.p}</p>
            <DemoVideo base={V} label={c.demo.video} moments={MOMENTS.map((t, i) => ({ t, ...c.demo.moments[i] }))} />
          </section>

          <section id="try" className="art-section" data-reveal>
            <h2>{c.try.h}</h2>
            <p>{c.try.p}</p>
            <BalanceSim t={c.sim} />
            <p className="pt-note">{c.try.note}</p>
          </section>

          <section id="how" className="art-section" data-reveal>
            <h2>{c.how.h}</h2>
            <p>{c.how.p}</p>
          </section>

          <section id="wheel" className="art-section" data-reveal>
            <h3>{c.wheel.h}</h3>
            <p>{c.wheel.p}</p>
          </section>

          <section id="loop" className="art-section" data-reveal>
            <h3>{c.loop.h}</h3>
            <p>{c.loop.p1}</p>
            <p>{c.loop.p2}</p>
            <p>{c.loop.p3}</p>
          </section>

          <section id="tuning" className="art-section" data-reveal>
            <h3>{c.tuning.h}</h3>
            <div className="sb-tuning">
              <div>
                <p>{c.tuning.p1}</p>
                <p>{c.tuning.p2}</p>
              </div>
              <figure className="sb-desk">
                <img src={I + 'desk.webp'} alt={c.tuning.alt} loading="lazy" width={1000} height={1333} />
                <figcaption>{c.tuning.caption}</figcaption>
              </figure>
            </div>
          </section>

          <section id="story" className="art-section" data-reveal>
            <h2>{c.story.h}</h2>
            <p>{c.story.p}</p>
          </section>

          <section id="gyro" className="art-section" data-reveal>
            <h3>{c.gyro.h}</h3>
            <p>{c.gyro.p}</p>
          </section>

          <section id="sign" className="art-section" data-reveal>
            <h3>{c.sign.h}</h3>
            <p>{c.sign.p1}</p>
            <p>{c.sign.p2}</p>
          </section>

          <section id="ceiling" className="art-section" data-reveal>
            <h3>{c.ceiling.h}</h3>
            <p>{c.ceiling.p1}</p>
            <p>{c.ceiling.p2}</p>
          </section>

          <section id="cable" className="art-section" data-reveal>
            <h3>{c.cable.h}</h3>
            <p>{c.cable.p}</p>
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
      <ArticleRecommendations exclude="proj-balancer" />
    </main>
  );
}
