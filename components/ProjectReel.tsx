'use client';
/*
  ProjectReel: a project's summary clip over its card's picture, with a play
  button in the picture's corner. Used by the homepage gallery and the
  "More to explore" cards at the end of every article.

  - Pointer screens: the clip plays, looping, while the pointer is on the card
    (the element marked data-reel-host).
  - Touch screens: it plays once whenever the picture reaches the middle of the
    screen, then fades back to the picture.
  - The play button plays it once from the start, and stops it while it plays.
  - Nothing is fetched until it first plays, and phones get a lighter copy
    (components/clips.ts). With reduced motion or on a poor connection it never
    starts by itself, but the button still plays it.

  Each shot has one point (components/reels/<lang>.ts) shown in a caption at
  the bottom left, with one progress bar per shot along the top. The clip is
  shown whole (object-fit: contain), so nothing in it is cropped by the card.
*/
import { useEffect, useRef, useState } from 'react';
import { fill } from '@/lib/fill';
import { useLang } from '@/lib/useLang';
import type { Lang } from '@/lib/i18n';
import { autoplayBlocked, noteRefused } from '@/lib/autoplay';
import { slowNet } from '@/lib/net';
import { clipSources } from './clips';
import type { ReelCopy } from './reels/en';

/** Every project with a clip: /videos/reels/<name>.webm and .mp4, built 800 × 450, 2.4 s a shot. */
export const REEL_SRC: Partial<Record<string, string>> = {
  'proj-waterslop': '/videos/reels/ocr-reader',
  'proj-june': '/videos/reels/june',
  'proj-pip': '/videos/reels/pip',
  'proj-lidar': '/videos/reels/lidar',
  'proj-beadreader': '/videos/reels/beadreader',
  'proj-pantry': '/videos/reels/pantry',
  'proj-ruler': '/videos/reels/ruler',
  'proj-spotify': '/videos/reels/captainspotify',
  'proj-cadmouse': '/videos/reels/cad-mouse',
  'proj-balancer': '/videos/reels/self-balancing-core',
  'proj-lumen': '/videos/reels/lumen',
  'proj-ema': '/videos/reels/ema',
};

/* Only the page's language is fetched, once, and shared by every card. */
const loaded: Partial<Record<Lang, Promise<ReelCopy>>> = {};
export function useReelCopy(lang: Lang) {
  const [copy, setCopy] = useState<ReelCopy | null>(null);
  useEffect(() => {
    let live = true;
    loaded[lang] ??= import(`./reels/${lang}`).then((m: { default: ReelCopy }) => m.default);
    loaded[lang]!.then((c) => { if (live) setCopy(c); }, () => {});
    return () => { live = false; };
  }, [lang]);
  return copy;
}

type Mode = 'hover' | 'once';

/* One clip plays at a time across the page: starting one stops the last. */
let playing: { stop: () => void } | null = null;

export default function ProjectReel({ id, title }: { id: string; title: string }) {
  const src = REEL_SRC[id];
  const lang = useLang();
  const copy = useReelCopy(lang);
  const points = copy?.points[id] ?? [];
  const root = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const ctl = useRef<{ play: (m: Mode) => void; stop: () => void; mode: Mode | null } | null>(null);
  const [on, setOn] = useState(false);
  const [beat, setBeat] = useState(0);
  // read through a ref, so the effect isn't set up again (and the clip stopped) when the words arrive
  const shots = useRef(1);
  shots.current = Math.max(points.length, 1);

  useEffect(() => {
    if (!src) return;
    const el = root.current!, video = vid.current!;
    const host = el.closest<HTMLElement>('[data-reel-host]') ?? el.parentElement!;
    const auto = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, last = -1;
    const c = ctl.current = { mode: null as Mode | null, play: (_: Mode) => {}, stop: () => {} };
    const tick = () => {
      const n = shots.current, per = (video.duration || n * 2.4) / n, t = video.currentTime;
      const k = Math.min(n - 1, Math.floor(t / per));
      if (k !== last) { last = k; setBeat(k); }
      el.style.setProperty('--rp', Math.min(1, (t - k * per) / per).toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    /* The clip's file is attached only to play it. On touch screens it is let go
       again once it has stopped (after the fade), so a phone holds one clip at
       a time instead of every clip scrolled past: iPhones give a page only so
       many video players, and the homepage's stories need theirs. The H.264
       copy comes first because iPhones decode it in hardware. */
    let drop = 0;
    const attach = () => {
      clearTimeout(drop);
      if (video.firstChild) return;
      for (const f of clipSources(src, ['mp4', 'webm'])) {
        const s = document.createElement('source');
        s.src = f.src; s.type = f.type;
        video.appendChild(s);
      }
      video.load();
    };
    const release = () => {
      clearTimeout(drop);
      drop = window.setTimeout(() => { if (!c.mode && video.firstChild) { video.replaceChildren(); video.load(); } }, 600);
    };
    const hover = matchMedia('(hover: hover)').matches;
    let run = 0; // each play gets its own number, so a stale play's result is ignored
    c.play = (mode) => {
      const me = ++run;
      if (playing && playing !== c) playing.stop();
      playing = c;
      c.mode = mode;
      attach();
      video.loop = mode === 'hover';
      video.currentTime = 0;
      last = -1; setBeat(0); el.style.setProperty('--rp', '0');
      video.play().then(() => {
        if (me !== run) return;
        setOn(true); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
      }).catch((e) => { noteRefused(e); if (me === run) c.stop(); });
    };
    c.stop = () => { run++; if (playing === c) playing = null; c.mode = null; video.pause(); setOn(false); cancelAnimationFrame(raf); if (!hover) release(); };
    const ended = () => { if (c.mode === 'once') c.stop(); };
    video.addEventListener('ended', ended);
    const out: (() => void)[] = [() => video.removeEventListener('ended', ended)];

    if (auto && hover) {
      const enter = () => { if (!c.mode && !slowNet()) c.play('hover'); };
      const leave = () => { if (c.mode === 'hover') c.stop(); };
      host.addEventListener('pointerenter', enter); host.addEventListener('pointerleave', leave);
      out.push(() => { host.removeEventListener('pointerenter', enter); host.removeEventListener('pointerleave', leave); });
    } else if (auto) {
      /* Touch screens: the clip plays once each time its picture reaches the
         middle of the screen (its own middle inside the band 40 to 60 % down), stops when the
         picture leaves the screen, and plays again the next time it comes
         back to the middle. */
      const pic = el.parentElement!;
      let armed = true;
      // fires as the picture moves through the band; it plays once the picture's own middle is inside it
      const mid = new IntersectionObserver(([e]) => {
        const r = e.boundingClientRect, band = e.rootBounds, y = (r.top + r.bottom) / 2;
        if (e.isIntersecting && band && y >= band.top && y <= band.bottom && armed && !c.mode && !autoplayBlocked() && !slowNet()) { armed = false; c.play('once'); }
      }, { rootMargin: '-40% 0px -40% 0px', threshold: Array.from({ length: 21 }, (_, i) => i / 20) });
      const gone = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) { armed = true; if (c.mode) c.stop(); }
      });
      mid.observe(pic); gone.observe(pic);
      out.push(() => { mid.disconnect(); gone.disconnect(); });
    }
    return () => { c.stop(); clearTimeout(drop); out.forEach((f) => f()); };
  }, [src]);

  if (!src) return null;
  /* Goes by what the button shows, not by whether a play was asked for: a clip
     the scroll started can still be loading (the button still shows play), and
     a tap then has to start it, not quietly cancel it. */
  const toggle = () => { const c = ctl.current; if (!c) return; if (on) c.stop(); else c.play('once'); };
  return (
    <>
      <div ref={root} className={`reel${on ? ' is-on' : ''}`} aria-hidden="true">
        {/* its sources are added when it first plays (see attach) */}
        <video ref={vid} muted playsInline preload="none" disablePictureInPicture />
        <div className="reel-bars">{points.map((_, i) => <i key={i} className={i < beat ? 'is-done' : i === beat ? 'is-now' : ''} />)}</div>
        <ol className="reel-caps">{points.map((t, i) => <li key={i} className={i === beat ? 'is-now' : ''}>{t}</li>)}</ol>
      </div>
      <button
        type="button"
        className={`reel-btn${on ? ' is-on' : ''}`}
        onClick={toggle}
        aria-label={copy ? fill(on ? copy.stop : copy.play, { title }) : title}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          {on ? <rect x="7" y="7" width="10" height="10" rx="1.8" /> : <path d="M8.5 7.3v9.4c0 .8.9 1.3 1.6.9l7.9-4.7c.6-.4.6-1.3 0-1.7l-7.9-4.7c-.7-.4-1.6.1-1.6.8z" />}
        </svg>
      </button>
    </>
  );
}
