/* The Pandus Dispenser article, rendered in any language: the English page (page.tsx) and
   app/[lang]/pandus/page.tsx both render it. Its words come from ./_copy. */
import ArtImg from '../../components/ArtImg';
import ArtCover from '../../components/ArtCover';
import Embed from '../../components/Embed';
import ArticleRecommendations from '../../components/ArticleRecommendations';
import ArticleScrollSpy from '../../components/ArticleScrollSpy';
import ArticleLinks from '../../components/ArticleLinks';
import LazyVideo from '../../components/LazyVideo';
import DispenseDemo from './DispenseDemo';
import { IcCube } from '../../components/Icons';
import { loadPandusCopy } from './_copy';
import { HTML_LANG, localize, type Lang } from '@/lib/i18n';

export const URL = 'https://www.chiambucket.com/pandus';
const CAD = 'https://cad.onshape.com/documents/5010f3da2be8b0cad10575b0/w/c1baff5b3751dfe2426baad4/e/d042961855d215532e28db65';
/* the chapter rail, by section id */
const RAIL = ['PromotionalVideo', 'ProjectBackground', 'DesignProcess', 'ControlnFunction', 'Coverimg'] as const;
/* the pictures under the demo, in the order of control.alts */
const CONTROL_IMG = [['pandus4', 947, 850], ['pandus5', 1274, 682], ['pandus6', 1440, 1920], ['pandus7', 1440, 1920]] as const;

const BackArrow = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default async function PandusArticle({ lang }: { lang: Lang }) {
  const c = await loadPandusCopy(lang);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: c.ld.headline,
    description: c.meta.description,
    image: 'https://www.chiambucket.com/images/pandusarticle.webp',
    author: { '@type': 'Person', name: 'Braven Chiam', url: 'https://www.chiambucket.com/' },
    publisher: { '@type': 'Person', name: 'Braven Chiam' },
    mainEntityOfPage: lang === 'en' ? URL : 'https://www.chiambucket.com' + localize('/pandus', lang),
    ...(lang === 'en' ? {} : { inLanguage: HTML_LANG[lang] }),
  };

  return (
    <main className="art">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticleScrollSpy />

      {/* Feature hero */}
      <header className="art-hero">
        <ArtCover phone="33vw" src="/images/covers/pandus.webp" alt={c.hero.alt} />
        <div className="art-hero-scrim"></div>
        <div className="art-hero-inner hp-section">
          <a className="art-back" href={localize('/#projects', lang)}><BackArrow /> {c.hero.back}</a>
          <div className="art-tags">
            <span className="hp-md-tag school">{c.hero.tag}</span>
          </div>
          {/* from 373 px the title fits on one line; its stand-in font is 12 px wider and would break it in two, then jump back */}
          {['en', 'nl', 'fr', 'es'].includes(lang) && <style>{'@media (min-width: 373px) { .art-title { margin-inline-end: -16px; } }'}</style>}
          <h1 className="art-title">{c.hero.title}</h1>
          <p className="art-lead">{c.hero.lead}</p>
          <div className="art-toolrow">
            <span className="hp-key">{c.hero.builtWith}</span>
            <div className="icon-stack">
              <img src="/images/resolve-icon.webp" alt="DaVinci Resolve" width={30} height={30} loading="lazy" decoding="async" />
              <img src="/images/ps-pf-icon.webp" alt="Photoshop" width={30} height={30} loading="lazy" decoding="async" />
              <img src="/images/powerpoint-icon.webp" alt="PowerPoint" width={30} height={30} loading="lazy" decoding="async" />
              <img src="/images/vscode-icon.webp" alt="VS Code" width={30} height={30} loading="lazy" decoding="async" />
              <img src="/images/onshape-icon.webp" alt="Onshape" width={30} height={30} loading="lazy" decoding="async" />
            </div>
          </div>
          <ArticleLinks
            links={[
              { type: 'video', label: c.hero.links.video, url: 'https://youtu.be/fIJQzOhCKQU' },
              { type: 'cad', label: c.hero.links.cad, url: CAD },
            ]}
          />
        </div>
      </header>

      {/* Body */}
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
          <section id="PromotionalVideo" className="art-section" data-reveal>
            <h2>{c.video.h}</h2>
            <div className="art-video">
              <Embed
                src="https://www.youtube.com/embed/fIJQzOhCKQU?si=UcWGUds-d79Ghaad"
                poster="/images/posters/yt-pandus.webp"
                title={c.video.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
               />
            </div>
          </section>

          <section id="ProjectBackground" className="art-section" data-reveal>
            <h2>{c.background.h}</h2>
            <p>{c.background.p[0]}</p>
            <p>{c.background.p[1]}</p>
            <figure className="art-fig">
              <ArtImg late src="/images/pandus-article-img1.webp" w={1920} h={1440} alt={c.background.alt} />
              <figcaption>{c.background.caption}</figcaption>
            </figure>
          </section>

          <section id="DesignProcess" className="art-section" data-reveal>
            <h2>{c.design.h}</h2>
            <p>{c.design.p}</p>
            <ArtImg src="/images/pandus2.webp" w={580} h={771} alt={c.design.explodedAlt} />
            <ArtImg src="/images/pandus3.webp" w={768} h={723} alt={c.design.assembledAlt} />
            <div className="art-repo">
              <div className="art-repo-text">
                <strong>{c.design.cadTitle}</strong>
                <span>{c.design.cadText}</span>
              </div>
              <a className="hp-btn" href={CAD} target="_blank" rel="noopener"><IcCube /> {c.design.cadButton}</a>
            </div>
          </section>

          <section id="ControlnFunction" className="art-section" data-reveal>
            <h2>{c.control.h}</h2>
            <p>{c.control.p[0]}</p>
            <p>{c.control.p[1]}</p>

            <DispenseDemo t={c.demo} />

            {CONTROL_IMG.map(([img, w, h], i) => <ArtImg key={img} src={`/images/${img}.webp`} w={w} h={h} alt={c.control.alts[i]} />)}
          </section>

          <section id="Coverimg" className="art-section" data-reveal>
            <h2>{c.cover.h}</h2>
            <p>{c.cover.p}</p>
            <figure className="art-fig">
              <LazyVideo webm="/images/pandus7.webm" mp4="/images/pandus7.mp4" poster="/images/posters/pandus7.webp" />
              <figcaption>{c.cover.caption}</figcaption>
            </figure>
          </section>

        </div>
      </div>
      <ArticleRecommendations exclude="proj-pandus" lang={lang} />
    </main>
  );
}
