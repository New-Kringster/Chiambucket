'use client';
/*
  PoseDial: the Chain Captain drawn in CSS, turned to one of its three poses.
  The body turns first and the screen goes with it; once it has settled, the
  screen swaps to that pose's view and turns upright, the way the real device
  redraws after it notices the new position. The views are the device's own
  screen recordings (/videos/captainspotify/<view>.*).

  It steps through the poses by itself while on screen, until the reader picks
  one. Sources load only once it is near the screen; reduced motion or
  Save-Data shows the posters instead and turns without animation.
*/
import { useEffect, useRef, useState } from 'react';

const V = '/videos/captainspotify/';
/* left to right: tipped left (queue), on its side (album), tipped right (lyrics) */
const VIEWS = ['queue', 'album', 'lyrics'] as const;
const ANGLE = [-90, 0, 90];
const TURN_MS = 700;
const STEP_MS = 4200;

type T = { label: string; poses: { name: string; view: string; note: string }[] };

export default function PoseDial({ t }: { t: T }) {
  const root = useRef<HTMLDivElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const [pose, setPose] = useState(1); // where the body is
  const [shown, setShown] = useState(1); // which view the screen shows (lags the body)
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [still, setStill] = useState(false);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setStill(!!save || matchMedia('(prefers-reduced-motion: reduce)').matches);
    const el = root.current!;
    const a = new IntersectionObserver(([e]) => { if (e!.isIntersecting) setNear(true); }, { rootMargin: '400px' });
    const b = new IntersectionObserver(([e]) => setInView(e!.isIntersecting), { threshold: 0.35 });
    a.observe(el); b.observe(el);
    return () => { a.disconnect(); b.disconnect(); };
  }, []);

  /* the screen catches up once the body has turned */
  useEffect(() => {
    if (pose === shown) return;
    const id = setTimeout(() => setShown(pose), still ? 0 : TURN_MS);
    return () => clearTimeout(id);
  }, [pose, shown, still]);

  /* step through the poses while on screen, until the reader takes over */
  useEffect(() => {
    if (manual || !inView || still) return;
    const id = setInterval(() => setPose((p) => (p + 1) % 3), STEP_MS);
    return () => clearInterval(id);
  }, [manual, inView, still]);

  /* only the shown view plays, and only while on screen */
  useEffect(() => {
    vids.current.forEach((v, i) => {
      if (!v) return;
      if (i === shown && inView && !still) { v.currentTime = 0; v.play().catch(() => {}); }
      else v.pause();
    });
  }, [shown, inView, still, near]);

  const pick = (i: number) => { setManual(true); setPose(i); };

  return (
    <div ref={root} className={`csd${still ? ' is-still' : ''}`} data-no-zoom>
      <div className="csd-stage" role="img" aria-label={`${t.label}: ${t.poses[pose]!.name}, ${t.poses[pose]!.view}`}>
        <div className="csd-body" style={{ transform: `rotate(${ANGLE[pose]}deg)` }}>
          <i className="csd-screw" /><i className="csd-screw" /><i className="csd-screw" /><i className="csd-screw" />
          <span className="csd-key is-home" /><span className="csd-key is-prev" />
          <span className="csd-key is-ok" /><span className="csd-key is-next" />
          <div className="csd-glass">
            <div className="csd-view" style={{ transform: `rotate(${-ANGLE[shown]!}deg)` }}>
              {VIEWS.map((v, i) => (
                still || !near
                  ? <img key={v} src={V + v + '.webp'} alt="" className={i === shown ? 'is-on' : undefined} />
                  : <video key={v} ref={(el) => { vids.current[i] = el; }} className={i === shown ? 'is-on' : undefined}
                      muted loop playsInline preload="none" poster={V + v + '.webp'}>
                      <source src={V + v + '.webm'} type="video/webm" />
                      <source src={V + v + '.mp4'} type="video/mp4" />
                    </video>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="csd-picks" role="group" aria-label={t.label}>
        {t.poses.map((p, i) => (
          <button key={i} type="button" className={i === pose ? 'is-on' : undefined} aria-pressed={i === pose} onClick={() => pick(i)}>
            <span className="csd-arrow" aria-hidden="true" style={{ transform: `rotate(${ANGLE[i]}deg)` }} />
            <span className="csd-pick-text"><b>{p.view}</b><span>{p.name}</span></span>
          </button>
        ))}
      </div>
      <p className="csd-note" aria-live="polite">
        {t.poses.map((p, i) => <span key={i} className={i === pose ? 'is-on' : undefined} aria-hidden={i !== pose}>{p.note}</span>)}
      </p>
    </div>
  );
}
