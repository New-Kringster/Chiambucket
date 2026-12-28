/*
  A picture in an article's text: phone-sized copies (lib/pic.ts), loaded when the reader is near it, in a box
  that already has its shape so nothing moves when it arrives.

  `w` and `h` are the file's own size. Article pictures show at that size at most, no wider than the column and
  no taller than `vh` percent of the screen (.art-section > img in mainstyle.css). The width is spelled out here
  because a picture with a srcset has no size of its own: the browser would take it from `sizes`.

  In a grid, or where the page's CSS already gives the width, pass `fit={false}` and the width it shows at as
  `sizes`. `late` is for a heavy picture near the top of an article (see LateImg).
*/
import { pic } from '@/lib/pic';
import LateImg from './LateImg';

type Props = { src: string; w: number; h: number; alt: string; className?: string; sizes?: string; fit?: boolean; vh?: number; late?: boolean };

export default function ArtImg({ src, w, h, alt, className, sizes, fit = true, vh = 76, late = false }: Props) {
  const shown = Math.min(900, w, Math.round((vh * 9.5 * w) / h));
  const phone = shown < 390 ? `${Math.round(shown * 0.66)}px` : '100vw'; // 2x at most, as pic() does for 100vw
  // the line drawings sit on a plate, whose padding (.art-diagram) counts in their size
  const plate = className === 'art-diagram' ? 'clamp(28px, 4.8vw, 56px) + 2px' : '0px';
  const p = pic(src.replace(/\.avif$/, '.webp'), sizes ?? `(max-width: 900px) ${phone}, ${shown}px`);
  const Img = late ? LateImg : 'img';
  return (
    <Img
      {...p}
      src={src}
      srcSet={p.srcSet.replace(p.src, src)}
      width={w}
      height={h}
      alt={alt}
      className={className}
      style={fit ? { width: plate === '0px' ? `min(100%, ${w}px, ${+((vh * w) / h).toFixed(2)}vh)` : `min(100%, ${w}px + ${plate}, (${vh}vh - ${plate.replace(' + ', ' - ')}) * ${(w / h).toFixed(4)} + ${plate})` } : undefined}
      loading="lazy"
    />
  );
}
