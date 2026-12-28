/*
  Phone-sized pictures. Every raster in public/images has smaller AVIF copies
  under public/r/ (scripts/gen-pics.mjs makes them): 480, 828 and 1280 px wide,
  never upscaled. Spread the result on an <img>:

    <img {...pic('/images/x.webp', '(max-width: 900px) 100vw, 50vw')} alt="" loading="lazy" />

  `src` stays the original, so the lightbox still opens the full picture, and a
  browser that cannot decode AVIF falls back to it (the head script in
  app/layout.tsx drops srcset when a picture fails to load).

  Where a picture needs more than about 1550 px (large, on a sharp desktop
  screen) the browser takes the original, which is listed as 1920 wide.

  On phones a 3x screen would ask for a 1280 px copy of a full-width picture
  for no visible gain, so `100vw` on narrow screens is counted as 66vw: 2x.
*/
export const PIC_WIDTHS = [480, 828, 1280] as const;

export const picUrl = (src: string, w: (typeof PIC_WIDTHS)[number]) =>
  `/r${src.replace(/\.(webp|png|jpe?g)$/i, '')}.${w}.avif`;

export function pic(src: string, sizes = '(max-width: 900px) 100vw, 60vw') {
  return {
    src,
    srcSet: `${PIC_WIDTHS.map((w) => `${picUrl(src, w)} ${w}w`).join(', ')}, ${src} 1920w`,
    sizes: sizes.replace(/(\(max-width: ?\d+px\)) 100vw/g, '$1 66vw'),
    decoding: 'async' as const,
  };
}
