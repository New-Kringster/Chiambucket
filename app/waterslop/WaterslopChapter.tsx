'use client';

import { useEffect, useRef } from 'react';
import { chapterMarkup } from './chapter/markup.js';
import './chapter/chapter.css';
import './waterslop.css';
import { whenSettled } from '@/lib/settle';
import { slowNet } from '@/lib/net';
import { whenNear } from './near';

// Rendered on the server too, so the component notes are in the HTML. The
// exported chapter numbers itself V and calls the board WaterSlop; the article
// passes its own labels, already filled with its numeral and in the page's language.
// Everything else in the exported markup stays as the WaterSlop project made it.
type Labels = { dash: string; colon: string; name: string };
const markupFor = (l: Labels) => chapterMarkup().replace('Chapter - V', () => l.dash).replace('Chapter V:', () => l.colon).replace('WaterSlop PCB', () => l.name);

export default function WaterslopChapter({ labels }: { labels: Labels }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let off = false, started = false, at = '', unmount = () => {};
    const start = async (slow: boolean) => {
      if (started || off) return;
      started = true;
      const { mountChapter } = await import('./chapter/chapter.js');
      if (off) return;
      el.removeEventListener('click', onLink);
      unmount = mountChapter(el, {
        assetBase: '/waterslop/',
        at,
        // on a poor connection the 3D waits for the reader to reach it; the words don't
        ready: slow ? whenNear(el, 0) : undefined,
      });
    };
    // An address naming one of the chapter's own stops: only its code knows where that is. A section of the page with
    // the same name (power, camera, enclosure) comes first, and the browser finds that one by itself.
    const { hash } = window.location;
    const there = hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
    const toStop = hash.length > 1 && (!there || el.contains(there));
    const onLink = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      e.preventDefault();
      window.history.pushState(null, '', a.hash);
      at = a.hash.slice(1);   // the chapter goes there as it wakes
      start(slowNet());
    };
    el.addEventListener('click', onLink);
    let stop = () => {};
    if (toStop) start(slowNet());
    else stop = whenSettled((slow) => { whenNear(el, 1.5).then(() => start(slow)); });
    return () => { off = true; stop(); el.removeEventListener('click', onLink); unmount(); };
  }, []);
  return (
    <div
      ref={root}
      className="ws-chapter"
      data-no-zoom
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: markupFor(labels) }}
    />
  );
}

/* The exported chapter ends with a 'Component notes and sources' block and a skip
   link to it; the article keeps the chapter to the animation. The notes block is
   not removed, though: at the last stop the chapter's Next button scrolls it into
   view, so it stays as an empty, invisible anchor at the chapter's end, and Next
   carries the reader on to the section after the chapter. With display: none,
   Next had nowhere to go and did nothing. It sits 100svh up, where the DrumNet
   film (pulled up over the chapter's last screen) takes over on the same photo. */
export function WaterslopChapterStyle() {
  /* Its top-anchored titles clear the fixed site nav: PageFx measures the nav as --ws-nav. */
  return <style>{`.ws-chapter .skip { display: none; } .ws-pcb .ws-chapter #reading { display: block; position: relative; top: -100svh; height: 0; margin: 0; padding: 0; border: 0; overflow: hidden; visibility: hidden; } .ws-chapter { --ws-top-inset: var(--ws-nav, 0px); }`}</style>;
}
