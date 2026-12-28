'use client';
/* Project cards for the homepage story: the full-screen flagship card, the
   project gallery (each card with its summary clip) and the What I do bento. */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import AiMark from '../../components/AiMark';
import InfoModal, { type InfoItem } from '../../components/InfoModal';
import LazyVideo from '../../components/LazyVideo';
import ProjectReel, { REEL_SRC } from '../../components/ProjectReel';
import { IcRead, IcPlay, IcGitHub, IcOut } from '../../components/Icons';
import { fill } from '@/lib/fill';
import { pic } from '@/lib/pic';
import { localize } from '@/lib/i18n';
import { useLang } from '@/lib/useLang';
import { PROJECTS, TILES, type Flagship, type Project, type ProjectType, type Tile } from './content';
import { useHomeCopy } from './copyContext';
import type { HomeCopy } from './_copy';

const extraIcon = { play: <IcPlay />, github: <IcGitHub />, report: <IcOut /> };

/* The tier marks the old homepage used (.hp-pf-crown, .hp-pf-star): a crown
   for the flagship, a star for highlighted builds. */
export const Crown = () => <svg className="hs-tier-ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2.4 18.2h19.2l-1.5-9.4-5.4 3.9L12 4.8 9.3 12.7 3.9 8.8z" /></svg>;
export const Star = () => <svg className="hs-tier-ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.05 6.6.78-4.87 4.5 1.28 6.52L12 17.9 6.09 20.85l1.28-6.52L2.5 9.33l6.6-.78z" /></svg>;

/** A flagship project as a full-screen card: a frame round the screen, the
    picture in a band across the top (the project's own art on black, so it
    meets the card with no edge), then the copy across the card's full inner
    width: the badge with the AI-use mark at the right edge, the title beside
    the lead, the facts, and the tools beside the actions. `slot` lets the
    OCR card leave its picture band to the live 3D reader. */
export function FlagCard({ p, variant, slot }: { p: Flagship; variant: 'ocr' | 'june' | 'pip'; slot?: ReactNode }) {
  const c = useHomeCopy();
  const lang = useLang();
  // the card's words: its title from the gallery copy, the rest from its flagship copy
  const name = c.projects[p.id].title;
  const f: HomeCopy['flagships'][keyof HomeCopy['flagships']] & { extra?: string } = c.flagships[p.id];
  return (
    <article className={`hs-fc is-${variant}`} aria-label={fill(c.card.label, { name, badge: f.badge })}>
      <div className="hs-fc-frame" aria-hidden="true" />
      <div className="hs-fc-media">
        {slot ?? <img {...pic(p.poster, '(max-width: 900px) 100vw, 60vw')} alt={f.posterAlt} loading="lazy" />}
      </div>
      <div className="hs-fc-body">
        <div className="hs-fc-top">
          <AiMark project={p.id} className="hs-fc-ai" lang={lang} />
          <span className={`hs-fc-badge${p.gold ? ' is-gold' : ''}`}>{p.gold ? <Crown /> : <Star />}{f.badge}</span>
        </div>
        <div className="hs-fc-head">
          <h3 className="hs-fc-title">{name}</h3>
          <p className="hs-fc-kind">{f.kind}</p>
        </div>
        <p className="hs-fc-lead">{f.lead}</p>
        <dl className="hs-fc-stats">
          {f.stats.map((s) => <div key={s.l}><dt>{s.v}</dt><dd>{s.l}</dd></div>)}
        </dl>
        <div className="hs-fc-foot">
          <div className="hs-fc-tools" aria-label={c.card.tools}>
            {p.tools.map((t) => <img key={t.src} src={t.src} alt={t.alt} title={t.alt} loading="lazy" />)}
            {slot && <img className="hs-fc-poster" {...pic(p.poster, '120px')} alt={f.posterAlt} loading="lazy" />}
          </div>
          <div className="hs-btns">
            <a className="hs-btn is-primary" href={localize(p.read, lang)}><IcRead /> {c.card.read}</a>
            {p.extra && <a className="hs-btn" href={p.extra.url} target="_blank" rel="noopener">{extraIcon[p.extra.kind]} {f.extra}</a>}
          </div>
        </div>
      </div>
    </article>
  );
}

/* ── The project gallery ──
   Cards are sized by tier: the flagship across the whole row, highlights two
   to a row, everything else three to a row (a six-column grid). An odd
   highlight left over takes two thirds of a row beside the first ordinary
   card, so no row is left with a hole. */
type Size = 'xl' | 'lg' | 'md' | 'sm';
function bySize(list: Project[]): { p: Project; size: Size; pair?: boolean }[] {
  const flag = list.filter((p) => p.flagship);
  const hl = list.filter((p) => !p.flagship && p.highlight);
  const rest = list.filter((p) => !p.flagship && !p.highlight);
  const odd = hl.length % 2 === 1 && rest.length > 0;
  return [
    ...flag.map((p) => ({ p, size: 'xl' as Size })),
    ...hl.map((p, i) => ({ p, size: (odd && i === hl.length - 1 ? 'md' : 'lg') as Size })),
    // the ordinary card beside an odd highlight is as tall as it, so its picture grows to fill
    ...rest.map((p, i) => ({ p, size: 'sm' as Size, pair: odd && i === 0 })),
  ];
}

/** how wide each card's picture is shown, for its srcset; on phones the small cards without a clip are rows with a small picture */
const thumbSize = (size: Size, clip: boolean) => {
  const wide = { xl: '1300px', lg: '640px', md: '860px', sm: '420px' }[size];
  return size === 'sm' && !clip ? `(max-width: 600px) 34vw, ${wide}` : `(max-width: 900px) 100vw, ${wide}`;
};

export function ProjectGallery() {
  const { gallery: g, projects: words } = useHomeCopy();
  const lang = useLang();
  const [filter, setFilter] = useState<'all' | ProjectType>('all');
  const shown = bySize(PROJECTS.filter((p) => filter === 'all' || p.type === filter));
  /* Each card rises in once, the first time it comes into view. The observer
     is set up again for every filter, so cards a filter brings up are never
     left hidden (a page-wide scroll batch used to miss them). */
  const grid = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const cards = Array.from(grid.current?.querySelectorAll<HTMLElement>('.hs-pc:not(.is-in)') ?? []);
    if (!cards.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      cards.forEach((c) => c.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      let k = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.style.setProperty('--rise-d', `${k++ * 70}ms`);
        el.classList.add('is-in');
        io.unobserve(el);
        setTimeout(() => el.style.removeProperty('--rise-d'), 1200);
      }
    }, { rootMargin: '0px 0px -6% 0px' });
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [filter]);
  return (
    <>
      <div className="hs-pg-filters" role="group" aria-label={g.filters}>
        {(['all', 'personal', 'school', 'internship'] as const).map((f) => (
          <button key={f} type="button" className={filter === f ? 'is-on' : ''} aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f === 'all' ? g.all : g.types[f]}
            {f === 'internship' && <i className="hs-m5" role="img" aria-label={g.atM5} />}
          </button>
        ))}
      </div>
      <ul className="hs-pg" ref={grid}>
        {shown.map(({ p, size, pair }, i) => (
          <li key={p.id} data-reel-host className={`hs-pc is-${size}${pair ? ' is-pair' : ''}${REEL_SRC[p.id] ? ' has-reel' : ''}${p.url ? '' : ' is-soon'}`} style={{ '--i': i } as CSSProperties}>
            <div className="hs-pc-thumb">
              <img {...pic(p.img, thumbSize(size, !!REEL_SRC[p.id]))} alt="" loading="lazy" />
              <ProjectReel id={p.id} title={words[p.id].title} />
              <div className="hs-pc-tags">
                <AiMark project={p.id} lang={lang} />
                <span className="hs-pc-type">{g.types[p.type]}{p.type === 'internship' && <i className="hs-m5" role="img" aria-label={g.atM5} />}</span>
                {p.flagship ? <span className="hs-pc-hl is-gold"><Crown />{g.flagship}</span> : p.highlight && <span className="hs-pc-hl"><Star />{g.highlight}</span>}
              </div>
            </div>
            <div className="hs-pc-info">
              <h3>{words[p.id].title}</h3>
              <p>{words[p.id].blurb}</p>
              <div className="hs-pc-foot">
                <div className="hs-pc-icons">{p.icons.map((ic) => <img key={ic.src} src={ic.src} alt={ic.alt} title={ic.alt} loading="lazy" />)}</div>
                {p.url ? (
                  <div className="hs-pc-act">
                    <a className="hs-pc-read" href={localize(p.url, lang)}><IcRead /> {g.read}</a>
                  </div>
                ) : <span className="hs-pc-soon">{g.soon}</span>}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

/* ── What I do: a bento of pictures; each opens its details ── */
type TileWords = HomeCopy['skills']['tiles'][keyof HomeCopy['skills']['tiles']] & { points?: string[]; chips?: string[]; links?: string[]; link?: string };
/** A tile's pop-up: its words from the copy, its picture and URLs from content.ts (links to localized pages keep the language). */
function tileItem(t: Tile, w: TileWords, lang: ReturnType<typeof useLang>): InfoItem {
  const item: InfoItem = { eyebrow: w.word, title: w.title, blurb: w.blurb };
  if (w.points) item.points = w.points;
  if (w.chips) item.chips = w.chips;
  if (t.media) item.media = t.media;
  if (w.link && t.link) item.link = { label: w.link, url: localize(t.link, lang) };
  if (w.links && t.links) item.links = w.links.map((label, i) => ({ label, url: localize(t.links![i], lang) }));
  return item;
}

export function Bento() {
  const { skills: c } = useHomeCopy();
  const lang = useLang();
  const [item, setItem] = useState<InfoItem | null>(null);
  return (
    <>
      <ul className="hs-bento">
        {TILES.map((t) => { const w: TileWords = c.tiles[t.key]; return (
          <li key={t.key} className={`hs-tile is-${t.size}`}>
            <button type="button" onClick={() => setItem(tileItem(t, w, lang))} aria-label={fill(c.open, { word: w.word, line: w.line })}>
              <span className="hs-tile-media">
                {t.video
                  ? <LazyVideo webm={t.video.webm} mp4={t.video.mp4} poster={t.video.poster} />
                  : <img {...pic(t.img!, `(max-width: 900px) ${t.size === 'xl' || t.size === 'wide' ? '66' : '33'}vw, ${t.size === 'xl' || t.size === 'wide' ? '46' : '24'}vw`)} alt="" loading="lazy" style={{ objectFit: t.fit ?? 'cover', objectPosition: t.pos ?? '50% 50%' }} className={t.fit === 'contain' ? 'is-contain' : ''} />}
              </span>
              <span className="hs-tile-text"><b>{w.word}</b><span>{w.line}</span></span>
              <span className="hs-tile-plus" aria-hidden="true">+</span>
            </button>
          </li>
        ); })}
      </ul>
      <InfoModal item={item} onClose={() => setItem(null)} />
    </>
  );
}
