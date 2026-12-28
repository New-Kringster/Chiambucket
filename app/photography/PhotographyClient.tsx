'use client';
import { useEffect, useRef, useState } from 'react';
import InfoModal, { type InfoItem } from '../../components/InfoModal';
import { IcPhotos, IcPlay } from '../../components/Icons';
import { clipSources, type ClipSource } from '../../components/clips';
import { fill } from '@/lib/fill';
import Embed from '../../components/Embed';
import { pic } from '@/lib/pic';
import { slowNet } from '@/lib/net';
import { whenIdle } from '@/lib/idle';
import type { PhotographyCopy } from './_copy';

/* Icons, album ids and URLs live here; every word comes from the copy (./_copy), keyed by these ids. */
const tools: { id: keyof PhotographyCopy['tools']['items']; img: string }[] = [
  { id: 'premiere',    img: '/images/pr-icon.webp' },
  { id: 'illustrator', img: '/images/il-icon.webp' },
  { id: 'figma',       img: '/images/fm-icon.webp' },
  { id: 'photoshop',   img: '/images/ps-logo.webp' },
  { id: 'resolve',     img: '/images/resolve-logo.webp' },
  { id: 'lightroom',   img: '/images/lrc-logo.webp' },
];

const galleries: { id: keyof PhotographyCopy['galleries']['albums']; albumId: string; galleryUrl: string }[] = [
  { id: 'highlight', albumId: 'pxAS20i7_kWFVTC_Ke_HlDUk', galleryUrl: 'https://photos.chiambucket.com/gallery/pxAS20i7_kWFVTC_Ke_HlDUk' },
  { id: 'europe',    albumId: 'LhvwBoxDDt6VdG3HvKrDMi1Z', galleryUrl: 'https://photos.chiambucket.com/gallery/LhvwBoxDDt6VdG3HvKrDMi1Z' },
  { id: '21by9',     albumId: 'cZ6uVEzxH72ygIJLPbnxZAiN', galleryUrl: 'https://photos.chiambucket.com/gallery/cZ6uVEzxH72ygIJLPbnxZAiN' },
  { id: 'china',     albumId: 'LscJWL46nCkW76KiKEY4csiI', galleryUrl: 'https://photos.chiambucket.com/gallery/LscJWL46nCkW76KiKEY4csiI' },
  { id: 'zealand',   albumId: 'RgKkSumOaHmpoMKbNxPU-o-0', galleryUrl: 'https://photos.chiambucket.com/gallery/RgKkSumOaHmpoMKbNxPU-o-0' },
  { id: 'hongkong',  albumId: '9cDZmd5tSazcQToprQAzbKKu', galleryUrl: 'https://photos.chiambucket.com/gallery/9cDZmd5tSazcQToprQAzbKKu' },
  { id: 'general',   albumId: 'X1sod6pbc0khZPykFISHCjzg', galleryUrl: 'https://photos.chiambucket.com/gallery/X1sod6pbc0khZPykFISHCjzg' },
];

/* The hero's picture. A still goes out with the page; the montage it stands in
   for (1.4 MB, 0.3 MB on phones) fades in over it once the page has settled,
   and only on a connection that can carry it. It plays only while on screen. */
function HeroMontage() {
  const video = useRef<HTMLVideoElement>(null);
  const [clip, setClip] = useState<ClipSource[] | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    return whenIdle(() => { if (!slowNet()) setClip(clipSources('/images/index-photos-gif')); });
  }, []);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [clip]);

  return (
    <div className="ph-hero-media" aria-hidden="true">
      <img {...pic('/images/abm-lr.webp', '(max-width: 760px) 60vw, 46vw')} alt="" width={1920} height={1280} fetchPriority="high" />
      {clip && (
        <video ref={video} style={{ opacity: playing ? 1 : 0 }} muted loop playsInline preload="auto" onPlaying={() => setPlaying(true)}>
          {clip.map((s) => <source key={s.src} src={s.src} type={s.type} />)}
        </video>
      )}
    </div>
  );
}

/* One album's frame, closed to a strip until "Show all". The grid inside
   (./Gallery) and its album load when the frame comes near the screen; the
   strip's height is fixed, so nothing moves when they arrive. */
function GalleryFrame({ id, albumId, showAll }: { id: string; albumId: string; showAll: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const [Grid, setGrid] = useState<{ C: typeof import('./Gallery').default } | null>(null);
  const [open, setOpen] = useState(false);
  const [soon, setSoon] = useState(false);

  useEffect(() => {
    let live = true;
    let timer = 0;
    const load = () => import('./Gallery').then(
      (m) => { if (live) setGrid({ C: m.default }); },
      () => { if (live) timer = window.setTimeout(load, 4000); }, // a dropped connection: try again
    );
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '60% 0px' });
    io.observe(frame.current!);
    return () => { live = false; io.disconnect(); window.clearTimeout(timer); };
  }, []);

  return (
    <div className="ph-gallery-frame" ref={frame}>
      <div id={`photography-${id}`} className={open ? undefined : 'photography-restrict'}>
        {Grid && <Grid.C albumId={albumId} open={open} soon={soon} />}
      </div>
      <div className={`expand-photography${open ? ' loader-hide' : ''}`} id={`expand-${id}`}>
        <button onPointerEnter={() => setSoon(true)} onPointerDown={() => setSoon(true)} onFocus={() => setSoon(true)} onClick={() => setOpen(true)}>{showAll}</button>
      </div>
    </div>
  );
}

/* The server page loads the copy for its language and passes it in. */
export default function PhotographyClient({ copy: c }: { copy: PhotographyCopy }) {
  const [openTool, setOpenTool] = useState<InfoItem | null>(null);

  /* data-reveal IntersectionObserver */
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { (e.target as HTMLElement).classList.add('is-visible'); io.unobserve(e.target); } }),
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <main>
      {/* ── HERO ── */}
      <section className="ct-wrap ph-hero">
        <HeroMontage />
        <div className="ph-hero-scrim" aria-hidden="true"></div>
        <div className="ct-aura"></div>
        <span className="ct-kicker">{c.hero.kicker}</span>
        <h1 className="ct-title">{c.hero.title}</h1>
        <p className="ct-sub">{c.hero.sub}</p>
        <div className="ph-hero-btns">
          <a
            className="hp-btn"
            href="https://photos.chiambucket.com"
            target="_blank"
            rel="noopener"
          >
            <IcPhotos /> {c.hero.allPhotos}
          </a>
          <a
            className="hp-btn hp-btn-ghost"
            href="https://www.youtube.com/@newkringster2564"
            target="_blank"
            rel="noopener"
          >
            <IcPlay /> {c.hero.youtube}
          </a>
        </div>
      </section>

      {/* ── MY TOOLS ── */}
      <section className="hp-band">
        <div className="hp-section">
          <div className="section-editorial-header" data-reveal>
            <div className="seh-content">
              <span className="seh-eyebrow">{c.tools.eyebrow}</span>
              <span className="seh-title">{c.tools.title}</span>
            </div>
          </div>
          <div className="hp-cap-grid ph-tools-grid" data-reveal>
            {tools.map((t) => {
              const tc = c.tools.items[t.id];
              const item: InfoItem = { icon: t.img, eyebrow: tc.maker, title: tc.name, blurb: tc.desc, add: tc.add, chips: tc.chips };
              return (
                <div key={t.id} className="cr-card ph-tool-card" role="button" tabIndex={0}
                  aria-label={fill(c.tools.cardLabel, { name: tc.name })}
                  onClick={() => setOpenTool(item)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenTool(item); } }}>
                  <span className="ph-tool-plus" aria-hidden="true">+</span>
                  <div className="ph-tool-card-inner">
                    <img {...pic(t.img, '54px')} alt={fill(c.tools.iconAlt, { name: tc.name })} className="ph-tool-icon" width={54} height={54} loading="lazy" />
                    <div>
                      <h3 className="ph-tool-name">{tc.name}</h3>
                      <p className="ph-tool-desc">{tc.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live Figma board: a working file, embedded */}
          <div className="ph-figma" data-reveal>
            <div className="ph-figma-head">
              <span className="ph-figma-label">{c.figma.label}</span>
              <a className="ph-gallery-open" href="https://www.figma.com/design/yRQ5bjI3xm7b5Ovg1svmxt/Random-board" target="_blank" rel="noopener" aria-label={c.figma.openLabel}>
                {c.figma.open}
                <svg viewBox="0 0 24 24" fill="none" width="15" height="15" aria-hidden="true">
                  <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7V15" />
                </svg>
              </a>
            </div>
            <div className="ph-figma-frame">
              <Embed
                title={c.figma.frameTitle}
                src="https://embed.figma.com/design/yRQ5bjI3xm7b5Ovg1svmxt/Random-board?node-id=0-1&embed-host=share"
                allowFullScreen
              />
            </div>
            <p className="ph-figma-cap">{c.figma.caption}</p>
          </div>
        </div>
      </section>

      {/* ── GALLERIES ── */}
      <section className="hp-band" style={{ paddingTop: 0 }}>
        <div className="hp-section">
          <div className="section-editorial-header" data-reveal>
            <div className="seh-content">
              <span className="seh-eyebrow">{c.galleries.eyebrow}</span>
              <span className="seh-title">{c.galleries.title}</span>
            </div>
          </div>
        </div>

        <div className="photography-box-wrapper">
          {galleries.map(({ id, albumId, galleryUrl }, i) => {
            const title = c.galleries.albums[id];
            return (
              <div key={id} className="photography-box ph-gallery" data-reveal>
                <div className="ph-gallery-head">
                  <div className="ph-gallery-head-l">
                    <span className="ph-gallery-num">{String(i + 1).padStart(2, '0')}</span>
                    <h2 className="ph-gallery-title">{title}</h2>
                  </div>
                  <a className="ph-gallery-open" href={galleryUrl} target="_blank" rel="noopener" aria-label={fill(c.galleries.openLabel, { title })}>
                    {c.galleries.open}
                    <svg viewBox="0 0 24 24" fill="none" width="15" height="15" aria-hidden="true">
                      <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7V15" />
                    </svg>
                  </a>
                </div>
                <GalleryFrame id={id} albumId={albumId} showAll={c.galleries.showAll} />
              </div>
            );
          })}
        </div>
      </section>

      {/* bespoke overrides scoped to photography page */}
      <style>{`
        /* ── Hero: photographic montage backdrop + violet aura + grain ── */
        .ph-hero {
          position: relative; overflow: hidden;
          justify-content: flex-end; align-items: flex-start; text-align: left;
          padding-bottom: clamp(48px, 8vh, 88px);
        }
        /* Bottom-left content column so the montage stays mostly uncovered */
        .ph-hero > .ct-kicker,
        .ph-hero > .ct-title,
        .ph-hero > .ct-sub,
        .ph-hero > .ph-hero-btns { align-self: flex-start; text-align: left; max-width: min(660px, 92vw); }
        .ph-hero > .ct-sub { margin-left: 0; margin-right: 0; }
        .ph-hero > .ph-hero-media,
        .ph-hero > .ph-hero-scrim { position: absolute; inset: 0; z-index: 0; pointer-events: none; }
        .ph-hero-media > img, .ph-hero-media > video {
          position: absolute; inset: 0;
          width: 100%; height: 100%; object-fit: cover;
        }
        .ph-hero-media > video { transition: opacity 0.6s ease; }
        .ph-hero-scrim {
          background:
            linear-gradient(180deg, rgba(6,6,9,0.42) 0%, rgba(6,6,9,0.06) 26%, rgba(6,6,9,0) 46%, rgba(6,6,9,0.6) 82%, rgba(6,6,9,0.82) 100%),
            radial-gradient(ellipse 92% 72% at 20% 98%, rgba(6,6,9,0.72), transparent 62%);
        }
        /* ── Diffuse the violet aura into a broad, gentle wash rather than a
           tight glow: scale the box up, push the blur much further, and back
           the overall intensity off so it reads as ambient colour, not a blob. */
        .ph-hero > .ct-aura {
          position: absolute;
          top: -32%; left: 50%; transform: translateX(-50%);
          width: min(1900px, 230vw); height: 1280px;
          filter: blur(180px);
          opacity: 0.5;
        }

        .ph-hero-btns {
          display: flex;
          gap: 12px;
          margin-top: 2.2rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        /* ── My Tools: richer cards ── */
        /* its own grid: it used to borrow display:grid from the homepage's
           capability grid, which is gone, and stacked with no gaps */
        .ph-tools-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          margin-top: 0;
          gap: 16px;
        }
        @media only screen and (max-width: 900px) {
          .ph-tools-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media only screen and (max-width: 560px) {
          .ph-tools-grid { grid-template-columns: 1fr; gap: 12px; }
          .ph-tool-card { padding: 18px 18px 20px; }
          .ph-tool-card-inner { gap: 14px; }
          .ph-tool-icon { width: 46px; height: 46px; padding: 9px; border-radius: 13px; }
          .ph-tool-name { letter-spacing: 0.08em; }
          .ph-tool-desc { font-size: 0.92rem; line-height: 1.55; }
        }
        .ph-tool-card {
          position: relative;
          overflow: hidden;
          padding: clamp(20px, 2.6vw, 30px);
          background: var(--hp-glass);
          border: 1px solid var(--hp-line);
          border-radius: 20px;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.04);
          cursor: pointer;
          transition: transform 0.45s cubic-bezier(0.16,1,0.3,1), border-color 0.4s ease, box-shadow 0.4s ease;
        }
        .ph-tool-card:focus-visible { outline: 2px solid var(--hp-sky); outline-offset: 3px; }
        .ph-tool-plus { position: absolute; top: 14px; right: 16px; font-family: 'inter'; font-size: 1.05rem; line-height: 1; color: rgba(255,255,255,0.28); transition: color 0.25s ease, transform 0.3s ease; z-index: 1; }
        .ph-tool-card:hover .ph-tool-plus { color: var(--hp-sky); transform: rotate(90deg); }
        .ph-tool-card::before {
          content: ''; position: absolute; top: 0; left: 20px; right: 20px; height: 1px;
          background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--hp-sky) 55%, transparent), transparent);
          opacity: 0; transition: opacity 0.4s ease;
        }
        .ph-tool-card:hover {
          transform: translateY(-4px);
          border-color: color-mix(in srgb, var(--hp-indigo) 40%, transparent);
          box-shadow: 0 24px 54px -28px color-mix(in srgb, var(--hp-blue) 65%, transparent), inset 0 1px 0 rgba(255,255,255,0.07);
        }
        .ph-tool-card:hover::before { opacity: 1; }
        .ph-tool-card-inner { display: flex; align-items: flex-start; gap: 16px; }
        .ph-tool-icon {
          width: 54px; height: 54px; object-fit: contain; flex-shrink: 0;
          padding: 11px; border-radius: 15px;
          background: linear-gradient(158deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02));
          border: 1px solid rgba(255,255,255,0.10);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.08);
          transition: transform 0.45s cubic-bezier(0.16,1,0.3,1);
        }
        .ph-tool-card:hover .ph-tool-icon { transform: scale(1.06) rotate(-2deg); }
        .ph-tool-name {
          font-family: 'inter';
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--hp-sky);
          margin: 0 0 6px;
        }
        .ph-tool-desc {
          font-family: 'dmsans';
          font-size: 0.9rem;
          line-height: 1.6;
          color: rgba(232,232,232,0.65);
          margin: 0;
        }

        /* ── Live Figma board: framed working artifact ── */
        .ph-figma { margin-top: clamp(30px, 4vw, 48px); }
        .ph-figma-head {
          display: flex; align-items: center; justify-content: space-between;
          gap: 16px; margin-bottom: 14px; flex-wrap: wrap;
        }
        .ph-figma-label {
          display: inline-flex; align-items: center;
          font-family: 'inter'; font-size: 0.72rem; font-weight: 700;
          letter-spacing: 0.3em; text-transform: uppercase; color: var(--hp-sky);
        }
        .ph-figma-label::before {
          content: ''; display: inline-block; width: 26px; height: 1px; margin-right: 12px;
          background: linear-gradient(90deg, transparent, var(--hp-sky));
        }
        .ph-figma-frame {
          position: relative; width: 100%; aspect-ratio: 16 / 9;
          border-radius: 18px; overflow: hidden;
          border: 1px solid var(--hp-line);
          background: rgba(255,255,255,0.018);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.04), 0 30px 60px -40px rgba(0,0,0,0.85);
        }
        .ph-figma-frame iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; display: block; }
        .ph-figma-cap {
          font-family: 'dmsans'; font-size: 0.85rem; line-height: 1.6;
          color: rgba(232,232,232,0.55); margin: 13px 2px 0; max-width: 620px;
        }

        html.sensory-active .ph-figma-label {
          font-family: var(--font-ddt, ui-monospace, monospace); letter-spacing: 0.24em;
          font-size: 0.62rem; color: rgba(var(--sa-accent),0.82);
        }
        html.sensory-active .ph-figma-label::before {
          background: linear-gradient(90deg, transparent, rgba(var(--sa-accent),0.85));
        }
        html.sensory-active .ph-figma-frame {
          background: linear-gradient(180deg, var(--sa-panel-hi), var(--sa-panel-lo)) !important;
          border: 1px solid var(--sa-hairline) !important;
          box-shadow: inset 0 1px 0 rgba(196,210,255,0.07), 0 30px 66px -34px rgba(0,0,0,0.9) !important;
        }

        /* ── Galleries: editorial header + glass frame ── */
        .photography-box-wrapper {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 clamp(20px, 5vw, 56px);
        }
        .ph-gallery {
          width: 100%;
          margin: 0 0 clamp(2.4rem, 4vw, 3.4rem);
          border-top: none;
          border-radius: 0;
          text-align: left;
          display: block;
        }
        .ph-gallery-head {
          display: flex; align-items: flex-end; justify-content: space-between;
          gap: 16px; padding-bottom: 14px; margin-bottom: 18px;
          position: relative;
        }
        .ph-gallery-head::after {
          content: ''; position: absolute; bottom: 0; left: 0; width: 100%; height: 1px;
          background: linear-gradient(90deg, color-mix(in srgb, var(--hp-sky) 30%, transparent), rgba(255,255,255,0.06) 45%, transparent);
        }
        .ph-gallery-head-l { display: flex; align-items: baseline; gap: 14px; min-width: 0; }
        .ph-gallery-num {
          font-family: 'oswaldbold'; font-size: clamp(1.4rem, 3vw, 2rem); line-height: 1;
          color: transparent;
          background: linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.02));
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-stroke: 1px var(--orb-edge);
          flex-shrink: 0;
        }
        .ph-gallery-title {
          font-family: 'oswaldbold'; font-size: clamp(1.3rem, 3vw, 2rem); line-height: 1.1;
          letter-spacing: -0.01em; margin: 0; padding: 0;
          background: linear-gradient(91deg, #fff 0%, #9a9a9a 100%);
          -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
          color: transparent;
        }
        .ph-gallery-open {
          display: inline-flex; align-items: center; gap: 7px; flex-shrink: 0;
          font-family: 'inter'; font-size: 0.78rem; font-weight: 600; letter-spacing: 0.02em;
          color: var(--hp-sky);
          padding: 8px 14px; border-radius: 999px;
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.10);
          transition: background 0.3s ease, border-color 0.3s ease, color 0.3s ease, transform 0.3s ease;
        }
        .ph-gallery-open svg { transition: transform 0.3s ease; }
        .ph-gallery-open:hover {
          color: #fff; transform: translateY(-2px);
          background: color-mix(in srgb, var(--hp-blue) 24%, transparent);
          border-color: color-mix(in srgb, var(--hp-indigo) 50%, transparent);
        }
        .ph-gallery-open:hover svg { transform: translate(2px, -2px); }
        .ph-gallery-frame {
          position: relative;
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid var(--hp-line);
          background: rgba(255,255,255,0.018);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.04), 0 30px 60px -40px rgba(0,0,0,0.85);
          padding: 8px;
        }
        .ph-gallery .photography-restrict { height: 26vh; border-radius: 12px; }
        .ph-gallery .expand-photography {
          left: 8px; right: 8px; bottom: 8px; width: auto;
          border-radius: 0 0 12px 12px;
          background: linear-gradient(180deg, rgba(8,8,10,0) 0%, rgba(8,8,10,0.82) 70%);
          height: 38% !important;
        }
        .ph-gallery .expand-photography button {
          font-family: 'inter'; font-size: 0.8rem; font-weight: 600;
          color: var(--hp-ink);
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.16);
          -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);
          padding: 8px 18px; border-radius: 999px;
        }
        .ph-gallery .expand-photography button:hover {
          color: #fff;
          background: color-mix(in srgb, var(--hp-blue) 28%, transparent);
          border-color: color-mix(in srgb, var(--hp-indigo) 50%, transparent);
          transform: translateY(-2px);
        }

        /* ═══════════ Dark-sensory / mission-control reskin (accent follows the violet theme) ═══════════ */
        /* Hero: the backdrop leads; the photo montage sits faintly under it */
        html.sensory-active .ph-hero-media { opacity: 0.8; }
        html.sensory-active .ph-hero .ct-title { text-transform: uppercase; letter-spacing: 0.02em; }
        html.sensory-active .ph-hero .ct-title em { text-shadow: 0 0 38px rgba(var(--sa-accent),0.4); }
        /* Hero kicker → mono instrument label with a leading signal tick */
        html.sensory-active .ph-hero .ct-kicker {
          font-family: var(--font-ddt, ui-monospace, monospace); text-transform: uppercase;
          letter-spacing: 0.28em; font-size: 0.62rem; color: rgba(var(--sa-accent),0.78); display: inline-flex; align-items: center; }
        html.sensory-active .ph-hero .ct-kicker::before {
          content: ''; display: inline-block; width: 26px; height: 1px; margin-right: 12px;
          background: linear-gradient(90deg, transparent, rgba(var(--sa-accent),0.85)); }
        html.sensory-active .ph-hero-btns { justify-content: flex-start; }

        /* My Tools → frosted instrument panels */
        html.sensory-active .ph-tool-card {
          background: linear-gradient(180deg, rgba(23,27,41,0.5), rgba(9,11,20,0.6)) !important;
          -webkit-backdrop-filter: blur(16px) saturate(1.05); backdrop-filter: blur(16px) saturate(1.05);
          border: 1px solid rgba(176,196,252,0.1) !important;
          box-shadow: inset 0 1px 0 rgba(196,210,255,0.07), 0 24px 60px -30px rgba(0,0,0,0.85) !important; }
        html.sensory-active .ph-tool-card:hover {
          border-color: rgba(var(--sa-accent),0.32) !important;
          box-shadow: inset 0 1px 0 rgba(196,210,255,0.12), 0 30px 72px -28px rgba(0,0,0,0.92), 0 0 44px -10px rgba(var(--sa-accent),0.22) !important; }
        html.sensory-active .ph-tool-name {
          font-family: var(--font-ddt, ui-monospace, monospace) !important; letter-spacing: 0.16em !important; color: rgba(var(--sa-accent),0.85) !important; }
        html.sensory-active .ph-tool-icon {
          background: linear-gradient(158deg, rgba(var(--sa-accent),0.16), rgba(255,255,255,0.02)) !important;
          border: 1px solid rgba(176,196,252,0.16) !important; }
        html.sensory-active .ph-tool-plus { color: rgba(180,198,238,0.42); }

        /* Galleries → instrument frames + mono/luminous headers */
        html.sensory-active .ph-gallery-num { -webkit-text-stroke: 1px rgba(var(--sa-accent),0.3) !important; }
        html.sensory-active .ph-gallery-head::after {
          background: linear-gradient(90deg, rgba(var(--sa-accent),0.42), rgba(176,196,252,0.08) 45%, transparent) !important; }
        html.sensory-active .ph-gallery-open {
          background: rgba(var(--sa-accent),0.05) !important; border: 1px solid rgba(176,196,252,0.18) !important; color: #dde5ff !important; }
        html.sensory-active .ph-gallery-open:hover {
          background: rgba(var(--sa-accent),0.13) !important; border-color: rgba(176,196,252,0.42) !important; color: #fff !important; }
        html.sensory-active .ph-gallery-frame {
          background: linear-gradient(180deg, rgba(23,27,41,0.42), rgba(9,11,20,0.55)) !important;
          border: 1px solid rgba(176,196,252,0.1) !important; }
        /* Gallery bottom fade → dissolves into the atmosphere navy, never black */
        html.sensory-active .ph-gallery .expand-photography {
          background: linear-gradient(180deg, rgba(5,7,14,0) 0%, rgba(5,7,14,0.88) 72%) !important; }
        html.sensory-active .ph-gallery .expand-photography button {
          background: rgba(var(--sa-accent),0.08) !important; border: 1px solid rgba(176,196,252,0.22) !important; color: #e2e9ff !important; }
        html.sensory-active .ph-gallery .expand-photography button:hover {
          background: rgba(var(--sa-accent),0.16) !important; border-color: rgba(176,196,252,0.45) !important; color: #fff !important; }
      `}</style>

      <InfoModal item={openTool} onClose={() => setOpenTool(null)} />
      </main>
    </>
  );
}
