'use client';
import { Children, createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { fill } from '@/lib/fill';
import { pic } from '@/lib/pic';
import { useUi } from './UiContext';

/* The OCR Reader article's chapter engine, in the PCB chapter's composition.

   Cover   a photograph, a short introduction and links to the chapter’s rows.
   Page    a chapter that reads top to bottom: rows of one visual beside its copy,
           nothing pinned, so a reader just scrolls.
   Story   a pinned stage where scrolling advances frames; kept for the two
           chapters where one object changes step by step (the DrumNet run and
           the ConfigKing screen). Their chrome words come from the page's copy (useUi). */

export type Frame = {
  id?: string;
  eyebrow?: string;
  title: string;
  body?: ReactNode;
  visual: ReactNode;
  wide?: boolean;                // the visual spans the stage, copy sits beneath it
  cls?: string;                  // extra class on the frame (for per-frame CSS)
};

type Ctx = { active: boolean; near: boolean; index: number };
const FrameCtx = createContext<Ctx>({ active: true, near: true, index: 0 });
/* Widgets inside a frame read this to start or pause their own motion. Fragments
   written in the server page arrive as plain arrays, so children are keyed here. */
export const useFrame = () => useContext(FrameCtx);

/* One visual; it fades and lifts in with its frame. */
function Visual({ visual, show }: { visual: ReactNode; show: boolean }) {
  return (
    <div className="ws-pic">
      <div className="ws-pic-in">{show ? Children.toArray(visual) : null}</div>
    </div>
  );
}

const useReduced = () => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, []);
  return reduced;
};

/* ── Story: the pinned stage ── */
export default function Story({ id, chapter, title, frames, per = 0.92, ariaLabel }: { id: string; chapter?: string; title: string; frames: Frame[]; per?: number; ariaLabel?: string }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const reduced = useReduced();
  const ui = useUi();
  const n = frames.length;
  const height = `calc(${n * per + 1} * 100svh)`;

  useEffect(() => {
    const el = root.current, st = stage.current;
    if (!el || !st) return;
    let raf = 0, last = -1, lastP = -1;
    const read = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const travel = r.height - vh;
      const p = travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 0;
      const k = Math.min(n - 1, Math.floor(p * n + 1e-6));
      // progress inside the current frame, for continuous effects (zooms)
      const fp = Math.min(1, Math.max(0, (p - k / n) * n));
      if (Math.abs(fp - lastP) > 0.004) { st.style.setProperty('--p', fp.toFixed(3)); lastP = fp; }
      if (k !== last) { last = k; setI(k); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [n]);

  const go = (k: number) => {
    const el = root.current;
    if (!el) return;
    const vh = window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    if (k >= n) {
      // The next thing on the page: skip siblings with no box (a <style> follows the ConfigKing story).
      let next = el.nextElementSibling as HTMLElement | null;
      while (next && next.getClientRects().length === 0) next = next.nextElementSibling as HTMLElement | null;
      const y = next ? next.getBoundingClientRect().top + window.scrollY : top + el.offsetHeight;
      window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
      return;
    }
    const travel = el.offsetHeight - vh;
    const y = top + ((k + 0.3) / n) * travel;
    window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
  };

  const ctxs = useMemo(() => frames.map((_, k) => ({ active: k === i, near: Math.abs(k - i) <= 1, index: k })), [frames, i]);
  const f = frames[i];
  return (
    <section ref={root} id={id} className="ws-story" style={{ height }} aria-label={ariaLabel ?? title}>
      <div ref={stage} className="ws-stage-pin" data-frame={i} data-wide={f.wide ? 'true' : undefined}>
        <div className="ws-stage-chapter">{chapter ? fill(ui.chapterDash, { n: chapter }) : ''}<span>{title}</span></div>
        {frames.map((fr, k) => {
          const state = k === i ? 'active' : k < i ? 'past' : 'next';
          const near = Math.abs(k - i) <= 1;
          return (
            <FrameCtx.Provider key={fr.id ?? k} value={ctxs[k]}>
              <div className={`ws-frame${fr.wide ? ' wide' : ''}${fr.cls ? ` ${fr.cls}` : ''}`} data-state={state} aria-hidden={k !== i}>
                <div className="ws-visual"><Visual visual={fr.visual} show={near} /></div>
                <div className="ws-copy">
                  {fr.eyebrow && <p className="ws-eyebrow">{fr.eyebrow}</p>}
                  <h2>{fr.title}</h2>
                  {fr.body && <div className="ws-copy-body">{Children.toArray(fr.body)}</div>}
                </div>
              </div>
            </FrameCtx.Provider>
          );
        })}
        <div className="ws-stage-dots" aria-hidden="true">
          {frames.map((fr, k) => <button key={fr.id ?? k} type="button" tabIndex={-1} className={k === i ? 'on' : k < i ? 'done' : undefined} onClick={() => go(k)} title={fr.title} />)}
        </div>
        <button type="button" className="ws-next" onClick={() => go(i + 1)} aria-label={i + 1 < n ? ui.nextFrame : ui.nextChapter}>
          <span>{i + 1 < n ? ui.next : ui.nextChapter}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
    </section>
  );
}

/* ── Page: a chapter that scrolls ── */
function useInView<T extends Element>(ref: React.RefObject<T | null>, threshold = 0.3) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold, rootMargin: '-6% 0px -6% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return on;
}

function Row({ frame: fr, index }: { frame: Frame; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const active = useInView(ref, 0.25);
  const ctx = useMemo(() => ({ active, near: true, index }), [active, index]);
  return (
    <FrameCtx.Provider value={ctx}>
      <div ref={ref} id={fr.id} className={`ws-row${fr.wide ? ' wide' : ''}${fr.cls ? ` ${fr.cls}` : ''}`} data-state={active ? 'active' : 'next'}>
        <div className="ws-visual"><Visual visual={fr.visual} show /></div>
        <div className="ws-copy">
          {fr.eyebrow && <p className="ws-eyebrow">{fr.eyebrow}</p>}
          <h2>{fr.title}</h2>
          {fr.body && <div className="ws-copy-body">{Children.toArray(fr.body)}</div>}
        </div>
      </div>
    </FrameCtx.Provider>
  );
}

export function Page({ id, chapter, title, rows, cls }: { id: string; chapter?: string; title: string; rows: Frame[]; cls?: string }) {
  const ui = useUi();
  return (
    <section id={id} className={`ws-story ws-single${cls ? ` ${cls}` : ''}`} aria-label={title}>
      {chapter && <div className="ws-stage-chapter">{fill(ui.chapterDash, { n: chapter })}<span>{title}</span></div>}
      {rows.map((r, k) => <Row key={r.id ?? k} frame={r} index={k} />)}
    </section>
  );
}

export type Contents = Array<{ label: string; href: string }>;

export function Cover({ id, chapter, title, contents, bg, lede, focus = [0.5, 0.5] }: {
  id: string; chapter: string; title: string; contents: Contents;
  bg: string; lede: string; focus?: [number, number];
}) {
  const ui = useUi();
  const src = bg.startsWith('/') ? bg : '/images/waterslop/' + bg;
  return (
    <section id={id} className="ws-op" aria-label={fill(ui.coverAria, { n: chapter, title })} data-no-zoom>
      <img className="ws-op-still" {...pic(src, '(max-width: 900px) 100vw, 76vw')} alt="" loading="lazy"
        style={{ objectPosition: `${focus[0] * 100}% ${focus[1] * 100}%` }} />
      <p className="ws-op-n">{fill(ui.coverN, { n: chapter })}</p>
      <h2 className="ws-op-title">{title}</h2>
      <p className="ws-op-lede">{lede}</p>
      <nav className="ws-op-contents" aria-label={fill(ui.coverContents, { n: chapter })}>
        {contents.map(c => <a key={c.href} href={c.href}>{c.label}</a>)}
      </nav>
    </section>
  );
}

/* Two pictures side by side. */
export function Pair({ a, b, altA, altB, base = '/images/waterslop/' }: { a: string; b: string; altA: string; altB: string; base?: string }) {
  return (
    <div className="ws-pair">
      <img src={base + a} alt={altA} loading="lazy" decoding="async" />
      <img src={base + b} alt={altB} loading="lazy" decoding="async" />
    </div>
  );
}
