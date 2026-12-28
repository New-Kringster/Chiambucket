'use client';
/* The demo video. Nothing of it loads until it is played but its still, and that only when the reader is near. */
import { useRef } from 'react';
import { AV1, PHONE, usePoster } from '@/components/clips';

export default function LumenVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const poster = usePoster(ref, '/images/posters/lumen-demo.webp');
  return (
    <video ref={ref} controls preload="none" poster={poster} playsInline width={1280} height={720}>
      <source src="/videos/lumen-demo.m.av1.mp4" type={AV1} media={PHONE} />
      <source src="/videos/lumen-demo.m.mp4" type="video/mp4" media={PHONE} />
      <source src="/videos/lumen-demo.webm" type="video/webm" />
      <source src="/videos/lumen-demo.mp4" type="video/mp4" />
    </video>
  );
}
