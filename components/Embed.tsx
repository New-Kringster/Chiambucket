'use client';
/*
  A page from another site in a frame: a YouTube player, a Figma file, a PDF viewer. Each is 0.5 to 5 MB, and
  loading="lazy" alone starts one up to 2,500 px before it is seen on a slow phone, so the address is only given
  to the frame when it is about half a screen away. The box around it already has its size.

  `poster` is a YouTube video's own still. On a poor connection it stands in with a play button, and the player
  loads on the tap.
*/
import { useEffect, useState, type IframeHTMLAttributes } from 'react';
import { pic } from '@/lib/pic';
import { slowNet } from '@/lib/net';
import { useNear } from '@/lib/useNear';

type Props = IframeHTMLAttributes<HTMLIFrameElement> & { src: string; title: string; poster?: string };

export default function Embed({ src, poster, ...rest }: Props) {
  const [ref, near] = useNear<HTMLIFrameElement>('50% 0px');
  const [show, setShow] = useState<'nothing' | 'still' | 'page' | 'tapped'>('nothing');
  useEffect(() => { if (near) setShow(poster && slowNet() ? 'still' : 'page'); }, [near, poster]);
  if (show === 'still' && poster) {
    return (
      <button type="button" className="yt-still" aria-label={rest.title} onClick={() => setShow('tapped')}>
        <img {...pic(poster, '(max-width: 900px) 100vw, 900px')} alt="" width={1280} height={720} />
        <svg viewBox="0 0 68 48" width="68" height="48" aria-hidden="true"><rect width="68" height="48" rx="13" fill="#f03" /><path d="M27 14v20l18-10z" fill="#fff" /></svg>
        <style>{`
          .yt-still { position: absolute; inset: 0; width: 100%; height: 100%; padding: 0; border: 0; background: #000; cursor: pointer; }
          .yt-still img { width: 100%; height: 100%; object-fit: cover; display: block; }
          .yt-still svg { position: absolute; inset: 0; margin: auto; }
          .yt-still:focus-visible { outline: 2px solid #fff; outline-offset: -4px; }
        `}</style>
      </button>
    );
  }
  return <iframe ref={ref} src={show === 'nothing' ? undefined : show === 'tapped' ? `${src}${src.includes('?') ? '&' : '?'}autoplay=1` : src} {...rest} />;
}
