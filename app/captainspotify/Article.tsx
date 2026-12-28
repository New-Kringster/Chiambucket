/* The Captain Spotify article, rendered in any language: the English page (page.tsx) and
   app/[lang]/captainspotify/page.tsx both render it. Its words come from ./_copy. */
import ArtImg from '../../components/ArtImg';
import ArtCover from '../../components/ArtCover';
import Embed from '../../components/Embed';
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
        <ArtCover src={I + 'photo-desk.webp'} alt={c.hero.alt} />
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
              <img src="/images/esp-icon.webp" alt="ESP32-S3" width={30} height={30} loading="lazy" decoding="async" />
              <img src="/images/PlatformIO-icon.webp" alt="PlatformIO" width={30} height={30} loading="lazy" decoding="async" />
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
            <Embed className="cs-spotify" src={SONG} title={c.intro.songTitle} loading="lazy"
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
                  <figure className="cs-shot is-device"><ArtImg fit={false} sizes="(max-width: 900px) 170px, 260px" src={I + 'screen-hotspot.webp'} w={480} h={480} alt={s.wifi.screenAlt} /></figure>
                  <figure className="cs-shot is-phone"><ArtImg fit={false} sizes="(max-width: 900px) 146px, 220px" src={I + 'setup-phone-wifi.webp'} w={700} h={1521} alt={s.wifi.phoneAlt} /></figure>
                </div>
                <p>{s.wifi.p2}</p>
              </li>
              <li>
                <h3>{s.page.h}</h3>
                <p>{s.page.p}</p>
                <div className="cs-pair">
                  <figure className="cs-shot is-photo"><ArtImg fit={false} sizes="(max-width: 900px) 170px, 260px" src={I + 'photo-login-qr.webp'} w={900} h={1200} alt={s.page.photoAlt} /></figure>
                  <figure className="cs-shot"><ArtImg fit={false} sizes="(max-width: 900px) 100vw, 303px" src={I + 'setup-page.webp'} w={850} h={953} alt={s.page.pageAlt} /></figure>
                </div>
              </li>
              <li>
                <h3>{s.app.h}</h3>
                <p>{s.app.p}</p>
                <ol className="cs-sub">
                  {s.app.steps.map((x, i) => <li key={i}>{x}</li>)}
                </ol>
                <figure className="art-fig cs-shot"><ArtImg vh={60} src={I + 'setup-create-app.webp'} w={1400} h={852} alt={s.app.formAlt} /></figure>
                <p>{s.app.p2}</p>
                <figure className="art-fig cs-shot"><ArtImg vh={60} src={I + 'setup-client-id.webp'} w={1400} h={852} alt={s.app.idAlt} /></figure>
              </li>
              <li>
                <h3>{s.login.h}</h3>
                <p>{s.login.p1}</p>
                <figure className="art-fig cs-shot"><ArtImg vh={60} src={I + 'setup-login.webp'} w={683} h={1387} alt={s.login.loginAlt} /></figure>
                <p>{s.login.p2}</p>
                <figure className="art-fig cs-shot"><ArtImg vh={60} src={I + 'setup-agree.webp'} w={695} h={1121} alt={s.login.agreeAlt} /></figure>
                <p>{s.login.p3}</p>
                <figure className="art-fig cs-shot"><ArtImg vh={60} src={I + 'setup-address.webp'} w={1926} h={148} alt={s.login.addressAlt} /></figure>
                <p>{s.login.p4}</p>
                <figure className="art-fig cs-shot"><ArtImg vh={60} src={I + 'setup-finish.webp'} w={646} h={1374} alt={s.login.finishAlt} /></figure>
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
            <figure className="art-fig cs-closing"><ArtImg fit={false} sizes="(max-width: 900px) 100vw, 760px" src={I + 'photo-hero.webp'} w={1600} h={1200} alt={c.limits.photoAlt} /></figure>
          </section>
        </div>
      </div>
      <ArticleRecommendations exclude="proj-spotify" lang={lang} />
    </main>
  );
}
