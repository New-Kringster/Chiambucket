'use client';

import { useEffect, useRef, useState } from 'react';
import { fill } from '@/lib/fill';
import type { ProjectJuneCopy } from './_copy/en';
import { pickClip, usePoster } from '@/components/clips';
import { slowNet } from '@/lib/net';
import './command-link.css';

type T = ProjectJuneCopy['console'];
const CAMERAS = ['left', 'center', 'right'] as const;
const NODES = ['pad', 'server', 'phones', 'rover'] as const;
type Camera = typeof CAMERAS[number];
type Run = 'day' | 'night';

// The console captures give one set of readings per run, not a time series.
const SNAPSHOTS = {
  day: { loc: 'Irau Dr', lat: '1.4614°N', lon: '103.8405°E', speed: '2 km/h', alt: '−12 m', temp: '30.2 °C', hum: '65%', sats: 21, bright: 'VBright' },
  night: { loc: 'Sembawang Park', lat: '1.4602°N', lon: '103.8359°E', speed: '3 km/h', alt: '+4 m', temp: '29.2 °C', hum: '67%', sats: 26, bright: 'Dark' },
};
const clip = (camera: Camera, run: Run) => `/videos/rover-${camera}-${run}`;

export default function CommandLink({ t }: { t: T }) {
  const [run, setRun] = useState<Run>('day');
  const [camera, setCamera] = useState<Camera>('center');
  const [stage, setStage] = useState<typeof NODES[number]>('phones');
  const player = useRef<HTMLVideoElement>(null);
  const still = usePoster(player, `${clip(camera, run)}.webp`);
  const data = SNAPSHOTS[run];

  useEffect(() => {
    const video = player.current!;
    video.src = pickClip(clip('center', 'day'));
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      // its length, so it can be scrubbed before it is played; on a poor connection it loads nothing until then
      else if (!slowNet()) video.preload = 'metadata';
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  // Each run was cut to the same length across all three phones. Keep the
  // playhead when changing angle, including when inspecting a paused frame.
  const switchView = (angle: Camera, trip: Run) => {
    const video = player.current!;
    if (angle === camera && trip === run) return;
    const time = trip === run ? video.currentTime : 0;
    const playing = !video.paused;
    setCamera(angle);
    setRun(trip);
    // once it has been played, a paused view shows its own frame; before that, the new view's still will do
    if (video.readyState > 0) video.preload = 'auto';
    video.src = pickClip(clip(angle, trip));
    video.currentTime = time;
    if (playing) video.play().catch(() => {});
  };

  const readings = [
    [t.metrics.speed, data.speed], [t.metrics.temp, data.temp], [t.metrics.hum, data.hum],
    [t.brightness, data.bright], [t.metrics.lat, data.lat], [t.metrics.lon, data.lon],
    [t.metrics.alt, data.alt], [t.metrics.sats, data.sats],
  ];

  return (
    <div className="pj-cl" data-no-zoom>
      <div className="pj-run">
        <strong>{data.loc}</strong>
        <div role="group" aria-label={t.toggleAria}>
          {(['day', 'night'] as const).map(key =>
            <button type="button" key={key} aria-pressed={run === key} onClick={() => switchView(camera, key)}>{t[key]}</button>)}
        </div>
      </div>
      <div className="pj-frame">
        <video ref={player} controls muted playsInline preload="none" poster={still}
          aria-label={fill(t.camAria[run], { label: t.feeds[camera].label })} />
        <div className="pj-angles" role="group" aria-label={t.camsAria}>
          {CAMERAS.map(key => (
            <button key={key} type="button" aria-label={t.feeds[key].show} aria-pressed={camera === key}
              onClick={() => switchView(key, run)}>
              <span>{t.feeds[key].label}</span>
              <small>{t.feeds[key].phone}</small>
            </button>
          ))}
        </div>
      </div>
      <p className="pj-caption">{t.feeds[camera].note}</p>
      <details>
        <summary>{t.telemetry}</summary>
        <dl>
          {readings.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </details>
      <details>
        <summary>{t.signalPath}</summary>
        <div className="pj-path" role="group" aria-label={t.trackAria}>
          {NODES.map(key => (
            <button type="button" key={key} aria-pressed={stage === key} onClick={() => setStage(key)}>
              {t.nodes[key].label}
            </button>
          ))}
        </div>
        <p>{t.nodes[stage].blurb}</p>
      </details>
    </div>
  );
}
