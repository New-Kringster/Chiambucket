'use client';
/* A card's summary clip and its play button (ProjectReel), whose code and words are only fetched when the card is
   near the screen. */
import dynamic from 'next/dynamic';
import { useNear } from '@/lib/useNear';

const ProjectReel = dynamic(() => import('./ProjectReel'), { ssr: false });

export default function NearReel(p: { id: string; title: string }) {
  const [ref, near] = useNear<HTMLSpanElement>();
  return near ? <ProjectReel {...p} /> : <span ref={ref} aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />;
}
