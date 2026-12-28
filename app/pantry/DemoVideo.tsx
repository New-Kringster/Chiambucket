'use client';
/* A phone demo filmed in one take, beside cards that jump to each moment.
   Shared by /pantry and /scroll-ruler: `base` is the folder holding demo.webm,
   demo.mp4, their phone copies, demo.webp (the poster) and moment-1..n.webp (the
   cards' stills). The film loads only when it is played. */
import { useRef, useState } from 'react';
import { AV1, PHONE, usePoster } from '@/components/clips';
import { pic } from '@/lib/pic';

export type Moment = { t: number; label: string; note: string };
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function DemoVideo({ base, moments, label }: { base: string; moments: Moment[]; label: string }) {
  const v = useRef<HTMLVideoElement>(null);
  const [now, setNow] = useState(0);
  const still = usePoster(v, base + 'demo.webp');
  const seek = (t: number) => {
    const el = v.current; if (!el) return;
    el.currentTime = t;
    el.play().catch(() => {});
  };
  const at = moments.reduce((k, m, i) => (now >= m.t ? i : k), 0);
  return (
    <div className="pt-demo" data-no-zoom>
      <video ref={v} className="pt-demo-video" controls playsInline muted preload="none" poster={still}
        onTimeUpdate={(e) => setNow(e.currentTarget.currentTime)} aria-label={label}>
        <source src={base + 'demo.m.av1.mp4'} type={AV1} media={PHONE} />
        <source src={base + 'demo.m.mp4'} type="video/mp4" media={PHONE} />
        <source src={base + 'demo.webm'} type="video/webm" />
        <source src={base + 'demo.mp4'} type="video/mp4" />
      </video>
      <ol className="pt-demo-moments">
        {moments.map((m, i) => (
          <li key={m.t}>
            <button type="button" className={i === at && now > 0 ? 'is-on' : ''} onClick={() => seek(m.t)}>
              <img {...pic(`${base}moment-${i + 1}.webp`, '240px')} alt="" loading="lazy" />
              <span className="pt-demo-text">
                <span className="pt-demo-time">{mmss(m.t)}</span>
                <b>{m.label}</b>
                <span className="pt-demo-note">{m.note}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
