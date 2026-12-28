import { pic } from '@/lib/pic';

/* The pictures' own sizes, so the page can hold their place before they arrive,
   and the width of their extra small copy (scripts/gen-small.mjs). The two
   icons need theirs: they are narrower than the 480 their copy is listed as,
   and would be drawn that much too small. */
const SIZE: Record<string, [width: number, height: number, small?: number]> = {
  '/images/homelab/agents.webp': [1000, 443, 140],
  '/images/homelab/newmain.webp': [1000, 575, 140],
  '/images/homelab/caca.webp': [919, 512, 140],
  '/images/homelab/servertop.webp': [942, 598, 140],
  '/images/homelab/blade.webp': [1000, 738, 140],
  '/images/hl-rack-real.jpg': [637, 1400, 280],
  '/images/npm-icon.webp': [192, 192],
  '/images/cloudflare-icon.webp': [192, 192],
};

type Props = Omit<React.ComponentProps<'img'>, 'src' | 'srcSet' | 'width' | 'height'> & {
  src: string;
  /** How wide it is drawn, as in an <img>'s `sizes`. */
  sizes: string;
  /** In the first view: load it with the page. Everything else waits until it is near the screen. */
  first?: boolean;
};

/** A picture of this page, in the small copies lib/pic.ts points at (SVGs as they are). */
export default function Pic({ src, sizes, alt = '', first = false, ...rest }: Props) {
  const [width, height, small] = SIZE[src] ?? [];
  const file: React.ComponentProps<'img'> = src.endsWith('.svg') ? { src } : pic(src, sizes);
  if (small) file.srcSet = `/r${src.replace(/\.\w+$/, '')}.small.avif ${small}w, ${file.srcSet}`;
  return <img {...file} alt={alt} width={width} height={height} loading={first ? undefined : 'lazy'} decoding="async" {...rest} />;
}
