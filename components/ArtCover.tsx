/*
  An article's cover picture, the first thing the reader waits for: the only picture that is not lazy, and first in
  line. It is contained in a box 58vw tall on phones, so `phone` is the share of the screen's width it covers there
  (100vw unless the picture is tall).
*/
import { pic } from '@/lib/pic';

export default function ArtCover({ src, alt, phone = '100vw' }: { src: string; alt: string; phone?: string }) {
  return <div className="art-hero-bg"><img {...pic(src, `(max-width: 900px) ${phone}, 45vw`)} alt={alt} fetchPriority="high" /></div>;
}
