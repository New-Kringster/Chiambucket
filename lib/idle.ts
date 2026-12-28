/*
  Calls `go` once the page has settled: everything it asked for at first has
  arrived (the load event) and the browser has nothing better to do. For what
  the page can do without until then: painted scenery, clips, status checks.
  Returns a cancel function. On a page reached by a link the load event is long
  past, so it only waits for an idle moment.
*/
export function whenIdle(go: () => void): () => void {
  let live = true;
  let timer = 0;
  const run = () => { if (live) { live = false; go(); } };
  const idle = () => {
    window.clearTimeout(timer);
    if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 2000 });
    else timer = setTimeout(run, 200) as unknown as number;
  };
  if (document.readyState === 'complete') idle();
  else {
    window.addEventListener('load', idle, { once: true });
    timer = window.setTimeout(idle, 20000); // one file that never arrives must not hold the rest back for good
  }
  return () => {
    live = false;
    window.clearTimeout(timer);
    window.removeEventListener('load', idle);
  };
}
