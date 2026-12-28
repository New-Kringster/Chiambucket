'use client';
import { useEffect, useState } from 'react';
import { useNear } from '@/lib/useNear';

/*
  PdfEmbed — a PDF shown in the article. Desktop browsers get their own PDF
  viewer in the frame. On touch screens (iOS Safari in particular) a PDF in a
  frame shows only its first page and cannot be scrolled, so there it goes
  through Google's document viewer, which renders every page as a scrollable
  page. The link under each embed still opens the file itself.

  Nothing loads until the frame is about half a screen away: the files are
  several MB, and loading="lazy" alone starts them 2,500 px early on a slow
  connection.
*/
export default function PdfEmbed({ src, title }: { src: string; title: string }) {
  const [frame, near] = useNear<HTMLIFrameElement>('50% 0px');
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    if (!near) return;
    // Google's viewer fetches the file itself, so a path on this site needs its full address.
    const abs = new URL(src, window.location.href).href;
    setUrl(window.matchMedia('(pointer: coarse)').matches ? `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(abs)}` : src);
  }, [src, near]);
  return <iframe ref={frame} src={url} title={title} />;
}
