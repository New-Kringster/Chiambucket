'use client';
/*
  CaptainTry: the "Try it" Chain Captain, framed from the CDN
  (https://cdn.chiambucket.com/captain-spotify/try/, source in the CaptainSpotify
  repo's web/try). It is the same page Braven shares on its own, so the article
  and the shared copy never drift apart. It is transparent and has no words
  but its three pose buttons, which ?lang= translates.

  The page posts {captainTry: 'height', h} whenever its height changes, so the
  frame follows it; until then the CSS holds a typical height. The frame gets
  its address only when it is about half a screen away, and after the listener
  is attached, so the first message isn't lost.
*/
import { useEffect, useState } from 'react';
import { useNear } from '@/lib/useNear';

const ORIGIN = 'https://cdn.chiambucket.com';

export default function CaptainTry({ lang, title }: { lang: string; title: string }) {
  const [frame, near] = useNear<HTMLIFrameElement>('50% 0px');
  const [h, setH] = useState<number | null>(null);
  const [src, setSrc] = useState<string>();
  useEffect(() => {
    if (!near) return;
    const on = (e: MessageEvent) => {
      if (e.origin !== ORIGIN || e.source !== frame.current?.contentWindow) return;
      const d = e.data as { captainTry?: string; h?: number } | null;
      if (d?.captainTry === 'height' && typeof d.h === 'number' && d.h > 0) setH(Math.ceil(d.h));
    };
    addEventListener('message', on);
    setSrc(`${ORIGIN}/captain-spotify/try/?lang=${lang}`);
    return () => removeEventListener('message', on);
  }, [lang, near, frame]);
  return (
    <iframe
      ref={frame}
      className="cs-try"
      src={src}
      title={title}
      allow="autoplay"
      data-no-zoom
      style={h ? { height: h } : undefined}
    />
  );
}
