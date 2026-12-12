'use client';
import { useEffect, useRef, useState } from 'react';

/* SkipToEnd: a floating button in the bottom-left corner, on the OCR Reader
   article only. Through the walk-through it is "Skip to the end" and lands on
   the ending (the conclusion, then the report); once the ending is on screen it
   becomes "Back to top". It appears once the reader is past the hero. Both set
   data-ws-skipping while they travel, which lets the jump through the DrumNet
   film's short hold and the detent at its top.

   While it shows, <html data-ws-skip="on"> and --ws-skip-x / --ws-skip-w tell the
   stages to keep their dots and the film its player bar clear of it. On phones it
   rises above the film's player bar while the film fills the screen. Its two
   labels come from the page's copy. */
type Props = {
  target?: string;
  t: { toEnd: string; toTop: string };
  label: string;
  chapters: { id: string; title: string; numeral: string }[];
};

export default function SkipToEnd({ target = 'conclusion', t, label, chapters }: Props) {
  const [show, setShow] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const [lift, setLift] = useState(false);
  const btn = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let raf = 0;
    const html = document.documentElement;
    const sections = chapters.map(({ id }) => document.getElementById(id));
    const check = () => {
      raf = 0;
      const end = document.getElementById(target);
      const hero = document.querySelector('.ws-hero');
      if (!end) return;
      const past = hero ? hero.getBoundingClientRect().bottom < window.innerHeight * 0.4 : window.scrollY > window.innerHeight;
      const ending = end.getBoundingClientRect().top <= window.innerHeight * 0.6;
      // A pinned chapter may be many screens tall. Use its start, not a
      // percentage of its area, to identify the section under the reader.
      const upcoming = sections.findIndex(s => s && s.getBoundingClientRect().top > innerHeight * 0.4);
      setCurrent(upcoming === -1 ? sections.length - 1 : Math.max(0, upcoming - 1));
      setShow(past);
      setAtEnd(ending);
      // the stages and the film make room only while it can sit over them
      const on = past && !ending;
      const film = document.getElementById('drumnet');
      const fr = film?.getBoundingClientRect();
      setLift(Boolean(fr && fr.top < window.innerHeight * 0.5 && fr.bottom > window.innerHeight * 0.5));
      if (on) html.setAttribute('data-ws-skip', 'on'); else html.removeAttribute('data-ws-skip');
      const b = btn.current;
      if (b) { html.style.setProperty('--ws-skip-w', `${b.offsetWidth}px`); html.style.setProperty('--ws-skip-x', `${b.offsetLeft}px`); }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on); window.removeEventListener('resize', on);
      if (raf) cancelAnimationFrame(raf);
      html.removeAttribute('data-ws-skip'); html.style.removeProperty('--ws-skip-w'); html.style.removeProperty('--ws-skip-x');
    };
  }, [target, chapters]);

  const travel = () => {
    const html = document.documentElement;
    html.setAttribute('data-ws-skipping', '');
    window.setTimeout(() => html.removeAttribute('data-ws-skipping'), 3200);
  };
  const toTop = () => {
    travel();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) window.scrollTo({ top: Math.min(window.scrollY, window.innerHeight), behavior: 'instant' as ScrollBehavior });
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    history.replaceState(null, '', window.location.pathname);
  };
  const skip = () => {
    const end = document.getElementById(target);
    if (!end) return;
    travel();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // A long way down through pinned stages: jump most of it at once, then glide the
    // last screen. Pictures above may still be loading and move the ending, so check
    // where it is once the glide is done and settle on it.
    const y = end.getBoundingClientRect().top + window.scrollY;
    if (!reduced) window.scrollTo({ top: y - window.innerHeight, behavior: 'instant' as ScrollBehavior });
    window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
    history.replaceState(null, '', `#${target}`);
    const settle = (left: number) => window.setTimeout(() => {
      const off = end.getBoundingClientRect().top;
      if (Math.abs(off) > 2) window.scrollTo({ top: window.scrollY + off, behavior: 'instant' as ScrollBehavior });
      if (left > 1) settle(left - 1);
    }, 700);
    settle(3);
  };

  return (
    <>
      <div ref={btn} className={`ws-skip${show ? ' on' : ''}${lift ? ' lift' : ''}`} inert={!show}>
        <button type="button" popoverTarget="ws-index" aria-label={label} title={label}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M2 4h2m2 0h10M2 9h2m2 0h10M2 14h2m2 0h10" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span>{chapters[current].numeral}</span>
        </button>
        <button type="button" onClick={atEnd ? toTop : skip} title={atEnd ? t.toTop : t.toEnd} aria-label={atEnd ? t.toTop : t.toEnd}>
          <span>{atEnd ? t.toTop : t.toEnd}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ transform: atEnd ? 'rotate(180deg)' : undefined }}>
            <path d="M6 6l6 6 6-6M6 13l6 6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <nav popover="auto" id="ws-index" aria-label={label} onClick={event => {
        if (!(event.target as Element).closest('a')) return;
        travel();
        event.currentTarget.hidePopover();
      }}>
        {chapters.map(({ id, title, numeral }, i) => (
          <a key={id} href={`#${id}`} aria-current={i === current ? 'location' : undefined}>
            <span>{numeral}</span>{title}
          </a>
        ))}
      </nav>
      <style>{`
        .ws-skip { position: fixed; z-index: 60; left: clamp(14px, 1.6vw, 28px); bottom: max(20px, env(safe-area-inset-bottom)); display: flex; align-items: center; border: 1px solid #d8cbb85c; border-radius: 24px; background: #181716f5; color: #d8cbb8; opacity: 0; pointer-events: none; transition: opacity .2s, bottom .25s; }
        .ws-skip.on { opacity: 1; pointer-events: auto; }
        .ws-skip button { display: inline-flex; align-items: center; justify-content: center; gap: 6px; background: none; border: 0; min-height: 44px; min-width: 44px; padding: 0 13px; font: 600 12px/1.2 var(--sans); }
        .ws-skip button:first-child { min-width: 78px; color: #ff9b7d; font: 14px var(--serif); }
        .ws-skip button + button { border-left: 1px solid var(--line); }
        .ws-skip button:hover { color: var(--hi); }
        #ws-index { position: fixed; inset: auto auto max(76px,calc(env(safe-area-inset-bottom) + 56px)) clamp(12px,1.6vw,28px); margin: 0; width: min(350px,92vw); max-height: calc(100dvh - 170px); overflow: auto; overscroll-behavior: contain; padding: 12px 20px; background: #211f1d; color: var(--ink); border: 1px solid var(--line); border-radius: 16px; box-shadow: 0 12px 50px #0008; }
        #ws-index a { display: flex; align-items: center; gap: 10px; min-height: 42px; font: 500 14px var(--sans); }
        #ws-index a + a { border-top: 1px solid var(--line); }
        #ws-index a span { width: 32px; font-family: var(--serif); }
        #ws-index a:is(:hover,[aria-current]) { color: #ff9b7d; }
        /* the pinned stages keep their progress dots clear of it */
        html[data-ws-skip="on"] .ws-stage-dots { left: calc(var(--ws-skip-x, 20px) + var(--ws-skip-w, 150px) + 24px); width: min(28vw, 380px); }
        @media (max-width: 900px) {
          .ws-skip { left: 12px; bottom: max(16px, env(safe-area-inset-bottom)); }
          .ws-skip button + button span { display: none; }
          .ws-skip.lift + #ws-index { bottom: 144px; max-height: calc(100dvh - 228px); }
          /* above the film's two-row player bar while the film fills the screen */
          .ws-skip.lift { bottom: 88px; }
          html[data-ws-skip="on"] .ws-stage-dots { left: calc(var(--ws-skip-x, 12px) + var(--ws-skip-w, 120px) + 14px); width: max(60px, calc(100vw - var(--ws-skip-w, 120px) - 150px)); }
        }
        @media (prefers-reduced-motion: reduce) { .ws-skip { transition: opacity 0.2s ease; transform: none; } }
      `}</style>
    </>
  );
}
