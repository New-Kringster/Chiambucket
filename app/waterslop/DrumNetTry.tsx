'use client';
/*
  DrumNetTry: the "Try it" row after the DrumNet film, framed from the CDN
  (https://cdn.chiambucket.com/drumnet/, source in OCRProj's web/drumnet-try).
  The framed page runs DrumNet V10 and WindowNet in the visitor's browser, so a
  photo never leaves the device, and it can take the photo with the camera,
  hence allow="camera". Its own words are English only.

  The page posts {drumnetTry: 'height', h} whenever its height changes, so the
  frame follows it; until then the CSS holds a typical height. The frame gets
  its address only when it is about half a screen away (its models are heavy),
  and after the listener is attached, so the first message isn't lost.
*/
import { useEffect, useState } from 'react';
import { useNear } from '@/lib/useNear';

const ORIGIN = 'https://cdn.chiambucket.com';

export default function DrumNetTry({ title }: { title: string }) {
  const [frame, near] = useNear<HTMLIFrameElement>('50% 0px');
  const [h, setH] = useState<number | null>(null);
  const [src, setSrc] = useState<string>();
  useEffect(() => {
    if (!near) return;
    const on = (e: MessageEvent) => {
      if (e.origin !== ORIGIN || e.source !== frame.current?.contentWindow) return;
      const d = e.data as { drumnetTry?: string; h?: number } | null;
      if (d?.drumnetTry === 'height' && typeof d.h === 'number' && d.h > 0) setH(Math.ceil(d.h));
    };
    addEventListener('message', on);
    setSrc(`${ORIGIN}/drumnet/`);
    return () => removeEventListener('message', on);
  }, [near, frame]);
  return (
    <iframe
      ref={frame}
      className="ws-dn-try"
      src={src}
      title={title}
      allow="camera"
      loading="lazy"
      data-no-zoom
      style={h ? { height: h } : undefined}
    />
  );
}
