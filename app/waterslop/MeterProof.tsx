'use client';

import { useState } from 'react';
import { DN } from './drumnet-data';

/** Inspect the very same frame, cuts and ensemble scores as the film. */
export default function MeterProof({ label }: { label: string }) {
  const { digit, dot, conf, box, text } = DN.vote;
  const [selected, select] = useState<number>(conf.indexOf(DN.vote.minconf));
  const [left, top, , height] = box;
  const cuts = DN.cut.cuts;
  const x = left + cuts[selected] - cuts[0];
  const w = cuts[selected + 1] - cuts[selected];
  const centre = x + w / 2;

  return (
    <div className="ws-proof" data-no-zoom>
      <svg className="ws-capture" viewBox="0 0 800 530" aria-hidden="true">
        <defs>
          <clipPath id="ws-lens"><circle cx="130" cy="325" r="91" /></clipPath>
        </defs>
        <image href="/images/waterslop/dn/photo.webp" width="800" height="600" />
        <rect x={left - 5} y={top - 5} width={box[2] + 10} height={height + 10} fill="none" stroke="#fff0db" />
        <rect x={x} y={top} width={w} height={height} fill="#ff66462b" stroke="#ff7651" strokeWidth="2.5" />
        <path d={`M${centre} ${top + height} V325 H221`} fill="none" stroke="#ff7651" strokeWidth="1.8" />
        <g clipPath="url(#ws-lens)">
          <image href="/images/waterslop/dn/photo.webp" x={130 - 6 * centre} y={325 - 6 * (top + height / 2)} width="4800" height="3600" />
        </g>
        <circle cx="130" cy="325" r="91" fill="none" stroke="#ff7651" strokeWidth="3" />
      </svg>
      <div className="ws-proof-panel">
        <div className="ws-proof-caption"><span>DrumNet V10</span><b>{text} m³</b></div>
        <div className="ws-drums" role="group" aria-label={label}>
          {digit.map((n, i) => (
            <button key={i} type="button" aria-pressed={selected === i} className={i === dot ? 'decimal' : undefined}
              onFocus={() => select(i)} onClick={() => select(i)} onPointerEnter={e => { if (e.pointerType === 'mouse') select(i); }}>
              <span>{n}</span>
              <small>{Number((conf[i] * 100).toFixed(2))}%</small>
            </button>
          ))}
        </div>
        <p>{label}</p>
      </div>
    </div>
  );
}
