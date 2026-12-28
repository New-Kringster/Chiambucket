'use client';
/* ────────────────────────────────────────────────────────────────
   The Project June and Pip set pieces. Each is pure markup driven by
   CSS variables that HomeStory sets on its section from the scroll:
     --f, --g, --l   (June)  feeds, telemetry, signal path: 0 → 1 as each builds
     --c1 … --c3     the caption of each beat, 0 hidden → 1 shown
   Numbers that count up carry data-to / data-dp and are written by HomeStory.
   Every fact here comes from the Project June and Pip articles.
   ──────────────────────────────────────────────────────────────── */
import { useRef, type CSSProperties } from 'react';
import { usePoster } from '../../components/clips';
import { pic } from '@/lib/pic';
import { useHomeCopy } from './copyContext';

export type Beat = { title: string; text: string };

/* Every word here is the homepage copy's (useHomeCopy): the beats are its
   flagships[id].beats, the set pieces' own labels its june and pip. */

function Captions({ beats }: { beats: Beat[] }) {
  return (
    <ol className="hs-sp-caps">
      {beats.map((b, i) => (
        <li key={b.title} className="hs-sp-cap" style={{ '--v': `var(--c${i + 1})` } as CSSProperties}>
          <h3>{b.title}</h3>
          <p>{b.text}</p>
        </li>
      ))}
    </ol>
  );
}

/* ── Project June: mission control ── */
const FEEDS = ['left', 'center', 'right'] as const;
// The night run's readings, as shown in the article's console (CommandLink.tsx).
// Their labels are the copy's june.tele, in this order.
const TELE = [
  { to: 1.4602, dp: 4, unit: '°N' },
  { to: 103.8359, dp: 4, unit: '°E' },
  { to: 26, dp: 0, unit: '' },
  { to: 29.2, dp: 1, unit: '°C' },
  { to: 67, dp: 0, unit: '%' },
  { to: 3, dp: 1, unit: 'km/h' },
];

/** One phone's feed: its still comes when the chapter is near, its clip when HomeStory plays it. */
function Feed({ name }: { name: (typeof FEEDS)[number] }) {
  const ref = useRef<HTMLVideoElement>(null);
  const still = usePoster(ref, `/images/home/feed-${name}.webp`);
  return <video ref={ref} muted loop playsInline preload="none" poster={still} data-clip={`/videos/rover-${name}-night`} />;
}

export function JuneHud() {
  const { june: c, flagships } = useHomeCopy();
  return (
    <div className="hs-sp hs-jh">
      <div className="hs-jh-visual" aria-hidden="true">
        <div className="hs-jh-feeds">
          {FEEDS.map((key, i) => (
            <figure key={key} className="hs-jh-feed" style={{ '--i': i } as CSSProperties}>
              <Feed name={key} />
              <figcaption><b>{c.feeds[key].label}</b><span>{c.feeds[key].phone}</span></figcaption>
              <i className="hs-jh-live">{c.live}</i>
            </figure>
          ))}
        </div>
        <div className="hs-jh-strip">
          <dl className="hs-jh-tele">
            {TELE.map((t, i) => (
              <div key={i} style={{ '--i': i } as CSSProperties}>
                <dt>{c.tele[i]}</dt>
                <dd><b data-to={t.to} data-dp={t.dp}>{t.to.toFixed(t.dp)}</b>{t.unit && <span>{t.unit}</span>}</dd>
              </div>
            ))}
            <div className="hs-jh-place" style={{ '--i': TELE.length } as CSSProperties}><dt>{c.place}</dt><dd><b>{c.placeName}</b></dd></div>
          </dl>
          <ol className="hs-jh-link">
            {/* one track from the first stop's centre to the last; it lights from the left */}
            <span className="hs-jh-wire"><i /></span>
            {c.link.map((n, i) => (
              <li key={i} style={{ '--i': i } as CSSProperties}><span className="hs-jh-node" /><b>{n.label}</b><span>{n.sub}</span></li>
            ))}
          </ol>
        </div>
      </div>
      <Captions beats={flagships['proj-june'].beats} />
    </div>
  );
}

/* ── Pip: the 3D Tab5 from the article (pipStage.ts draws it in .hs-pt-gl) ──
   The visual box is where the tablet settles, facing us, for the beats; its
   own screen plays the recordings. Without WebGL or with reduced motion the
   box shows the recordings' stills instead. */
// Their alt text is the copy's pip.shots, in this order.
const PIP_SHOTS = ['point', 'drawer', 'switch'];

export function PipTab() {
  const { pip: c, flagships } = useHomeCopy();
  return (
    <div className="hs-sp hs-pt">
      <div className="hs-pt-visual">
        <div className="hs-pt-shots">
          {PIP_SHOTS.map((key, i) => (
            <img key={key} className={`is-${i + 1}`} src={`/videos/pip/${key}.webp`} alt={c.shots[i]} loading="lazy" decoding="async" />
          ))}
        </div>
      </div>
      <Captions beats={flagships['proj-pip'].beats} />
    </div>
  );
}
