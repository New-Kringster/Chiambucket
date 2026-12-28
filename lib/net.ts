/*
  Is this visitor on a poor connection? Anything heavy that plays or loads by
  itself (clips, 3D models) asks first, and leaves its still picture up instead;
  a tap on a play button still loads it.

  Chrome on Android says so itself (navigator.connection). Safari never does,
  so there the answer comes from how the page's own files arrived: the speed of
  the larger ones, and the wait for the first byte.
*/
type Conn = { saveData?: boolean; effectiveType?: string; downlink?: number };

let known: boolean | null = null;

export function slowNet(): boolean {
  if (typeof navigator === 'undefined') return false;
  const c = (navigator as Navigator & { connection?: Conn }).connection;
  if (c?.saveData) return true;
  if (c?.effectiveType && c.effectiveType !== '4g') return true;
  if (c?.downlink && c.downlink < 1.2) return true; // before it has measured anything, Chrome says 1.6 give or take 0.2
  if (known !== null) return known;
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (!nav) return false;
  const files = (performance.getEntriesByType('resource') as PerformanceResourceTiming[]).filter((r) => r.encodedBodySize > 15000 && r.transferSize > 0 && r.responseEnd > r.responseStart);
  if (files.length < 2) return nav.responseStart - nav.requestStart > 900;
  // all files share one line: total bytes over the time during which any of them was arriving
  const spans = files.map((r) => [r.responseStart, r.responseEnd]).sort((a, b) => a[0] - b[0]);
  let busy = 0, end = 0;
  for (const [s, e] of spans) { busy += Math.max(0, e - Math.max(s, end)); end = Math.max(end, e); }
  const kbps = (files.reduce((n, r) => n + r.encodedBodySize, 0) * 8) / Math.max(busy, 1);
  return (known = kbps < 1500);
}
