/*
  Which file of a clip to play, and when its still loads.

  Every clip has the original pair (<name>.webm and .mp4) and two phone copies
  made by scripts/gen-clips.mjs: <name>.m.av1.mp4 and <name>.m.mp4 (H.264, for
  iPhones without an AV1 decoder, which say so themselves). Phones, and any
  screen on a poor connection, are offered the phone copies first. A browser
  that can't use one source moves on to the next, so the original still plays.

  A <video poster> always loads at once, however far down the page it is, so
  usePoster holds each one back until its video comes near the screen.
*/
import { useEffect, useState, type RefObject } from 'react';
import { PIC_WIDTHS, picUrl } from '@/lib/pic';
import { slowNet } from '@/lib/net';

export type ClipSource = { src: string; type: string };
export const AV1 = 'video/mp4; codecs="av01.0.05M.08"';
/** Phones, upright or on their side. */
export const PHONE = '(max-width: 900px), (max-height: 500px) and (pointer: coarse)';

/** Clips whose AV1 copy came out no smaller than the H.264 one, or lost the LiDAR points' colours, so there is none
    (gen-clips.mjs reads this list). */
const H264_ONLY = ['/videos/pantry/scan', '/videos/pip/control', '/videos/pip/point', '/videos/tab5spotify/lyrics-classic', '/videos/stackchan-lidar/demo', '/videos/reels/lidar'];

const small = () => matchMedia(PHONE).matches || slowNet();

/** A clip's sources, best first. `base` is its path without the extension. */
export function clipSources(base: string, order: ('webm' | 'mp4')[] = ['webm', 'mp4']): ClipSource[] {
  const originals = order.map((x) => ({ src: `${base}.${x}`, type: `video/${x}` }));
  if (!small()) return originals;
  const phone = [{ src: `${base}.m.av1.mp4`, type: AV1 }, { src: `${base}.m.mp4`, type: 'video/mp4' }];
  return [...phone.slice(H264_ONLY.includes(base) ? 1 : 0), ...originals];
}

/** The one file to use where a video is made or switched by hand. */
export function pickClip(base: string, av1 = true): string {
  if (!small()) return `${base}.mp4`;
  av1 &&= !H264_ONLY.includes(base) && !!document.createElement('video').canPlayType(AV1);
  return `${base}.m${av1 ? '.av1' : ''}.mp4`;
}

/** The smallest copy of a still that is sharp at this width, or the original where AVIF isn't supported. */
function loadStill(src: string, width: number): Promise<string> {
  const need = width * Math.min(devicePixelRatio || 1, 2);
  const w = PIC_WIDTHS.find((x) => x >= need * 0.9);
  if (!w) return Promise.resolve(src);
  const img = new Image();
  img.src = picUrl(src, w);
  return img.decode().then(() => img.src, () => src);
}

/** The poster for the video in `ref`: nothing until it is within a screen of the view. `eager` is for a video
    in a page's first view, whose poster should be in the HTML. */
export function usePoster(ref: RefObject<HTMLVideoElement | null>, src: string, eager = false): string | undefined {
  const [url, setUrl] = useState<string | undefined>(eager ? src : undefined);
  useEffect(() => {
    const el = ref.current;
    if (!el || eager) return;
    let live = true;
    const io = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      io.disconnect();
      loadStill(src, el.clientWidth || 480).then((u) => { if (live) setUrl(u); });
    }, { rootMargin: '100% 0px' });
    io.observe(el);
    return () => { live = false; io.disconnect(); };
  }, [ref, src, eager]);
  return url;
}
