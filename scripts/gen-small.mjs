// Copies for pictures that are drawn far smaller than the smallest size scripts/gen-pics.mjs makes (480 px):
// public/images/a/b.webp -> public/r/images/a/b.small.avif, at the width given here.
//   node scripts/gen-small.mjs
import sharp from 'sharp';

const ROWS = [
  // the homelab map's machines (46 px) and the rack on phones (92 px): app/homelab/Pic.tsx
  ...['agents', 'newmain', 'caca', 'servertop', 'blade'].map((n) => [`homelab/${n}.webp`, 140]),
  ['hl-rack-real.jpg', 280],
  // the contact page's palm, at the size a phone draws it: components/SunlitScene.tsx
  ['sunlit/beach-palm.webp', 380],
];

await Promise.all(ROWS.map(async ([file, width]) => {
  const out = `public/r/images/${file.replace(/\.\w+$/, '')}.small.avif`;
  const { size } = await sharp(`public/images/${file}`).resize({ width }).avif({ quality: 46, effort: 6 }).toFile(out);
  console.log(out, width, size);
}));
