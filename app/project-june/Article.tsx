/* The Project June article, rendered in any language: the English page (page.tsx) and
   app/[lang]/project-june/page.tsx both render it. Its words come from ./_copy. */
import ArtImg from '../../components/ArtImg';
import Embed from '../../components/Embed';
import { pic } from '@/lib/pic';
import ArticleScrollSpy from '../../components/ArticleScrollSpy';
import ProjectCover from '../../components/ProjectCover';
import ArticleRecommendations from '../../components/ArticleRecommendations';
import LazyVideo from '../../components/LazyVideo';
import CommandLink from './CommandLink';
import { IcGitHub } from '../../components/Icons';
import { loadProjectJuneCopy, type ProjectJuneCopy } from './_copy';
import { HTML_LANG, SITE, localize, type Lang } from '@/lib/i18n';

export const URL = 'https://www.chiambucket.com/project-june';
const REPO = 'https://github.com/New-Kringster/ProjectJune';

const clip = (n: number) => ({
  webm: `/images/ProjJune${n}.webm`,
  mp4: `/images/ProjJune${n}.mp4`,
  poster: `/images/posters/projjune${n}.webp`,
});

/* the chapter rail: section id, and whether it is a sub-chapter */
const RAIL = [
  ['Demo'], ['ProjectJune'], ['OnboardSys'], ['Ultras', 1], ['Laser', 1], ['Gps', 1], ['IMU', 1], ['Lightsensor', 1], ['Dht11', 1],
  ['TechArch'], ['Livestr'], ['ctrlntelm'], ['Software'], ['softD'], ['Driving'],
] as const;

/* the on-board sensor sections: section id, image number and an optional clip number; their words are keyed by id */
const SENSORS: { id: keyof ProjectJuneCopy['sensors']; img: number; vid?: number }[] = [
  { id: 'Ultras', img: 3, vid: 4 }, { id: 'Laser', img: 5, vid: 6 }, { id: 'Gps', img: 7, vid: 8 }, { id: 'IMU', img: 9, vid: 10 },
  { id: 'Lightsensor', img: 11 }, { id: 'Dht11', img: 12 },
];

export default async function ProjectJuneArticle({ lang }: { lang: Lang }) {
  const c = await loadProjectJuneCopy(lang);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: c.ld.headline,
    description: c.meta.description,
    image: 'https://www.chiambucket.com/images/ProjJuneBanner1.webp',
    author: { '@type': 'Person', name: 'Braven Chiam', url: 'https://www.chiambucket.com/' },
    publisher: { '@type': 'Person', name: 'Braven Chiam' },
    mainEntityOfPage: lang === 'en' ? URL : SITE + localize('/project-june', lang),
    ...(lang === 'en' ? {} : { inLanguage: HTML_LANG[lang] }),
  };

  return (
    <main className="art pj-article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticleScrollSpy />

      {/* ── Feature hero ── */}
      <ProjectCover project="june" lang={lang} hero={c.hero}
        jump={{ href: '#Livestr', label: c.hero.action }}
        visual={
          <img {...pic('/images/home/june-night.webp', '(max-width: 900px) 100vw, 77vw')} alt={c.hero.alt} fetchPriority="high" />
        }
        links={[
          { type: 'github', label: c.hero.links[0], url: REPO },
          { type: 'video', label: c.hero.links[1], url: 'https://youtu.be/MnkJsx-nwoE' },
        ]}
      >
        <img src="/images/ps-pf-icon.webp" alt="Photoshop" width={30} height={30} loading="lazy" decoding="async" />
        <img src="/images/vscode-icon.webp" alt="VS Code" width={30} height={30} loading="lazy" decoding="async" />
        <img src="/images/onshape-icon.webp" alt="Onshape" width={30} height={30} loading="lazy" decoding="async" />
        <img src="/images/Kicad-icon.webp" alt="KiCAD" width={30} height={30} loading="lazy" decoding="async" />
        <img src="/images/esp-icon.webp" alt="ESP32" width={30} height={30} loading="lazy" decoding="async" />
        <img src="/images/PlatformIO-icon.webp" alt="PlatformIO" width={30} height={30} loading="lazy" decoding="async" />
      </ProjectCover>

      {/* ── Body ── */}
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
          <section id="Demo" className="art-section" data-reveal>
            <h2>{c.demo.h}</h2>
            <div className="art-video">
              <Embed src="https://www.youtube.com/embed/MnkJsx-nwoE?si=NvIvJadJ0R4rWWwO" poster="/images/posters/yt-june.webp" title={c.demo.video} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
            </div>
          </section>

          <section id="ProjectJune" className="art-section" data-reveal>
            <h2>{c.overview.h}</h2>
            <p>{c.overview.p}</p>
            <figure className="art-fig">
              <ArtImg src="/images/ProjJune1.webp" w={4608} h={3072} alt={c.overview.alt} />
              <figcaption>{c.overview.caption}</figcaption>
            </figure>
          </section>

          <section id="OnboardSys" className="art-section" data-reveal>
            <h2>{c.onboard.h}</h2>
            <p>{c.onboard.p}</p>
            <ArtImg late src="/images/ProjJune2.webp" w={3520} h={6960} alt={c.onboard.alt} />
          </section>

          {SENSORS.map(({ id, img, vid }) => {
            const w = c.sensors[id];
            return (
              <section key={id} id={id} className="art-section" data-reveal>
                <h2>{w.h}</h2>
                <p>{w.p}</p>
                <ArtImg src={`/images/ProjJune${img}.webp`} w={3520} h={1012} alt={w.alt} />
                {vid !== undefined && <LazyVideo {...clip(vid)} className="pj-sensor-clip" />}
              </section>
            );
          })}

          <section id="TechArch" className="art-section" data-reveal>
            <h2>{c.arch.h}</h2>
            <p>{c.arch.p}</p>
            <ArtImg src="/images/ProjJuneArchi.webp" w={3840} h={2160} alt={c.arch.alt} />
          </section>

          <section id="Livestr" className="art-section" data-reveal>
            <h2>{c.video.h}</h2>
            <p>{c.video.p1}</p>
            <p>{c.video.p2}</p>
            <CommandLink t={c.console} />
            <ArtImg src="/images/ProjJune13.webp" w={3520} h={4948} alt={c.video.systemAlt} />
            <ArtImg src="/images/ProjJune16.webp" w={3520} h={1736} alt={c.video.routingAlt} />
          </section>

          <section id="ctrlntelm" className="art-section" data-reveal>
            <h2>{c.control.h}</h2>
            <p>{c.control.p1}</p>
            <ArtImg src="/images/ProjJune14.webp" w={3520} h={2160} alt={c.control.alt1} />
            <h3>{c.control.packetsH}</h3>
            <p>{c.control.p2}</p>
            <ArtImg src="/images/ProjJune15.webp" w={3520} h={632} alt={c.control.alt2} />
          </section>

          <section id="Software" className="art-section" data-reveal>
            <h2>{c.software.h}</h2>
            <p>{c.software.p}</p>
            <ArtImg src="/images/ProjJune17.webp" w={3520} h={1580} alt={c.software.alts[0]} />
            <ArtImg src="/images/ProjJune18.webp" w={3520} h={1752} alt={c.software.alts[1]} />
          </section>

          <section id="softD" className="art-section" data-reveal>
            <h2>{c.design.h}</h2>
            <p>{c.design.p}</p>
            <div className="art-embed">
              <Embed src="https://embed.figma.com/design/mcnJbSAA9XGrY8XuUzH60Y/Project-June?node-id=0-1&embed-host=share" title={c.design.embed} loading="lazy" allowFullScreen />
            </div>
            <h3>{c.design.splineH}</h3>
            <p>{c.design.splineP}</p>
            <figure className="art-fig">
              <ArtImg src="/images/ProjJune19.webp" w={3607} h={2098} alt={c.design.modelAlt} />
              <figcaption>{c.design.modelCaption}</figcaption>
            </figure>
            <figure className="art-fig">
              <LazyVideo {...clip(20)} />
              <figcaption>{c.design.viewCaption}</figcaption>
            </figure>
          </section>

          <section id="Driving" className="art-section" data-reveal>
            <h2>{c.driving.h}</h2>
            <p>{c.driving.p}</p>
            <LazyVideo {...clip(21)} />
            <div className="art-repo">
              <div className="art-repo-text">
                <strong>{c.driving.repo.title}</strong>
                <span>{c.driving.repo.text}</span>
              </div>
              <a className="hp-btn" href={REPO} target="_blank" rel="noopener"><IcGitHub /> {c.driving.repo.button}</a>
            </div>
          </section>

        </div>
      </div>
      <ArticleRecommendations exclude="proj-june" lang={lang} />
    </main>
  );
}
