import type { CSSProperties } from 'react';
import { picUrl } from '@/lib/pic';

/* the pictures' own sizes, for the room story.css keeps for them */
const SIZE: Record<string, [number, number]> = {
  'v05-rig-a': [567, 426], 'v05-rig-b': [567, 426], 'metersim-control': [614, 676], 'metersim-designs': [1200, 1370], 'metersim-presets': [1200, 1538],
  'metersim-halfroll': [522, 702], 'metersim-effects': [630, 1187], 'metersim-display-rig': [640, 344], 'simgen2-overlay': [1400, 1050],
  'agents-resources-sketch': [1132, 741], 'scheduler-compute': [1158, 843], 't3-tailscale': [1122, 486], 'fw-setup': [1074, 861], dashboard: [1280, 800],
  'ov2640-svga': [670, 655], 'ov2640-cif': [591, 651], 'led-banding': [800, 600], 'led-no-banding': [800, 600], 'cam-grey': [800, 600], 'cam-colour': [800, 600],
  'focus-setup': [1400, 1050], 'pcb-3d-top': [900, 1143], 'v2-vs-devboard': [1400, 1050], 'enc-reference': [1135, 632], 'enc-final': [635, 847],
  'adapter-distance': [1323, 892], 'adapter-done-b': [571, 428],
};

/* A picture shown at its own size, up to the space it has, with its lighter AVIF
   copies: a phone's (small: for one of two side by side) and a desktop's.
   A <picture> rather than pic(): srcset with sizes would replace the picture's
   own size with the one in sizes. display: contents leaves the layout to the <img>. */
export default function Shot({ src, alt, className, small }: { src: string; alt: string; className?: string; small?: boolean }) {
  const [w, h] = SIZE[src.slice(src.lastIndexOf('/') + 1).replace('.webp', '')];
  return (
    <picture style={{ display: 'contents' }}>
      <source type="image/avif" media="(max-width: 900px)" srcSet={picUrl(src, small ? 480 : 828)} />
      <source type="image/avif" media="(max-width: 2600px)" srcSet={picUrl(src, 1280)} />
      <img src={src} alt={alt} loading="lazy" decoding="async" className={className} width={w} height={h} style={{ '--w': `${w}px`, '--r': +(w / h).toFixed(4) } as CSSProperties} />
    </picture>
  );
}

/* Part of a picture, enlarged: `zoom` times as wide as its frame and placed like a
   background at x% y%. An <img>, because a background is fetched with the page
   however far down it is. The frame needs position: relative and overflow: hidden. */
export function Crop({ src, zoom, x, y }: { src: string; zoom: number; x: number; y: number }) {
  return <img src={src} alt="" loading="lazy" decoding="async" draggable={false}
    style={{ position: 'absolute', left: `${x}%`, top: `${y}%`, width: `${zoom * 100}%`, maxWidth: 'none', height: 'auto', transform: `translate(${-x}%, ${-y}%)` }} />;
}
