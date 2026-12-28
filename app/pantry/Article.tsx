/* The Pantry Expiry Tracker article, rendered in any language: the English page (page.tsx) and
   app/[lang]/pantry/page.tsx both render it. Its words come from ./_copy. */
import ArtImg from '../../components/ArtImg';
import ArticleScrollSpy from '../../components/ArticleScrollSpy';
import ProjectCover, { HardwarePlate } from '../../components/ProjectCover';
import ArticleRecommendations from '../../components/ArticleRecommendations';
import FlashdeckEmbed from '../../components/FlashdeckEmbed';
import LazyVideo from '../../components/LazyVideo';
import { Screen } from './Core';
import DemoVideo from './DemoVideo';
import PantrySim from './PantrySim';
import { loadPantryCopy } from './_copy';
import { HTML_LANG, localize, type Lang } from '@/lib/i18n';
import './pantry.css';

export const URL = 'https://www.chiambucket.com/pantry';

const I = '/images/pantry/';
const REPO = 'https://github.com/New-Kringster/Pantry_tracker_code';
const FLASHDECK = 'https://flashdeck.shebang.pro/pantry';
const V = '/videos/pantry/';
/* the chapter rail: section id, and whether it is a sub-chapter */
const RAIL = [['demo'], ['try'], ['features'], ['scan', 1], ['first', 1], ['again', 1], ['swipe', 1], ['pantries', 1], ['control', 1], ['web', 1], ['ha', 1], ['how'], ['hardware'], ['setup']] as const;
const MOMENTS = [0, 45, 69, 78]; // the demo's moments, in seconds
const SHOP = ['https://shop.m5stack.com/products/m5stack-cores3-se-iot-controller-w-o-battery-bottom', 'https://shop.m5stack.com/products/qr-code-scanner-module-13-2'];

/* One feature: the screen (and sometimes a clip of it in the hand) beside a few words. */
function Feature({ id, title, children, media, flip }: { id: string; title: string; children: React.ReactNode; media: React.ReactNode; flip?: boolean }) {
  return (
    <section id={id} className={`art-section pt-feat${flip ? ' flip' : ''}`} data-reveal>
      <div className="pt-feat-media">{media}</div>
      <div className="pt-feat-copy"><h3>{title}</h3>{children}</div>
    </section>
  );
}

export default async function PantryArticle({ lang }: { lang: Lang }) {
  const c = await loadPantryCopy(lang);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: c.ld.headline,
    description: c.meta.description,
    image: 'https://www.chiambucket.com/images/pantry-pf-context.webp',
    author: { '@type': 'Person', name: 'Braven Chiam', url: 'https://www.chiambucket.com/' },
    publisher: { '@type': 'Person', name: 'Braven Chiam' },
    mainEntityOfPage: lang === 'en' ? URL : 'https://www.chiambucket.com' + localize('/pantry', lang),
    about: c.ld.about,
    ...(lang === 'en' ? {} : { inLanguage: HTML_LANG[lang] }),
  };
  const s = c.setup;

  return (
    <main className="art pt">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticleScrollSpy />

      <ProjectCover project="pantry" lang={lang} hero={c.hero}
        jump={{ href: '#try', label: c.hero.action }}
        visual={
          <HardwarePlate device="pantry" parts={c.hardware.parts} alt={c.hero.alt} />
        }
        links={[
          { type: 'github', label: c.hero.links[0], url: REPO },
          { type: 'download', label: c.hero.links[1], url: FLASHDECK },
          { type: 'download', label: c.hero.links[2], url: REPO + '/releases/latest' },
        ]}
      >
        <img src="/images/esp-icon.webp" alt="ESP32-S3" width={30} height={30} loading="lazy" decoding="async" />
        <img src="/images/PlatformIO-icon.webp" alt="PlatformIO" width={30} height={30} loading="lazy" decoding="async" />
        <img src="/images/python-icon.webp" alt="Python" width={30} height={30} loading="lazy" decoding="async" />
        <img src="/images/docker-icon.webp" alt="Docker" width={30} height={30} loading="lazy" decoding="async" />
        <img src="/images/mosquitto-icon.svg" alt="Mosquitto MQTT" width={30} height={30} loading="lazy" decoding="async" />
      </ProjectCover>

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
            <PantrySim t={c.sim} />
            <p className="pt-note">{c.try.note}</p>
          </section>

          <section id="features" className="art-section" data-reveal>
            <h2>{c.features.h}</h2>
            <p>{c.features.p}</p>
          </section>

          <Feature id="scan" title={c.scan.h}
            media={<div className="pt-duo"><LazyVideo webm={V + 'scan.webm'} mp4={V + 'scan.mp4'} poster={V + 'scan.webp'} className="pt-clip" /><Screen src={I + 'screen-expiry-picker.webp'} alt={c.scan.alt} /></div>}>
            <p>{c.scan.p1}</p>
            <p>{c.scan.p2}</p>
          </Feature>

          <Feature id="first" title={c.first.h} flip
            media={<Screen src={I + 'screen-home.webp'} alt={c.first.alt} />}>
            <p>{c.first.p}</p>
          </Feature>

          <Feature id="again" title={c.again.h}
            media={<Screen src={I + 'screen-item-detail.webp'} alt={c.again.alt} />}>
            <p>{c.again.p}</p>
          </Feature>

          <Feature id="swipe" title={c.swipe.h} flip
            media={<div className="pt-duo"><LazyVideo webm={V + 'swipe.webm'} mp4={V + 'swipe.mp4'} poster={V + 'swipe.webp'} className="pt-clip" /><Screen src={I + 'screen-swipe-delete.webp'} alt={c.swipe.alt} /></div>}>
            <p>{c.swipe.p}</p>
          </Feature>

          <Feature id="pantries" title={c.pantries.h}
            media={<Screen src={I + 'screen-pantry-menu.webp'} alt={c.pantries.alt} />}>
            <p>{c.pantries.p}</p>
          </Feature>

          <Feature id="control" title={c.control.h} flip
            media={<Screen src={I + 'screen-control-centre.webp'} alt={c.control.alt} />}>
            <p>{c.control.p}</p>
          </Feature>

          <section id="web" className="art-section" data-reveal>
            <h3>{c.web.h}</h3>
            <p>{c.web.p}</p>
            <figure className="art-fig">
              <ArtImg src={I + 'web-list.webp'} w={1640} h={1310} alt={c.web.alt} />
              <figcaption>{c.web.caption}</figcaption>
            </figure>
          </section>

          <section id="ha" className="art-section" data-reveal>
            <h3>{c.ha.h}</h3>
            <p>{c.ha.p}</p>
            <figure className="art-fig">
              <ArtImg src={I + 'ha-devices.webp'} w={1274} h={340} alt={c.ha.alt} />
              <figcaption>{c.ha.caption}</figcaption>
            </figure>
          </section>

          <section id="how" className="art-section" data-reveal>
            <h2>{c.how.h}</h2>
            <p>{c.how.p}</p>
            <figure className="art-fig">
              <ArtImg src={I + 'diagram-system-overview.webp'} w={1800} h={948} alt={c.how.overviewAlt} />
              <figcaption>{c.how.overviewCaption}</figcaption>
            </figure>
            <figure className="art-fig">
              <ArtImg src={I + 'diagram-scan-flow.webp'} w={1600} h={1261} alt={c.how.flowAlt} />
              <figcaption>{c.how.flowCaption}</figcaption>
            </figure>
          </section>

          <section id="hardware" className="art-section" data-reveal>
            <h2>{c.hardware.h}</h2>
            <div className="pt-hw">
              <ul className="pt-parts">
                {c.hardware.parts.map((x, i) => (
                  <li key={i}>{SHOP[i] ? <a href={SHOP[i]} target="_blank" rel="noopener"><b>{x.b}</b></a> : <b>{x.b}</b>}<span>{x.s}</span></li>
                ))}
              </ul>
              <figure className="pt-fridge">
                <ArtImg fit={false} sizes="(max-width: 900px) 200px, 340px" src={I + 'fridge.webp'} w={1400} h={1867} alt={c.hardware.fridgeAlt} />
                <figcaption>{c.hardware.fridgeCaption}</figcaption>
              </figure>
            </div>
            <p>{c.hardware.p}</p>
          </section>

          <section id="setup" className="art-section" data-reveal>
            <h2>{s.h}</h2>
            <p>{s.p}</p>
            <ol className="pt-steps">
              <li>
                <p>{s.steps[0]}</p>
                <figure className="art-fig"><ArtImg src={I + 'diagram-hardware-setup.webp'} w={1800} h={982} alt={s.hardwareAlt} /></figure>
              </li>
              <li>
                <p>{s.steps[1]}</p>
                <FlashdeckEmbed slug="pantry" title={s.embed} />
              </li>
              <li><p>{s.steps[2]}</p></li>
              <li>
                <p>{s.steps[3]}</p>
                <figure className="art-fig"><ArtImg src={I + 'diagram-first-boot.webp'} w={1800} h={862} alt={s.bootAlt} /></figure>
              </li>
              <li>
                <p>{s.steps[4]}</p>
                <figure className="pt-code"><ArtImg fit={false} sizes="(max-width: 900px) 160px, 240px" src={I + 'serial-mode-code.webp'} w={533} h={420} alt={s.codeAlt} /></figure>
              </li>
              <li><p>{s.steps[5]}</p></li>
              <li><p>{s.steps[6]}</p></li>
            </ol>
            <p>{s.repo}</p>
            <p className="pt-note">{s.note}</p>
          </section>
        </div>
      </div>
      <ArticleRecommendations exclude="proj-pantry" lang={lang} />
    </main>
  );
}
