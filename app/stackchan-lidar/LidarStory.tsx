'use client';
/*
  The page's conductor. One 3D scene (lidarScene.ts) sits fixed behind the
  whole article (.ls-bg). Every chapter is an element with data-shot: the
  pinned ones (meet, sweep, sensors, colour) are tall sections whose sticky
  child stays on screen while their progress t runs 0..1; the rest of the
  page (data-shot="rest") scrolls normally over the finished room, turning
  slowly. On scroll this finds the chapter under the middle of the screen,
  hands the scene its shot and t (the scene eases toward it), and writes t to
  the chapter as --t so its captions can come and go.

  Until the scene is up, stills of it stand in (STILLS, cut from the scene
  itself): the opening frame is in the page's HTML, laid exactly where the
  scene draws it, and the later ones load as the reader gets to them. The
  scene, about 650 KB with three.js, is fetched once the page has settled. On a
  poor connection it isn't fetched, and the stills tell the story.

  The route takes the page over like Pip's: the body is the warm black of the
  scene until the recommendations, where the painted night scene shows again
  (html.lr-end). Without WebGL, or with reduced motion, html.lr-flat collapses
  the pinned chapters and each shows its still instead. The dots on the right
  jump between chapters.
*/
import { useEffect, useRef, useState } from 'react';
import { whenSettled } from '@/lib/settle';
import { hasWebGL } from './data';
import type { LidarScene, Shot } from './lidarScene';

export type Chapter = { id: string; name: string };
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/* The stand-in views in order: the robot, the scan half filled in, the whole room by depth, and in colour. */
const STILLS = ['meet', 'sweep', 'room', 'colour'] as const;
const stillAt = (shot: Shot, t: number) => (shot === 'meet' ? 0 : shot === 'sweep' ? (t < 0.72 ? 1 : 2) : shot === 'colour' ? (t < 0.45 ? 2 : 3) : 3);
const S = '/images/stackchan-lidar/still-';

export default function LidarStory({ chapters, label }: { chapters: Chapter[]; label: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(chapters[0]?.id);
  const [still, setStill] = useState({ on: 0, upTo: 0 });   // the one showing, and how many have been asked for

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('lr-route');
    const end = document.querySelector('.ls > .arec-section');
    const eo = new IntersectionObserver(([e]) => html.classList.toggle('lr-end', e.isIntersecting), { rootMargin: '0px 0px -30% 0px' });
    if (end) eo.observe(end);

    const flat = window.matchMedia('(prefers-reduced-motion: reduce)').matches || !hasWebGL();
    let scene: LidarScene | null = null, alive = true, calm = () => {};
    if (flat) html.classList.add('lr-flat');
    else {
      calm = whenSettled((slow) => {
        if (slow) return;   // the stills carry on
        import('./lidarScene').then(({ createLidarScene }) => {
          if (!alive) return;
          scene = createLidarScene(host.current!);
          // development only: lets screenshot scripts snap the camera to its target (window.__lidar.settle())
          if (process.env.NODE_ENV !== 'production') (window as unknown as { __lidar?: LidarScene }).__lidar = scene;
          return scene.ready.then(() => {
            if (!alive) return;
            ready = true;
            scene!.resize();
            update(); scene!.settle(); visible();
            html.classList.add('lr-ready');
          });
        }).catch((e) => { console.error('LiDAR scene', e); scene?.destroy(); scene = null; ready = false; });
      });
    }

    const shots = Array.from(document.querySelectorAll<HTMLElement>('[data-shot]'));
    const marks = chapters.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    let raf = 0, ready = false, lastShot = '';
    const update = () => {
      raf = 0;
      const vh = window.innerHeight, mid = vh / 2;
      let pick: HTMLElement | null = null, t = 0;
      for (const el of shots) {
        const r = el.getBoundingClientRect();
        const span = Math.max(1, r.height - vh);
        const tt = clamp01(-r.top / span);
        el.style.setProperty('--t', tt.toFixed(4));
        if (r.top <= mid && r.bottom > mid) { pick = el; t = tt; }
      }
      if (!pick) pick = shots[shots.length - 1];
      const shot = (pick?.dataset.shot ?? 'rest') as Shot;
      if (scene && ready) {
        scene.setShot(shot, t);
        if (shot !== lastShot) { lastShot = shot; html.dataset.lrShot = shot; }
      } else if (!flat && window.scrollY > 0) {
        const on = stillAt(shot, t), upTo = Math.min(on + 1, STILLS.length - 1);
        setStill((v) => (v.on === on && v.upTo >= upTo ? v : { on, upTo: Math.max(v.upTo, upTo) }));
      }
      // the chapter dots follow whichever chapter's top has passed the middle
      let cur = marks[0]?.id;
      for (const m of marks) if (m.getBoundingClientRect().top <= mid) cur = m.id;
      setCurrent((c) => (c === cur ? c : cur));
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(update); };
    // render only while the backdrop shows (not behind the recommendations and footer)
    const visible = () => scene?.setActive(!html.classList.contains('lr-end') && !document.hidden);
    const mo = new MutationObserver(visible);
    mo.observe(html, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('visibilitychange', visible);
    const onResize = () => { scene?.resize(); kick(); };
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', onResize);
    update();
    return () => {
      alive = false; calm();
      cancelAnimationFrame(raf); eo.disconnect(); mo.disconnect();
      document.removeEventListener('visibilitychange', visible);
      window.removeEventListener('scroll', kick); window.removeEventListener('resize', onResize);
      scene?.destroy();
      html.classList.remove('lr-route', 'lr-end', 'lr-flat', 'lr-ready');
      delete html.dataset.lrShot;
    };
  }, [chapters]);

  return (
    <>
      <div className="ls-bg" aria-hidden="true">
        <div className="ls-stand">
          {STILLS.slice(0, still.upTo + 1).map((name, i) => (
            <picture key={name} className={`is-${name}${i === still.on ? ' is-on' : ''}`}>
              <source media="(min-aspect-ratio: 1/1)" srcSet={`${S}${name}-wide.avif`} type="image/avif" />
              <img src={`${S}${name}.avif`} alt="" loading="eager" fetchPriority={i ? 'auto' : 'high'} decoding="async" />
            </picture>
          ))}
        </div>
        <div className="ls-gl" ref={host} />
      </div>
      <nav className="ls-dots" aria-label={label}>
        {chapters.map((c) => (
          <a key={c.id} href={`#${c.id}`} className={c.id === current ? 'is-on' : ''} aria-current={c.id === current ? 'true' : undefined}>
            <i aria-hidden="true" /><span>{c.name}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
