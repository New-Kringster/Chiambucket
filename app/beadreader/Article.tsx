/* The BeadReader article, rendered in any language: the English page (page.tsx) and
   app/[lang]/beadreader/page.tsx both render it. Its words come from ./_copy. */
import ArtImg from '../../components/ArtImg';
import { pic } from '@/lib/pic';
import ArticleScrollSpy from '../../components/ArticleScrollSpy';
import ProjectCover from '../../components/ProjectCover';
import ArticleRecommendations from '../../components/ArticleRecommendations';
import { loadBeadreaderCopy } from './_copy';
import { HTML_LANG, localize, type Lang } from '@/lib/i18n';

export const URL = 'https://www.chiambucket.com/beadreader';
const DEPLOY_URL =
  'https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FNew-Kringster%2FBeadReader&env=SESSION_SECRET,BOOTSTRAP_ADMIN_CODE&envDescription=SESSION_SECRET%20signs%20the%20login%20cookie%3B%20BOOTSTRAP_ADMIN_CODE%20is%20your%20first%20admin%20login%20code&envLink=https%3A%2F%2Fgithub.com%2FNew-Kringster%2FBeadReader%23environment-variables&project-name=beadreader&repository-name=beadreader&integration-ids=oac_VqOgBHqhEoFTPzGkPd7L0iH6';

/* how wide the cover's screens show */
const PAGE = '(max-width: 900px) 105px, 21vw';
/* the chapter rail, by section id */
const RAIL = ['room', 'library', 'together', 'gate', 'books', 'stats', 'instant', 'stack'] as const;

export default async function BeadreaderArticle({ lang }: { lang: Lang }) {
  const c = await loadBeadreaderCopy(lang);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: c.ld.headline,
    description: c.ld.description,
    image: 'https://www.chiambucket.com/images/beadreader-cover.webp',
    author: { '@type': 'Person', name: 'Braven Chiam', url: 'https://www.chiambucket.com/' },
    publisher: { '@type': 'Person', name: 'Braven Chiam' },
    mainEntityOfPage: lang === 'en' ? URL : 'https://www.chiambucket.com' + localize('/beadreader', lang),
    ...(lang === 'en' ? {} : { inLanguage: HTML_LANG[lang] }),
  };

  return (
    <main className="art br-article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticleScrollSpy />

      {/* ── Feature hero ── */}
      <ProjectCover project="beadreader" lang={lang} hero={c.hero}
        jump={{ href: '#together', label: c.together.h }}
        visual={
          <div className="pc-pages">
            <img {...pic('/images/beadreader/contents-dark.webp', PAGE)} width={880} height={1396} alt={c.gate.alt} loading="lazy" />
            <img {...pic('/images/beadreader/reader-paper.webp', PAGE)} width={880} height={1522} alt={c.library.figs[0].alt} fetchPriority="high" />
            <img {...pic('/images/beadreader/stats-overview-light.webp', PAGE)} width={880} height={832} alt={c.stats.figs[0].alt} loading="lazy" />
          </div>
        }
        links={[
          { type: 'github', label: c.hero.links.github, url: 'https://github.com/New-Kringster/BeadReader' },
          { type: 'demo', label: c.hero.links.deploy, url: DEPLOY_URL },
        ]}
      >
        <img src="/images/nextjs-icon.webp" alt="Next.js" width={30} height={30} loading="lazy" decoding="async" />
        <img src="/images/typescript-icon.webp" alt="TypeScript" width={30} height={30} loading="lazy" decoding="async" />
        <img src="/images/supabase-icon.webp" alt="Supabase" width={30} height={30} loading="lazy" decoding="async" />
        <img src="/images/tailwind-icon.webp" alt="Tailwind CSS" width={30} height={30} loading="lazy" decoding="async" />
        <img src="/images/cloudflare-icon.webp" alt="Cloudflare R2" width={30} height={30} loading="lazy" decoding="async" />
      </ProjectCover>

      <style>{`
        .br-article .art-section { scroll-margin-top: 96px; }
        .br-article #room img { width: min(100%, calc(76vh * 880 / 1440)); }
        .br-article #library img { height: auto; max-height: none; width: min(100%, 360px); margin-inline: auto; }
        .br-article #together img { width: 100%; }
        .br-article #gate img { width: min(100%, calc(470px * 880 / 1396)); }
        .br-feature { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); align-items: center; gap: clamp(24px, 4vw, 64px); }
        .br-feature .art-fig, .br-feature .art-fig img { margin: 0 auto; }
        .br-feature .art-fig { width: 100%; }
        .br-feature .art-fig img { max-height: 470px; }
        .br-feature figcaption { line-height: 1.5; }
        .br-feature dl { margin-top: 24px; }
        .br-feature dl > div { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2.15fr); gap: 16px; padding: 14px 0; border-top: 1px solid #fff3; }
        .br-feature dt, .br-feature dd { margin: 0; font: 400 .96rem/1.55 'dmsans', sans-serif; overflow-wrap: anywhere; }
        .br-feature dt { color: #f6e0bb; font-weight: 600; }
        .br-feature dd { color: #d1d5df; }
        @media (max-width: 900px) {
          .br-feature { grid-template-columns: minmax(0, 1fr); gap: 18px; }
          .br-feature .art-fig { max-width: 440px; }
          .br-feature dl { margin-bottom: 0; }
        }
      `}</style>

      {/* ── Body ── */}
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

          <section id="room" className="art-section" data-reveal>
            <h2>{c.room.h}</h2>
            <p>{c.room.p[0]}</p>
            <p>{c.room.p[1]}</p>
            <figure className="art-fig">
              <ArtImg src="/images/beadreader/login-light.webp" w={880} h={1440} alt={c.room.alt} />
              <figcaption>{c.room.caption}</figcaption>
            </figure>
          </section>

          <section id="library" className="art-section" data-reveal>
            <h2>{c.library.h}</h2>
            <p>{c.library.p[0]}</p>
            <p>{c.library.p[1]}</p>
            <div className="art-grid">
              <figure className="art-fig">
                <ArtImg late fit={false} sizes="(max-width: 900px) 240px, 360px" src="/images/beadreader/reader-paper.webp" w={880} h={1522} alt={c.library.figs[0].alt} />
                <figcaption>{c.library.figs[0].caption}</figcaption>
              </figure>
              <figure className="art-fig">
                <ArtImg fit={false} sizes="(max-width: 900px) 240px, 360px" src="/images/beadreader/contents-light.webp" w={880} h={1396} alt={c.library.figs[1].alt} />
                <figcaption>{c.library.figs[1].caption}</figcaption>
              </figure>
            </div>
          </section>

          <section id="together" className="art-section br-feature" data-reveal>
            <div>
              <h2>{c.together.h}</h2>
              <p>{c.together.p[0]}</p>
              <p>{c.together.p[1]}</p>
            </div>
            <figure className="art-fig">
              <ArtImg fit={false} sizes="(max-width: 900px) 100vw, 400px" src="/images/posters/br-online.webp" w={720} h={485} alt={c.together.alt} />
              <figcaption>{c.together.caption}</figcaption>
            </figure>
          </section>

          <section id="gate" className="art-section br-feature" data-reveal>
            <div>
              <h2>{c.gate.h}</h2>
              <p>{c.gate.p}</p>
              <dl>
                {Object.values(c.modes).map(mode => (
                  <div key={mode.label}><dt>{mode.label}</dt><dd>{mode.caption}</dd></div>
                ))}
              </dl>
            </div>
            <figure className="art-fig">
              <ArtImg fit={false} sizes="(max-width: 900px) 200px, 300px" src="/images/beadreader/contents-dark.webp" w={880} h={1396} alt={c.gate.alt} />
              <figcaption>{c.gate.caption}</figcaption>
            </figure>
          </section>

          <section id="books" className="art-section" data-reveal>
            <h2>{c.books.h}</h2>
            <p>{c.books.p[0]}</p>
            <p>{c.books.p[1]}</p>
            <div className="art-grid">
              <figure className="art-fig">
                <ArtImg fit={false} sizes="(max-width: 560px) 100vw, (max-width: 900px) 48vw, 440px" src="/images/beadreader/admin-books-light.webp" w={2080} h={1006} alt={c.books.figs[0].alt} />
                <figcaption>{c.books.figs[0].caption}</figcaption>
              </figure>
              <figure className="art-fig">
                <ArtImg fit={false} sizes="(max-width: 560px) 100vw, (max-width: 900px) 48vw, 440px" src="/images/beadreader/webtoon.webp" w={880} h={1522} alt={c.books.figs[1].alt} />
                <figcaption>{c.books.figs[1].caption}</figcaption>
              </figure>
            </div>
          </section>

          <section id="stats" className="art-section" data-reveal>
            <h2>{c.stats.h}</h2>
            <p>{c.stats.p[0]}</p>
            <p>{c.stats.p[1]}</p>
            <div className="art-grid">
              <figure className="art-fig">
                <ArtImg fit={false} sizes="(max-width: 560px) 100vw, (max-width: 900px) 48vw, 440px" src="/images/beadreader/stats-overview-light.webp" w={880} h={832} alt={c.stats.figs[0].alt} />
                <figcaption>{c.stats.figs[0].caption}</figcaption>
              </figure>
              <figure className="art-fig">
                <ArtImg fit={false} sizes="(max-width: 560px) 100vw, (max-width: 900px) 48vw, 440px" src="/images/beadreader/stats-detail-light.webp" w={880} h={1536} alt={c.stats.figs[1].alt} />
                <figcaption>{c.stats.figs[1].caption}</figcaption>
              </figure>
            </div>
          </section>

          <section id="instant" className="art-section" data-reveal>
            <h2>{c.instant.h}</h2>
            <p>{c.instant.p[0]}</p>
            <p>{c.instant.p[1]}</p>
            <div className="art-grid">
              <figure className="art-fig">
                <ArtImg fit={false} sizes="(max-width: 560px) 100vw, (max-width: 900px) 48vw, 440px" src="/images/beadreader/account-light.webp" w={880} h={1970} alt={c.instant.figs[0].alt} />
                <figcaption>{c.instant.figs[0].caption}</figcaption>
              </figure>
              <figure className="art-fig">
                <ArtImg fit={false} sizes="(max-width: 560px) 100vw, (max-width: 900px) 48vw, 440px" src="/images/beadreader/changelog-light.webp" w={880} h={944} alt={c.instant.figs[1].alt} />
                <figcaption>{c.instant.figs[1].caption}</figcaption>
              </figure>
            </div>
          </section>

          <section id="stack" className="art-section" data-reveal>
            <h2>{c.stack.h}</h2>
            <p>{c.stack.p[0]}</p>
            <p>{c.stack.p[1]}</p>
          </section>

        </div>
      </div>

      <ArticleRecommendations exclude="proj-beadreader" lang={lang} />
    </main>
  );
}
