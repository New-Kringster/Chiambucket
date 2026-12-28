/* The Tab5 Spotify article, rendered in any language: the English page (page.tsx) and
   app/[lang]/tab5spotify/page.tsx both render it. Its words come from ./_copy. */
import ArtImg from '../../components/ArtImg';
import ArtCover from '../../components/ArtCover';
import ArticleScrollSpy from '../../components/ArticleScrollSpy';
import AiMark from '../../components/AiMark';
import ArticleLinks from '../../components/ArticleLinks';
import ArticleRecommendations from '../../components/ArticleRecommendations';
import FlashdeckEmbed from '../../components/FlashdeckEmbed';
import LazyVideo from '../../components/LazyVideo';
import { loadTab5SpotifyCopy } from './_copy';
import { HTML_LANG, localize, type Lang } from '@/lib/i18n';
import '../pantry/pantry.css';
import './tab5spotify.css';

export const URL = 'https://www.chiambucket.com/tab5spotify';

const BackArrow = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const I = '/images/tab5spotify/';
const V = '/videos/tab5spotify/';
const REPO = 'https://github.com/New-Kringster/Tab5Spotify';
const FLASHDECK = 'https://flashdeck.shebang.pro/tab5-spotify';
/* the chapter rail: section id, and whether it is a sub-chapter */
const RAIL = [['intro'], ['player'], ['lyrics'], ['need'], ['setup'], ['trouble'], ['share'], ['limits']] as const;
/* the three styles shown up close, in the copy's order */
const STYLE_CLIPS = ['lyrics-classic', 'lyrics-brutal', 'lyrics-mix'] as const;

/* One of the Tab5's own screens (1280 x 720) in a frame like the device: black glass in a pale body. */
function Screen({ name, alt, className }: { name: string; alt: string; className?: string }) {
  return (
    <figure className={`t5-frame${className ? ` ${className}` : ''}`}>
      <ArtImg fit={false} sizes="(max-width: 900px) 100vw, 780px" src={I + name + '.webp'} w={1280} h={720} alt={alt} />
    </figure>
  );
}

/* A recording of the Tab5's screen in the same frame, looping while on screen. */
function Clip({ name, alt, className }: { name: string; alt: string; className?: string }) {
  return (
    <figure className={`t5-frame${className ? ` ${className}` : ''}`} role="img" aria-label={alt}>
      <LazyVideo webm={V + name + '.webm'} mp4={V + name + '.mp4'} poster={V + name + '.webp'} />
    </figure>
  );
}

function Feature({ id, title, children, media, flip }: { id?: string; title: string; children: React.ReactNode; media: React.ReactNode; flip?: boolean }) {
  return (
    <section id={id} className={`art-section pt-feat t5-feat${flip ? ' flip' : ''}`} data-reveal>
      <div className="pt-feat-media">{media}</div>
      <div className="pt-feat-copy"><h3>{title}</h3>{children}</div>
    </section>
  );
}

export default async function Tab5SpotifyArticle({ lang }: { lang: Lang }) {
  const c = await loadTab5SpotifyCopy(lang);
  const s = c.setup;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: c.ld.headline,
    description: c.meta.description,
    image: 'https://www.chiambucket.com/images/tab5spotify-og.jpg',
    author: { '@type': 'Person', name: 'Braven Chiam', url: 'https://www.chiambucket.com/' },
    publisher: { '@type': 'Person', name: 'Braven Chiam' },
    mainEntityOfPage: lang === 'en' ? URL : 'https://www.chiambucket.com' + localize('/tab5spotify', lang),
    about: c.ld.about,
    ...(lang === 'en' ? {} : { inLanguage: HTML_LANG[lang] }),
  };

  return (
    <main className="art pt t5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticleScrollSpy />

      <header className="art-hero">
        <ArtCover src="/images/covers/tab5spotify-thumb.webp" alt={c.hero.alt} />
        <div className="art-hero-scrim"></div>
        <div className="art-hero-inner hp-section">
          <a className="art-back" href={localize('/#projects', lang)}><BackArrow /> {c.hero.back}</a>
          <div className="art-tags">
            <AiMark project="proj-tab5spotify" lang={lang} />
            <span className="hp-md-tag internship"><i className="hp-m5" aria-hidden="true" />{c.hero.tag}</span>
          </div>
          <h1 className="art-title">{c.hero.title}</h1>
          <p className="art-lead">{c.hero.lead}</p>
          <div className="art-toolrow">
            <span className="hp-key">{c.hero.builtWith}</span>
            <div className="icon-stack">
              <img src="/images/esp-icon.webp" alt="ESP32-P4" width={30} height={30} loading="lazy" decoding="async" />
              <img src="/images/PlatformIO-icon.webp" alt="PlatformIO" width={30} height={30} loading="lazy" decoding="async" />
            </div>
          </div>
          <ArticleLinks
            links={[
              { type: 'github', label: c.hero.links[0], url: REPO },
              { type: 'download', label: c.hero.links[1], url: FLASHDECK },
            ]}
          />
          <p className="pt-meta">{c.hero.meta}</p>
        </div>
      </header>

      <div className="art-body hp-section">
        <aside className="art-rail">
          <div className="art-rail-inner">
            <span className="hp-eyebrow">{c.chapters}</span>
            <nav className="art-chapters article-chapter-wrapper">
              {RAIL.map(([id]) => <a key={id} href={`#${id}`}>{c.rail[id]}</a>)}
            </nav>
          </div>
        </aside>

        <div className="art-content">
          <section id="intro" className="art-section" data-reveal>
            <h2>{c.intro.h}</h2>
            <p>{c.intro.p1}</p>
            <p>{c.intro.p2}</p>
          </section>

          <section id="player" className="art-section" data-reveal>
            <h2>{c.player.h}</h2>
            <Screen name="screen-player" alt={c.player.alt} className="is-player" />
            <p>{c.player.p1}</p>
            <p>{c.player.p2}</p>
          </section>
          <Feature title={c.player.h2} flip media={<Screen name="screen-player-2" alt={c.player.alt2} />}>
            <p>{c.player.p3}</p>
            <p>{c.player.p4}</p>
          </Feature>

          <section id="lyrics" className="art-section" data-reveal>
            <h2>{c.lyrics.h}</h2>
            <p>{c.lyrics.p1}</p>
            <figure className="art-fig t5-styles">
              <Clip name="lyrics-styles" alt={c.lyrics.grid} className="is-wide" />
              <figcaption>{c.lyrics.grid}</figcaption>
            </figure>
            <p>{c.lyrics.p2}</p>
          </section>
          {c.lyrics.styles.map((x, i) => (
            <Feature key={STYLE_CLIPS[i]} title={x.h} flip={i % 2 === 1} media={<Clip name={STYLE_CLIPS[i]} alt={x.alt} />}>
              <p>{x.p}</p>
            </Feature>
          ))}
          <section className="art-section t5-after" data-reveal>
            <p>{c.lyrics.p3}</p>
          </section>

          <section id="need" className="art-section" data-reveal>
            <h2>{c.need.h}</h2>
            <ul className="t5-list">
              {c.need.items.map((x, i) => <li key={i}>{x}</li>)}
            </ul>
          </section>

          <section id="setup" className="art-section" data-reveal>
            <h2>{s.h}</h2>
            <p>{s.p}</p>
            <ol className="pt-steps t5-steps">
              <li>
                <h3>{s.install.h}</h3>
                <p>{s.install.p}</p>
                <FlashdeckEmbed slug="tab5-spotify" title={s.embed} />
              </li>
              <li>
                <h3>{s.wifi.h}</h3>
                <p>{s.wifi.p1}</p>
                <div className="t5-pair">
                  <Screen name="screen-hotspot" alt={s.wifi.screenAlt} />
                  <figure className="t5-shot is-phone"><ArtImg vh={60} sizes="(max-width: 900px) 146px, 220px" src={I + 'setup-phone-wifi.webp'} w={780} h={1087} alt={s.wifi.phoneAlt} /></figure>
                </div>
                <p>{s.wifi.p2}</p>
              </li>
              <li>
                <h3>{s.page.h}</h3>
                <p>{s.page.p}</p>
                <div className="t5-pair">
                  <Screen name="screen-login" alt={s.page.screenAlt} />
                  <figure className="t5-shot"><ArtImg vh={60} src={I + 'setup-page.webp'} w={780} h={1952} alt={s.page.pageAlt} /></figure>
                </div>
              </li>
              <li>
                <h3>{s.app.h}</h3>
                <p>{s.app.p}</p>
                <ol className="t5-sub">
                  {s.app.steps.map((x, i) => <li key={i}>{x}</li>)}
                </ol>
                <figure className="art-fig t5-shot"><ArtImg vh={60} src={I + 'setup-create-app.webp'} w={800} h={290} alt={s.app.formAlt} /></figure>
                <p>{s.app.p2}</p>
              </li>
              <li>
                <h3>{s.login.h}</h3>
                <p>{s.login.p1}</p>
                <figure className="art-fig t5-shot is-phone"><ArtImg vh={60} sizes="(max-width: 900px) 240px, 360px" src={I + 'setup-login.webp'} w={780} h={912} alt={s.login.loginAlt} /></figure>
                <p>{s.login.p2}</p>
                <figure className="art-fig t5-shot is-phone"><ArtImg vh={60} sizes="(max-width: 900px) 240px, 360px" src={I + 'setup-finish.webp'} w={780} h={912} alt={s.login.finishAlt} /></figure>
              </li>
            </ol>
            <p>{s.done}</p>
            <p>{s.again}</p>
            <Screen name="screen-settings" alt={s.settingsAlt} className="is-mid" />
          </section>

          <section id="trouble" className="art-section" data-reveal>
            <h2>{c.trouble.h}</h2>
            <p>{c.trouble.p1}</p>
            <Screen name="screen-premium" alt={c.trouble.premiumAlt} className="is-mid" />
            <p>{c.trouble.p2}</p>
          </section>

          <section id="share" className="art-section" data-reveal>
            <h2>{c.share.h}</h2>
            <p>{c.share.p}</p>
          </section>

          <section id="limits" className="art-section" data-reveal>
            <h2>{c.limits.h}</h2>
            <ul className="t5-list">
              {c.limits.items.map((x, i) => <li key={i}>{x}</li>)}
            </ul>
          </section>
        </div>
      </div>
      <ArticleRecommendations exclude="proj-tab5spotify" lang={lang} />
    </main>
  );
}
