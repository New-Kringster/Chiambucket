/*
  When to start something heavy that nobody asked for yet, such as a page's 3D
  opening, whose still picture is already up.

  With a mouse: as soon as the page has loaded and the browser is idle.
  On touch screens: on the first touch or scroll, or a few seconds after the
  page has loaded, so its text, pictures and fonts have the connection first.

  `go` is told whether the connection is poor (slowNet); the caller decides what
  a poor connection gets instead. Returns a function that calls it off.
*/
import { slowNet } from '@/lib/net';

const SIGNS = ['scroll', 'wheel', 'pointerdown', 'touchstart', 'keydown'] as const;

export function whenSettled(go: (slow: boolean) => void): () => void {
  const touch = matchMedia('(hover: none), (max-width: 900px)').matches;
  let timer = 0, idle = 0, done = false;
  const stop = () => {
    done = true;
    clearTimeout(timer);
    if (idle) window.cancelIdleCallback?.(idle);
    window.removeEventListener('load', loaded);
    for (const s of SIGNS) window.removeEventListener(s, run);
  };
  const run = () => { if (done) return; stop(); go(slowNet()); };
  const loaded = () => {
    if (done) return;
    if (touch) timer = window.setTimeout(run, 4000);
    else if (window.requestIdleCallback) idle = window.requestIdleCallback(run, { timeout: 1500 });
    else timer = window.setTimeout(run, 300);
  };
  for (const s of SIGNS) window.addEventListener(s, run, { passive: true });
  if (document.readyState === 'complete') loaded(); else window.addEventListener('load', loaded);
  return stop;
}
