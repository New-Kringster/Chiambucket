'use client';
/*
  Temporary diagnostic, shown only with ?diag in the URL: a panel listing what
  every video's play() returned (allowed, or refused and why), to find out why
  videos wait so long to start on an iPhone. Remove before merging.
*/
import { useEffect, useState } from 'react';

type Row = { ok: number; no: number; err: string; firstOk: number | null; rs: number };

export default function AutoplayDiag() {
  const [on, setOn] = useState(false);
  const [, tick] = useState(0);
  const [info, setInfo] = useState<{ rows: Record<string, Row>; test: string; tap: number | null; env: string }>({ rows: {}, test: 'running', tap: null, env: '' });
  useEffect(() => {
    if (!/[?&]diag\b/.test(location.search)) return;
    setOn(true);
    const t0 = performance.now();
    const s = info;
    const mm = (q: string) => (matchMedia(q).matches ? 'yes' : 'no');
    s.env = `reduce-motion ${mm('(prefers-reduced-motion: reduce)')}, hover ${mm('(hover: hover)')}, save-data ${(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ? 'yes' : 'no'}`;
    const name = (v: HTMLMediaElement) => (v.currentSrc || v.src || v.querySelector('source')?.getAttribute('src') || '?').split('/').slice(-2).join('/');
    const P = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function (this: HTMLMediaElement) {
      const v = this, k = name(v);
      const r = (s.rows[k] ??= { ok: 0, no: 0, err: '', firstOk: null, rs: 0 });
      const p = P.call(v);
      p.then(() => { r.ok++; r.firstOk ??= Math.round((performance.now() - t0) / 1000); r.rs = v.readyState; }, (e: Error) => { r.no++; r.err = `${e.name}: ${e.message}`.slice(0, 90); r.rs = v.readyState; });
      return p;
    };
    // a plain muted inline video, played as soon as the page loads, with no other code involved
    const v = document.createElement('video');
    v.muted = true; v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    v.src = '/videos/reels/pip.mp4';
    v.style.cssText = 'position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:0.01;pointer-events:none';
    document.body.appendChild(v);
    P.call(v).then(() => { s.test = 'allowed'; }, (e: Error) => { s.test = `refused, ${e.name}: ${e.message}`.slice(0, 120); });
    const tap = () => { s.tap ??= Math.round((performance.now() - t0) / 1000); };
    document.addEventListener('touchend', tap, { capture: true, passive: true });
    document.addEventListener('click', tap, { capture: true });
    const id = setInterval(() => tick((n) => n + 1), 500);
    return () => { clearInterval(id); HTMLMediaElement.prototype.play = P; v.remove(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (!on) return null;
  return (
    <div style={{ position: 'fixed', left: 6, right: 6, top: 70, zIndex: 99999, maxHeight: '46vh', overflow: 'auto', background: 'rgba(0,0,0,.86)', color: '#e8ffe8', font: '11px/1.35 ui-monospace, Menlo, monospace', padding: 8, borderRadius: 8, pointerEvents: 'none', whiteSpace: 'pre-wrap' }}>
      {`plain muted video test: ${info.test}\n${info.env}\nfirst tap or click: ${info.tap === null ? 'none yet' : info.tap + ' s'}\n`}
      {Object.entries(info.rows).map(([k, r]) => `${k}: ok ${r.ok}${r.firstOk !== null ? ` (first at ${r.firstOk} s)` : ''}, refused ${r.no}${r.err ? `, ${r.err}` : ''}, readyState ${r.rs}`).join('\n')}
    </div>
  );
}
