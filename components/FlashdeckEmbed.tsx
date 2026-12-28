'use client';
/*
  FlashdeckEmbed: Flashdeck's one-click install card for a project's firmware
  (https://flashdeck.shebang.pro/<slug>/embed), framed inside an article's setup
  steps. Its Connect WebSerial button flashes the newest firmware over Web
  Serial, so it needs Chrome or Edge on a computer; elsewhere the card links to
  Flashdeck instead.

  The card posts {flashdeck: 'height', h} whenever its size changes (and asks
  for more room while the flasher's dialog is open), so the frame follows it.
  Until the first message it holds the card's own 2:1 shape, which keeps the
  page from jumping when it loads (a taller box on phones, where the card
  stacks). The frame gets its address only when it is about half a screen away,
  and after the listener is attached, so
  the first message, sent once on load, isn't lost. The card picks its light or
  dark theme from the visitor's system setting.
*/
import { useEffect, useState } from 'react';
import { useNear } from '@/lib/useNear';

const ORIGIN = 'https://flashdeck.shebang.pro';

export default function FlashdeckEmbed({ slug, title }: { slug: string; title: string }) {
  const [frame, near] = useNear<HTMLIFrameElement>('50% 0px');
  const [h, setH] = useState<number | null>(null);
  const [src, setSrc] = useState<string>();
  useEffect(() => {
    if (!near) return;
    const on = (e: MessageEvent) => {
      if (e.origin !== ORIGIN || e.source !== frame.current?.contentWindow) return;
      const d = e.data as { flashdeck?: string; h?: number } | null;
      if (d?.flashdeck === 'height' && typeof d.h === 'number' && d.h > 0) setH(Math.ceil(d.h));
    };
    addEventListener('message', on);
    setSrc(`${ORIGIN}/${slug}/embed`);
    return () => removeEventListener('message', on);
  }, [slug, near, frame]);
  return (
    <iframe
      ref={frame}
      className="fd-embed"
      src={src}
      title={title}
      allow="serial"
      data-no-zoom
      style={h ? { height: h, aspectRatio: 'auto' } : undefined}
    />
  );
}
