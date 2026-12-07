/* The Captain Spotify article, rendered in any language: the English page (page.tsx) and
   app/[lang]/captainspotify/page.tsx both render it. Its words come from ./_copy. */
import ArticleScrollSpy from '../../components/ArticleScrollSpy';
import AiMark from '../../components/AiMark';
import ArticleLinks from '../../components/ArticleLinks';
import ArticleRecommendations from '../../components/ArticleRecommendations';
import FlashdeckEmbed from '../../components/FlashdeckEmbed';
import LazyVideo from '../../components/LazyVideo';
import CaptainTry from './CaptainTry';
import { loadCaptainSpotifyCopy } from './_copy';
import { HTML_LANG, localize, type Lang } from '@/lib/i18n';
import '../pantry/pantry.css';
import './captainspotify.css';

export const URL = 'https://www.chiambucket.com/captainspotify';

const BackArrow = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const I = '/images/captainspotify/';
const V = '/videos/captainspotify/';
const REPO = 'https://github.com/New-Kringster/CaptainSpotify';
const FLASHDECK = 'https://flashdeck.shebang.pro/captain-spotify';
/* the song in every clip on this page, as Spotify's own player */
const SONG = 'https://open.spotify.com/embed/track/0UOG0zUn7t8m8QcxfzR7AH?utm_source=generator';
const BURNER = 'https://burner.m5stack.com/ZD57G5';
/* the chapter rail: section id, and whether it is a sub-chapter */
const RAIL = [['intro'], ['turn'], ['album', 1], ['queue', 1], ['lyrics', 1], ['need'], ['setup'], ['limits']] as const;

/* one of the device's own screen recordings, square, looping while on screen */
function Screen({ name, alt }: { name: string; alt: string }) {
  return (
    <figure className="cs-screen" role="img" aria-label={alt}>
      <LazyVideo webm={V + name + '.webm'} mp4={V + name + '.mp4'} poster={V + name + '.webp'} />
    </figure>
  );
}

function Feature({ id, title, children, media, flip }: { id: string; title: string; children: React.ReactNode; media: React.ReactNode; flip?: boolean }) {
  return (
    <section id={id} className={`art-section pt-feat cs-feat${flip ? ' flip' : ''}`} data-reveal>
      <div className="pt-feat-media">{media}</div>
      <div className="pt-feat-copy"><h3>{title}</h3>{children}</div>
    </section>
  );
}

export default async function CaptainSpotifyArticle({ lang }: { lang: Lang }) {
  const c = await loadCaptainSpotifyCopy(lang);
  const s = c.setup;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: c.ld.headline,
    description: c.meta.description,
    image: 'https://www.chiambucket.com/images/captainspotify-og.jpg',
    author: { '@type': 'Person', name: 'Braven Chiam', url: 'https://www.chiambucket.com/' },
    publisher: { '@type': 'Person', name: 'Braven Chiam' },
    mainEntityOfPage: lang === 'en' ? URL : 'https://www.chiambucket.com' + localize('/captainspotify', lang),
    about: c.ld.about,
    ...(lang === 'en' ? {} : { inLanguage: HTML_LANG[lang] }),
  };

  return (
    <main className="art pt cs">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticleScrollSpy />

      <header className="art-hero">
        <div className="art-hero-bg"><img src={I + 'photo-desk.webp'} alt={c.hero.alt} /></div>
        <div className="art-hero-scrim"></div>
        <div className="art-hero-inner hp-section">
          <a className="art-back" href={localize('/#projects', lang)}><BackArrow /> {c.hero.back}</a>
          <div className="art-tags">
            <AiMark project="proj-spotify" />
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
          <ArticleLinks
            links={[
              { type: 'github', label: c.hero.links[0], url: REPO },
              { type: 'download', label: c.hero.links[1], url: FLASHDECK },
              { type: 'download', label: c.hero.links[2], url: BURNER, img: '/images/m5burner.png' },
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
              {RAIL.map(([id, sub]) => <a key={id} href={`#${id}`} className={sub ? 'sub' : undefined}>{c.rail[id]}</a>)}
            </nav>
          </div>
        </aside>

        <div className="art-content">
          <section id="intro" className="art-section" data-reveal>
            <h2>{c.intro.h}</h2>
            <p>{c.intro.p1}</p>
            <p>{c.intro.p2}</p>
            <p className="cs-song">{c.intro.song}</p>
            <iframe className="cs-spotify" src={SONG} title={c.intro.songTitle} loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowFullScreen data-no-zoom />
          </section>

          <section id="turn" className="art-section" data-reveal>
            <h2>{c.turn.h}</h2>
            <p>{c.turn.p}</p>
            <CaptainTry lang={lang} title={c.dial.title} />
            <p className="pt-note">{c.dial.credit}</p>
          </section>

          <Feature id="album" title={c.album.h} media={<Screen name="album" alt={c.album.alt} />}>
            <p>{c.album.p1}</p>
            <p>{c.album.p2}</p>
          </Feature>

          <Feature id="queue" title={c.queue.h} flip media={<Screen name="queue" alt={c.queue.alt} />}>
            <p>{c.queue.p1}</p>
            <p>{c.queue.p2}</p>
          </Feature>
          <figure className="art-fig cs-live" data-reveal>
            <LazyVideo webm={V + 'queue-live.webm'} mp4={V + 'queue-live.mp4'} poster={V + 'queue-live.webp'} />
            <figcaption>{c.queue.live}</figcaption>
          </figure>

          <Feature id="lyrics" title={c.lyrics.h} media={<Screen name="lyrics" alt={c.lyrics.alt} />}>
            <p>{c.lyrics.p1}</p>
            <p>{c.lyrics.p2}</p>
          </Feature>
          <section className="art-section cs-after" data-reveal>
            <p>{c.lyrics.p3}</p>
            <figure className="art-fig cs-live">
              <LazyVideo webm={V + 'lyrics-live.webm'} mp4={V + 'lyrics-live.mp4'} poster={V + 'lyrics-live.webp'} />
              <figcaption>{c.lyrics.live}</figcaption>
            </figure>
            <p>{c.lyrics.p4}</p>
          </section>

          <section id="need" className="art-section" data-reveal>
            <h2>{c.need.h}</h2>
            <ul className="pt-parts cs-need">
              {c.need.items.map((x, i) => <li key={i}>{x}</li>)}
            </ul>
          </section>

          <section id="setup" className="art-section" data-reveal>
            <h2>{s.h}</h2>
            <p>{s.p}</p>
            <ol className="pt-steps cs-steps">
              <li>
                <h3>{s.install.h}</h3>
                <p>{s.install.p}</p>
                <FlashdeckEmbed slug="captain-spotify" title={s.embed} />
              </li>
              <li>
                <h3>{s.wifi.h}</h3>
                <p>{s.wifi.p1}</p>
                <div className="cs-pair">
                  <figure className="cs-shot is-device"><img src={I + 'screen-hotspot.webp'} alt={s.wifi.screenAlt} loading="lazy" /></figure>
                  <figure className="cs-shot is-phone"><img src={I + 'setup-phone-wifi.webp'} alt={s.wifi.phoneAlt} loading="lazy" /></figure>
                </div>
                <p>{s.wifi.p2}</p>
              </li>
              <li>
                <h3>{s.page.h}</h3>
                <p>{s.page.p}</p>
                <div className="cs-pair">
                  <figure className="cs-shot is-photo"><img src={I + 'photo-login-qr.webp'} alt={s.page.photoAlt} loading="lazy" /></figure>
                  <figure className="cs-shot"><img src={I + 'setup-page.webp'} alt={s.page.pageAlt} loading="lazy" /></figure>
                </div>
              </li>
              <li>
                <h3>{s.app.h}</h3>
                <p>{s.app.p}</p>
                <ol className="cs-sub">
                  {s.app.steps.map((x, i) => <li key={i}>{x}</li>)}
                </ol>
                <figure className="art-fig cs-shot"><img src={I + 'setup-create-app.webp'} alt={s.app.formAlt} loading="lazy" /></figure>
                <p>{s.app.p2}</p>
                <figure className="art-fig cs-shot"><img src={I + 'setup-client-id.webp'} alt={s.app.idAlt} loading="lazy" /></figure>
              </li>
              <li>
                <h3>{s.login.h}</h3>
                <p>{s.login.p1}</p>
                <figure className="art-fig cs-shot"><img src={I + 'setup-login.webp'} alt={s.login.loginAlt} loading="lazy" /></figure>
                <p>{s.login.p2}</p>
                <figure className="art-fig cs-shot"><img src={I + 'setup-agree.webp'} alt={s.login.agreeAlt} loading="lazy" /></figure>
                <p>{s.login.p3}</p>
                <figure className="art-fig cs-shot"><img src={I + 'setup-address.webp'} alt={s.login.addressAlt} loading="lazy" /></figure>
                <p>{s.login.p4}</p>
                <figure className="art-fig cs-shot"><img src={I + 'setup-finish.webp'} alt={s.login.finishAlt} loading="lazy" /></figure>
              </li>
            </ol>
            <p>{s.done}</p>
            <p>{s.again}</p>
          </section>

          <section id="limits" className="art-section" data-reveal>
            <h2>{c.limits.h}</h2>
            <ul className="pt-parts cs-need">
              {c.limits.items.map((x, i) => <li key={i}>{x}</li>)}
            </ul>
            <figure className="art-fig cs-closing"><img src={I + 'photo-hero.webp'} alt={c.limits.photoAlt} loading="lazy" /></figure>
          </section>
        </div>
      </div>
      <ArticleRecommendations exclude="proj-spotify" />
    </main>
  );
}
