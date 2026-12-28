'use client';
/*
  An <img> that waits until it is within half a screen of the view. loading="lazy" alone starts a picture 2,500 px early
  on a slow connection, which puts a heavy one near the top of an article in line with the page's own scripts. For
  those only (ArtImg's `late`): an empty picture of the same shape holds the place, and without JavaScript the real
  one is in <noscript>.
*/
import type { ImgHTMLAttributes } from 'react';
import { useNear } from '@/lib/useNear';

export default function LateImg(p: ImgHTMLAttributes<HTMLImageElement>) {
  const [ref, near] = useNear<HTMLImageElement>('50% 0px');
  if (near) return <img {...p} loading="eager" />;
  const shape = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${p.width}' height='${p.height}'/%3E`;
  return (
    <>
      <img ref={ref} {...p} src={shape} srcSet={undefined} sizes={undefined} />
      <noscript><img {...p} /></noscript>
    </>
  );
}
