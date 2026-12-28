'use client';
import { useEffect, useRef, useState } from 'react';
import { slowNet } from '@/lib/net';
import { clipSources, usePoster, type ClipSource } from './clips';

type Props = {
  /** The clip's two files, the same name with each ending. */
  webm: string;
  mp4: string;
  /** Lightweight still shown before (and instead of) the clip. */
  poster: string;
  className?: string;
  /** How far below the fold to begin loading the clip. */
  rootMargin?: string;
  /** The clip is in the page's first view: put its poster in the HTML instead of waiting for it to come near. */
  first?: boolean;
};

/* The shapes of the clips whose height the page's CSS leaves to the poster: the poster now arrives late, so
   the space is held for it. */
const SHAPE: Record<string, string> = {
  '/images/csdp3.mp4': '620 / 720', '/images/csdp4.mp4': '828 / 720', '/images/pandus7.mp4': '1280 / 720',
  '/images/ProjJune20.mp4': '1280 / 720', '/images/ProjJune21.mp4': '1272 / 720',
  '/videos/captainspotify/queue-live.mp4': '720 / 588', '/videos/captainspotify/lyrics-live.mp4': '720 / 460',
};

/**
 * Decorative autoplaying loop that defers its own weight.
 * - Its poster loads when it is about a screen away, and the clip a little later, so nothing off screen costs
 *   anything on first load. Phones get lighter copies of both (components/clips.ts).
 * - It pauses whenever it scrolls off screen and resumes when it comes back.
 * - On a poor connection the clip is not fetched and the poster stands in; a tap on it loads the clip.
 *   With `prefers-reduced-motion` it is never fetched.
 */
export default function LazyVideo({ mp4, poster, className, rootMargin = '400px', first = false }: Props) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const still = usePoster(ref, poster, first);
  const [sources, setSources] = useState<ClipSource[] | null>(null);
  // Refs, not state: the observers and the load effect read the latest values
  // without re-running. `visible` = on screen now; `loaded` = sources injected.
  const visible = useRef(false);
  const loaded = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return; // keep the poster, fetch nothing

    const load = () => {
      near.disconnect();
      el.removeEventListener('click', load);
      setSources(clipSources(mp4.replace(/\.mp4$/, '')));
    };
    // Load once the clip nears the viewport, then play only while it is
    // actually on screen so off-screen loops stop decoding.
    const near = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      if (slowNet()) { near.disconnect(); el.addEventListener('click', load); }
      else load();
    }, { rootMargin });
    const onScreen = new IntersectionObserver((entries) => {
      visible.current = entries.some((e) => e.isIntersecting);
      if (!loaded.current) return; // the load effect below decides once sources exist
      if (visible.current) el.play()?.catch(() => {});
      else el.pause();
    });
    near.observe(el);
    onScreen.observe(el);
    return () => { near.disconnect(); onScreen.disconnect(); el.removeEventListener('click', load); };
  }, [rootMargin, mp4]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !sources) return;
    loaded.current = true;
    el.load();
    // Sources usually activate inside rootMargin, i.e. still below the fold:
    // only start playback if the clip is actually on screen right now.
    if (visible.current) el.play()?.catch(() => {});
  }, [sources]);

  return (
    <video ref={ref} className={className} poster={still} style={SHAPE[mp4] ? { aspectRatio: SHAPE[mp4] } : undefined}
      muted loop playsInline preload="none" aria-hidden="true">
      {sources?.map((s) => <source key={s.src} src={s.src} type={s.type} />)}
    </video>
  );
}
